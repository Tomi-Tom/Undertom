/** Outils communs aux tests (exclus de la compilation du paquet). */

import { problemesPartie } from './sauvegarde.js';
import {
  commencerParole,
  continuer,
  designer,
  lancerManche,
  marquerVu,
  nouvellePartie,
  ouvrirVote,
  type OptionsPartie,
} from './partie.js';
import type { Composition } from './composition.js';
import type { Partie, Role } from './types.js';

export const PRENOMS = [
  'Alice', 'Bruno', 'Chloé', 'David', 'Emma', 'Farid', 'Gaëlle', 'Hugo', 'Inès', 'Jules',
  'Karim', 'Léa', 'Malo', 'Nina', 'Oscar', 'Paula', 'Quentin', 'Rose', 'Sacha', 'Tom',
];

export function noms(n: number): string[] {
  return PRENOMS.slice(0, n);
}

/** Une partie de `n` joueurs aux réglages. */
export function partie(n: number, composition?: Composition, extra: Partial<OptionsPartie> = {}): Partie {
  return nouvellePartie({ graine: extra.graine ?? 42, noms: noms(n), ...(composition ? { composition } : {}), ...extra });
}

/** Tout le monde a vu son mot : on est au premier tour de parole. */
export function distribuer(p: Partie): Partie {
  let q = p.phase === 'distribution' ? p : lancerManche(p);
  for (const j of q.joueurs) q = marquerVu(q, j.id);
  return commencerParole(q);
}

/** Une manche lancée jusqu'à la parole. */
export function enParole(n: number, composition?: Composition, extra: Partial<OptionsPartie> = {}): Partie {
  return distribuer(partie(n, composition, extra));
}

export function idsDeRole(p: Partie, role: Role): string[] {
  const m = p.manche;
  if (!m) throw new Error('pas de manche');
  return p.joueurs.map((j) => j.id).filter((id) => m.roles[id] === role);
}

export function vivants(p: Partie): string[] {
  const m = p.manche;
  if (!m) throw new Error('pas de manche');
  return p.joueurs.map((j) => j.id).filter((id) => !m.eliminations.some((e) => e.joueur === id));
}

export function vivantsDeRole(p: Partie, role: Role): string[] {
  return vivants(p).filter((id) => p.manche?.roles[id] === role);
}

/** Depuis la parole : la table désigne `id` à main levée (étape `elimination`). */
export function eliminerAMainLevee(p: Partie, id: string): Partie {
  return designer(ouvrirVote(p, 'main-levee'), id);
}

/** Désigne `id` puis passe la révélation. */
export function eliminerEtContinuer(p: Partie, id: string): Partie {
  return continuer(eliminerAMainLevee(p, id));
}

export function sansProbleme(p: Partie): void {
  const pb = problemesPartie(p);
  if (pb.length > 0) throw new Error(`Partie incohérente (${p.phase}) : ${pb.join(' ; ')}`);
}
