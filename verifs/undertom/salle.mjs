// node undertom/salle.mjs <dossier> <largeur>x<hauteur> <N> [main|secret] [court]  : le mode un seul téléphone sur PC ou tablette
import {ouvrir,planche} from './outils.mjs';import {lecture,juger} from './lisible.mjs';import fs from 'fs';
const [,,dos,dim,N0,mode='main',court]=process.argv;const N=+N0;const [W,H]=dim.split('x').map(Number);const D=`undertom/${dos}/`;fs.mkdirSync(D,{recursive:true});
const NOMS=['Léa','Tom','Zoé','Maximilien','Jean-Baptiste','Béa','Hugo','Inès','Karim','Lucie','Marion','Nicolas','Olivia','Paul','Quentin','Rose','Sami','Théo','Ursule','Valentine'].slice(0,N);
const b=await ouvrir();const c=await b.newContext({viewport:{width:W,height:H},...(H>W?{hasTouch:true}:{})});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()=='error'&&err.push(m.text()));
const l=[];let i=0;const pre=`${H>W?'tab':'pc'}${W}-${N}${mode==='secret'?'s':''}-`;const s=async n=>{const f=`${D}${pre}${String(++i).padStart(2,'0')}${n}.png`;await p.screenshot({path:f});l.push(f);juger(n,await lecture(p))};const a=ms=>p.waitForTimeout(ms);
try{await p.goto('http://localhost:5310/');await a(1300);await s('accueil');await p.click('text=Les règles');await a(500);await s('regles');await p.keyboard.press('Escape');await a(300);if(!court){await p.click('text=/arrière-boutique|Son et confort/i');await a(500);await s('arriere-son');await p.click('[role=tab] >> nth=1');await a(300);await s('arriere-confort');await p.keyboard.press('Escape');await a(300)}
await p.click('.porte-privee');await p.waitForSelector('.v-reglages');for(const x of NOMS){await p.fill('.ajout input',x);await p.click('.ajout button')}await p.evaluate(()=>document.activeElement.blur());await a(1000);await s('registre');
if(await p.locator('text=Tourner la page').isVisible().catch(()=>false)){await p.click('text=Tourner la page');await a(500);await s('soiree')}
if(!court){await p.click('.carte-ouvrir');await a(600);await s('carte-des-mots');await p.keyboard.press('Escape');await a(300)}
if(!court){await p.click('.case.arriere');await a(400);await p.click('[role=tab] >> nth=2');await a(300);await s('arriere-usages');await p.keyboard.press('Escape');await a(300)}if(mode==='secret'){const v=p.locator('.case',{hasText:'Vote secret'});await v.click()}
await p.click('text=Distribuer les mots');await a(1000);await s('porte');
for(let k=0;k<N;k++){await p.click(`.tablee .carte >> nth=${k}`);await a(k?120:500);if(!k)await s('qui');await p.click('text=C’est moi');await a(k?120:450);if(!k)await s('judas');const r=await p.locator('[data-testid=judas]').boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await a(k?150:700);if(!k)await s('mot');await p.mouse.up();await a(250);if(!k)await s('lu');await p.click('.secret .laiton');await a(150);if(k===1)await s('porte-entres')}
await p.click('text=Tout le monde est entré');await a(1000);await s('parole');
await p.fill('.parle .indice input','brioche').catch(()=>{});await p.locator('.actions-parole .laiton').first().click();await a(700);await s('parole-2');
await p.locator('.bouton-carnet').click();await a(500);await s('carnet');await p.keyboard.press('Escape');await a(300);
let g=0;const sel='.v-elim .verdict.on .laiton, .v-ardoise, .v-fin, .carte-maison';
await p.click('text=/Passer au vote|Voter déjà/');await a(800);
while(g++<6){ if(mode==='secret'){for(let k=0;k<N*2+2;k++){if(await p.locator('.passe-main').count()){if(!k&&g===1)await s('vote-passe');await p.click('.v-vote .confirme .laiton');await a(250);if(!k&&g===1)await s('vote-secret');await p.locator('.tablee .carte:not(.passive)').first().click();await a(250);if(!k&&g===1)await s('vote-vise');await p.locator('.v-vote .laiton').last().click();await a(900)}else break}await a(4500);if(g===1)await s('depouillement');for(let q=0;q<6&&!(await p.locator('.v-elim').count());q++){await p.locator('.v-vote .laiton').last().click({timeout:9000});await a(1500)}}
 else{if(g===1)await s('vote');await p.click('.tablee .carte >> nth=1');await a(400);if(g===1)await s('vote-vise');await p.click('text=/^Raccompagner$/');}
 await a(900);if(g===1)await s('videur');await p.waitForSelector('.v-elim .verdict.on .laiton',{timeout:15000});await a(500);await s('verdict');await p.click('.v-elim .verdict .laiton');await a(1000);
 if(await p.locator('.v-ardoise').count()){await s('ardoise');await p.fill('.ard-form input','cheval');await a(200);await p.click('text=Chuchoter');await a(1200);await s('ardoise-raté');await p.click('.ard-result .laiton');await a(1000)}
 if(await p.locator('.carte-maison').count()){await a(1800);await s('fin');break}
 if(court)break;await p.click('text=/Passer au vote|Voter déjà/');await a(700)}
if(!court){}
}catch(e){console.log('KO',e.message.slice(0,400));await s('X')}
if(err.length)console.log('console',[...new Set(err)].slice(0,4));await b.close();await planche(l,`${D}${pre}planche.jpg`,H>W?560:360,H>W?7:4);console.log(`${D}${pre}planche.jpg`);
