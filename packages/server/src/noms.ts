/**
 * Les noms au salon : ceux du moteur (espaces réduits, 20 caractères au
 * plus, unicité sans accents ni majuscules), plus ce qu'un réseau impose —
 * aucun caractère de contrôle ni invisible, aucun nom qui se fasse passer
 * pour le patron ou pour la maison.
 */

import { cleNom, nettoyerNom, NOM_LONGUEUR_MAX } from '@undertom/engine';

/** Contrôles, formats invisibles (zéro largeur, sens d'écriture), séparateurs exotiques. */
const INVISIBLES = /[\p{Cc}\p{Cf}\u2028\u2029]/gu;

/** Des noms qui prêteraient à confusion dans les messages du salon. */
const RESERVES = new Set(
  ['patron', 'le patron', 'la maison', 'videur', 'le videur', 'portier', 'le portier', 'personne', 'admin', 'undertom'].map(cleNom),
);

export type ResultatNom = { ok: true; nom: string } | { ok: false; message: string };

export function validerNom(brut: unknown): ResultatNom {
  if (typeof brut !== 'string') return { ok: false, message: 'Il nous faut un nom.' };
  const nom = nettoyerNom(brut.replace(INVISIBLES, ''));
  if (nom.length === 0) return { ok: false, message: 'Il nous faut un nom.' };
  if ([...nom].length > NOM_LONGUEUR_MAX) {
    return { ok: false, message: `${NOM_LONGUEUR_MAX} caractères au plus pour le nom.` };
  }
  if (RESERVES.has(cleNom(nom))) {
    return { ok: false, message: 'Ce nom est réservé à la maison. Un autre ?' };
  }
  return { ok: true, nom };
}
