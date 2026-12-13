/**
 * La bibliothèque de thèmes : des rayons repliés, où l'on cherche un thème
 * précis (One Piece, Rap français, Formule 1…) à ajouter à la carte des mots.
 */

import { RAYON_MANGAS } from './mangas.js';
import { RAYON_JEUX_VIDEO } from './jeux-video.js';
import { RAYON_MUSIQUE } from './musique.js';
import { RAYON_ECRANS } from './ecrans.js';
import { RAYON_SPORT } from './sport.js';
import { RAYON_CULTURE_POP } from './culture-pop.js';
import { RAYON_PASSIONS } from './passions.js';
import { RAYON_LIVRES_ARTS } from './livres-arts.js';
import { RAYON_HISTOIRE_GEO } from './histoire-geo.js';
import { RAYON_NATURE_SCIENCES } from './nature-sciences.js';
import type { Rayon } from './types.js';

export type { Brute, Rayon, Theme } from './types.js';

/** Les rayons, dans l'ordre d'affichage. */
export const RAYONS: readonly Rayon[] = [
  RAYON_MANGAS,
  RAYON_JEUX_VIDEO,
  RAYON_MUSIQUE,
  RAYON_ECRANS,
  RAYON_SPORT,
  RAYON_CULTURE_POP,
  RAYON_LIVRES_ARTS,
  RAYON_HISTOIRE_GEO,
  RAYON_NATURE_SCIENCES,
  RAYON_PASSIONS,
];
