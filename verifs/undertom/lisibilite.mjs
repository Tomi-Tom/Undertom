import sharp from 'sharp';import fs from 'fs';const A='avant/',P='ap/';const g=(d,pre,fin)=>{const f=fs.readdirSync(d).filter(x=>x.startsWith(pre)&&x.endsWith(fin+'.png')).sort()[0];if(!f)throw new Error(d+pre+fin);return d+f};
fs.mkdirSync('apres',{recursive:true});
const L=[['Accueil','accueil','1accueil','accueil'],['Tour de parole','parole','8parole','parole'],['Vote','vote','9vote','vote']];
const H=470,M=14;const c=[];let y=60,W=0;const txt=(t,x,y,s=26,p=700)=>({input:Buffer.from(`<svg width="900" height="${s+14}"><text x="0" y="${s}" font-family="Segoe UI" font-weight="${p}" font-size="${s}" fill="#1a1108">${t}</text></svg>`),left:x,top:y});
let moitie=0;
for(const [nom,pc,telAv,telAp] of L){c.push(txt(nom,M,y,28));y+=46;let x=M;
 for(const [q,fs_] of [['avant',[A+'b-'+telAv+'.png',g(A,'pc1280-5-',pc),g(A,'tab820-5-',pc)]],['apres',[g('./','v-b5-',telAp),g(P,'pc1280-5-',pc),g(P,'tab820-5-',pc)]]]){
  fs_.forEach((f,i)=>{if(q==='apres')fs.copyFileSync(f,`apres/lisibilite-${pc}-${['telephone','pc','tablette'][i]}.png`)});
  for(const f of fs_){const i=await sharp(f).resize({height:H}).toBuffer({resolveWithObject:true});c.push({input:i.data,left:x,top:y});x+=i.info.width+M}
  if(q==='avant'){x+=40;moitie=x}}
 W=Math.max(W,x);y+=H+22}
c.push(txt('AVANT',M,10,34,800),txt('APRÈS',moitie,10,34,800));
await sharp({create:{width:W,height:y,channels:3,background:'#fff'}}).composite(c).jpeg({quality:88}).toFile('apres/planche-lisibilite.jpg');console.log(W,y);
