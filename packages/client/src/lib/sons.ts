/**
 * Les sons d'Undertom, en un seul endroit : un nom par événement du jeu.
 *
 * Les écrans n'appellent que `jouer('porteClaque')` et ne savent pas d'où
 * vient le son. Ce sont de vrais enregistrements (Freesound, tout en CC0,
 * voir `public/sons/LICENCES.md`), choisis par Tom à l'oreille. **Aucun son
 * fabriqué** : ni synthèse, ni oscillateur, ni repli généré ; un fichier qui
 * ne se charge pas, c'est un silence.
 *
 * Le contexte et le bus sont ceux de `@tombp/arcade` : même volume et même
 * bouton de son que le reste de la collection, un seul `AudioContext`, et rien
 * ne s'ouvre ni ne se télécharge avant un geste. `prefers-reduced-motion`
 * raccourcit les animations, pas le son.
 *
 * - `sons-catalogue.ts` : quels fichiers, à quel niveau ;
 * - `sons-banque.ts` : comment on les charge et les joue ;
 * - `preferences.ts` : bruitages, ambiance et vibrations, réglés à
 *   l'arrière-boutique ;
 * - `ambiance.ts` : la boucle du bar, à allumer.
 */

import { bus, contexte, deverrouiller, lireVolume } from '@tombp/arcade';

import { lirePreferences, peutVibrer } from './preferences.js';
import { creerBanque, type Banque, type EntreeJournal, type Format } from './sons-banque.js';
import type { NomSon } from './sons-catalogue.js';

export { NOMS_SONS, type NomSon } from './sons-catalogue.js';

declare global {
  interface Window {
    /** Journal des sons joués, rempli seulement s'il existe (vérification Playwright). */
    __undertomSons?: (EntreeJournal & { horodatage: number })[];
  }
}

function baseDesSons(): string {
  const base = (import.meta.env?.BASE_URL as string | undefined) ?? '/';
  return `${base.endsWith('/') ? base : `${base}/`}sons/`;
}

/** Opus si le navigateur le dit, AAC sinon (Safari avant 18.4). */
export function formatDuNavigateur(): Format {
  try {
    const oui = document.createElement('audio').canPlayType('audio/ogg; codecs="opus"');
    return oui === '' ? 'm4a' : 'ogg';
  } catch {
    return 'ogg';
  }
}

let banque: Banque | null = null;

function laBanque(): Banque {
  banque ??= creerBanque({
    contexte,
    sortie: bus,
    charger: async (url) => {
      const reponse = await fetch(url);
      if (!reponse.ok) throw new Error(`${url} : ${String(reponse.status)}`);
      return reponse.arrayBuffer();
    },
    base: baseDesSons(),
    format: formatDuNavigateur(),
    maintenant: () => performance.now(),
    aleatoire: Math.random,
    differer: (travail) => {
      const ric = (globalThis as { requestIdleCallback?: (f: () => void, o?: object) => void })
        .requestIdleCallback;
      if (ric) ric(travail, { timeout: 1500 });
      else setTimeout(travail, 200);
    },
    minuterie: (ms, rappel) => void setTimeout(rappel, ms),
    volume: lireVolume,
    visible: () => typeof document === 'undefined' || !document.hidden,
    effets: () => lirePreferences().effets,
    volumeAmbiance: () => lirePreferences().volumeAmbiance,
    journal: (entree) => {
      if (typeof window !== 'undefined' && window.__undertomSons) {
        window.__undertomSons.push({ ...entree, horodatage: performance.now() });
      }
    },
  });
  return banque;
}

/** Pour les tests : le dernier son demandé. */
export const journalSons: NomSon[] = [];

/**
 * Les grands moments font aussi vibrer le téléphone (s'il sait le faire et
 * qu'on ne l'a pas coupé à l'arrière-boutique). Courts : on le tient en main.
 */
export const VIBRATIONS: Partial<Record<NomSon, number | number[]>> = {
  porteClaque: 40,
  cuivresTaupe: [70, 50, 140],
  ardoiseTrouve: [60, 40, 60, 40, 160],
  sonnette: [30, 70, 30],
};

function vibrer(nom: NomSon): void {
  const motif = VIBRATIONS[nom];
  if (motif === undefined || !lirePreferences().vibrations || !peutVibrer()) return;
  try {
    navigator.vibrate(motif);
  } catch {
    // Pas de vibration : tant pis.
  }
}

/** Joue l'événement. Silencieux tant qu'aucun geste n'a ouvert le son. */
export function jouer(nom: NomSon): void {
  journalSons.push(nom);
  if (journalSons.length > 50) journalSons.shift();
  vibrer(nom);
  try {
    laBanque().jouer(nom);
  } catch {
    // Un son qui échoue ne doit jamais casser la partie.
  }
}

/**
 * Le bouton « écouter » de l'arrière-boutique : ouvre le son si besoin (on
 * est dans un geste), puis joue un bruitage, même bruitages coupés — mais
 * pas son coupé : c'est le volume qu'on vient essayer.
 */
export function jouerEssai(nom: NomSon = 'sonnette'): void {
  eveillerSons();
  try {
    laBanque().jouer(nom, true);
  } catch {
    // Rien.
  }
}

/** Le volume de l'ambiance a changé (arrière-boutique). */
export function reglerVolumeAmbiance(): void {
  try {
    laBanque().reglerAmbiance();
  } catch {
    // Rien.
  }
}

/** Allume ou éteint l'ambiance du bar (elle attend son fichier s'il le faut). */
export function ambiance(active: boolean): void {
  laBanque().ambiance(active);
}

/**
 * Au premier geste : ouvre le contexte partagé de l'arcade (dans le
 * gestionnaire même, sans rien d'asynchrone avant — iOS l'exige) et lance le
 * chargement. `deverrouiller` ne crée le contexte qu'une fois : le bouton de
 * son et nous parlons au même.
 */
export function eveillerSons(): void {
  if (!deverrouiller()) return;
  void laBanque().precharger();
}

/** Ce qui se touche et fait quelque chose. */
const TOUCHABLE = 'button, a[href], [role="button"], label, summary';

/** Le toucher se tait si un autre son vient de partir pour le même geste. */
const TOUCHER_DISCRET_MS = 120;

const GESTES = ['pointerdown', 'keydown', 'touchend'] as const;

/**
 * Arme les sons : le premier geste ouvre le contexte et lance le chargement
 * (l'accueil ne coûte aucun octet audio avant), et chaque appui sur un bouton
 * fait un petit « toc », très bas, sauf si l'écran a déjà joué son propre son.
 * Rend de quoi tout désarmer.
 */
export function armerSons(cible: Window = window): () => void {
  const retirerGeste = (): void => {
    for (const type of GESTES) cible.removeEventListener(type, surGeste, true);
  };
  function surGeste(): void {
    retirerGeste();
    eveillerSons();
  }
  // En bulle, sur le document : les gestionnaires de React (posés sur la
  // racine) sont déjà passés, et l'on sait si l'écran a joué un son.
  function surClic(e: Event): void {
    const el = e.target instanceof Element ? e.target.closest(TOUCHABLE) : null;
    if (!el || (el as HTMLButtonElement).disabled) return;
    const b = laBanque();
    if (performance.now() - b.dernierSonA() < TOUCHER_DISCRET_MS) return;
    jouer('toucher');
  }
  for (const type of GESTES) cible.addEventListener(type, surGeste, true);
  cible.document.addEventListener('click', surClic);
  return () => {
    retirerGeste();
    cible.document.removeEventListener('click', surClic);
  };
}

/** Pour les tests : repart d'une banque neuve. */
export function oublierBanque(): void {
  banque = null;
}
