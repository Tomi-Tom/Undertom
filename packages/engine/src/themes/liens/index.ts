/**
 * Les liens entre thèmes : des paires qui relient deux catégories cochées
 * ensemble (« Crocodile (animal) » / « Crocodile (One Piece) »).
 */

import { LIENS_MANGAS_JEUX } from './mangas-jeux.js';
import { LIENS_ECRANS_MUSIQUE } from './ecrans-musique.js';
import { LIENS_SPORT_POP } from './sport-pop.js';
import { LIENS_SAVOIRS } from './savoirs.js';
import { LIENS_GENERALES } from './generales.js';
import { LIENS_V3_MANGAS_JEUX } from './vague3-mangas-jeux.js';
import { LIENS_V3_ECRANS_MUSIQUE } from './vague3-ecrans-musique.js';
import { LIENS_V3_AUTRES } from './vague3-autres.js';
import type { Lien } from '../types.js';

export const LIENS: readonly Lien[] = [
  ...LIENS_MANGAS_JEUX,
  ...LIENS_ECRANS_MUSIQUE,
  ...LIENS_SPORT_POP,
  ...LIENS_SAVOIRS,
  ...LIENS_GENERALES,
  ...LIENS_V3_MANGAS_JEUX,
  ...LIENS_V3_ECRANS_MUSIQUE,
  ...LIENS_V3_AUTRES,
];
