/**
 * Les préférences de cet appareil : ce qu'on règle à l'arrière-boutique et
 * qui ne regarde pas la table (les règles de la partie, elles, vivent dans le
 * moteur).
 *
 * Une seule clé, `undertom.preferences`, en JSON ; tout accès au stockage est
 * protégé (navigation privée, quota plein) : sans mémoire, on garde les
 * réglages pour la visite. Le volume général n'est pas ici : c'est celui de
 * la collection (`tombp.volume`, cookie partagé), le même que le bouton de
 * son en haut à droite.
 */

import { useSyncExternalStore } from 'react';

export type Mouvement = 'auto' | 'toujours';
export type TailleTexte = 'normal' | 'grand';

export interface Preferences {
  /** Les bruitages du jeu (porte, poinçon, jetons…). */
  effets: boolean;
  /** L'ambiance du bar, en boucle. Coupée par défaut, comme dans toute la collection. */
  ambiance: boolean;
  /** Son volume à elle, de 0 à 1 ; 0,5 est le niveau mesuré du pack. */
  volumeAmbiance: number;
  /** Une secousse du téléphone aux grands moments (s'il sait vibrer). */
  vibrations: boolean;
  /** Mouvements réduits : comme l'appareil le demande, ou toujours. */
  mouvement: Mouvement;
  texte: TailleTexte;
  contraste: boolean;
}

export const PREFERENCES_PAR_DEFAUT: Readonly<Preferences> = {
  effets: true,
  ambiance: false,
  volumeAmbiance: 0.5,
  vibrations: true,
  mouvement: 'auto',
  texte: 'normal',
  contraste: false,
};

export const CLE_PREFERENCES = 'undertom.preferences';
/** L'ancienne clé de l'ambiance (avant l'arrière-boutique), reprise une fois. */
const ANCIENNE_AMBIANCE = 'undertom.ambiance';

function borner(v: unknown, defaut: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : defaut;
}

/** Relit un JSON quelconque en préférences complètes ; ce qui est illisible reprend sa valeur par défaut. */
export function nettoyer(brut: unknown): Preferences {
  const d = PREFERENCES_PAR_DEFAUT;
  const o = typeof brut === 'object' && brut !== null ? (brut as Record<string, unknown>) : {};
  const oui = (v: unknown, defaut: boolean) => (typeof v === 'boolean' ? v : defaut);
  return {
    effets: oui(o.effets, d.effets),
    ambiance: oui(o.ambiance, d.ambiance),
    volumeAmbiance: borner(o.volumeAmbiance, d.volumeAmbiance),
    vibrations: oui(o.vibrations, d.vibrations),
    mouvement: o.mouvement === 'toujours' ? 'toujours' : 'auto',
    texte: o.texte === 'grand' ? 'grand' : 'normal',
    contraste: oui(o.contraste, d.contraste),
  };
}

function lireStockage(): Preferences {
  try {
    const brut = globalThis.localStorage?.getItem(CLE_PREFERENCES);
    if (brut) return nettoyer(JSON.parse(brut));
    const ancienne = globalThis.localStorage?.getItem(ANCIENNE_AMBIANCE);
    return { ...PREFERENCES_PAR_DEFAUT, ambiance: ancienne === 'oui' };
  } catch {
    return { ...PREFERENCES_PAR_DEFAUT };
  }
}

let courantes: Preferences | null = null;
const abonnes = new Set<() => void>();

/** Les préférences du moment (le même objet tant que rien ne change). */
export function lirePreferences(): Preferences {
  courantes ??= lireStockage();
  return courantes;
}

/** Change une ou plusieurs préférences, les range et prévient tout le monde. */
export function reglerPreferences(changement: Partial<Preferences>): void {
  courantes = nettoyer({ ...lirePreferences(), ...changement });
  try {
    globalThis.localStorage?.setItem(CLE_PREFERENCES, JSON.stringify(courantes));
  } catch {
    /* stockage refusé : le réglage vaut pour la visite */
  }
  for (const a of abonnes) a();
}

export function abonnerPreferences(rappel: () => void): () => void {
  abonnes.add(rappel);
  return () => abonnes.delete(rappel);
}

/** Pour les tests : oublie ce qui a été lu, on relira le stockage. */
export function oublierPreferences(): void {
  courantes = null;
}

// Un autre onglet a changé les préférences : on suit.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== CLE_PREFERENCES) return;
    courantes = null;
    for (const a of abonnes) a();
  });
}

export function usePreferences(): [Preferences, (changement: Partial<Preferences>) => void] {
  const p = useSyncExternalStore(abonnerPreferences, lirePreferences, () => PREFERENCES_PAR_DEFAUT);
  return [p, reglerPreferences];
}

/** L'appareil sait-il vibrer ? */
export function peutVibrer(): boolean {
  try {
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  } catch {
    return false;
  }
}
