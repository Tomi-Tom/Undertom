/**
 * Combien de taupes et d'ardoises pour combien de joueurs.
 *
 * Règle dure (brief) : il y a toujours **strictement plus de civils que
 * d'infiltrés** (taupes + ardoises), **au moins deux civils** et **au moins
 * un infiltré**. Une composition qui la viole est refusée.
 *
 * Suggestion (modifiable à table) — environ un infiltré pour trois joueurs,
 * l'Ardoise n'arrive qu'à cinq joueurs (à trois ou quatre, une ardoise
 * rendrait la manche trop courte : un seul faux pas et il ne reste qu'un
 * civil), une seconde ardoise à partir de treize :
 *
 * | Joueurs | Taupes | Ardoises | Civils |
 * |--------:|-------:|---------:|-------:|
 * | 3       | 1      | 0        | 2      |
 * | 4       | 1      | 0        | 3      |
 * | 5–6     | 1      | 1        | 3–4    |
 * | 7–9     | 2      | 1        | 4–6    |
 * | 10–12   | 3      | 1        | 6–8    |
 * | 13–15   | 3      | 2        | 8–10   |
 * | 16–18   | 4      | 2        | 10–12  |
 * | 19–20   | 5      | 2        | 12–13  |
 */

import { ErreurUndertom } from './erreurs.js';

export const JOUEURS_MIN = 3;
export const JOUEURS_MAX = 20;

export interface Composition {
  taupes: number;
  ardoises: number;
}

/** La composition conseillée pour `n` joueurs (3 à 20). */
export function compositionSuggeree(n: number): Composition {
  verifierNombreJoueurs(n);
  const ardoises = n < 5 ? 0 : n < 13 ? 1 : 2;
  const taupes = n <= 6 ? 1 : n <= 9 ? 2 : n <= 15 ? 3 : n <= 18 ? 4 : 5;
  return { taupes, ardoises };
}

export function verifierNombreJoueurs(n: number): void {
  if (!Number.isInteger(n) || n < JOUEURS_MIN || n > JOUEURS_MAX) {
    throw new ErreurUndertom('nombre-joueurs', `Il faut entre ${JOUEURS_MIN} et ${JOUEURS_MAX} joueurs (ici ${n}).`);
  }
}

/** La raison pour laquelle une composition est refusée, ou `null` si elle convient. */
export function problemeComposition(n: number, c: Composition): string | null {
  if (!Number.isInteger(n) || n < JOUEURS_MIN || n > JOUEURS_MAX) {
    return `Il faut entre ${JOUEURS_MIN} et ${JOUEURS_MAX} joueurs.`;
  }
  if (!Number.isInteger(c.taupes) || !Number.isInteger(c.ardoises) || c.taupes < 0 || c.ardoises < 0) {
    return 'Les nombres de taupes et d’ardoises doivent être des entiers positifs.';
  }
  const infiltres = c.taupes + c.ardoises;
  if (infiltres < 1) return 'Il faut au moins une taupe ou une ardoise.';
  const civils = n - infiltres;
  if (civils < 2) return 'Il faut au moins deux civils.';
  if (civils <= infiltres) return 'Il faut plus de civils que de taupes et d’ardoises réunies.';
  return null;
}

export function compositionValide(n: number, c: Composition): boolean {
  return problemeComposition(n, c) === null;
}

/** Lève une erreur claire si la composition ne tient pas. */
export function verifierComposition(n: number, c: Composition): void {
  const probleme = problemeComposition(n, c);
  if (probleme !== null) throw new ErreurUndertom('composition', probleme);
}

/** Le plus grand nombre d'infiltrés possible pour `n` joueurs. */
export function infiltresMax(n: number): number {
  return Math.floor((n - 1) / 2);
}
