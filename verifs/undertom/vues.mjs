import {lecture,juger} from './lisible.mjs';
import {ouvrir,tel,mesure,dire,planche,TAILLES} from './outils.mjs';const U='http://localhost:5310/';const b=await ouvrir();const D='undertom/v-';
const NOMS=['Léa','Tom','Zoé','Maximilien','Jean-Baptiste','Béa','Hugo','Inès','Karim','Lucie','Marion','Nicolas','Olivia','Paul','Quentin','Rose','Sami','Théo','Ursule','Valentine'];
const tailles=(process.argv[2]||'b').split('');const N=+(process.argv[3]||5);
for(const k of tailles){const l=[];const p=await tel(b,TAILLES[k]);let i=0;const s=async m=>{const f=`${D}${k}${N}-${String(++i).padStart(2,'0')}${m}.png`;await p.screenshot({path:f});l.push(f);dire(k+N+' '+m,await mesure(p),p.err);juger(m,await lecture(p))};
try{await p.goto(U);await p.waitForTimeout(900);await s('accueil');
await p.tape('.porte-privee');await p.waitForSelector('.po-registre');await p.waitForTimeout(300);await s('registre-vide');
await p.tape('.po-inscrire input');const [w,h]=TAILLES[k];
for(const x of NOMS.slice(0,N)){await p.keyboard.type(x);await p.keyboard.press('Enter')}
await p.setViewportSize({width:w,height:k==='e'?190:h-280});await p.waitForTimeout(300);await s('registre-clavier');await p.evaluate(()=>document.activeElement.blur());await p.setViewportSize({width:w,height:h});await p.waitForTimeout(300);await s('registre');
await p.tape('.po-soiree');await p.waitForTimeout(400);await s('soiree');await p.goBack();await p.waitForTimeout(300);
await p.tape('text=Distribuer les mots');await p.waitForSelector('.po-guichet');await p.waitForTimeout(500);await s('passe');
const g=await p.centre('.po-poignee');await p.t('touchStart',[g]);for(let q=1;q<=8;q++){await p.t('touchMove',[[g[0]+q*12,g[1]]]);await p.waitForTimeout(20)}await p.waitForTimeout(250);await s('mot');await p.t('touchEnd',[]);await p.waitForTimeout(400);await s('lu');
await p.tape('.po-guichet .laiton');await p.waitForTimeout(450);
for(let j=1;j<N;j++){const g=await p.centre('.po-poignee');await p.glisse([g,[g[0]-96,g[1]]],90);await p.waitForTimeout(400);await p.tape('.po-guichet .laiton');await p.waitForTimeout(330)}
await s('entres');await p.tape('text=Ouvrir le comptoir');await p.waitForTimeout(500);await s('parole');
await p.tape('text=Voter déjà');await p.waitForTimeout(400);await s('vote');await p.tape('text=Compter jusqu');await p.waitForTimeout(500);await s('compte');await p.waitForTimeout(3600);
await p.tape('.po-tablee button >> nth=1');await p.waitForTimeout(300);await s('vise');await p.tape('text=/^Raccompagner$/');await p.waitForTimeout(1050);await s("videur");await p.waitForTimeout(6500);await s('verdict');
await p.tape('.po-barre-bouton');await p.waitForTimeout(350);await s('menu');await p.goBack();await p.waitForTimeout(300);await p.tape('.po-barre-carnet');await p.waitForTimeout(350);await s('carnet');
}catch(e){console.log('KO',k,e.message.slice(0,300));await s('X')}
await p.context().close();const h=k==='e'?300:560;await planche(l,`${D}${k}${N}.jpg`,h,k==='e'?3:6)}
await b.close();
