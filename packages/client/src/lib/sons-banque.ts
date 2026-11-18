/**
 * La banque de sons : charger les fichiers, les décoder, les jouer.
 *
 * Reprise de Lutom et Belotom (`audio/banque.ts`, branche `sons`). Tout passe
 * par le contexte et le bus de `@tombp/arcade` : le bouton de son et le volume
 * partagé de la collection s'appliquent sans rien faire ici, et l'onglet
 * n'ouvre qu'un seul `AudioContext`. La banque est une fabrique dont on
 * injecte les dépendances (contexte, chargement, horloge, hasard, réglages) :
 * c'est ce qui permet de la tester avec un faux contexte, sans navigateur.
 *
 * Les règles, dans l'ordre :
 *
 * 1. **Rien avant le premier geste.** Tant que personne n'a touché l'écran,
 *    il n'y a pas de contexte : ni son, ni requête. `precharger()` part au
 *    premier appui ; la porte et le judas passent d'abord, le reste suit en
 *    tâche de fond, l'ambiance seulement si on l'a allumée.
 * 2. **Opus d'abord, AAC sinon.** Le navigateur annonce ce qu'il lit ; si un
 *    `.ogg` ne se décode pas quand même (Safari avant 18.4), la banque bascule
 *    une fois pour toutes sur les `.m4a`.
 * 3. **Un fichier qui manque fait un silence.** Rien n'est fabriqué à sa
 *    place : Undertom ne joue que de vrais enregistrements. Un fichier encore
 *    en route est attendu un court instant ; s'il arrive trop tard, on se tait
 *    plutôt que de sonner à contretemps.
 * 4. **Jamais deux fois de suite la même prise**, hauteur légèrement variée,
 *    volume −2…0 dB : le glaçon tombe vingt fois par vote secret.
 * 5. **Anti-rafale** : un même événement ne rejoue pas à moins de 40 ms.
 * 6. **Onglet caché, son coupé** : rien ne sonne ni ne s'accumule derrière.
 * 7. **Les bruitages se coupent à part** (arrière-boutique) ; l'ambiance a son
 *    propre réglage, et son propre volume, ajustable pendant qu'elle tourne.
 */

import { AMBIANCE, CATALOGUE, NOMS_SONS, PRIORITAIRES, type NomSon } from './sons-catalogue.js';

export type Format = 'ogg' | 'm4a';

export interface Dependances {
  /** Le contexte audio s'il est ouvert, sans l'ouvrir. */
  contexte: () => AudioContext | null;
  /** Le nœud où brancher les sons (le bus de volume de l'arcade). */
  sortie: () => AudioNode | null;
  /** Récupère les octets d'un fichier ; jette si le fichier n'arrive pas. */
  charger: (url: string) => Promise<ArrayBuffer>;
  /** Le dossier des sons, avec sa barre finale. */
  base: string;
  /** Le format qu'on essaie d'abord (celui que le navigateur dit lire). */
  format: Format;
  /** Horloge en millisecondes. */
  maintenant: () => number;
  /** Un nombre dans [0, 1). */
  aleatoire: () => number;
  /** Repousse un travail de fond à un moment calme. */
  differer: (travail: () => void) => void;
  /** Lance `rappel` après `ms` millisecondes. */
  minuterie: (ms: number, rappel: () => void) => void;
  /** Le volume de la collection (0 = coupé). */
  volume: () => number;
  /** L'onglet est-il à l'écran ? */
  visible: () => boolean;
  /** Les bruitages sont-ils permis (réglage de l'appareil) ? Absent : oui. */
  effets?: () => boolean;
  /** Le volume propre de l'ambiance, de 0 à 1 (0,5 : niveau mesuré du pack). Absent : 0,5. */
  volumeAmbiance?: () => number;
  /** Prévenu à chaque son joué (journal de vérification). */
  journal?: (entree: EntreeJournal) => void;
}

export interface EntreeJournal {
  nom: NomSon | 'ambiance';
  /** Le fichier joué (sans extension). */
  fichier: string;
  format: Format | null;
  /** Instant de la demande, en millisecondes (horloge `maintenant`). */
  t: number;
  /** Attente entre la demande et le son, en millisecondes. */
  attente: number;
  vitesse: number;
}

/** Un même événement ne rejoue pas plus vite que ça. */
export const ANTI_RAFALE_MS = 40;
/** Un fichier encore en route est attendu jusque-là ; après, silence. */
export const ATTENTE_MAX_MS = 250;

/** Seuil du silence de tête qu'on saute (≈ −50 dBFS) et durée maximale examinée. */
const SEUIL_SILENCE = 0.003;
const TETE_MAX_S = 0.12;

interface Tampon {
  buffer: AudioBuffer;
  /** Silence de tête à sauter (délai d'amorce de l'AAC notamment), en secondes. */
  debut: number;
}

interface Boucle {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

const dbVersGain = (db: number): number => 10 ** (db / 20);

/** Le premier échantillon audible, pour démarrer pile sur l'attaque. */
export function silenceDeTete(buffer: AudioBuffer): number {
  const donnees = buffer.getChannelData(0);
  const fin = Math.min(donnees.length, Math.round(buffer.sampleRate * TETE_MAX_S));
  for (let i = 0; i < fin; i += 1) {
    if (Math.abs(donnees[i]!) > SEUIL_SILENCE) return Math.max(0, i / buffer.sampleRate - 0.002);
  }
  return 0;
}

function decoder(ctx: AudioContext, octets: ArrayBuffer): Promise<AudioBuffer> {
  // Les vieux Safari ne connaissent que la forme à rappels.
  return new Promise((resoudre, rejeter) => {
    const promesse = ctx.decodeAudioData(octets, resoudre, rejeter) as Promise<AudioBuffer> | undefined;
    promesse?.then?.(resoudre, rejeter);
  });
}

class FichierAbsent extends Error {}

export function creerBanque(dep: Dependances) {
  const tampons = new Map<string, Tampon>();
  const enCours = new Map<string, Promise<void>>();
  const echecs = new Set<string>();
  const dernierePrise = new Map<NomSon, string>();
  const dernierJeu = new Map<NomSon, number>();
  let format: Format = dep.format;
  let lance = false;
  let dernierSon = -Infinity;

  let boucle: Boucle | null = null;
  let ambianceVoulue = false;

  async function chargerFichier(ctx: AudioContext, nom: string): Promise<void> {
    const essayer = async (f: Format): Promise<AudioBuffer> => {
      let octets: ArrayBuffer;
      try {
        octets = await dep.charger(`${dep.base}${nom}.${f}`);
      } catch {
        throw new FichierAbsent(nom);
      }
      return decoder(ctx, octets);
    };
    let buffer: AudioBuffer;
    try {
      buffer = await essayer(format);
    } catch (erreur) {
      if (format === 'm4a') throw erreur;
      // L'Opus ne passe pas : l'AAC pour ce fichier, et pour tous les suivants
      // si c'est le décodage (et non le fichier) qui a échoué.
      buffer = await essayer('m4a');
      if (!(erreur instanceof FichierAbsent)) format = 'm4a';
    }
    tampons.set(nom, { buffer, debut: silenceDeTete(buffer) });
  }

  function chargerNoms(ctx: AudioContext, noms: readonly string[]): Promise<void> {
    return Promise.all(
      noms.map((nom) => {
        let promesse = enCours.get(nom);
        if (!promesse) {
          // Un fichier introuvable est noté ; il ne bloque pas les autres.
          promesse = chargerFichier(ctx, nom).catch(() => void echecs.add(nom));
          enCours.set(nom, promesse);
        }
        return promesse;
      }),
    ).then(() => undefined);
  }

  function chargerSon(nom: NomSon): Promise<void> {
    const ctx = dep.contexte();
    if (!ctx) return Promise.resolve();
    return chargerNoms(
      ctx,
      CATALOGUE[nom].fichiers.map(([f]) => f),
    );
  }

  /**
   * Charge tout, dans l'ordre utile. À appeler au premier geste, une fois le
   * contexte ouvert ; les appels suivants ne refont rien.
   */
  async function precharger(): Promise<void> {
    if (lance || !dep.contexte()) return;
    lance = true;
    await Promise.all(PRIORITAIRES.map(chargerSon));
    const reste = NOMS_SONS.filter((nom) => !PRIORITAIRES.includes(nom));
    await new Promise<void>((fini) =>
      dep.differer(() => {
        void Promise.all(reste.map(chargerSon)).then(() => fini());
      }),
    );
    // L'ambiance est coupée par défaut : ses 71 Ko n'arrivent que si on la veut.
    if (ambianceVoulue) await lancerAmbiance();
  }

  /** Tire une prise prête, jamais la même que la précédente quand on a le choix. */
  function choisir(nom: NomSon): string | null {
    const prets = CATALOGUE[nom].fichiers.map(([f]) => f).filter((f) => tampons.has(f));
    if (prets.length === 0) return null;
    const precedente = dernierePrise.get(nom);
    const candidats = prets.length > 1 ? prets.filter((f) => f !== precedente) : prets;
    const fichier = candidats[Math.min(candidats.length - 1, Math.floor(dep.aleatoire() * candidats.length))]!;
    dernierePrise.set(nom, fichier);
    return fichier;
  }

  function jouerFichier(ctx: AudioContext, sortie: AudioNode, nom: NomSon, fichier: string, t: number): void {
    const fiche = CATALOGUE[nom];
    const { buffer, debut } = tampons.get(fichier)!;
    const gainFichier = fiche.fichiers.find(([f]) => f === fichier)![1];
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const vitesse = fiche.hauteurPct > 0 ? 1 + ((dep.aleatoire() * 2 - 1) * fiche.hauteurPct) / 100 : 1;
    source.playbackRate.value = vitesse;
    const gain = ctx.createGain();
    gain.gain.value = dbVersGain(gainFichier - 2 * dep.aleatoire());
    source.connect(gain);
    gain.connect(sortie);
    source.start(ctx.currentTime, debut);
    dep.journal?.({ nom, fichier, format, t, attente: dep.maintenant() - t, vitesse });
  }

  /**
   * Joue un événement. Renvoie ce qui part : le nom du fichier, `attente`
   * (fichier encore en route), ou `null` (silence, y compris quand le
   * fichier manque). `essai` : le bouton « écouter » de l'arrière-boutique,
   * qui passe même bruitages coupés (mais jamais son coupé).
   */
  function jouer(nom: NomSon, essai = false): string | null {
    const ctx = dep.contexte();
    const sortie = dep.sortie();
    if (!ctx || !sortie) return null;
    if (dep.volume() <= 0 || !dep.visible()) return null;
    if (!essai && dep.effets && !dep.effets()) return null;
    const t = dep.maintenant();
    const avant = dernierJeu.get(nom);
    if (avant !== undefined && t - avant < ANTI_RAFALE_MS) return null;
    dernierJeu.set(nom, t);
    dernierSon = t;
    if (!lance) void precharger();

    const fichier = choisir(nom);
    if (fichier) {
      jouerFichier(ctx, sortie, nom, fichier, t);
      return fichier;
    }
    const prises = CATALOGUE[nom].fichiers.map(([f]) => f);
    // Introuvable dans les deux formats : silence, rien de fabriqué à la place.
    if (prises.every((f) => echecs.has(f))) return null;
    // En route : on l'attend un court instant ; trop tard, on se tait.
    let regle = false;
    void chargerSon(nom).then(() => {
      if (regle) return;
      regle = true;
      const pret = choisir(nom);
      if (pret) jouerFichier(ctx, sortie, nom, pret, t);
    });
    // L'essai, lui, attend son fichier : on l'a demandé exprès.
    if (!essai) {
      dep.minuterie(ATTENTE_MAX_MS, () => {
        regle = true;
      });
    }
    return 'attente';
  }

  /** L'instant du dernier son demandé (le toucher se tait s'il est trop proche). */
  function dernierSonA(): number {
    return dernierSon;
  }

  function demarrerBoucle(): void {
    if (boucle || !ambianceVoulue) return;
    const ctx = dep.contexte();
    const sortie = dep.sortie();
    const tampon = tampons.get(AMBIANCE.fichier);
    if (!ctx || !sortie || !tampon) return;
    const source = ctx.createBufferSource();
    source.buffer = tampon.buffer;
    source.loop = true;
    const gain = ctx.createGain();
    // Entrée en fondu : l'ambiance arrive, elle ne s'allume pas.
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(gainAmbiance(), ctx.currentTime, 0.6);
    source.connect(gain);
    gain.connect(sortie);
    source.start(ctx.currentTime);
    boucle = { source, gain };
    const t = dep.maintenant();
    dep.journal?.({ nom: 'ambiance', fichier: AMBIANCE.fichier, format, t, attente: 0, vitesse: 1 });
  }

  async function lancerAmbiance(): Promise<void> {
    const ctx = dep.contexte();
    if (!ctx) return;
    await chargerNoms(ctx, [AMBIANCE.fichier]);
    demarrerBoucle();
  }

  function arreterAmbiance(): void {
    const ctx = dep.contexte();
    if (boucle && ctx) {
      boucle.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      boucle.source.stop(ctx.currentTime + 1.5);
    }
    boucle = null;
  }

  /** Le gain de la boucle : le niveau mesuré du pack, multiplié par le réglage (0,5 = tel quel). */
  function gainAmbiance(): number {
    const v = dep.volumeAmbiance ? dep.volumeAmbiance() : 0.5;
    const r = Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.5;
    return dbVersGain(AMBIANCE.gainDb) * (r / 0.5);
  }

  /** Le volume de l'ambiance a changé : on l'applique en douceur à la boucle qui tourne. */
  function reglerAmbiance(): void {
    const ctx = dep.contexte();
    if (boucle && ctx) boucle.gain.gain.setTargetAtTime(gainAmbiance(), ctx.currentTime, 0.15);
  }

  /** Veut-on l'ambiance ? Elle démarre dès que son fichier est prêt. */
  function ambiance(active: boolean): void {
    ambianceVoulue = active;
    if (!active) {
      arreterAmbiance();
      return;
    }
    // Avant le premier geste, rien ne se charge : `precharger` s'en chargera.
    if (lance) void lancerAmbiance();
  }

  return {
    precharger,
    jouer,
    ambiance,
    reglerAmbiance,
    dernierSonA,
    /** Pour les tests et le journal. */
    etat: () => ({ format, prets: [...tampons.keys()], echecs: [...echecs], ambiance: boucle !== null, lance }),
  };
}

export type Banque = ReturnType<typeof creerBanque>;
