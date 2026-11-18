/**
 * Les sons d'Undertom, en un seul endroit : un nom par événement du jeu.
 *
 * Les écrans n'appellent que `jouer('porteClaque')` et ne savent pas d'où
 * vient le son. Ce sont de vrais enregistrements (Kenney et Freesound, tout en
 * CC0, voir `public/sons/LICENCES.md`), choisis par Tom à l'oreille ; la
 * synthèse d'avant reste en repli si un fichier ne se charge pas.
 *
 * Le contexte et le bus sont ceux de `@tombp/arcade` : même volume et même
 * bouton de son que le reste de la collection, un seul `AudioContext`, et rien
 * ne s'ouvre ni ne se télécharge avant un geste. `prefers-reduced-motion`
 * raccourcit les animations, pas le son.
 *
 * - `sons-catalogue.ts` : quels fichiers, à quel niveau ;
 * - `sons-banque.ts` : comment on les charge et les joue ;
 * - `sons-synthese.ts` : le repli ;
 * - `ambiance.ts` : la boucle du bar, à allumer.
 */

import { bus, contexte, deverrouiller, lireVolume } from '@tombp/arcade';

import { creerBanque, type Banque, type EntreeJournal, type Format } from './sons-banque.js';
import { synthetiser } from './sons-synthese.js';
import type { NomSon } from './sons-catalogue.js';

export { NOMS_SONS, type NomSon } from './sons-catalogue.js';
export { SYNTHESES } from './sons-synthese.js';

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
    synthese: synthetiser,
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

/** Joue l'événement. Silencieux tant qu'aucun geste n'a ouvert le son. */
export function jouer(nom: NomSon): void {
  journalSons.push(nom);
  if (journalSons.length > 50) journalSons.shift();
  try {
    laBanque().jouer(nom);
  } catch {
    // Un son qui échoue ne doit jamais casser la partie.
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
