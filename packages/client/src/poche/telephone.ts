/**
 * Le téléphone : quand on y est, la place qu'il laisse (clavier ouvert ou
 * non), et ce qu'il sait faire — vibrer, rester allumé, revenir en arrière.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { lirePreferences, peutVibrer } from '../lib/preferences.js';

/** Un doigt, et un écran qui se tient en main : téléphone ou tablette, debout ou couché. L'ordinateur garde sa salle. */
export const REQUETE_POCHE =
  '(pointer: coarse) and (max-width: 1400px), (pointer: coarse) and (max-height: 500px)';

/** De combien agrandir les écrans de la main sur une tablette : on la pose au milieu de la table, on la lit de loin. */
export function agrandissement(W: number, H: number, couche: boolean): number {
  return Math.max(1, couche ? Math.min(W / 844, H / 480) : Math.min(W / 480, H / 740));
}

function media(): MediaQueryList | null {
  try {
    return window.matchMedia(REQUETE_POCHE);
  } catch {
    return null;
  }
}

function abonner(prevenir: () => void): () => void {
  const m = media();
  m?.addEventListener?.('change', prevenir);
  return () => m?.removeEventListener?.('change', prevenir);
}

export function usePoche(): boolean {
  return useSyncExternalStore(
    abonner,
    () => media()?.matches === true,
    () => false,
  );
}

/** Une petite secousse, si le téléphone sait et si l'arrière-boutique le veut. Jamais seule à dire quelque chose. */
export function vibrer(motif: number | number[]): void {
  if (!peutVibrer() || !lirePreferences().vibrations) return;
  try {
    // Avant le premier toucher, le navigateur refuse, et le dit dans sa console.
    if (navigator.userActivation?.hasBeenActive === false) return;
    navigator.vibrate(motif);
  } catch {
    // Pas de vibration : tant pis.
  }
}

/** L'écran ne s'éteint pas pendant la manche. Un refus se tait. */
export function useEcranAllume(actif: boolean): void {
  useEffect(() => {
    if (!actif || !('wakeLock' in navigator)) return;
    let verrou: WakeLockSentinel | null = null;
    let fini = false;
    const demander = () => {
      if (document.visibilityState !== 'visible') return;
      navigator.wakeLock
        .request('screen')
        .then((v) => {
          if (fini) void v.release().catch(() => undefined);
          else verrou = v;
        })
        .catch(() => undefined);
    };
    demander();
    document.addEventListener('visibilitychange', demander);
    return () => {
      fini = true;
      document.removeEventListener('visibilitychange', demander);
      void verrou?.release().catch(() => undefined);
    };
  }, [actif]);
}

export interface EcranPoche {
  /** La page entière, clavier fermé. */
  W: number;
  H: number;
  /** Ce qui se voit vraiment, clavier déduit, et de combien la page a glissé. */
  visible: number;
  decalage: number;
  couche: boolean;
  clavier: boolean;
}

/** Au-dessous de ce rétrécissement, c'est la barre d'adresse ; au-delà, le clavier. */
const CLAVIER_MIN = 110;

const ecrit = (): boolean => {
  const el = document.activeElement;
  return el instanceof HTMLInputElement && el.type !== 'range';
};

/**
 * La place réelle. Certains téléphones rétrécissent la page quand le clavier
 * s'ouvre, d'autres le posent par-dessus : dans les deux cas on compose dans
 * ce qui reste visible, et l'orientation ne se juge jamais clavier ouvert.
 */
export function useEcranPoche(actif: boolean): EcranPoche {
  const plusHaut = useRef({ W: 0, H: 0 });
  const mesurer = useCallback((): EcranPoche => {
    const W = window.innerWidth || 390;
    const vv = window.visualViewport;
    const zoom = (vv?.scale ?? 1) > 1.02;
    const page = window.innerHeight || 844;
    const visible = vv && !zoom ? Math.round(vv.height) : page;
    if (plusHaut.current.W !== W || !ecrit()) plusHaut.current = { W, H: page };
    const H = Math.max(plusHaut.current.H, page);
    plusHaut.current.H = H;
    return {
      W,
      H,
      visible,
      decalage: vv && !zoom ? Math.round(vv.offsetTop) : 0,
      // Une page aplatie par le clavier n'est pas un téléphone couché.
      couche: W > H && W >= 480,
      clavier: ecrit() && H - visible > CLAVIER_MIN,
    };
  }, []);
  const [ecran, setEcran] = useState(mesurer);
  useEffect(() => {
    if (!actif) return;
    const relire = () =>
      setEcran((avant) => {
        const apres = mesurer();
        return (Object.keys(apres) as (keyof EcranPoche)[]).every((k) => avant[k] === apres[k]) ? avant : apres;
      });
    relire();
    const vv = window.visualViewport;
    window.addEventListener('resize', relire);
    vv?.addEventListener('resize', relire);
    vv?.addEventListener('scroll', relire);
    document.addEventListener('focusin', relire);
    document.addEventListener('focusout', relire);
    return () => {
      window.removeEventListener('resize', relire);
      vv?.removeEventListener('resize', relire);
      vv?.removeEventListener('scroll', relire);
      document.removeEventListener('focusin', relire);
      document.removeEventListener('focusout', relire);
    };
  }, [actif, mesurer]);
  return ecran;
}
