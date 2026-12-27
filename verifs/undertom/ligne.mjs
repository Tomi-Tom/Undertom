import {lecture,juger} from './lisible.mjs';
// node undertom/ligne.mjs <nbManches> <vote: decouvert|secret>
import {ouvrir,tel,mesure,dire,planche,TAILLES} from './outils.mjs';const U='http://localhost:5310/';const b=await ouvrir();const D='undertom/l-';
const MODE=process.argv[3]||'secret',MANCHES=+(process.argv[2]||1);
const ok=(n,c,x='')=>console.log((c?'OK ':'KO ')+n+' '+x);
const conf=[['A','b','Tom'],['B','d','Jean-Baptiste'],['C','e','Zoé'],['D','c','Maximilien'],['F','a','Léa']];
const T={};for(const [k,t] of conf){T[k]=await tel(b,TAILLES[t]);T[k].k=k;T[k].t=T[k].t;T[k].vus=new Set;T[k].photos=[]}
const {A,B,C}=T;let coupe=false,ws=[];await B.routeWebSocket(/3310/,w=>{if(coupe){w.close();return}w.connectToServer();ws.push(w)});
const photo=async(p,n)=>{if(p.vus.has(n))return;p.vus.add(n);const f=`${D}${p.k}-${String(p.photos.length+1).padStart(2,'0')}${n}.png`;await p.screenshot({path:f});p.photos.push(f);dire(p.k+" "+n,await mesure(p));juger(p.k+n,await lecture(p))};
await A.goto(U);await A.waitForTimeout(700);await A.tape('.frapper');await A.waitForSelector('.po-seuil',{timeout:9000});await A.waitForTimeout(300);await photo(A,'seuil');
await A.tape('text=Réserver un salon');await A.waitForTimeout(200);ok('prénom réclamé',(await A.innerText('.po-erreur')).length>5);await A.fill('#po-nom','Tom');await A.tape('text=Réserver un salon');await A.waitForSelector('.po-salon');const code=(await A.innerText('.po-invitation strong')).trim();console.log('code',code.length);await photo(A,'salon-seul');
// B compose le code, d'abord un faux
await B.goto(U);await B.waitForTimeout(500);await B.tape('.frapper');await B.waitForSelector('.po-seuil',{timeout:9000});await B.fill('#po-nom','Jean-Baptiste');await photo(B,'seuil');await B.tape('text=J’ai un code');await B.waitForTimeout(300);
for(const l of 'ZZZZ')await B.tape(B.locator('.po-touches button',{hasText:l}));await B.waitForTimeout(1500);await photo(B,'code-faux');console.log('  faux code :',(await B.innerText('.po-erreur')));
for(let i=0;i<4;i++)if(await B.locator('text=Effacer').isEnabled())await B.tape('text=Effacer');
for(const l of code)await B.tape(B.locator('.po-touches button',{hasText:l}));await B.waitForSelector('.po-salon',{timeout:9000}).catch(async e=>{await photo(B,'X');throw e});await photo(B,'salon');
// les autres par le lien d'invitation
for(const [k,,n] of conf.slice(2)){const p=T[k];await p.goto(U+'?salon='+code);await p.waitForSelector('.po-seuil',{timeout:9000}).catch(()=>{});await p.waitForTimeout(300);await photo(p,'invite');await p.fill('#po-nom',n);await p.tape('text=Entrer au salon');await p.waitForSelector('.po-salon',{timeout:9000})}
await A.waitForTimeout(500);await photo(A,'salon');await photo(C,'salon');
await A.tape('.po-soiree');await A.waitForTimeout(400);await photo(A,'soiree');if(MODE==='secret'){await A.tape('.po-feuille >> text=/^Secret$/')}else await A.tape('.po-feuille >> text=À découvert');await A.waitForTimeout(300);await A.goBack();await A.waitForTimeout(300);
await A.tape('.po-tablee button >> nth=1');await A.waitForTimeout(400);await photo(A,'raccompagner');await A.goBack();await A.waitForTimeout(400);
await A.tape('text=Distribuer les mots');
const etat=p=>p.evaluate(()=>{const q=s=>document.querySelector(s);const bt=[...document.querySelectorAll('button.laiton')].filter(b=>!b.disabled&&b.offsetWidth&&!b.closest('[aria-hidden=true]')).map(b=>b.innerText.trim());
 return {phase:q('.scene-racine')?.dataset.phase,guichet:!!q('.po-guichet'),retenu:!!q('.po-guichet .laiton'),dire:!!q('.po-dire input:not([disabled])'),dep:!!q('.po-depouillement'),vote:!!q('.po-velours:not(.po-depouillement)'),choisir:document.querySelectorAll('.po-tablee button').length,elim:q('.v-elim')?.dataset.etape,ard:!!q('.ard-form input'),ardres:!!q('.ard-result'),fin:!!q('.po-fin'),zinc:!!q('.po-zinc'),bt}});
const mots={};let tours=0,fins=0,ncoupe=0,vote=0;const t0=Date.now();const etats=new Set;
while(Date.now()-t0<420000&&fins<MANCHES){let bouge=false;
 for(const p of Object.values(T)){const e=await etat(p);const cle=p.k;
  if(!e.guichet&&mots[cle]){const f=await p.evaluate(m=>e2(m),mots[cle]).catch(()=>null);const t=await p.evaluate(()=>document.body.innerText);if(e.phase!=='fin'&&!e.ardres&&mots[cle]&&new RegExp('(^|\\W)'+mots[cle]+'(\\W|$)','i').test(t))ok(cle+' mot visible hors du judas en '+e.phase,false,mots[cle])}
  if(e.guichet){await p.waitForTimeout(250);await photo(p,'judas');const c=await p.locator('.po-maintenir').count();if(c&&!e.retenu){
     if(p.k==='D'){const q=await p.centre('.po-maintenir');await p.t('touchStart',[q]);await p.waitForTimeout(300)}else{const g=await p.centre('.po-poignee');await p.glisse([g,[g[0]-96,g[1]]],160,false);await p.waitForTimeout(250)}
     mots[cle]=(await p.locator('.derriere .mot-secret').innerText().catch(()=>'')).trim();await photo(p,'mot');await p.t('touchEnd',[]);await p.waitForTimeout(450);ok(cle+' fente vidée',(await p.locator('.derriere').innerText()).trim()==='')}
   await p.tape('.po-guichet .laiton');await p.waitForTimeout(350);await photo(p,'vestibule');bouge=true;continue}
  if(e.zinc){if(e.dire){await photo(p,'a-toi');const [w,h]=TAILLES[conf.find(c=>c[0]===p.k)[1]];await p.tape('.po-dire input');if(!p.vus.has('clavier')){await p.setViewportSize({width:w,height:w>h?190:h-280});await p.waitForTimeout(300);await photo(p,'clavier')}await p.keyboard.type('indice '+p.k);await p.setViewportSize({width:w,height:h});await p.waitForTimeout(200);await p.tape('.po-dire .laiton');await p.waitForTimeout(300);tours++;bouge=true;continue}
   else await photo(p,'ecoute');
   if(tours===2&&!ncoupe&&p.k==='B'){ncoupe=1;coupe=true;for(const w of ws)w.close();ws=[];await p.waitForSelector('.po-coupure',{timeout:9000});await photo(p,'coupure');await A.waitForTimeout(500);await photo(A,'absent');coupe=false;await p.waitForSelector('.po-coupure',{state:'detached',timeout:25000}).then(()=>ok('ligne revenue',true)).catch(()=>ok('ligne revenue',false))}
   if(e.bt.includes('Passer au vote')){await photo(p,'debat');await p.tape('.po-barre-carnet');await p.waitForTimeout(400);await photo(p,'carnet');await p.goBack();await p.waitForTimeout(300);await p.tape('text=Passer au vote');await p.waitForTimeout(400);bouge=true}continue}
  if(e.dep){await photo(p,'depouille');if(e.bt.length){await photo(p,'depouille-fini-'+e.bt[0].slice(0,6));await p.tape('.po-depouillement .laiton');await p.waitForTimeout(300);bouge=true}continue}
  if(e.vote){if(e.choisir){await photo(p,'vote');const n=e.choisir;await p.tape(`.po-tablee button >> nth=${p.k==='A'||p.k==='B'?0:n-1}`);await p.waitForTimeout(250);await photo(p,'vise');await p.tape('.po-velours .laiton');await p.waitForTimeout(700);vote++;await photo(p,'vote-fait');bouge=true}continue}
  if(e.elim){if(e.elim==='verdict'){await photo(p,'verdict');if(e.bt.length){await p.tape('.v-elim .laiton');await p.waitForTimeout(400);bouge=true}}continue}
  if(e.ard){await photo(p,'ardoise');await p.fill('#ard-mot',Object.values(mots).find(Boolean));await p.tape('text=Chuchoter');await p.waitForTimeout(500);await photo(p,'ardoise-dit');bouge=true;continue}
  if(e.phase==='ardoise'){await photo(p,e.ardres?'ardoise-resultat':'ardoise-attend');if(e.bt.length){await p.tape('.ard-result .laiton');bouge=true;await p.waitForTimeout(300)}continue}
  if(e.fin){await photo(p,'fin');if(p.k==='A'){for(const q of Object.values(T)){await q.waitForTimeout(300);await photo(q,'fin')}fins++;if(fins<MANCHES){await p.tape('text=Manche suivante');for(const k in mots)delete mots[k]}bouge=true;await p.waitForTimeout(600);break}continue}
 }
 if(!bouge)await A.waitForTimeout(300)}
ok('manches finies',fins===MANCHES,`${fins}, ${tours} mots dits, ${vote} votes, ${Math.round((Date.now()-t0)/1000)} s`);
if(fins!==MANCHES)for(const p of Object.values(T)){console.log(p.k,JSON.stringify(await etat(p)));await photo(p,'X')}
await A.tape('.po-barre-bouton');await A.waitForTimeout(350);await photo(A,'menu');await A.tape('text=Tout le monde au salon');await A.waitForTimeout(350);await photo(A,'menu-confirme');await A.tape('text=Oui, tout le monde');await A.waitForTimeout(700);ok('retour au salon',(await B.locator('.po-salon').count())===1);
await B.tape('.po-barre-bouton');await B.waitForTimeout(300);await B.tape('text=Quitter le salon');await B.waitForTimeout(300);await B.tape('text=Oui, quitter');await B.waitForTimeout(700);ok('B sorti',(await B.locator('.po-accueil').count())===1);
for(const p of Object.values(T)){const er=[...new Set(p.err)].filter(x=>!/WebSocket/.test(x));if(er.length)console.log(p.k,'console',er);await planche(p.photos,`${D}${p.k}.jpg`,p.k==='C'?300:560,p.k==='C'?3:7)}
await b.close();
