/**
 * Les règles de la table qu'on règle à l'arrière-boutique : minuteur de
 * parole, barème et variantes de la maison. Même forme que le message du
 * salon en ligne (`ChangementReglages`) ; à la grande salle, on les applique
 * ici avec le moteur.
 */

import {
  BAREME_PAR_DEFAUT,
  VARIANTES_PAR_DEFAUT,
  definirBareme,
  definirMinuteur,
  definirVariantes,
  type Bareme,
  type Partie,
  type Reglages,
  type Variantes,
} from '@undertom/engine';

export interface ChangementTable extends Partial<Variantes> {
  minuteurParole?: number | null;
  bareme?: Bareme;
}

/** Les durées proposées au comptoir, en secondes (`null` : sans minuteur). */
export const MINUTEURS: readonly (number | null)[] = [null, 30, 45, 60, 90];

export function appliquerTable(p: Partie, c: ChangementTable): Partie {
  let q = p;
  if ('minuteurParole' in c && c.minuteurParole !== undefined) q = definirMinuteur(q, c.minuteurParole);
  if (c.bareme) q = definirBareme(q, c.bareme);
  const v: Partial<Variantes> = {};
  if (c.devoilement !== undefined) v.devoilement = c.devoilement;
  if (c.derniereChance !== undefined) v.derniereChance = c.derniereChance;
  if (c.ardoiseEnPremier !== undefined) v.ardoiseEnPremier = c.ardoiseEnPremier;
  if (Object.keys(v).length > 0) q = definirVariantes(q, v);
  return q;
}

/** Les règles de la maison, telles qu'à l'ouverture. */
export const TABLE_PAR_DEFAUT: Required<ChangementTable> = {
  minuteurParole: null,
  bareme: { ...BAREME_PAR_DEFAUT },
  ...VARIANTES_PAR_DEFAUT,
};

/** La table suit-elle les règles de la maison (minuteur mis à part) ? */
export function regleDeLaMaison(r: Reglages): boolean {
  const b = r.bareme;
  return (
    r.devoilement === VARIANTES_PAR_DEFAUT.devoilement &&
    r.derniereChance === VARIANTES_PAR_DEFAUT.derniereChance &&
    r.ardoiseEnPremier === VARIANTES_PAR_DEFAUT.ardoiseEnPremier &&
    b.civil === BAREME_PAR_DEFAUT.civil &&
    b.taupe === BAREME_PAR_DEFAUT.taupe &&
    b.ardoise === BAREME_PAR_DEFAUT.ardoise
  );
}
