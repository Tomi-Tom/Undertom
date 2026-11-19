/**
 * Essai de bout en bout du salon privé : quatre navigateurs (dont deux au
 * format téléphone 390 × 844) créent un salon, le rejoignent par code et par
 * lien, jouent une manche complète (judas, indices, vote, élimination, fin),
 * avec un rechargement en pleine partie et un joueur qui se déconnecte.
 *
 * Prérequis : le salon local et le client construit tournent déjà
 *   PORT=5196 npx tsx packages/server/src/index.ts
 *   VITE_CHANNEL_URL=ws://localhost:5196/ws npm run build && npx vite preview --port 5195 (dans packages/client)
 * Puis : node essai-en-ligne.mjs <url-client> <dossier-captures> [--absence]
 * (Playwright est pris dans un autre jeu de la collection : le script est copié à côté.)
 */

import { chromium } from 'playwright';

const URL_CLIENT = process.argv[2] ?? 'http://localhost:5195/';
const CAPTURES = process.argv[3] ?? '/tmp';
const ABSENCE = process.argv.includes('--absence');
const PREFIXE = process.argv.find((a) => a.startsWith('--prefixe='))?.slice(10) ?? 'en-ligne';

const erreurs = [];
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const DELAI_CLIC = 8000;

async function ouvrir(browser, nom, vue) {
  const telephone = vue.width < 700;
  const ctx = await browser.newContext({
    viewport: vue,
    deviceScaleFactor: telephone ? 2 : 1,
    isMobile: telephone,
    hasTouch: telephone,
    reducedMotion: 'reduce',
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(DELAI_CLIC);
  page.on('console', (m) => {
    if (m.type() === 'error') erreurs.push(`[${nom}] console : ${m.text()}`);
  });
  page.on('pageerror', (e) => erreurs.push(`[${nom}] page : ${e.message}`));
  // Tout ce que le salon envoie à ce téléphone, pour vérifier qu'aucun mot d'un autre n'y passe.
  const trames = [];
  page.on('websocket', (ws) => ws.on('framereceived', (f) => trames.push(String(f.payload))));
  return { nom, ctx, page, telephone, trames };
}

async function capture(j, nom) {
  await j.page.screenshot({ path: `${CAPTURES}/${PREFIXE}-${nom}.jpg`, type: 'jpeg', quality: 82 });
}

const phase = (j) => j.page.locator('.scene-racine').getAttribute('data-phase');

/** `porte` : passer par la petite porte de l'accueil ; `code` : null pour créer, '' si déjà rempli (invitation). */
async function entrerAuSalon(j, { porte, code }) {
  const { page } = j;
  // En principe on joue en ligne : frapper trois coups mène au salon privé.
  if (porte) await page.getByRole('button', { name: 'Frapper trois coups' }).click();
  await page.getByPlaceholder('Ton nom').fill(j.nom);
  if (code === null) {
    await page.getByRole('button', { name: 'Réserver un salon' }).click();
  } else {
    if (code) await page.getByLabel('Le code du salon').fill(code.toLowerCase());
    await page.getByRole('button', { name: 'Entrer au salon' }).click();
  }
  await page.locator('.v-salon').waitFor();
}

/** Un geste utile, s'il y en a un à faire sur ce téléphone. Rend vrai si quelque chose a été fait. */
async function agir(j, opts) {
  const { page } = j;
  const visible = async (loc) => (await loc.count()) > 0 && (await loc.first().isVisible());
  const ph = await phase(j);

  // Le judas : maintenir, lire, puis entrer.
  const entrer = page.getByRole('button', { name: /C’est retenu/ });
  if (await visible(entrer)) {
    await entrer.first().click();
    return 'entre';
  }
  const judas = page.getByTestId('judas');
  if (ph === 'distribution' && (await visible(judas))) {
    const b = await judas.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await pause(400);
    const lu = await page.locator('.derriere').innerText();
    if (opts.capturerJudas?.(j)) await capture(j, `judas-${j.nom.toLowerCase()}`);
    await page.mouse.up();
    j.mot = lu.replace(/\s+/g, ' ').trim();
    return 'judas';
  }
  // Le comptoir : mon tour.
  const champ = page.locator('.mon-indice input');
  if (ph === 'parole' && (await visible(champ)) && (await champ.isEnabled())) {
    j.n = (j.n ?? 0) + 1;
    await champ.fill(`${j.nom.slice(0, 3)}-indice-${j.n}`);
    if (j.n === 2 && !j.carnet) {
      j.carnet = true;
      await capture(j, `mon-tour-${j.telephone ? '390' : 'pc'}-${j.nom.toLowerCase()}`);
      await page.getByRole('button', { name: 'Le carnet' }).click();
      await pause(300);
      await capture(j, `carnet-${j.telephone ? '390' : 'pc'}-${j.nom.toLowerCase()}`);
      await page.keyboard.press('Escape');
    }
    await page.getByRole('button', { name: 'Le dire au comptoir' }).click();
    await pause(150);
    return 'indice';
  }
  if (ph === 'parole' && opts.hote === j && (await visible(page.getByRole('button', { name: 'Passer au vote' }))) && (await visible(page.getByRole('heading', { name: 'Le débat' })))) {
    await page.getByRole('button', { name: 'Passer au vote' }).click();
    return 'vote-ouvert';
  }
  // Le dépouillement.
  for (const nom of ['Raccompagner', 'Revoter entre eux', 'Laisser le sort décider']) {
    const b = page.getByRole('button', { name: nom, exact: true });
    if (await visible(b)) {
      if (await b.first().isEnabled()) {
        await b.first().click();
        return nom;
      }
      return null;
    }
  }
  // Le vote.
  if (ph === 'vote') {
    const cartes = page.locator('.tablee.choix button.carte');
    if (await visible(cartes)) {
      const cible = opts.cible(j);
      const carte = page.getByRole('button', { name: `Désigner ${cible}` });
      if (await visible(carte)) await carte.click();
      else await cartes.first().click();
      await page.getByRole('button', { name: /Glisser le jeton|Poser le jeton/ }).click();
      await pause(700);
      return 'vote';
    }
  }
  // Élimination, culot, fin : le patron reprend la main.
  if (opts.hote === j) {
    for (const nom of ['Reprendre le tour', 'Voir la fin de manche', 'Tenter le culot']) {
      const b = page.getByRole('button', { name: nom });
      if (await visible(b)) {
        await b.first().click();
        return nom;
      }
    }
  }
  if (ph === 'ardoise') {
    const champA = page.locator('#ard-mot');
    if (await visible(champA)) {
      await champA.fill('perdu');
      await page.getByRole('button', { name: 'Chuchoter' }).click();
      return 'culot';
    }
  }
  return null;
}

async function main() {
  const browser = await chromium.launch();
  const a = await ouvrir(browser, 'Alice', { width: 1440, height: 810 });
  const b = await ouvrir(browser, 'Bruno', { width: 390, height: 844 });
  const c = await ouvrir(browser, 'Chloé', { width: 1280, height: 720 });
  const d = await ouvrir(browser, 'David', { width: 390, height: 844 });
  const e = ABSENCE ? await ouvrir(browser, 'Émile', { width: 390, height: 844 }) : null;
  const joueurs = [a, b, c, d, ...(e ? [e] : [])];

  // 1. Alice ouvre le salon depuis l'accueil.
  await a.page.goto(URL_CLIENT);
  await capture(a, 'accueil');
  await entrerAuSalon(a, { porte: true, code: null });
  await a.page.locator('.code-salon').first().waitFor();
  const code = (await a.page.locator('.invitation .code-salon').getAttribute('aria-label')).replace(/[^A-Z]/g, '').slice(-4);
  console.log('Salon', code);

  // 2. Bruno par le lien d'invitation, les autres par le code.
  await b.page.goto(`${URL_CLIENT}?salon=${code}`);
  await capture(b, 'invitation-390');
  await entrerAuSalon(b, { porte: false, code: '' });
  for (const j of [c, d, ...(e ? [e] : [])]) {
    await j.page.goto(URL_CLIENT);
    if (j === d) await capture(j, 'accueil-390');
    await entrerAuSalon(j, { porte: true, code });
  }
  await a.page.getByText(`${joueurs.length} membres`).waitFor();
  await a.page.getByRole('button', { name: 'II tours' }).or(a.page.getByRole('button', { name: '2 tours' })).click();
  await pause(300);
  await capture(a, 'salon-1440');
  await capture(b, 'salon-390');

  // 3. Distribution.
  await a.page.getByRole('button', { name: 'Distribuer les mots de passe' }).click();
  const opts = {
    hote: a,
    cible: (j) => (j === d ? 'Alice' : 'David'),
    capturerJudas: (j) => j === b || j === a,
  };

  let recharge = false;
  let absence = !ABSENCE;
  const vus = new Set();
  for (let tour = 0; tour < 400; tour++) {
    const phases = await Promise.all(joueurs.filter((j) => !j.parti).map(phase));
    if (phases.every((p) => p === 'fin')) break;
    const presents = joueurs.filter((j) => !j.parti);
    // Captures au passage.
    for (const p of new Set(phases)) {
      if (!vus.has(p)) {
        vus.add(p);
        await pause(500);
        for (const j of presents) if ((await phase(j)) === p) await capture(j, `${p}-${j.telephone ? '390' : j.page.viewportSize().width}-${j.nom.toLowerCase()}`);
      }
    }
    // Un rechargement en pleine partie : Bruno, au comptoir, après le premier mot.
    if (!recharge && phases.includes('parole')) {
      const dits = await a.page.locator('.rang.dit').count();
      if (dits >= 1) {
        recharge = true;
        await b.page.reload();
        await b.page.locator('.v-comptoir').waitFor({ timeout: 10_000 });
        await capture(b, 'recharge-390');
        console.log('Rechargement : Bruno est revenu au comptoir');
      }
    }
    // Émile coupe sa ligne au comptoir : son tour passera après 30 s.
    if (!absence && phases.includes('parole')) {
      absence = true;
      e.parti = true;
      await e.page.close();
      console.log('Émile coupe sa ligne');
      await pause(1500);
      await capture(a, 'ligne-coupee-1440');
    }
    let fait = false;
    for (const j of presents) {
      if (j.parti) continue;
      // En prod, la latence du réseau laisse parfois la partie avancer (minuteur) entre le
      // moment où le bouton est vu et le clic : le bouton a disparu, on regarde à nouveau.
      const r = await agir(j, opts).catch((e) => {
        if (e?.name === 'TimeoutError') return null;
        throw e;
      });
      if (r) {
        fait = true;
        if (process.env.BAVARD) console.log(j.nom, r);
      }
    }
    if (!fait) await pause(600);
  }

  for (const j of joueurs.filter((x) => !x.parti)) {
    if ((await phase(j)) !== 'fin') throw new Error(`${j.nom} n'est pas à la fin`);
  }

  // Le secret : avant le dévoilement de fin de manche, chaque téléphone n'a reçu
  // au plus que SON mot (civil ou taupe), jamais celui de l'autre camp.
  const champ = (t, k) => t.match(new RegExp(`"${k}":"([^"]+)"`))?.[1];
  const revele = joueurs.flatMap((j) => j.trames).find((t) => champ(t, 'motCivils') && champ(t, 'motTaupes'));
  if (!revele) throw new Error('Aucune trame de fin ne dévoile les deux mots');
  const mots = [champ(revele, 'motCivils'), champ(revele, 'motTaupes')];
  for (const j of joueurs) {
    const fin = j.trames.findIndex((t) => champ(t, 'motCivils') && champ(t, 'motTaupes'));
    const avant = fin < 0 ? j.trames : j.trames.slice(0, fin);
    const vus = mots.filter((m) => avant.some((t) => t.includes(`"${m}"`)));
    if (vus.length > 1) throw new Error(`Fuite : ${j.nom} a reçu les deux mots avant la fin (${vus.join(' / ')})`);
    console.log(`Secret : ${j.nom} n'a reçu que ${vus.length ? `« ${vus[0]} »` : 'aucun mot (Ardoise)'} avant la fin (${avant.length} trames)`);
  }
  await pause(1500);
  await capture(a, 'fin-1440');
  await capture(b, 'fin-390');

  // 4. Émile revient : sa place l'attendait.
  if (e) {
    const page = await e.ctx.newPage();
    page.on('pageerror', (er) => erreurs.push(`[Émile] page : ${er.message}`));
    page.on('console', (m) => {
      if (m.type() === 'error') erreurs.push(`[Émile] console : ${m.text()}`);
    });
    await page.goto(URL_CLIENT);
    await page.locator('[data-phase="fin"]').waitFor({ state: 'attached', timeout: 10_000 });
    console.log('Émile est revenu à sa place, à la fin de manche');
  }

  // 5. Manche suivante, puis retour au salon.
  await a.page.getByRole('button', { name: /Rejouer|Manche suivante|rejouer/i }).first().click();
  await b.page.locator('[data-phase="distribution"]').waitFor({ state: 'attached' });
  await a.page.locator('.plaque-salon').click();
  await a.page.getByRole('button', { name: 'Tout le monde au salon' }).click();
  await b.page.locator('.v-salon').waitFor();
  console.log('Manche suivante puis retour au salon : OK');

  await browser.close();
  if (erreurs.length) {
    console.log('ERREURS :\n' + erreurs.join('\n'));
    process.exit(1);
  }
  console.log('Aucune erreur console.');
}

main().catch((er) => {
  console.error(er);
  if (erreurs.length) console.log('ERREURS :\n' + erreurs.join('\n'));
  process.exit(1);
});
