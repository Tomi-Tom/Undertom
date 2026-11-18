/**
 * Ce que le navigateur garde entre deux visites : les noms du registre, la
 * partie en cours (pour reprendre après un rechargement) et l'éclairage
 * choisi. Tout accès au stockage est protégé : navigation privée, quota plein
 * ou stockage interdit ne doivent jamais empêcher de jouer.
 */

import { restaurer, serialiser, type Partie } from '@undertom/engine';

const CLE_MEMBRES = 'undertom.membres';
const CLE_PARTIE = 'undertom.partie';
const CLE_PALIER = 'undertom.palier';

function lire(cle: string): string | null {
  try {
    return window.localStorage.getItem(cle);
  } catch {
    return null;
  }
}

function ecrire(cle: string, valeur: string | null): void {
  try {
    if (valeur === null) window.localStorage.removeItem(cle);
    else window.localStorage.setItem(cle, valeur);
  } catch {
    // Rien : on joue sans mémoire.
  }
}

export function lireMembres(): string[] {
  const brut = lire(CLE_MEMBRES);
  if (!brut) return [];
  try {
    const v: unknown = JSON.parse(brut);
    if (!Array.isArray(v)) return [];
    return v.filter((n): n is string => typeof n === 'string').slice(0, 20);
  } catch {
    return [];
  }
}

export function ecrireMembres(noms: readonly string[]): void {
  ecrire(CLE_MEMBRES, JSON.stringify(noms));
}

/** Ce que l'interface garde de la partie en plus du moteur : où en est la parole. */
export interface EtatParole {
  manche: number;
  tour: number;
  pos: number;
}

export interface Sauvegarde {
  partie: Partie;
  parole: EtatParole | null;
}

export function lireSauvegarde(): Sauvegarde | null {
  const brut = lire(CLE_PARTIE);
  if (!brut) return null;
  try {
    const v = JSON.parse(brut) as { partie?: unknown; parole?: unknown };
    const partie = restaurer(v.partie);
    const p = v.parole as Partial<EtatParole> | null | undefined;
    const parole =
      p && typeof p.manche === 'number' && typeof p.tour === 'number' && typeof p.pos === 'number'
        ? { manche: p.manche, tour: p.tour, pos: p.pos }
        : null;
    return { partie, parole };
  } catch {
    return null;
  }
}

export function ecrireSauvegarde(s: Sauvegarde): void {
  ecrire(CLE_PARTIE, JSON.stringify({ partie: JSON.parse(serialiser(s.partie)) as unknown, parole: s.parole }));
}

export function effacerSauvegarde(): void {
  ecrire(CLE_PARTIE, null);
}

export type Palier = 'eco' | 'equi' | 'splen';

export function lirePalier(): Palier | null {
  const v = lire(CLE_PALIER);
  return v === 'eco' || v === 'equi' || v === 'splen' ? v : null;
}

export function ecrirePalier(p: Palier): void {
  ecrire(CLE_PALIER, p);
}
