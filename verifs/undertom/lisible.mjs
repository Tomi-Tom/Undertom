// Mesure de lecture : police, taille réelle et contraste lu sur les pixels, texte par texte.
import sharp from 'sharp';
const L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
const C=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
export async function lecture(p){
 const T=await p.evaluate(()=>{const out=[];const dlg=[...document.querySelectorAll('[role=dialog]')].pop();const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.textContent.trim()||!e||e.closest('.sr-only,.arcade-sr,.sr,script,style,[aria-hidden=true]')||(dlg&&!dlg.contains(e)))continue;
   const s=getComputedStyle(e);if(s.visibility==='hidden')continue;let o=1;for(let a=e;a;a=a.parentElement)o*=+getComputedStyle(a).opacity;if(o<.05)continue;
   const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();if(r.width<2||r.height<2||r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight)continue;
   let cut=false,cache=false;let bas=innerHeight,haut=0;for(let a=e;a;a=a.parentElement){const q=getComputedStyle(a);if(/hidden|auto|scroll|clip/.test(q.overflowY)){const z=a.getBoundingClientRect();bas=Math.min(bas,z.bottom);haut=Math.max(haut,z.top)}if(q.textOverflow==='ellipsis'&&a.scrollWidth>a.clientWidth+1)cut=true}
   if(r.top+r.height/2>bas||r.top+r.height/2<haut)continue;
   const cx=r.left+r.width/2,cy=r.top+r.height/2;const q=document.elementFromPoint(cx,cy);if(q&&!e.contains(q)&&!q.contains(e)&&getComputedStyle(q).pointerEvents!=='none')cache=(q.className.baseVal??q.className??q.tagName).toString().slice(0,20)||q.tagName;
   const k=e.offsetWidth?e.getBoundingClientRect().width/e.offsetWidth:1;const m=s.color.match(/[\d.]+/g).map(Number);
   out.push({t:n.textContent.trim().replace(/\s+/g,' ').slice(0,34),px:+(parseFloat(s.fontSize)*(k>.2?k:1)).toFixed(1),pol:s.fontFamily.split(',')[0].replace(/["']/g,'').split(' ')[0],ital:s.fontStyle==='italic',gr:+s.fontWeight,c:m.slice(0,3),a:(m[3]??1)*o,r:[r.left,r.top,r.width,r.height],cut,cache,dis:!!e.closest(':disabled')})}
  return out});
 const st=await p.addStyleTag({content:'*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important;caret-color:transparent!important}::placeholder{color:transparent!important}'});
 const img=await p.screenshot();await st.evaluate(e=>e.remove());
 const {data,info}=await sharp(img).removeAlpha().raw().toBuffer({resolveWithObject:true});const vw=await p.evaluate(()=>innerWidth);const f=info.width/vw;
 for(const t of T){const [x,y,w,h]=t.r.map(v=>v*f);const l=[];for(let i=0;i<14;i++)for(let j=0;j<5;j++){const px=Math.round(x+w*(i+.5)/14),py=Math.round(y+h*(.25+.5*j/4));if(px<0||py<0||px>=info.width||py>=info.height)continue;const o=(py*info.width+px)*3;const b=[data[o],data[o+1],data[o+2]];l.push(C(t.c.map((v,i)=>v*t.a+b[i]*(1-t.a)),b))}l.sort((a,b)=>a-b);t.ct=l.length?+l[Math.floor(l.length*.1)].toFixed(1):99}
 return T}
export function juger(nom,T,{titreMin=24}={}){const l=[];const vu=new Set;for(const t of T){const m=[];if(t.px<13.9)m.push(t.px+'px');if(!t.dis&&t.ct<7)m.push('contraste '+t.ct+(t.ct<4.5?' !!':''));if((t.pol==='Bodoni'||t.pol==='Poiret')&&t.px<24)m.push(t.pol);if(t.pol==='Limelight'&&t.px<titreMin)m.push('Limelight '+t.px);if(t.cut)m.push('COUPÉ');if(t.cache)m.push('SOUS '+t.cache);const s=t.t+' : '+m.join(', ');if(m.length&&!vu.has(s)){vu.add(s);l.push(s)}}
 console.log((l.length?'-- ':'ok ')+nom+(l.length?'\n     '+l.join('\n     '):''));return l.length}
