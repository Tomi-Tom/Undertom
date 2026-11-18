/**
 * Les sons d'Undertom, en un seul endroit : un nom par événement du jeu.
 *
 * Les écrans n'appellent que `jouer('porteClaque')` et ne savent pas d'où
 * vient le son. Aujourd'hui tout est synthétisé en Web Audio (aucun fichier,
 * aucune requête) ; demain, `brancherFichier('porteClaque', '/sons/porte.opus')`
 * remplacera la synthèse par un vrai enregistrement sans toucher aux écrans.
 *
 * Le contexte et le bus sont ceux de `@tombp/arcade` : même volume que le
 * reste de la collection, et rien ne s'ouvre avant un geste (c'est le bouton
 * de son du cadre commun qui amorce le contexte au premier contact).
 */

import { bus, contexte, lireVolume } from '@tombp/arcade';

export const NOMS_SONS = [
  'troisCoups',
  'judasCoulisse',
  'judasClac',
  'poincon',
  'grincement',
  'porteClaque',
  'retournement',
  'cuivresTaupe',
  'notesCivil',
  'souffleArdoise',
  'victoire',
  'tromboneRate',
  'jeton',
  'ticTac',
  'sonnette',
] as const;

export type NomSon = (typeof NOMS_SONS)[number];

interface Moteur {
  ctx: AudioContext;
  sortie: AudioNode;
  bruit: AudioBuffer;
}

let bruitMemo: { ctx: AudioContext; buffer: AudioBuffer } | null = null;

function moteur(): Moteur | null {
  const ctx = contexte();
  const sortie = bus();
  if (!ctx || !sortie) return null;
  if (lireVolume() <= 0) return null;
  if (!bruitMemo || bruitMemo.ctx !== ctx) {
    const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2), ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    bruitMemo = { ctx, buffer: b };
  }
  return { ctx, sortie, bruit: bruitMemo.buffer };
}

/** Une enveloppe percussive : attaque, puis extinction exponentielle. */
function enveloppe(g: GainNode, t: number, attaque: number, duree: number, pic: number): void {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(pic, t + attaque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
}

interface OptSouffle {
  t?: number;
  type?: BiquadFilterType;
  f?: number;
  f2?: number;
  q?: number;
  dur: number;
  g?: number;
  a?: number;
}

function souffle(m: Moteur, o: OptSouffle): void {
  const t = m.ctx.currentTime + (o.t ?? 0);
  const s = m.ctx.createBufferSource();
  s.buffer = m.bruit;
  const f = m.ctx.createBiquadFilter();
  f.type = o.type ?? 'bandpass';
  f.frequency.setValueAtTime(o.f ?? 1000, t);
  f.Q.value = o.q ?? 1;
  if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
  const g = m.ctx.createGain();
  enveloppe(g, t, o.a ?? 0.003, o.dur, o.g ?? 0.3);
  s.connect(f);
  f.connect(g);
  g.connect(m.sortie);
  s.start(t, Math.random());
  s.stop(t + o.dur + 0.05);
}

interface OptNote {
  t?: number;
  f: number;
  f2?: number;
  dur: number;
  type?: OscillatorType;
  g?: number;
  a?: number;
  lp?: number;
  lp2?: number;
}

function note(m: Moteur, o: OptNote): void {
  const t = m.ctx.currentTime + (o.t ?? 0);
  const os = m.ctx.createOscillator();
  os.type = o.type ?? 'sine';
  os.frequency.setValueAtTime(o.f, t);
  if (o.f2) os.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
  const g = m.ctx.createGain();
  enveloppe(g, t, o.a ?? 0.005, o.dur, o.g ?? 0.2);
  let n: AudioNode = os;
  if (o.lp) {
    const f = m.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(o.lp, t);
    if (o.lp2) f.frequency.exponentialRampToValueAtTime(o.lp2, t + o.dur * 0.6);
    os.connect(f);
    n = f;
  }
  n.connect(g);
  g.connect(m.sortie);
  os.start(t);
  os.stop(t + o.dur + 0.05);
}

/** La synthèse de chaque événement. Les gains visent le bus du cadre (plafonné). */
export const SYNTHESES: Record<NomSon, (m: Moteur) => void> = {
  // Trois coups secs au bois laqué : une basse qui tombe, un claquement.
  troisCoups(m) {
    for (let k = 0; k < 3; k++) {
      const t = k * 0.24;
      note(m, { t, f: 110, f2: 55, dur: 0.16, g: 0.9 });
      souffle(m, { t, f: 900, q: 1.4, dur: 0.06, g: 0.6 });
    }
  },
  judasCoulisse(m) {
    souffle(m, { f: 1900, f2: 650, q: 2, dur: 0.2, g: 0.28 });
    note(m, { f: 230, dur: 0.08, type: 'triangle', g: 0.06 });
  },
  judasClac(m) {
    souffle(m, { type: 'highpass', f: 3000, dur: 0.035, g: 0.5 });
    note(m, { f: 190, f2: 90, dur: 0.08, g: 0.55 });
  },
  // Le poinçon de laiton : un claquement métallique bref et un tintement.
  poincon(m) {
    souffle(m, { f: 4200, q: 3, dur: 0.025, g: 0.5 });
    note(m, { t: 0.01, f: 1300, dur: 0.035, type: 'square', g: 0.04 });
    note(m, { t: 0.012, f: 3150, dur: 0.18, type: 'sine', g: 0.035 });
  },
  grincement(m) {
    note(m, { f: 85, f2: 150, dur: 0.55, type: 'sawtooth', lp: 500, g: 0.05 });
    souffle(m, { f: 300, q: 4, dur: 0.5, g: 0.05 });
  },
  porteClaque(m) {
    note(m, { f: 72, f2: 36, dur: 0.7, g: 1 });
    souffle(m, { type: 'lowpass', f: 600, dur: 0.55, g: 0.9 });
    souffle(m, { t: 0.03, f: 2600, q: 3, dur: 0.16, g: 0.3 });
  },
  retournement(m) {
    souffle(m, { f: 2500, f2: 5200, q: 1.5, dur: 0.14, g: 0.16 });
  },
  // L'accord de cuivres et la cymbale : réservé à la taupe démasquée.
  cuivresTaupe(m) {
    note(m, { f: 58, f2: 46, dur: 0.6, g: 0.8 });
    [233.08, 293.66, 349.23, 415.3, 523.25].forEach((f, i) =>
      note(m, { t: 0.02 * i, f, dur: 1.6, type: 'sawtooth', lp: 700, lp2: 3200, a: 0.025, g: 0.075 }),
    );
    souffle(m, { type: 'highpass', f: 6500, dur: 2, g: 0.28, a: 0.005 });
    [523.25, 622.25, 698.46, 932.33].forEach((f, i) =>
      note(m, { t: 0.9 + i * 0.09, f, dur: 0.5, type: 'triangle', g: 0.07 }),
    );
  },
  notesCivil(m) {
    note(m, { f: 392, dur: 0.9, type: 'triangle', g: 0.16 });
    note(m, { t: 0.38, f: 311.13, dur: 1.3, type: 'triangle', g: 0.16 });
    note(m, { t: 0.38, f: 155.56, dur: 1.4, g: 0.1 });
  },
  souffleArdoise(m) {
    note(m, { f: 660, f2: 420, dur: 0.7, g: 0.08 });
    souffle(m, { f: 1200, q: 0.7, dur: 0.9, g: 0.08, a: 0.2 });
  },
  victoire(m) {
    [261.6, 329.6, 392, 493.9, 587.3, 784].forEach((f, i) =>
      note(m, { t: i * 0.09, f, dur: 0.9, type: 'triangle', g: 0.1 }),
    );
    [196, 246.9, 293.7, 370].forEach((f) =>
      note(m, { t: 0.6, f, dur: 1.6, type: 'sawtooth', lp: 900, lp2: 2400, g: 0.05 }),
    );
  },
  tromboneRate(m) {
    note(m, { f: 233, f2: 207, dur: 0.45, type: 'sawtooth', lp: 1200, lp2: 500, g: 0.12 });
    note(m, { t: 0.45, f: 207, f2: 155, dur: 0.9, type: 'sawtooth', lp: 1100, lp2: 300, g: 0.12 });
  },
  jeton(m) {
    note(m, { f: 2200, f2: 1800, dur: 0.08, type: 'triangle', g: 0.08 });
    note(m, { t: 0.07, f: 2600, dur: 0.12, type: 'triangle', g: 0.05 });
    souffle(m, { t: 0.1, type: 'lowpass', f: 900, dur: 0.12, g: 0.12 });
  },
  ticTac(m) {
    note(m, { f: 1800, dur: 0.03, type: 'square', g: 0.03 });
  },
  sonnette(m) {
    note(m, { f: 1318.5, dur: 1.3, g: 0.2 });
    note(m, { f: 2637, dur: 0.6, g: 0.05 });
  },
};

/** Les vrais enregistrements, une fois branchés et décodés. */
const fichiers = new Map<NomSon, AudioBuffer>();
const adresses = new Map<NomSon, string>();

/**
 * Remplace la synthèse d'un événement par un fichier. Le décodage attend que
 * le contexte existe (premier geste) ; d'ici là, la synthèse joue.
 */
export function brancherFichier(nom: NomSon, url: string): void {
  adresses.set(nom, url);
  fichiers.delete(nom);
}

function chargerSiBesoin(m: Moteur, nom: NomSon): void {
  const url = adresses.get(nom);
  if (!url || fichiers.has(nom)) return;
  adresses.delete(nom);
  void fetch(url)
    .then((r) => r.arrayBuffer())
    .then((a) => m.ctx.decodeAudioData(a))
    .then((b) => fichiers.set(nom, b))
    .catch(() => adresses.set(nom, url));
}

/** Pour les tests : le dernier son demandé. */
export const journalSons: NomSon[] = [];

/** Joue l'événement. Silencieux tant qu'aucun geste n'a ouvert le son. */
export function jouer(nom: NomSon): void {
  journalSons.push(nom);
  if (journalSons.length > 50) journalSons.shift();
  const m = moteur();
  if (!m) return;
  try {
    chargerSiBesoin(m, nom);
    const b = fichiers.get(nom);
    if (b) {
      const s = m.ctx.createBufferSource();
      s.buffer = b;
      s.connect(m.sortie);
      s.start();
      return;
    }
    SYNTHESES[nom](m);
  } catch {
    // Un son qui échoue ne doit jamais casser la partie.
  }
}
