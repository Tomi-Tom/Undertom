import { chromium } from 'playwright'; import sharp from 'sharp'; import fs from 'fs';
export const TAILLES={a:[390,844],b:[390,664],c:[360,640],d:[320,568],e:[844,390]};
export const ouvrir=()=>chromium.launch({channel:'chrome'});
export async function tel(b,[w,h],opt={}){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true,...opt});const p=await c.newPage();p.err=[];p.on('pageerror',e=>p.err.push('PAGE '+e.message));p.on('console',m=>m.type()=='error'&&p.err.push(m.text()));p.cdp=await c.newCDPSession(p);
 p.t=(type,pts)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],i)=>({x,y,id:i}))});
 p.doigt=async(x,y,ms=40)=>{await p.t('touchStart',[[x,y]]);await p.waitForTimeout(ms);await p.t('touchEnd',[])};
 p.glisse=async(pts,ms=160,lacher=true)=>{await p.t('touchStart',[pts[0]]);for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];for(let k=1;k<=6;k++){await p.t('touchMove',[[x0+(x1-x0)*k/6,y0+(y1-y0)*k/6]]);await p.waitForTimeout(ms/6)}}if(lacher)await p.t('touchEnd',[])};
 p.centre=async sel=>{const l=typeof sel==='string'?p.locator(sel).first():sel.first();const r=await l.boundingBox();return [r.x+r.width/2,r.y+r.height/2]};
 p.tape=async(sel,o={})=>{const l=typeof sel==='string'?p.locator(sel).first():sel.first();await l.waitFor({timeout:o.timeout??8000});await l.scrollIntoViewIfNeeded().catch(()=>{});await p.doigt(...await p.centre(l))};
 return p}
export const mesure=p=>p.evaluate(()=>{const v=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&+s.opacity>0};
 const dlg=[...document.querySelectorAll('[role=dialog]')].pop();
 const cib=[...document.querySelectorAll('button,a,input,select,summary,[role=button]')].filter(v).filter(e=>!e.closest('[aria-hidden=true]')&&!e.closest('.sr-only')&&!e.closest('[inert]')&&(!dlg||dlg.contains(e))&&!e.closest('svg.plateau-pions,svg.plateau-marques'));
 const nom=e=>(e.ariaLabel||e.innerText||e.id||e.className.baseVal||e.className||e.tagName).toString().replace(/\s+/g,' ').slice(0,36);
 const petites=[],dehors=[],couverts=[];
 for(const e of cib){let r=e.getBoundingClientRect();const lab=e.tagName=='INPUT'&&e.closest('label');if(lab)r=lab.getBoundingClientRect();
  if(r.width<43.5||r.height<43.5)petites.push(nom(e)+` ${Math.round(r.width)}x${Math.round(r.height)}`);
  if(r.left<-0.5||r.right>innerWidth+0.5)dehors.push(nom(e));
  let cadre={top:0,bottom:innerHeight};for(let a=e.parentElement;a;a=a.parentElement)if(/auto|scroll|hidden/.test(getComputedStyle(a).overflowY)){const q=a.getBoundingClientRect();cadre={top:Math.max(cadre.top,q.top),bottom:Math.min(cadre.bottom,q.bottom)}}
  const x=r.left+r.width/2,y=r.top+r.height/2;if(x>0&&x<innerWidth&&y>cadre.top&&y<cadre.bottom){const q=document.elementFromPoint(x,y);if(q&&!e.contains(q)&&!q.contains(e)&&!(lab&&lab.contains(q)))couverts.push(nom(e)+' <- '+nom(q))}}
 const textes=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,e=n.parentElement;if(!n.textContent.trim()||!e||e.closest('.sr-only,.arcade-sr,script,style,svg,[aria-hidden=true]')||!v(e))continue;const ow=e.offsetWidth||0,f=parseFloat(getComputedStyle(e).fontSize)*(ow?e.getBoundingClientRect().width/ow:1);if(f<13.9)textes.push(n.textContent.trim().slice(0,24)+' '+f.toFixed(1))}
 return {large:document.documentElement.scrollWidth-innerWidth,haut:document.documentElement.scrollHeight-innerHeight,petites,dehors,couverts,textes:[...new Set(textes)]}});
export const dire=(n,m,err=[])=>{const l=[];if(m.large>0)l.push('LARGE '+m.large);if(m.haut>0)l.push('defile '+m.haut);for(const k of['petites','dehors','couverts','textes'])if(m[k].length)l.push(k+': '+m[k].join(' | '));if(err.length)l.push('ERR '+[...new Set(err)].join(' | ').slice(0,400));console.log((l.length?'KO ':'OK ')+n+(l.length?'\n    '+l.join('\n    '):''))};
export async function planche(fichiers,sortie,h=844,parLigne=99){const lignes=[];for(let i=0;i<fichiers.length;i+=parLigne)lignes.push(fichiers.slice(i,i+parLigne));const comp=[];let y=0,W=0;for(const l of lignes){let x=0;for(const f of l){if(!fs.existsSync(f))continue;const im=await sharp(f).resize({height:h}).toBuffer({resolveWithObject:true});comp.push({input:im.data,left:x,top:y});x+=im.info.width+12}W=Math.max(W,x);y+=h+12}await sharp({create:{width:W,height:y,channels:3,background:'#fff'}}).composite(comp).jpeg({quality:86}).toFile(sortie)}
