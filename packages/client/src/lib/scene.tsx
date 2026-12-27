/**
 * La scène : deux plateaux logiques, mis à l'échelle de l'écran.
 *
 *  - **paysage** 1920 × 1080 (l'ordinateur, la télévision) ;
 *  - **portrait** 390 × 844 (le téléphone qu'on se passe autour de la table).
 *
 * Chaque écran est composé une fois pour chaque plateau, au pixel, puis réduit
 * ou agrandi d'un bloc. C'est ce qui garde la porte, le comptoir et la
 * banquette exactement composés à toutes les tailles, sans défilement.
 *
 * Un vrai téléphone tenu en main échappe à la réduction : ses écrans (dossier
 * `poche`) se composent dans ses propres pixels, à l'échelle 1. Une tablette
 * montre les mêmes, agrandis, sur toute sa surface.
 *
 * On y range aussi l'éclairage (les trois paliers) et le mouvement réduit.
 */

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { agrandissement, useEcranPoche, usePoche } from '../poche/telephone.js';
import { lirePalier, type Palier } from './memoire.js';
import { usePreferences } from './preferences.js';

export type Mode = 'pay' | 'por';

export interface Scene {
  mode: Mode;
  /** Largeur et hauteur logiques du plateau. */
  W: number;
  H: number;
  /** Échelle appliquée au plateau. */
  k: number;
  palier: Palier;
  reduit: boolean;
  /** Un téléphone (ou une tablette) tenu en main : écrans du dossier `poche`. */
  poche: boolean;
  /** Le téléphone est couché. */
  couche: boolean;
  /** Son clavier est ouvert : il ne reste que la moitié de l'écran. */
  clavier: boolean;
}

export const SceneContexte = createContext<Scene>({
  mode: 'pay',
  W: 1920,
  H: 1080,
  k: 1,
  palier: 'equi',
  reduit: false,
  poche: false,
  couche: false,
  clavier: false,
});

export function useScene(): Scene {
  return useContext(SceneContexte);
}

/** Le plateau qui convient à la fenêtre. Un téléphone reste en portrait, clavier ouvert compris. */
export function modePour(largeur: number, hauteur: number): Mode {
  if (largeur < 700) return 'por';
  return largeur / hauteur < 0.8 ? 'por' : 'pay';
}

function parametre(nom: string): string | null {
  try {
    return new URLSearchParams(window.location.search).get(nom);
  } catch {
    return null;
  }
}

/** L'éclairage de départ : le choix mémorisé, l'adresse, sinon une estimation prudente. */
export function palierInitial(): Palier {
  const q = parametre('palier');
  if (q === 'eco' || q === 'economie') return 'eco';
  if (q === 'equi' || q === 'equilibre') return 'equi';
  if (q === 'splen' || q === 'splendide') return 'splen';
  const m = lirePalier();
  if (m) return m;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return 'eco';
  if ((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 3) return 'eco';
  return 'equi';
}

/**
 * Mouvement réduit : ce que l'appareil demande (`prefers-reduced-motion`),
 * l'adresse (`?mouvement=reduit`), ou « toujours » réglé à l'arrière-boutique.
 */
export function useMouvementReduit(): boolean {
  const [prefs] = usePreferences();
  const systeme = useMouvementSysteme();
  return systeme || prefs.mouvement === 'toujours';
}

function useMouvementSysteme(): boolean {
  const force = parametre('mouvement') === 'reduit';
  const [reduit, setReduit] = useState(() => {
    try {
      return force || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return force;
    }
  });
  useEffect(() => {
    if (force) return;
    let mq: MediaQueryList;
    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch {
      return;
    }
    const surChange = () => setReduit(mq.matches);
    mq.addEventListener?.('change', surChange);
    return () => mq.removeEventListener?.('change', surChange);
  }, [force]);
  return reduit;
}

/** Comment poser la scène dans la fenêtre. Au téléphone, rien à faire : elle est en vraie grandeur. */
export function placement({ poche, k, W, H }: Dimensions): string {
  if (poche) return k === 1 ? 'none' : `scale(${k})`;
  return `translate(${(window.innerWidth - W * k) / 2}px, ${(window.innerHeight - H * k) / 2}px) scale(${k})`;
}

export type Dimensions = Omit<Scene, 'palier' | 'reduit'>;

export function useDimensions(): Dimensions {
  const poche = usePoche();
  const ecran = useEcranPoche(poche);
  const calculer = () => {
    const w = window.innerWidth || 1920;
    const h = window.innerHeight || 1080;
    const mode = modePour(w, h);
    const W = mode === 'por' ? 390 : 1920;
    const H = mode === 'por' ? 844 : 1080;
    return { mode, W, H, k: Math.min(w / W, h / H) };
  };
  const [d, setD] = useState(calculer);
  useEffect(() => {
    const surRedim = () => setD(calculer());
    window.addEventListener('resize', surRedim);
    return () => window.removeEventListener('resize', surRedim);
  }, []);
  const { couche, clavier } = ecran;
  const k = agrandissement(ecran.W, ecran.H, couche);
  const W = ecran.W / k;
  const H = ecran.H / k;
  // La place laissée par le clavier : les styles du téléphone s'y calent.
  useEffect(() => {
    if (!poche) return;
    const html = document.documentElement;
    html.style.setProperty('--po-haut', `${ecran.visible / k}px`);
    html.style.setProperty('--po-decalage', `${ecran.decalage}px`);
    // Un centième de la largeur, dans les pixels de la scène (`vw` ignore l'agrandissement).
    html.style.setProperty('--po-vw', `${ecran.W / k / 100}px`);
  }, [poche, k, ecran.W, ecran.visible, ecran.decalage]);
  return useMemo(
    () =>
      poche
        ? { mode: 'por' as const, W, H, k, poche, couche, clavier }
        : { ...d, poche, couche: false, clavier: false },
    [poche, W, H, k, couche, clavier, d],
  );
}

/**
 * Le rythme des mises en scène. Les tests le mettent à zéro ; le mouvement
 * réduit raccourcit toutes les attentes.
 */
export const rythme = { instantane: false, reduit: false };

export function attendre(ms: number): Promise<void> {
  const duree = rythme.instantane ? 0 : rythme.reduit ? Math.min(ms, 260) : ms;
  return new Promise((r) => window.setTimeout(r, duree));
}
