import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ANTI_RAFALE_MS, ATTENTE_MAX_MS, creerBanque, type Dependances, type EntreeJournal } from '../lib/sons-banque.js';
import { AMBIANCE, CATALOGUE, NOMS_SONS, type NomSon } from '../lib/sons-catalogue.js';

// Les tests tournent depuis `packages/client`.
const DOSSIER = `${resolve(process.cwd(), 'public/sons')}/`;

// ------------------------------------------------------------ Faux contexte

interface FausseSource {
  buffer: { url: string } | null;
  loop: boolean;
  playbackRate: { value: number };
  demarre: number | null;
  arrete: number | null;
}

class FauxContexte {
  state = 'running';
  currentTime = 0;
  sampleRate = 48000;
  sources: FausseSource[] = [];
  /** Les fichiers dont le décodage échoue (le navigateur ne lit pas ce format). */
  illisibles: (url: string) => boolean = () => false;

  createBufferSource() {
    const s: FausseSource & Record<string, unknown> = {
      buffer: null,
      loop: false,
      playbackRate: { value: 1 },
      demarre: null,
      arrete: null,
      connect: (n: unknown) => n,
      start: (t: number) => void (s.demarre = t),
      stop: (t: number) => void (s.arrete = t),
      onended: null,
    };
    this.sources.push(s);
    return s;
  }
  createGain() {
    const gain = { value: 1, setTargetAtTime: (v: number) => void (gain.value = v), setValueAtTime: () => undefined };
    return { gain, connect: (n: unknown) => n };
  }
  decodeAudioData(octets: ArrayBuffer, ok: (b: unknown) => void, ko: (e: unknown) => void) {
    const url = new TextDecoder().decode(octets);
    if (this.illisibles(url)) ko(new Error('illisible'));
    else ok({ url, sampleRate: 48000, getChannelData: () => new Float32Array([0.5]) });
    return undefined;
  }
}

function fabriquer(sur: Partial<Dependances> & { ctx?: FauxContexte | null } = {}) {
  const ctx = sur.ctx === undefined ? new FauxContexte() : sur.ctx;
  const journal: EntreeJournal[] = [];
  const demandes: string[] = [];
  const minuteries: (() => void)[] = [];
  let horloge = 1000;
  const dep: Dependances = {
    contexte: () => ctx as unknown as AudioContext | null,
    sortie: () => (ctx ? ({} as AudioNode) : null),
    charger: (url) => {
      demandes.push(url);
      return Promise.resolve(new TextEncoder().encode(url).buffer as ArrayBuffer);
    },
    base: '/sons/',
    format: 'ogg',
    maintenant: () => horloge,
    aleatoire: Math.random,
    differer: (travail) => travail(),
    minuterie: (_ms, rappel) => void minuteries.push(rappel),
    volume: () => 0.35,
    visible: () => true,
    journal: (e) => void journal.push(e),
    ...sur,
  };
  const banque = creerBanque(dep);
  return {
    banque,
    ctx,
    journal,
    demandes,
    minuteries,
    avancer: (ms: number) => void (horloge += ms),
  };
}

const vider = () => new Promise((r) => setTimeout(r, 0));

// ------------------------------------------------------------ Le pack

describe('le pack de sons livré avec le jeu', () => {
  const manifeste = JSON.parse(readFileSync(`${DOSSIER}manifeste.json`, 'utf8')) as {
    moments: Record<string, { fichiers: { nom: string; gainDb: number }[]; variationHauteurPct: number }>;
  };

  it('le catalogue du code dit la même chose que le manifeste (fichiers, gains, hauteur)', () => {
    for (const nom of NOMS_SONS) {
      const fiche = CATALOGUE[nom];
      const m = manifeste.moments[fiche.moment];
      expect(m, fiche.moment).toBeDefined();
      expect(fiche.fichiers).toEqual(m!.fichiers.map((f) => [f.nom, f.gainDb]));
      expect(fiche.hauteurPct).toBe(m!.variationHauteurPct);
    }
    expect(manifeste.moments.ambiance!.fichiers[0]!.gainDb).toBe(AMBIANCE.gainDb);
  });

  it('chaque fichier existe en Opus et en AAC, et les licences sont livrées', () => {
    const noms = [...NOMS_SONS.flatMap((n) => CATALOGUE[n].fichiers.map(([f]) => f)), AMBIANCE.fichier];
    for (const f of noms) {
      expect(existsSync(`${DOSSIER}${f}.ogg`), `${f}.ogg`).toBe(true);
      expect(existsSync(`${DOSSIER}${f}.m4a`), `${f}.m4a`).toBe(true);
    }
    const licences = readFileSync(`${DOSSIER}LICENCES.md`, 'utf8');
    for (const f of noms) expect(licences).toContain(`\`${f}\``);
    expect(licences).toContain('CC0');
  });

  it('les choix de Tom (le judas #119494), et de vraies prises à la place des sons faits sur ordinateur', () => {
    const src = (moment: string) => (manifeste.moments[moment]!.fichiers[0] as unknown as { source: string }).source;
    expect(src('judas-ouvre')).toBe('fs119494-ingudios');
    // Remplacés le 18/11 (GarageBand, Kontakt, compositions sans trace d'enregistrement) : à confirmer par Tom à l'écoute.
    expect(src('ardoise-trouve')).toBe('fs855458-qubodup');
    expect(src('taupe')).toBe('montage-cuivres-fadiese-cymbale');
    const tout = JSON.stringify(manifeste);
    for (const douteux of ['256128', '397353', '428150', '659453', '570347', 'kenney']) expect(tout).not.toContain(douteux);
  });

  it('le toucher et le tic-tac sont les plus bas du jeu', () => {
    const gains = NOMS_SONS.filter((n) => n !== 'toucher' && n !== 'ticTac').flatMap((n) =>
      CATALOGUE[n].fichiers.map(([, g]) => g),
    );
    expect(CATALOGUE.toucher.fichiers[0]![1]).toBeLessThan(Math.min(...gains) - 3);
    expect(CATALOGUE.ticTac.fichiers[0]![1]).toBeLessThan(Math.min(...gains) - 3);
  });

  it('aucun son fabriqué dans le client : ni oscillateur, ni bruit généré, ni repli de synthèse', () => {
    const racine = resolve(process.cwd(), 'src');
    const fichiers: string[] = [];
    const parcourir = (dossier: string): void => {
      for (const e of readdirSync(dossier, { withFileTypes: true })) {
        const chemin = `${dossier}/${e.name}`;
        if (e.isDirectory()) parcourir(chemin);
        else if (/\.(ts|tsx)$/.test(e.name) && !chemin.includes('/tests/')) fichiers.push(chemin);
      }
    };
    parcourir(racine);
    expect(fichiers.length).toBeGreaterThan(20);
    for (const f of fichiers) {
      const texte = readFileSync(f, 'utf8');
      expect(texte, f).not.toMatch(/createOscillator|createBuffer\(|createPeriodicWave|OscillatorNode|getChannelData\([^)]*\)\s*\[[^\]]*\]\s*=|bruitages\.|sons-synthese|synthetiser/);
    }
  });
});

// ------------------------------------------------------------ La banque

describe('la banque de sons', () => {
  it('ne joue rien et ne télécharge rien avant le premier geste', async () => {
    const { banque, demandes, journal } = fabriquer({ ctx: null });
    for (const n of NOMS_SONS) expect(banque.jouer(n)).toBeNull();
    await banque.precharger();
    banque.ambiance(true);
    await vider();
    expect(demandes).toEqual([]);
    expect(journal).toEqual([]);
  });

  it('joue le bon fichier pour chaque événement', async () => {
    const { banque, journal, avancer } = fabriquer();
    await banque.precharger();
    for (const n of NOMS_SONS) {
      avancer(100);
      const joue = banque.jouer(n);
      expect(CATALOGUE[n].fichiers.map(([f]) => f)).toContain(joue);
    }
    expect(journal.map((e) => e.nom)).toEqual([...NOMS_SONS]);
    expect(journal.every((e) => e.format === 'ogg')).toBe(true);
  });

  it('charge la porte et le judas d’abord, et l’ambiance seulement si on la veut', async () => {
    const { banque, demandes } = fabriquer({ differer: () => undefined });
    void banque.precharger();
    await vider();
    expect(demandes).toEqual(['/sons/trois-coups.ogg', '/sons/judas-ouvre.ogg', '/sons/judas-claque.ogg', '/sons/toucher.ogg']);
    expect(demandes.some((d) => d.includes('ambiance'))).toBe(false);
  });

  it('se tait quand un fichier ne se charge pas : rien de fabriqué à la place', async () => {
    const { banque, ctx, journal } = fabriquer({
      charger: (url) =>
        url.includes('porte-claque') ? Promise.reject(new Error('404')) : Promise.resolve(new TextEncoder().encode(url).buffer as ArrayBuffer),
    });
    await banque.precharger();
    const avant = ctx!.sources.length;
    expect(banque.jouer('porteClaque')).toBeNull();
    expect(ctx!.sources.length).toBe(avant);
    expect(journal.some((e) => e.nom === 'porteClaque')).toBe(false);
    expect(banque.etat().echecs).toContain('porte-claque');
    expect(banque.etat().format).toBe('ogg');
  });

  it('passe à l’AAC quand le navigateur ne décode pas l’Opus', async () => {
    const ctx = new FauxContexte();
    ctx.illisibles = (url) => url.endsWith('.ogg');
    const { banque, demandes } = fabriquer({ ctx });
    await banque.precharger();
    expect(banque.etat().format).toBe('m4a');
    expect(banque.jouer('sonnette')).toBe('sonnette');
    // Une fois la bascule faite, on ne redemande plus d'Opus.
    expect(demandes.filter((d) => d.endsWith('.ogg')).length).toBeLessThanOrEqual(4);
  });

  it('part directement en AAC si le navigateur l’annonce', async () => {
    const { banque, demandes } = fabriquer({ format: 'm4a' });
    await banque.precharger();
    expect(demandes.every((d) => d.endsWith('.m4a'))).toBe(true);
  });

  it('attend un fichier en route, puis le joue', async () => {
    const { banque, journal, minuteries } = fabriquer();
    expect(banque.jouer('troisCoups')).toBe('attente');
    await vider();
    minuteries.forEach((m) => m());
    expect(journal).toHaveLength(1);
    expect(journal[0]).toMatchObject({ nom: 'troisCoups', fichier: 'trois-coups' });
  });

  it('se tait si le fichier tarde trop, plutôt que de sonner à contretemps', async () => {
    let livrer: (b: ArrayBuffer) => void = () => undefined;
    const { banque, minuteries, journal } = fabriquer({
      charger: () => new Promise((r) => (livrer = r)),
    });
    expect(banque.jouer('troisCoups')).toBe('attente');
    minuteries.forEach((m) => m());
    livrer(new TextEncoder().encode('/sons/trois-coups.ogg').buffer as ArrayBuffer);
    await vider();
    expect(journal).toEqual([]);
    expect(ATTENTE_MAX_MS).toBeLessThanOrEqual(300);
  });

  it('bruitages coupés : silence, sauf l’essai de l’arrière-boutique ; le son coupé gagne toujours', async () => {
    let effets = false;
    let volume = 0.35;
    const { banque, avancer } = fabriquer({ effets: () => effets, volume: () => volume });
    await banque.precharger();
    expect(banque.jouer('sonnette')).toBeNull();
    expect(banque.jouer('toucher')).toBeNull();
    avancer(100);
    expect(banque.jouer('sonnette', true)).toBe('sonnette');
    volume = 0;
    avancer(100);
    expect(banque.jouer('sonnette', true)).toBeNull();
    volume = 0.35;
    effets = true;
    avancer(100);
    expect(banque.jouer('sonnette')).toBe('sonnette');
  });

  it('l’essai attend son fichier, même au-delà du délai ordinaire', async () => {
    let livrer: (b: ArrayBuffer) => void = () => undefined;
    const { banque, minuteries, journal } = fabriquer({ charger: () => new Promise((r) => (livrer = r)) });
    expect(banque.jouer('sonnette', true)).toBe('attente');
    expect(minuteries).toHaveLength(0);
    livrer(new TextEncoder().encode('/sons/sonnette.ogg').buffer as ArrayBuffer);
    await vider();
    expect(journal.at(-1)).toMatchObject({ nom: 'sonnette', fichier: 'sonnette' });
  });

  it('le glaçon change de prise à chaque jeton et de hauteur dans ±7 %', async () => {
    const { banque, journal, avancer } = fabriquer();
    await banque.precharger();
    for (let k = 0; k < 20; k++) {
      avancer(110);
      banque.jouer('jeton');
    }
    const prises = journal.map((e) => e.fichier);
    expect(prises).toHaveLength(20);
    for (let k = 1; k < prises.length; k++) expect(prises[k]).not.toBe(prises[k - 1]);
    const vitesses = journal.map((e) => e.vitesse);
    expect(Math.min(...vitesses)).toBeGreaterThanOrEqual(0.93);
    expect(Math.max(...vitesses)).toBeLessThanOrEqual(1.07);
    expect(new Set(vitesses).size).toBeGreaterThan(10);
  });

  it('applique le gain mesuré du fichier (le toucher, très bas)', async () => {
    const { banque, ctx, avancer } = fabriquer({ aleatoire: () => 0 });
    const gains: { value: number }[] = [];
    const creer = ctx!.createGain.bind(ctx);
    ctx!.createGain = () => {
      const g = creer();
      gains.push(g.gain);
      return g;
    };
    await banque.precharger();
    avancer(100);
    banque.jouer('toucher');
    expect(ctx!.sources.at(-1)!.buffer!.url).toBe('/sons/toucher.ogg');
    expect(gains.at(-1)!.value).toBeCloseTo(10 ** (CATALOGUE.toucher.fichiers[0]![1] / 20), 5);
    expect(gains.at(-1)!.value).toBeLessThan(0.4);
  });

  it('ne rejoue pas le même son à moins de 40 ms', async () => {
    const { banque, avancer } = fabriquer();
    await banque.precharger();
    expect(banque.jouer('poincon')).toBe('poincon');
    avancer(ANTI_RAFALE_MS - 1);
    expect(banque.jouer('poincon')).toBeNull();
    avancer(2);
    expect(banque.jouer('poincon')).toBe('poincon');
  });

  it('se tait quand le son est coupé ou que l’onglet est caché', async () => {
    let volume = 0;
    let visible = true;
    const { banque, journal, avancer } = fabriquer({ volume: () => volume, visible: () => visible });
    await banque.precharger();
    expect(banque.jouer('sonnette')).toBeNull();
    volume = 0.35;
    visible = false;
    avancer(100);
    expect(banque.jouer('sonnette')).toBeNull();
    expect(journal).toEqual([]);
  });

  it('l’ambiance tourne en boucle quand on la veut, et s’arrête', async () => {
    const { banque, ctx, demandes } = fabriquer();
    await banque.precharger();
    expect(demandes.some((d) => d.includes('ambiance'))).toBe(false);
    banque.ambiance(true);
    await vider();
    await vider();
    expect(banque.etat().ambiance).toBe(true);
    const boucle = ctx!.sources.find((s) => s.buffer?.url.includes('ambiance'))!;
    expect(boucle.loop).toBe(true);
    banque.ambiance(false);
    expect(banque.etat().ambiance).toBe(false);
    expect(boucle.arrete).not.toBeNull();
  });

  it('l’ambiance suit son propre volume, même pendant qu’elle tourne', async () => {
    let reglage = 0.5;
    const { banque, ctx } = fabriquer({ volumeAmbiance: () => reglage });
    const gains: { value: number }[] = [];
    const creer = ctx!.createGain.bind(ctx);
    ctx!.createGain = () => {
      const g = creer();
      gains.push(g.gain);
      return g;
    };
    await banque.precharger();
    banque.ambiance(true);
    await vider();
    await vider();
    const g = gains.at(-1)!;
    expect(g.value).toBeCloseTo(10 ** (AMBIANCE.gainDb / 20), 5);
    reglage = 1;
    banque.reglerAmbiance();
    expect(g.value).toBeCloseTo(2 * 10 ** (AMBIANCE.gainDb / 20), 5);
    reglage = 0;
    banque.reglerAmbiance();
    expect(g.value).toBe(0);
  });

  it('l’ambiance demandée avant le premier geste attend le chargement', async () => {
    const { banque } = fabriquer();
    banque.ambiance(true);
    expect(banque.etat().ambiance).toBe(false);
    await banque.precharger();
    expect(banque.etat().ambiance).toBe(true);
  });
});

// ------------------------------------------------------------ Le module des écrans

describe('le module des sons, côté écrans', () => {
  class ContexteNavigateur extends FauxContexte {
    destination = {};
    resume() {
      return Promise.resolve();
    }
    // Aucun son ne se fabrique : le premier oscillateur ou tampon créé fait échouer le test.
    createOscillator(): never {
      oscillateurs += 1;
      throw new Error('Un oscillateur : un son fabriqué');
    }
    createBuffer(): never {
      oscillateurs += 1;
      throw new Error('Un tampon fabriqué à la main');
    }
  }
  let oscillateurs = 0;

  let demandes: string[] = [];
  beforeEach(() => {
    vi.resetModules();
    demandes = [];
    vi.stubGlobal('AudioContext', ContexteNavigateur);
    vi.stubGlobal('fetch', (url: string) => {
      demandes.push(url);
      return Promise.resolve({ ok: true, arrayBuffer: () => Promise.resolve(new TextEncoder().encode(url).buffer) });
    });
    window.__undertomSons = [];
    vi.spyOn(HTMLMediaElement.prototype, 'canPlayType').mockReturnValue('probably');
  });
  afterEach(() => {
    expect(oscillateurs).toBe(0);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    delete window.__undertomSons;
  });

  it('reste muet et ne télécharge rien tant qu’aucun geste n’a ouvert le son', async () => {
    const sons = await import('../lib/sons.js');
    const desarmer = sons.armerSons();
    for (const n of NOMS_SONS) expect(() => sons.jouer(n)).not.toThrow();
    await vider();
    expect(demandes).toEqual([]);
    expect(window.__undertomSons).toEqual([]);
    expect(sons.journalSons.at(-1)).toBe('toucher');
    desarmer();
  });

  it('le premier geste ouvre le contexte et lance le chargement, puis chaque son trouve son fichier', async () => {
    const sons = await import('../lib/sons.js');
    const desarmer = sons.armerSons();
    window.dispatchEvent(new Event('pointerdown'));
    await vi.waitFor(() => expect(demandes.length).toBeGreaterThanOrEqual(19));
    expect(demandes[0]).toBe('/sons/trois-coups.ogg');
    await vider();
    sons.jouer('porteClaque');
    expect(window.__undertomSons!.at(-1)).toMatchObject({ nom: 'porteClaque', fichier: 'porte-claque' });
    desarmer();
  });

  it('choisit l’AAC d’emblée sur un navigateur qui ne lit pas l’Opus', async () => {
    vi.spyOn(HTMLMediaElement.prototype, 'canPlayType').mockReturnValue('');
    const sons = await import('../lib/sons.js');
    expect(sons.formatDuNavigateur()).toBe('m4a');
    const desarmer = sons.armerSons();
    window.dispatchEvent(new Event('pointerdown'));
    await vi.waitFor(() => expect(demandes.length).toBeGreaterThanOrEqual(19));
    expect(demandes.every((d) => d.endsWith('.m4a'))).toBe(true);
    desarmer();
  });

  it('un bouton touché fait « toc », sauf si l’écran a déjà joué son son', async () => {
    const sons = await import('../lib/sons.js');
    const desarmer = sons.armerSons();
    window.dispatchEvent(new Event('pointerdown'));
    await vi.waitFor(() => expect(demandes.length).toBeGreaterThanOrEqual(19));
    await vider();
    const bouton = document.createElement('button');
    document.body.append(bouton);
    bouton.click();
    expect(window.__undertomSons!.at(-1)).toMatchObject({ nom: 'toucher', fichier: 'toucher' });
    const avant = window.__undertomSons!.length;
    bouton.addEventListener('click', () => sons.jouer('troisCoups'));
    await new Promise((r) => setTimeout(r, 60));
    bouton.click();
    expect(window.__undertomSons!.slice(avant).map((e) => e.nom)).toEqual(['troisCoups']);
    bouton.remove();
    desarmer();
  });

  it('prefers-reduced-motion ne coupe pas le son', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: q.includes('reduce'),
      media: q,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }));
    const sons = await import('../lib/sons.js');
    const desarmer = sons.armerSons();
    window.dispatchEvent(new Event('keydown'));
    await vi.waitFor(() => expect(demandes.length).toBeGreaterThanOrEqual(19));
    await vider();
    sons.jouer('cuivresTaupe');
    expect(window.__undertomSons!.at(-1)).toMatchObject({ nom: 'cuivresTaupe', fichier: 'taupe' });
    desarmer();
  });
});
