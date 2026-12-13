/**
 * Le moteur de Undertom : une suite de transitions pures.
 *
 * Chaque fonction prend une `Partie` et rend une **nouvelle** partie (l'ancienne
 * n'est jamais modifiée), ou lève une `ErreurUndertom` si l'action n'a pas de
 * sens à cette étape. Le hasard vient de `Partie.rng` : même graine, mêmes
 * actions, même partie.
 *
 * Cycle d'une manche :
 *   reglages → lancerManche → distribution → (marquerVu ×n) → commencerParole
 *   → parole → [tourSuivant ×(toursAvantVote − 1)] → ouvrirVote → vote → (designer | departagerAuSort | deposerBulletin ×n)
 *   → elimination → continuer → [ardoise → tenterMot → continuer] → parole… ou fin
 *   fin → mancheSuivante → distribution…   (ou revenirAuxReglages)
 */

import {
  compositionSuggeree,
  JOUEURS_MAX,
  JOUEURS_MIN,
  problemeComposition,
  verifierComposition,
  type Composition,
} from './composition.js';
import { ErreurUndertom } from './erreurs.js';
import {
  CATEGORIES,
  IDS_GENERALES,
  estIdCategorie,
  pairesDisponibles,
  type Difficulte,
  type IdCategorie,
} from './mots.js';
import { cleNom, memeMot, nettoyerNom, NOM_LONGUEUR_MAX } from './normalisation.js';
import { Hasard } from './rng.js';
import type {
  Bareme,
  Camp,
  Elimination,
  Evenement,
  Indice,
  Joueur,
  Manche,
  ModeElimination,
  ModeVote,
  Partie,
  Phase,
  Role,
  RoleAnnonce,
  Variantes,
  Vote,
  VueSecrete,
} from './types.js';

/** Points d'un civil quand les civils gagnent. */
export const POINTS_CIVIL = 2;
/** Points d'une taupe quand les infiltrés gagnent. */
export const POINTS_TAUPE = 10;
/** Points d'une Ardoise gagnante (avec les infiltrés, ou seule en trouvant le mot). */
export const POINTS_ARDOISE = 6;

/** Tours de parole avant chaque vote : 1 par défaut, 3 au plus. */
export const TOURS_AVANT_VOTE_MIN = 1;
export const TOURS_AVANT_VOTE_MAX = 3;
export const TOURS_AVANT_VOTE_PAR_DEFAUT = 1;

/** Longueur maximale d'un mot noté au carnet (en caractères). */
export const INDICE_LONGUEUR_MAX = 30;

export const BAREME_PAR_DEFAUT: Readonly<Bareme> = {
  civil: POINTS_CIVIL,
  taupe: POINTS_TAUPE,
  ardoise: POINTS_ARDOISE,
};

/** Le plus de points qu'un rôle peut rapporter par manche. */
export const BAREME_MAX = 50;

/** Les règles de la maison : rôle dévoilé, dernière chance, l'Ardoise ne parle jamais en premier. */
export const VARIANTES_PAR_DEFAUT: Readonly<Variantes> = {
  devoilement: 'role',
  derniereChance: true,
  ardoiseEnPremier: false,
};

// ---------------------------------------------------------------------------
// Outils internes

function cloner<T>(valeur: T): T {
  return JSON.parse(JSON.stringify(valeur)) as T;
}

function exigerPhase(p: Partie, ...phases: Phase[]): void {
  if (!phases.includes(p.phase)) {
    throw new ErreurUndertom(
      'phase',
      `Action impossible à l’étape « ${p.phase} » (attendu : ${phases.join(' ou ')}).`,
    );
  }
}

function exigerManche(p: Partie): Manche {
  if (p.manche === null) throw new ErreurUndertom('phase', 'Aucune manche en cours.');
  return p.manche;
}

function exigerJoueur(p: Partie, id: string): Joueur {
  const j = p.joueurs.find((x) => x.id === id);
  if (!j) throw new ErreurUndertom('joueur-inconnu', `Joueur inconnu : ${id}.`);
  return j;
}

function estVivant(m: Manche, id: string): boolean {
  return id in m.roles && !m.eliminations.some((e) => e.joueur === id);
}

function exigerVivant(p: Partie, m: Manche, id: string): void {
  exigerJoueur(p, id);
  if (!estVivant(m, id)) throw new ErreurUndertom('joueur-elimine', `${nomDe(p, id)} est déjà éliminé.`);
}

function nomDe(p: Partie, id: string): string {
  return p.joueurs.find((j) => j.id === id)?.nom ?? id;
}

function noter(m: Manche, e: Evenement): void {
  m.journal.push(e);
}

/** Nettoie et valide une liste de noms ; lève si un nom est vide, trop long ou en double. */
function nomsValides(noms: readonly string[]): string[] {
  if (noms.length > JOUEURS_MAX) {
    throw new ErreurUndertom('nombre-joueurs', `Pas plus de ${JOUEURS_MAX} joueurs.`);
  }
  const vus = new Set<string>();
  return noms.map((brut) => {
    const nom = nettoyerNom(brut);
    if (nom.length === 0) throw new ErreurUndertom('nom-vide', 'Un joueur n’a pas de nom.');
    if ([...nom].length > NOM_LONGUEUR_MAX) {
      throw new ErreurUndertom('nom-trop-long', `« ${nom} » : ${NOM_LONGUEUR_MAX} caractères au plus.`);
    }
    const cle = cleNom(nom);
    if (vus.has(cle)) throw new ErreurUndertom('nom-en-double', `Deux joueurs s’appellent « ${nom} ».`);
    vus.add(cle);
    return nom;
  });
}

/** La suggestion, bornée pour qu'une table encore incomplète ait une composition affichable. */
function suggestionBornee(n: number): Composition {
  return compositionSuggeree(Math.min(JOUEURS_MAX, Math.max(JOUEURS_MIN, n)));
}

/** Après un changement de joueurs : suit la suggestion, ou y revient si la composition manuelle ne tient plus. */
function recalerComposition(p: Partie): void {
  const n = p.joueurs.length;
  if (!p.reglages.compositionManuelle || (n >= JOUEURS_MIN && problemeComposition(n, p.reglages.composition) !== null)) {
    p.reglages.composition = suggestionBornee(n);
    p.reglages.compositionManuelle = false;
  }
}

// ---------------------------------------------------------------------------
// Création et réglages

export interface OptionsPartie {
  /** Graine du hasard (par exemple `Date.now()` côté client). */
  graine: number;
  noms?: readonly string[];
  composition?: Composition;
  categories?: readonly IdCategorie[];
  difficultes?: readonly Difficulte[];
  modeVote?: ModeVote;
  minuteurParole?: number | null;
  toursAvantVote?: number;
  bareme?: Bareme;
  variantes?: Partial<Variantes>;
}

/** Une nouvelle soirée, à l'étape des réglages. */
export function nouvellePartie(options: OptionsPartie): Partie {
  let p: Partie = {
    version: 1,
    rng: options.graine >>> 0,
    phase: 'reglages',
    joueurs: [],
    prochainId: 1,
    reglages: {
      composition: suggestionBornee(0),
      compositionManuelle: false,
      categories: [...IDS_GENERALES],
      difficultes: [1, 2, 3],
      modeVote: 'main-levee',
      minuteurParole: null,
      toursAvantVote: TOURS_AVANT_VOTE_PAR_DEFAUT,
      bareme: { ...BAREME_PAR_DEFAUT },
      ...VARIANTES_PAR_DEFAUT,
    },
    pairesJouees: [],
    manchesJouees: 0,
    manche: null,
  };
  if (options.noms) p = definirJoueurs(p, options.noms);
  if (options.categories || options.difficultes) {
    p = definirCategories(p, options.categories ?? p.reglages.categories, options.difficultes);
  }
  if (options.composition) p = definirComposition(p, options.composition);
  if (options.modeVote) p = definirModeVote(p, options.modeVote);
  if (options.minuteurParole !== undefined) p = definirMinuteur(p, options.minuteurParole);
  if (options.toursAvantVote !== undefined) p = definirToursAvantVote(p, options.toursAvantVote);
  if (options.bareme) p = definirBareme(p, options.bareme);
  if (options.variantes) p = definirVariantes(p, options.variantes);
  return p;
}

/**
 * Remplace la liste des joueurs (dans l'ordre de la table). Un nom déjà
 * présent (même clé : majuscules et accents ignorés) garde son identifiant et
 * ses points.
 */
export function definirJoueurs(p: Partie, noms: readonly string[]): Partie {
  exigerPhase(p, 'reglages');
  const propres = nomsValides(noms);
  const q = cloner(p);
  const anciens = new Map(q.joueurs.map((j) => [cleNom(j.nom), j]));
  q.joueurs = propres.map((nom) => {
    const ancien = anciens.get(cleNom(nom));
    if (ancien) return { ...ancien, nom };
    return { id: `j${q.prochainId++}`, nom, points: 0 };
  });
  recalerComposition(q);
  return q;
}

export function ajouterJoueur(p: Partie, nom: string): Partie {
  return definirJoueurs(p, [...p.joueurs.map((j) => j.nom), nom]);
}

export function retirerJoueur(p: Partie, id: string): Partie {
  exigerJoueur(p, id);
  return definirJoueurs(
    p,
    p.joueurs.filter((j) => j.id !== id).map((j) => j.nom),
  );
}

/** Renomme un joueur sans toucher à son identifiant ni à ses points. */
export function renommerJoueur(p: Partie, id: string, nom: string): Partie {
  exigerPhase(p, 'reglages');
  exigerJoueur(p, id);
  const noms = p.joueurs.map((j) => (j.id === id ? nom : j.nom));
  const propres = nomsValides(noms);
  const q = cloner(p);
  q.joueurs.forEach((j, i) => {
    j.nom = propres[i] as string;
  });
  return q;
}

/** Change la place d'un joueur autour de la table (utile au sens de parole). */
export function deplacerJoueur(p: Partie, id: string, position: number): Partie {
  exigerPhase(p, 'reglages');
  exigerJoueur(p, id);
  const q = cloner(p);
  const i = q.joueurs.findIndex((j) => j.id === id);
  const [j] = q.joueurs.splice(i, 1);
  const cible = Math.max(0, Math.min(q.joueurs.length, Math.trunc(position)));
  q.joueurs.splice(cible, 0, j as Joueur);
  return q;
}

/** Fixe la composition (validée), ou `null` pour revenir à la suggestion. */
export function definirComposition(p: Partie, composition: Composition | null): Partie {
  exigerPhase(p, 'reglages');
  const q = cloner(p);
  if (composition === null) {
    q.reglages.composition = suggestionBornee(q.joueurs.length);
    q.reglages.compositionManuelle = false;
    return q;
  }
  verifierComposition(q.joueurs.length, composition);
  q.reglages.composition = { taupes: composition.taupes, ardoises: composition.ardoises };
  q.reglages.compositionManuelle = true;
  return q;
}

/** Choisit les catégories (au moins une) et, si besoin, les difficultés. */
export function definirCategories(
  p: Partie,
  categories: readonly IdCategorie[],
  difficultes: readonly Difficulte[] = p.reglages.difficultes,
): Partie {
  exigerPhase(p, 'reglages');
  const cats = [...new Set(categories)];
  if (cats.length === 0 || !cats.every(estIdCategorie)) {
    throw new ErreurUndertom('categories', 'Choisissez au moins une catégorie.');
  }
  const diffs = [...new Set(difficultes)].sort();
  if (diffs.length === 0 || !diffs.every((d) => d === 1 || d === 2 || d === 3)) {
    throw new ErreurUndertom('categories', 'Choisissez au moins une difficulté.');
  }
  if (pairesDisponibles(cats, diffs).length === 0) {
    throw new ErreurUndertom('categories', 'Aucune paire de mots ne correspond à ce choix.');
  }
  const q = cloner(p);
  q.reglages.categories = CATEGORIES.map((c) => c.id).filter((id) => cats.includes(id));
  q.reglages.difficultes = diffs;
  return q;
}

export function definirModeVote(p: Partie, mode: ModeVote): Partie {
  exigerPhase(p, 'reglages');
  if (mode !== 'main-levee' && mode !== 'secret') throw new ErreurUndertom('vote', `Mode de vote inconnu : ${String(mode)}.`);
  const q = cloner(p);
  q.reglages.modeVote = mode;
  return q;
}

export function definirMinuteur(p: Partie, secondes: number | null): Partie {
  exigerPhase(p, 'reglages');
  if (secondes !== null && (!Number.isInteger(secondes) || secondes <= 0)) {
    throw new ErreurUndertom('phase', 'Le minuteur se compte en secondes entières, ou rien.');
  }
  const q = cloner(p);
  q.reglages.minuteurParole = secondes;
  return q;
}

/** Combien de tours de parole avant chaque vote (1, 2 ou 3). */
export function definirToursAvantVote(p: Partie, tours: number): Partie {
  exigerPhase(p, 'reglages');
  if (!Number.isInteger(tours) || tours < TOURS_AVANT_VOTE_MIN || tours > TOURS_AVANT_VOTE_MAX) {
    throw new ErreurUndertom('parole', `De ${TOURS_AVANT_VOTE_MIN} à ${TOURS_AVANT_VOTE_MAX} tours de parole avant le vote.`);
  }
  const q = cloner(p);
  q.reglages.toursAvantVote = tours;
  return q;
}

export function definirBareme(p: Partie, bareme: Bareme): Partie {
  exigerPhase(p, 'reglages');
  for (const v of [bareme.civil, bareme.taupe, bareme.ardoise]) {
    if (!Number.isInteger(v) || v < 0 || v > BAREME_MAX) {
      throw new ErreurUndertom('bareme', `Les points vont de 0 à ${BAREME_MAX}, en nombres entiers.`);
    }
  }
  const q = cloner(p);
  q.reglages.bareme = { civil: bareme.civil, taupe: bareme.taupe, ardoise: bareme.ardoise };
  return q;
}

/**
 * Change une ou plusieurs variantes de la maison (les autres ne bougent pas).
 * Seulement aux réglages : on ne change pas les règles en pleine manche.
 */
export function definirVariantes(p: Partie, v: Partial<Variantes>): Partie {
  exigerPhase(p, 'reglages');
  if (v.devoilement !== undefined && v.devoilement !== 'role' && v.devoilement !== 'camp') {
    throw new ErreurUndertom('variante', `Dévoilement inconnu : ${String(v.devoilement)}.`);
  }
  for (const cle of ['derniereChance', 'ardoiseEnPremier'] as const) {
    if (v[cle] !== undefined && typeof v[cle] !== 'boolean') throw new ErreurUndertom('variante', `Variante illisible : ${cle}.`);
  }
  const q = cloner(p);
  if (v.devoilement !== undefined) q.reglages.devoilement = v.devoilement;
  if (v.derniereChance !== undefined) q.reglages.derniereChance = v.derniereChance;
  if (v.ardoiseEnPremier !== undefined) q.reglages.ardoiseEnPremier = v.ardoiseEnPremier;
  return q;
}

/** Remet les points de tout le monde à zéro (nouvelle soirée, mêmes joueurs). */
export function remettreScoresAZero(p: Partie): Partie {
  exigerPhase(p, 'reglages', 'fin');
  const q = cloner(p);
  for (const j of q.joueurs) j.points = 0;
  return q;
}

// ---------------------------------------------------------------------------
// Manche : tirage, distribution

/** Lance une manche depuis les réglages (ou la fin de la précédente). */
export function lancerManche(p: Partie): Partie {
  exigerPhase(p, 'reglages', 'fin');
  const n = p.joueurs.length;
  if (n < JOUEURS_MIN) {
    throw new ErreurUndertom('nombre-joueurs', `Il faut au moins ${JOUEURS_MIN} joueurs (ici ${n}).`);
  }
  verifierComposition(n, p.reglages.composition);
  const q = cloner(p);
  const h = new Hasard(q.rng);

  // La paire : jamais déjà jouée ce soir tant qu'il en reste, sinon on rouvre
  // la réserve de ces catégories (en évitant la toute dernière paire).
  const reserve = pairesDisponibles(q.reglages.categories, q.reglages.difficultes);
  if (reserve.length === 0) throw new ErreurUndertom('categories', 'Aucune paire de mots ne correspond à ce choix.');
  let neuves = reserve.filter((x) => !q.pairesJouees.includes(x.id));
  if (neuves.length === 0) {
    const derniere = q.pairesJouees[q.pairesJouees.length - 1];
    const ids = new Set(reserve.map((x) => x.id));
    q.pairesJouees = q.pairesJouees.filter((id) => !ids.has(id));
    neuves = reserve.length > 1 ? reserve.filter((x) => x.id !== derniere) : reserve;
  }
  const paire = h.choisir(neuves);
  const civilsPrennentA = h.pile();
  const motCivils = civilsPrennentA ? paire.mots[0] : paire.mots[1];
  const motTaupes = civilsPrennentA ? paire.mots[1] : paire.mots[0];
  q.pairesJouees = [...q.pairesJouees.filter((id) => id !== paire.id), paire.id];

  // Les rôles.
  const { taupes, ardoises } = q.reglages.composition;
  const melange = h.melanger(q.joueurs.map((j) => j.id));
  const roles: Record<string, Role> = {};
  melange.forEach((id, i) => {
    roles[id] = i < taupes ? 'taupe' : i < taupes + ardoises ? 'ardoise' : 'civil';
  });

  const numero = q.manchesJouees + 1;
  q.manche = {
    numero,
    paireId: paire.id,
    categorie: paire.categorie,
    difficulte: paire.difficulte,
    motCivils,
    motTaupes,
    roles,
    vus: [],
    eliminations: [],
    tour: 0,
    tourEntreVotes: 0,
    sens: h.pile() ? 'horaire' : 'antihoraire',
    ordre: [],
    vote: null,
    tentatives: [],
    indices: [],
    resultat: null,
    journal: [{ type: 'distribution', manche: numero }],
  };
  q.phase = 'distribution';
  q.rng = h.etat();
  return q;
}

/** Garde les joueurs et les réglages, change les mots et les rôles. */
export function mancheSuivante(p: Partie): Partie {
  exigerPhase(p, 'fin');
  return lancerManche(p);
}

/** Retour aux réglages. Une manche non terminée est abandonnée sans points. */
export function revenirAuxReglages(p: Partie): Partie {
  const q = cloner(p);
  q.phase = 'reglages';
  q.manche = null;
  return q;
}

/**
 * Ce que le joueur a le droit de voir : son mot, ou qu'il est l'Ardoise.
 * Jamais « civil » ni « taupe » : la taupe ne se sait pas taupe.
 * Disponible pendant toute la manche (« revoir mon mot »), pas à la fin
 * (tout est alors dévoilé par `revelation`).
 */
export function vueSecrete(p: Partie, id: string): VueSecrete {
  exigerPhase(p, 'distribution', 'parole', 'vote', 'elimination', 'ardoise');
  const m = exigerManche(p);
  const j = exigerJoueur(p, id);
  const role = m.roles[id];
  if (role === undefined) throw new ErreurUndertom('joueur-inconnu', `${j.nom} ne joue pas cette manche.`);
  if (role === 'ardoise') return { joueur: id, nom: j.nom, type: 'ardoise' };
  return { joueur: id, nom: j.nom, type: 'mot', mot: role === 'taupe' ? m.motTaupes : m.motCivils };
}

/** Le joueur a vu son mot et rendu l'appareil. */
export function marquerVu(p: Partie, id: string): Partie {
  exigerPhase(p, 'distribution');
  const m = exigerManche(p);
  exigerJoueur(p, id);
  if (m.vus.includes(id)) return p;
  const q = cloner(p);
  (q.manche as Manche).vus.push(id);
  return q;
}

/** Les joueurs qui n'ont pas encore vu leur mot, dans l'ordre de la table. */
export function restentAVoir(p: Partie): string[] {
  const m = exigerManche(p);
  return p.joueurs.filter((j) => !m.vus.includes(j.id)).map((j) => j.id);
}

// ---------------------------------------------------------------------------
// Parole

/**
 * Ordre de parole : premier tiré parmi les survivants non-Ardoise (ou parmi
 * tous si la variante le permet), puis le sens du tour.
 * `apresVote` : premier tour d'une série (début de manche ou après une élimination).
 */
function nouveauTour(q: Partie, h: Hasard, apresVote: boolean): void {
  const m = q.manche as Manche;
  const vivants = q.joueurs.map((j) => j.id).filter((id) => estVivant(m, id));
  const eligibles = q.reglages.ardoiseEnPremier ? vivants : vivants.filter((id) => m.roles[id] !== 'ardoise');
  const premier = h.choisir(eligibles);
  const tableau = m.sens === 'horaire' ? vivants : [...vivants].reverse();
  const i = tableau.indexOf(premier);
  m.tour += 1;
  m.tourEntreVotes = apresVote ? 1 : m.tourEntreVotes + 1;
  m.ordre = [...tableau.slice(i), ...tableau.slice(0, i)];
  m.vote = null;
  noter(m, { type: 'tour-de-parole', tour: m.tour, premier, sens: m.sens });
  q.phase = 'parole';
}

/** Tout le monde a vu son mot : premier tour de parole. */
export function commencerParole(p: Partie): Partie {
  exigerPhase(p, 'distribution');
  if (restentAVoir(p).length > 0) {
    throw new ErreurUndertom('distribution-incomplete', 'Tout le monde n’a pas encore vu son mot.');
  }
  const q = cloner(p);
  const h = new Hasard(q.rng);
  nouveauTour(q, h, true);
  q.rng = h.etat();
  return q;
}

/** Les tours de parole qui restent avant le vote prévu (0 : place au vote). */
export function toursRestants(p: Partie): number {
  if (p.phase !== 'parole' || p.manche === null) return 0;
  return Math.max(0, p.reglages.toursAvantVote - p.manche.tourEntreVotes);
}

/**
 * Le tour de parole est fini et les réglages en prévoient un autre avant le
 * vote : nouveau tour, mêmes survivants, même sens, premier retiré au sort.
 */
export function tourSuivant(p: Partie): Partie {
  exigerPhase(p, 'parole');
  if (toursRestants(p) === 0) {
    throw new ErreurUndertom('parole', 'Les tours prévus sont faits : place au vote.');
  }
  const q = cloner(p);
  const h = new Hasard(q.rng);
  nouveauTour(q, h, false);
  q.rng = h.etat();
  return q;
}

/** Nettoie un mot noté au carnet : espaces de bord ôtés, espaces internes réduits. */
export function nettoyerIndice(mot: string): string {
  return mot.replace(/\s+/g, ' ').trim();
}

/**
 * Note au carnet le mot que ce joueur vient de dire, pour le tour en cours.
 * Un mot vide efface ce qu'il avait noté à ce tour (la table peut ne rien noter).
 * Refusé : un mot trop long, ou son propre mot secret (on ne dit jamais son mot).
 */
export function noterIndice(p: Partie, joueur: string, mot: string): Partie {
  exigerPhase(p, 'parole');
  const m = exigerManche(p);
  exigerVivant(p, m, joueur);
  const propre = nettoyerIndice(mot);
  if ([...propre].length > INDICE_LONGUEUR_MAX) {
    throw new ErreurUndertom('indice', `Un mot ou une courte expression : ${INDICE_LONGUEUR_MAX} caractères au plus.`);
  }
  const role = m.roles[joueur];
  const sien = role === 'civil' ? m.motCivils : role === 'taupe' ? m.motTaupes : null;
  if (sien !== null && propre !== '' && memeMot(propre, sien)) {
    throw new ErreurUndertom('indice', 'On ne dit jamais son propre mot. Notez celui que la table a entendu.');
  }
  const q = cloner(p);
  const mq = q.manche as Manche;
  mq.indices = mq.indices.filter((x) => !(x.joueur === joueur && x.tour === mq.tour));
  if (propre !== '') mq.indices.push({ joueur, tour: mq.tour, mot: propre });
  return q;
}

/** Le mot noté par ce joueur au tour en cours, ou `null`. */
export function indiceDuTour(p: Partie, joueur: string): string | null {
  const m = p.manche;
  if (m === null) return null;
  return m.indices.find((x) => x.joueur === joueur && x.tour === m.tour)?.mot ?? null;
}

// ---------------------------------------------------------------------------
// Vote

/** Fin de la parole : on passe au vote (mode des réglages, ou celui demandé). */
export function ouvrirVote(p: Partie, mode: ModeVote = p.reglages.modeVote): Partie {
  exigerPhase(p, 'parole');
  if (mode !== 'main-levee' && mode !== 'secret') throw new ErreurUndertom('vote', `Mode de vote inconnu : ${String(mode)}.`);
  const q = cloner(p);
  const m = q.manche as Manche;
  m.vote = {
    mode,
    tourDeVote: 1,
    candidats: [...m.ordre],
    votants: [...m.ordre],
    bulletins: {},
    decomptes: [],
  };
  noter(m, { type: 'vote-ouvert', tour: m.tour, mode });
  q.phase = 'vote';
  return q;
}

/**
 * La table s'est trop pressée : on referme le vote et on retourne au comptoir,
 * au même tour. Seulement tant que personne n'a rien décidé (aucun bulletin,
 * pas de revote).
 */
export function annulerVote(p: Partie): Partie {
  exigerPhase(p, 'vote');
  const v = exigerManche(p).vote;
  if (v === null || v.tourDeVote !== 1 || Object.keys(v.bulletins).length > 0) {
    throw new ErreurUndertom('vote', 'Le vote a commencé : on va jusqu’au bout.');
  }
  const q = cloner(p);
  const m = q.manche as Manche;
  m.vote = null;
  noter(m, { type: 'vote-annule', tour: m.tour });
  q.phase = 'parole';
  return q;
}

function exigerVote(p: Partie, mode: ModeVote): Vote {
  exigerPhase(p, 'vote');
  const v = exigerManche(p).vote;
  if (v === null) throw new ErreurUndertom('vote', 'Aucun vote ouvert.');
  if (v.mode !== mode) throw new ErreurUndertom('vote', `Le vote en cours est ${v.mode === 'secret' ? 'secret' : 'à main levée'}.`);
  return v;
}

function eliminer(q: Partie, id: string, par: ModeElimination): void {
  const m = q.manche as Manche;
  const role = m.roles[id] as Role;
  const e: Elimination = { joueur: id, role, tour: m.tour, par };
  m.eliminations.push(e);
  noter(m, { type: 'elimination', joueur: id, role, par });
  q.phase = 'elimination';
}

/** Vote à main levée : la table a désigné ce joueur. */
export function designer(p: Partie, id: string): Partie {
  exigerVote(p, 'main-levee');
  const m = exigerManche(p);
  exigerVivant(p, m, id);
  const q = cloner(p);
  eliminer(q, id, 'main-levee');
  return q;
}

/** Vote à main levée, la table ne se décide pas : tirage au sort parmi les ex-aequo. */
export function departagerAuSort(p: Partie, exAequo: readonly string[]): Partie {
  exigerVote(p, 'main-levee');
  const m = exigerManche(p);
  const parmi = [...new Set(exAequo)];
  if (parmi.length < 2) throw new ErreurUndertom('vote', 'Il faut au moins deux joueurs à départager.');
  for (const id of parmi) exigerVivant(p, m, id);
  const q = cloner(p);
  const h = new Hasard(q.rng);
  const designe = h.choisir(parmi);
  q.rng = h.etat();
  noter(q.manche as Manche, { type: 'tirage', parmi, designe });
  eliminer(q, designe, 'tirage');
  return q;
}

/** Vote secret : les votants qui n'ont pas encore glissé leur bulletin, dans l'ordre. */
export function votantsRestants(p: Partie): string[] {
  const v = exigerManche(p).vote;
  if (v === null || v.mode !== 'secret') return [];
  return v.votants.filter((id) => !(id in v.bulletins));
}

/** Pour qui ce votant peut voter : les candidats, sauf lui-même. */
export function choixPossibles(p: Partie, votant: string): string[] {
  const v = exigerManche(p).vote;
  if (v === null) return [];
  return v.candidats.filter((id) => id !== votant);
}

/**
 * Vote secret : un bulletin. Quand le dernier est déposé, on dépouille :
 * une tête → éliminée ; égalité au premier tour → revote entre les ex-aequo ;
 * égalité au second → tirage au sort entre eux.
 */
export function deposerBulletin(p: Partie, votant: string, cible: string): Partie {
  const v0 = exigerVote(p, 'secret');
  if (!v0.votants.includes(votant)) throw new ErreurUndertom('vote', `${nomDe(p, votant)} ne vote pas.`);
  if (votant in v0.bulletins) throw new ErreurUndertom('vote', `${nomDe(p, votant)} a déjà voté.`);
  if (votant === cible) throw new ErreurUndertom('vote', 'On ne vote pas contre soi-même.');
  if (!v0.candidats.includes(cible)) throw new ErreurUndertom('vote', `${nomDe(p, cible)} ne peut pas être désigné.`);

  const q = cloner(p);
  const m = q.manche as Manche;
  const v = m.vote as Vote;
  v.bulletins[votant] = cible;
  if (v.votants.some((id) => !(id in v.bulletins))) return q;

  // Dépouillement.
  const voix: Record<string, number> = {};
  for (const c of v.candidats) voix[c] = 0;
  for (const c of Object.values(v.bulletins)) voix[c] = (voix[c] ?? 0) + 1;
  const max = Math.max(...Object.values(voix));
  const enTete = v.candidats.filter((c) => voix[c] === max);
  v.decomptes.push({ tourDeVote: v.tourDeVote, voix, enTete });

  if (enTete.length === 1) {
    eliminer(q, enTete[0] as string, 'secret');
  } else if (v.tourDeVote === 1) {
    noter(m, { type: 'egalite', exAequo: enTete, suite: 'revote' });
    v.tourDeVote = 2;
    v.candidats = enTete;
    v.bulletins = {};
  } else {
    noter(m, { type: 'egalite', exAequo: enTete, suite: 'tirage' });
    const h = new Hasard(q.rng);
    const designe = h.choisir(enTete);
    q.rng = h.etat();
    noter(m, { type: 'tirage', parmi: enTete, designe });
    eliminer(q, designe, 'tirage');
  }
  return q;
}

// ---------------------------------------------------------------------------
// Élimination, Ardoise, victoire

/** Les survivants d'un rôle donné. */
function vivantsDeRole(m: Manche, role: Role): number {
  return Object.entries(m.roles).filter(([id, r]) => r === role && estVivant(m, id)).length;
}

/**
 * Le camp vainqueur d'après les survivants, ou `null` si la manche continue.
 *  - Civils : plus aucune taupe ni ardoise en jeu.
 *  - Infiltrés : il ne reste qu'un seul civil (ou aucun).
 */
export function campVainqueur(m: Manche): Exclude<Camp, 'ardoise'> | null {
  const infiltres = vivantsDeRole(m, 'taupe') + vivantsDeRole(m, 'ardoise');
  const civils = vivantsDeRole(m, 'civil');
  if (infiltres === 0) return 'civils';
  if (civils <= 1) return 'infiltres';
  return null;
}

function terminer(q: Partie, camp: Camp, ardoiseGagnante?: string): void {
  const m = q.manche as Manche;
  const b = q.reglages.bareme;
  const gagnants =
    camp === 'ardoise'
      ? [ardoiseGagnante as string]
      : q.joueurs
          .map((j) => j.id)
          .filter((id) => (camp === 'civils' ? m.roles[id] === 'civil' : m.roles[id] !== 'civil'));
  const points: Record<string, number> = {};
  for (const j of q.joueurs) {
    const role = m.roles[j.id] as Role;
    const gagne = gagnants.includes(j.id);
    const pts = !gagne ? 0 : role === 'civil' ? b.civil : role === 'taupe' ? b.taupe : b.ardoise;
    points[j.id] = pts;
    j.points += pts;
  }
  m.resultat = { camp, gagnants, points };
  m.vote = null;
  noter(m, { type: 'victoire', camp, gagnants });
  q.manchesJouees += 1;
  q.phase = 'fin';
}

/** Victoire, ou tour de parole suivant. */
function suite(q: Partie, h: Hasard): void {
  const m = q.manche as Manche;
  const camp = campVainqueur(m);
  if (camp !== null) terminer(q, camp);
  else nouveauTour(q, h, true);
}

/** La dernière élimination de la manche (ou `null`). */
export function derniereElimination(p: Partie): Elimination | null {
  const m = p.manche;
  if (m === null) return null;
  return m.eliminations[m.eliminations.length - 1] ?? null;
}

/**
 * Après la révélation (ou après la tentative de l'Ardoise) : l'Ardoise
 * éliminée tente sa chance (si la maison la lui laisse), sinon on vérifie la
 * victoire, sinon nouveau tour.
 */
export function continuer(p: Partie): Partie {
  exigerPhase(p, 'elimination', 'ardoise');
  const q = cloner(p);
  const m = q.manche as Manche;
  const h = new Hasard(q.rng);
  const elim = m.eliminations[m.eliminations.length - 1] as Elimination;

  if (q.phase === 'elimination') {
    if (elim.role === 'ardoise' && q.reglages.derniereChance) {
      q.phase = 'ardoise';
      return q;
    }
    suite(q, h);
  } else {
    const tentative = m.tentatives.find((t) => t.joueur === elim.joueur);
    if (!tentative) throw new ErreurUndertom('phase', 'L’Ardoise n’a pas encore proposé de mot.');
    if (tentative.reussie) terminer(q, 'ardoise', elim.joueur);
    else suite(q, h);
  }
  q.rng = h.etat();
  return q;
}

/**
 * L'Ardoise éliminée propose le mot des civils (une seule fois). Une chaîne
 * vide vaut abandon. Le résultat est rangé dans `manche.tentatives` ; on
 * reste à l'étape `ardoise` pour l'afficher, puis `continuer`.
 */
export function tenterMot(p: Partie, proposition: string): Partie {
  exigerPhase(p, 'ardoise');
  const m = exigerManche(p);
  const elim = m.eliminations[m.eliminations.length - 1] as Elimination;
  if (m.tentatives.some((t) => t.joueur === elim.joueur)) {
    throw new ErreurUndertom('phase', 'L’Ardoise a déjà tenté sa chance.');
  }
  const q = cloner(p);
  const mq = q.manche as Manche;
  const propre = proposition.replace(/\s+/g, ' ').trim();
  const reussie = memeMot(propre, mq.motCivils);
  mq.tentatives.push({ joueur: elim.joueur, proposition: propre, reussie });
  noter(mq, { type: 'tentative', joueur: elim.joueur, proposition: propre, reussie });
  return q;
}

/** La tentative de l'Ardoise en cours d'affichage (étape `ardoise`), ou `null`. */
export function tentativeEnCours(p: Partie): { joueur: string; proposition: string; reussie: boolean } | null {
  if (p.phase !== 'ardoise' || p.manche === null) return null;
  const elim = derniereElimination(p);
  return p.manche.tentatives.find((t) => t.joueur === elim?.joueur) ?? null;
}

// ---------------------------------------------------------------------------
// Lectures pour le client

/**
 * Ce que la table sait du rôle de ce joueur : `null` tant qu'il est à table
 * (sauf en fin de manche, où tout se dévoile). À l'aveugle, un raccompagné
 * n'est que « civil » ou « infiltré » — sauf l'Ardoise qui tente sa dernière
 * chance : elle se dévoile en la tentant.
 *
 * Marche aussi sur la partie masquée du salon en ligne, où un infiltré
 * raccompagné à l'aveugle est écrit « taupe ».
 */
export function roleAnnonce(p: Partie, joueur: string): RoleAnnonce | null {
  const m = p.manche;
  if (m === null) return null;
  const role = m.roles[joueur];
  if (role === undefined) return null;
  if (p.phase === 'fin') return role;
  const e = m.eliminations.find((x) => x.joueur === joueur);
  if (!e) return null;
  if (p.reglages.devoilement === 'role' || role === 'civil') return role;
  const derniere = m.eliminations[m.eliminations.length - 1];
  const tente = (p.phase === 'ardoise' && derniere?.joueur === joueur) || m.tentatives.some((t) => t.joueur === joueur);
  return role === 'ardoise' && tente ? 'ardoise' : 'infiltre';
}

/** Les survivants, dans l'ordre de la table. */
export function survivants(p: Partie): string[] {
  const m = p.manche;
  if (m === null) return p.joueurs.map((j) => j.id);
  return p.joueurs.map((j) => j.id).filter((id) => estVivant(m, id));
}

/** L'ordre de parole du tour en cours. */
export function ordreDeParole(p: Partie): string[] {
  return p.manche ? [...p.manche.ordre] : [];
}

/** Une ligne du carnet : un membre et les mots qu'il a dits, tour par tour. */
export interface LigneCarnet {
  id: string;
  nom: string;
  /** Sa place autour de la table (0, 1…). */
  place: number;
  elimine: boolean;
  /** Le rôle, seulement s'il est révélé (éliminé, ou fin de manche) ; « infiltré » à l'aveugle. */
  role: RoleAnnonce | null;
  /** Tour d'élimination, ou `null`. */
  sortiAuTour: number | null;
  /** Un élément par tour où il était à table (1 à `tours`) : son mot, ou `null` s'il n'a rien noté. */
  mots: { tour: number; mot: string | null }[];
}

export interface Carnet {
  /** Tours de parole joués ou en cours. */
  tours: number;
  lignes: LigneCarnet[];
}

/**
 * Le carnet de la manche : pour chaque membre, dans l'ordre de la table, les
 * mots notés tour par tour. Ne contient jamais de mot secret, seulement ce
 * que chacun a dit ; le rôle n'apparaît que pour les éliminés (ou à la fin).
 */
export function carnet(p: Partie): Carnet {
  const m = p.manche;
  if (m === null) return { tours: 0, lignes: [] };
  const fin = p.phase === 'fin';
  const lignes = p.joueurs.map((j, place): LigneCarnet => {
    const e = m.eliminations.find((x) => x.joueur === j.id) ?? null;
    const dernierTour = e ? e.tour : m.tour;
    const mots: LigneCarnet['mots'] = [];
    for (let t = 1; t <= dernierTour; t++) {
      mots.push({ tour: t, mot: m.indices.find((x: Indice) => x.joueur === j.id && x.tour === t)?.mot ?? null });
    }
    return {
      id: j.id,
      nom: j.nom,
      place,
      elimine: e !== null,
      role: e !== null || fin ? roleAnnonce(p, j.id) : null,
      sortiAuTour: e ? e.tour : null,
      mots,
    };
  });
  return { tours: m.tour, lignes };
}

/** Tout ce qu'on dévoile en fin de manche. */
export interface Revelation {
  camp: Camp;
  motCivils: string;
  motTaupes: string;
  joueurs: { id: string; nom: string; role: Role; elimine: boolean; gagnant: boolean; pointsManche: number; pointsTotal: number }[];
}

export function revelation(p: Partie): Revelation {
  exigerPhase(p, 'fin');
  const m = exigerManche(p);
  const r = m.resultat as NonNullable<Manche['resultat']>;
  return {
    camp: r.camp,
    motCivils: m.motCivils,
    motTaupes: m.motTaupes,
    joueurs: p.joueurs.map((j) => ({
      id: j.id,
      nom: j.nom,
      role: m.roles[j.id] as Role,
      elimine: !estVivant(m, j.id),
      gagnant: r.gagnants.includes(j.id),
      pointsManche: r.points[j.id] ?? 0,
      pointsTotal: j.points,
    })),
  };
}

/** Le classement de la soirée, du plus de points au moins (à égalité : ordre de la table). */
export function classement(p: Partie): Joueur[] {
  return p.joueurs.map((j, i) => ({ j, i })).sort((a, b) => b.j.points - a.j.points || a.i - b.i).map(({ j }) => ({ ...j }));
}
