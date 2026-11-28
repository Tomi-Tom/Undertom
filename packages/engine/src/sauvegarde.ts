/**
 * Sauvegarde et reprise d'une partie, et vérification de sa cohérence.
 *
 * La partie est déjà une donnée JSON : `serialiser` n'est qu'un
 * `JSON.stringify`. `restaurer` est plus méfiante : une sauvegarde du
 * navigateur peut être tronquée, ancienne ou bricolée ; on la refuse plutôt
 * que de laisser le client afficher un état impossible.
 */

import { JOUEURS_MAX, JOUEURS_MIN, problemeComposition } from './composition.js';
import { ErreurUndertom } from './erreurs.js';
import {
  BAREME_MAX,
  campVainqueur,
  INDICE_LONGUEUR_MAX,
  TOURS_AVANT_VOTE_MAX,
  TOURS_AVANT_VOTE_MIN,
  VARIANTES_PAR_DEFAUT,
} from './partie.js';
import { ANCIENNE_CARTE, estIdCategorie, IDS_CATEGORIES, paireParId } from './mots.js';
import { estEtatRng } from './rng.js';
import type { Manche, Partie, Phase, Role } from './types.js';

const PHASES: readonly Phase[] = ['reglages', 'distribution', 'parole', 'vote', 'elimination', 'ardoise', 'fin'];

export function serialiser(p: Partie): string {
  return JSON.stringify(p);
}

/** Relit une sauvegarde ; lève `ErreurUndertom('sauvegarde')` si elle ne tient pas debout. */
export function restaurer(sauvegarde: string | unknown): Partie {
  let brut: unknown;
  try {
    brut = typeof sauvegarde === 'string' ? JSON.parse(sauvegarde) : JSON.parse(JSON.stringify(sauvegarde));
  } catch {
    throw new ErreurUndertom('sauvegarde', 'Sauvegarde illisible.');
  }
  if (typeof brut !== 'object' || brut === null || (brut as { version?: unknown }).version !== 1) {
    throw new ErreurUndertom('sauvegarde', 'Sauvegarde d’une version inconnue.');
  }
  try {
    completerAncienne(brut as Partie);
  } catch {
    // La vérification qui suit dira ce qui cloche.
  }
  let problemes: string[];
  try {
    problemes = problemesPartie(brut as Partie);
  } catch {
    problemes = ['structure incomplète'];
  }
  if (problemes.length > 0) {
    throw new ErreurUndertom('sauvegarde', `Sauvegarde incohérente : ${problemes[0]}.`);
  }
  return brut as Partie;
}

/**
 * Une sauvegarde d'avant les tours réglables, le carnet ou les variantes
 * (même version 1) : un seul tour avant le vote, carnet vide, règles de la
 * maison. Les champs présents ne sont pas touchés.
 */
function completerAncienne(p: Partie): void {
  const r = p.reglages as Partial<Partie['reglages']> | undefined;
  if (p.reglages && r) {
    if (r.toursAvantVote === undefined) p.reglages.toursAvantVote = 1;
    // D'avant les variantes : les règles de la maison.
    if (r.devoilement === undefined) p.reglages.devoilement = VARIANTES_PAR_DEFAUT.devoilement;
    if (r.derniereChance === undefined) p.reglages.derniereChance = VARIANTES_PAR_DEFAUT.derniereChance;
    if (r.ardoiseEnPremier === undefined) p.reglages.ardoiseEnPremier = VARIANTES_PAR_DEFAUT.ardoiseEnPremier;
    // D'avant la carte des mots : les quatorze catégories cochées voulaient dire toute la réserve.
    const cats = r.categories;
    if (Array.isArray(cats) && cats.length === ANCIENNE_CARTE.length && ANCIENNE_CARTE.every((c) => cats.includes(c))) {
      p.reglages.categories = [...IDS_CATEGORIES];
    }
  }
  const m = p.manche as (Partial<Manche> & { tour: number }) | null;
  if (m) {
    if (m.indices === undefined) m.indices = [];
    if (m.tourEntreVotes === undefined) m.tourEntreVotes = m.tour > 0 ? 1 : 0;
  }
}

/**
 * Tout ce qui cloche dans une partie (liste vide : tout va bien). Sert à la
 * reprise et aux tests : aucune suite d'actions permises ne doit produire
 * une partie où cette liste n'est pas vide.
 */
export function problemesPartie(p: Partie): string[] {
  const pb: string[] = [];
  if (!estEtatRng(p.rng)) pb.push('état du hasard invalide');
  if (!PHASES.includes(p.phase)) pb.push(`étape inconnue ${String(p.phase)}`);
  if (!Array.isArray(p.joueurs) || p.joueurs.length > JOUEURS_MAX) pb.push('liste de joueurs invalide');
  const ids = p.joueurs.map((j) => j.id);
  if (new Set(ids).size !== ids.length) pb.push('identifiants en double');
  for (const j of p.joueurs) {
    if (typeof j.nom !== 'string' || j.nom.trim() === '') pb.push('nom vide');
    if (!Number.isInteger(j.points) || j.points < 0) pb.push(`points invalides pour ${j.nom}`);
  }
  if (!Array.isArray(p.reglages.categories) || p.reglages.categories.length === 0 || !p.reglages.categories.every(estIdCategorie)) {
    pb.push('catégories invalides');
  }
  if (!Array.isArray(p.pairesJouees) || !p.pairesJouees.every((id) => paireParId(id) !== undefined)) {
    pb.push('paire jouée inconnue');
  }
  const tav = p.reglages.toursAvantVote;
  if (!Number.isInteger(tav) || tav < TOURS_AVANT_VOTE_MIN || tav > TOURS_AVANT_VOTE_MAX) {
    pb.push('nombre de tours avant le vote invalide');
  }
  if (!Number.isInteger(p.manchesJouees) || p.manchesJouees < 0) pb.push('compte de manches invalide');
  const r = p.reglages;
  if (r.devoilement !== 'role' && r.devoilement !== 'camp') pb.push('dévoilement inconnu');
  if (typeof r.derniereChance !== 'boolean' || typeof r.ardoiseEnPremier !== 'boolean') pb.push('variante illisible');
  const b = r.bareme;
  if (!b || ![b.civil, b.taupe, b.ardoise].every((v) => Number.isInteger(v) && v >= 0 && v <= BAREME_MAX)) pb.push('barème invalide');

  if (p.phase === 'reglages') {
    if (p.manche !== null) pb.push('manche présente pendant les réglages');
    return pb;
  }
  const m = p.manche;
  if (m === null) {
    pb.push('manche absente');
    return pb;
  }
  pb.push(...problemesManche(p, m));
  return pb;
}

function problemesManche(p: Partie, m: Manche): string[] {
  const pb: string[] = [];
  const ids = p.joueurs.map((j) => j.id);
  const n = ids.length;
  if (n < JOUEURS_MIN) pb.push('pas assez de joueurs pour une manche');

  // Rôles : chaque joueur en a un, conforme à la composition.
  const roles = Object.entries(m.roles) as [string, Role][];
  if (roles.length !== n || !ids.every((id) => id in m.roles)) pb.push('rôles et joueurs ne correspondent pas');
  const compte = { civil: 0, taupe: 0, ardoise: 0 };
  for (const [, r] of roles) {
    if (!(r in compte)) pb.push(`rôle inconnu ${String(r)}`);
    else compte[r] += 1;
  }
  if (compte.taupe !== p.reglages.composition.taupes || compte.ardoise !== p.reglages.composition.ardoises) {
    pb.push('rôles différents de la composition');
  }
  if (problemeComposition(n, p.reglages.composition) !== null) pb.push('composition hors règles');

  // Mots.
  const paire = paireParId(m.paireId);
  if (!paire) pb.push('paire inconnue');
  else if (
    !(
      (paire.mots[0] === m.motCivils && paire.mots[1] === m.motTaupes) ||
      (paire.mots[1] === m.motCivils && paire.mots[0] === m.motTaupes)
    )
  ) {
    pb.push('mots différents de la paire');
  }

  // Éliminations : joueurs distincts, rôle exact.
  const elimines = m.eliminations.map((e) => e.joueur);
  if (new Set(elimines).size !== elimines.length) pb.push('joueur éliminé deux fois');
  for (const e of m.eliminations) {
    if (m.roles[e.joueur] !== e.role) pb.push('rôle révélé faux');
  }
  const vivants = ids.filter((id) => !elimines.includes(id));
  if (!m.vus.every((id) => ids.includes(id))) pb.push('joueur inconnu parmi ceux qui ont vu');

  // Tentatives : seulement des Ardoises éliminées, une fois chacune.
  for (const t of m.tentatives) {
    if (m.roles[t.joueur] !== 'ardoise' || !elimines.includes(t.joueur)) pb.push('tentative d’un non-Ardoise');
  }
  if (new Set(m.tentatives.map((t) => t.joueur)).size !== m.tentatives.length) pb.push('Ardoise qui tente deux fois');

  // Tours : le rang depuis le dernier vote ne dépasse ni le réglage ni le tour.
  const tav = p.reglages.toursAvantVote;
  if (!Number.isInteger(m.tourEntreVotes) || m.tourEntreVotes < 0 || m.tourEntreVotes > m.tour) {
    pb.push('rang du tour invalide');
  } else if ((p.phase === 'parole' || p.phase === 'vote') && (m.tourEntreVotes < 1 || m.tourEntreVotes > tav)) {
    pb.push('plus de tours que prévu avant le vote');
  }

  // Carnet : des mots courts, d'un joueur à table à ce tour-là, une fois par tour.
  if (!Array.isArray(m.indices)) pb.push('carnet invalide');
  else {
    const cles = new Set<string>();
    for (const x of m.indices) {
      const e = m.eliminations.find((y) => y.joueur === x.joueur);
      if (
        typeof x.mot !== 'string' ||
        x.mot.trim() === '' ||
        [...x.mot].length > INDICE_LONGUEUR_MAX ||
        !ids.includes(x.joueur) ||
        !Number.isInteger(x.tour) ||
        x.tour < 1 ||
        x.tour > m.tour ||
        (e !== undefined && x.tour > e.tour)
      ) {
        pb.push('mot du carnet invalide');
      }
      const cle = `${x.joueur}:${x.tour}`;
      if (cles.has(cle)) pb.push('deux mots au carnet pour un même tour');
      cles.add(cle);
    }
  }

  const enCours = p.phase !== 'distribution' && p.phase !== 'fin';
  if (p.phase === 'distribution' && (m.eliminations.length > 0 || m.tour !== 0)) pb.push('élimination avant la parole');
  if (enCours) {
    if (m.vus.length !== n) pb.push('parole avant la fin de la distribution');
    if (m.tour < 1) pb.push('tour de parole absent');
  }
  if (p.phase === 'parole' || p.phase === 'vote') {
    // La manche continue : personne n'a encore gagné.
    if (campVainqueur(m) !== null) pb.push('la manche aurait dû finir');
    if (m.ordre.length !== vivants.length || !m.ordre.every((id) => vivants.includes(id))) {
      pb.push('ordre de parole différent des survivants');
    }
    if (!p.reglages.ardoiseEnPremier && m.roles[m.ordre[0] as string] === 'ardoise') pb.push('une Ardoise parle en premier');
  }
  if (p.phase === 'vote') {
    const v = m.vote;
    if (v === null) pb.push('vote absent');
    else {
      if (!v.candidats.every((id) => vivants.includes(id))) pb.push('candidat éliminé');
      if (v.candidats.length < 2) pb.push('moins de deux candidats');
      for (const [votant, cible] of Object.entries(v.bulletins)) {
        if (!v.votants.includes(votant) || !v.candidats.includes(cible) || votant === cible) pb.push('bulletin invalide');
      }
    }
  }
  if (p.phase === 'elimination' || p.phase === 'ardoise') {
    const derniere = m.eliminations[m.eliminations.length - 1];
    if (!derniere) pb.push('élimination absente');
    else if (p.phase === 'ardoise' && derniere.role !== 'ardoise') pb.push('tentative sans Ardoise');
    else if (p.phase === 'ardoise' && !p.reglages.derniereChance) pb.push('dernière chance hors des règles');
  }
  if (p.phase === 'fin') {
    const r = m.resultat;
    if (r === null) pb.push('résultat absent');
    else {
      const derniere = m.eliminations[m.eliminations.length - 1];
      if (r.camp === 'ardoise') {
        const t = m.tentatives.find((x) => x.joueur === derniere?.joueur);
        if (!t || !t.reussie || r.gagnants.length !== 1 || r.gagnants[0] !== derniere?.joueur) {
          pb.push('victoire de l’Ardoise sans mot trouvé');
        }
      } else if (campVainqueur(m) !== r.camp) {
        pb.push('camp vainqueur faux');
      }
      for (const id of ids) {
        const pts = r.points[id];
        if (pts === undefined || pts < 0) pb.push('points de manche manquants');
        if ((pts ?? 0) > 0 !== r.gagnants.includes(id) && p.reglages.bareme[m.roles[id] as Role] > 0) {
          pb.push('points donnés à un perdant ou refusés à un gagnant');
        }
      }
    }
  } else if (m.resultat !== null) {
    pb.push('résultat avant la fin');
  }
  return pb;
}
