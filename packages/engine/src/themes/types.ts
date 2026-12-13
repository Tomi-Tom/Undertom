/**
 * La forme de la bibliothèque : des rayons (Mangas et animés, Jeux vidéo…),
 * chacun rangeant des thèmes précis (One Piece, Pokémon…), chacun avec ses
 * paires de mots.
 *
 * À la différence de la réserve générale, la bibliothèque parle de culture
 * populaire : les noms d'œuvres, de personnages, de marques, et de personnes
 * publiques (artistes, sportifs) y ont leur place. Elle reste tout public.
 */

import type { Difficulte } from '../mots.js';

/** Une paire telle qu'on l'écrit : deux mots et une difficulté. */
export type Brute = readonly [string, string, Difficulte];

/** Un thème : une catégorie de la bibliothèque. */
export interface Theme {
  /** Identifiant stable, en kebab-case, unique dans toute la réserve. */
  id: string;
  /** Le nom à afficher. */
  nom: string;
  paires: readonly Brute[];
}

/** Un rayon de la bibliothèque : des thèmes voisins. */
export interface Rayon {
  id: string;
  nom: string;
  themes: readonly Theme[];
}

/**
 * Un lien entre deux catégories (thèmes ou catégories générales) : des paires
 * dont le premier mot vient de la première, le second de la seconde. Elles ne
 * sortent que si les deux sont cochées. Deux homonymes se distinguent par une
 * précision entre parenthèses : « Crocodile (animal) » / « Crocodile (One Piece) ».
 */
export interface Lien {
  /** Les identifiants des deux catégories reliées. */
  entre: readonly [string, string];
  paires: readonly Brute[];
}
