/**
 * Les types de Undertom. Tout l'état d'une partie est une donnée JSON pure :
 * `JSON.stringify` puis `restaurer` rendent exactement la même partie, hasard
 * compris — de quoi reprendre après un rechargement de page.
 */

import type { Composition } from './composition.js';
import type { Difficulte, IdCategorie } from './mots.js';

/** Le rôle secret d'un joueur. Un civil et une taupe ne connaissent pas le leur. */
export type Role = 'civil' | 'taupe' | 'ardoise';

/** Qui a gagné la manche. `ardoise` : une Ardoise éliminée a trouvé le mot, elle gagne seule. */
export type Camp = 'civils' | 'infiltres' | 'ardoise';

/**
 * L'étape en cours — c'est elle qui dit au client quel écran afficher.
 *  - `reglages` : noms, composition, catégories ;
 *  - `distribution` : chacun vient voir son mot ;
 *  - `parole` : chacun dit un mot, dans l'ordre affiché ;
 *  - `vote` : la table désigne quelqu'un (main levée) ou les bulletins circulent (secret) ;
 *  - `elimination` : le rôle de l'éliminé est révélé ;
 *  - `ardoise` : l'Ardoise éliminée tente le mot des civils ;
 *  - `fin` : mots, rôles et points dévoilés.
 */
export type Phase = 'reglages' | 'distribution' | 'parole' | 'vote' | 'elimination' | 'ardoise' | 'fin';

export type ModeVote = 'main-levee' | 'secret';

/** Sens du tour de parole autour de la table (l'ordre de la liste des joueurs). */
export type Sens = 'horaire' | 'antihoraire';

export interface Joueur {
  /** Identifiant stable (`j1`, `j2`…), qui survit aux renommages. */
  id: string;
  nom: string;
  /** Points cumulés sur la soirée. */
  points: number;
}

export interface Bareme {
  civil: number;
  taupe: number;
  ardoise: number;
}

export interface Reglages {
  composition: Composition;
  /** Faux : la composition suit la suggestion quand le nombre de joueurs change. */
  compositionManuelle: boolean;
  categories: IdCategorie[];
  difficultes: Difficulte[];
  modeVote: ModeVote;
  /** Durée conseillée de la parole par joueur, en secondes (le moteur ne la décompte pas). */
  minuteurParole: number | null;
  /** Tours de parole avant chaque vote (1 à 3) ; refaits après chaque élimination. */
  toursAvantVote: number;
  bareme: Bareme;
  /**
   * Ce que la table apprend quand le videur raccompagne quelqu'un :
   *  - `role` (règle de la maison) : civil, taupe ou Ardoise ;
   *  - `camp` (« à l'aveugle ») : seulement civil ou infiltré. Une Ardoise
   *    qui tente sa dernière chance se dévoile en la tentant.
   */
  devoilement: Devoilement;
  /** L'Ardoise raccompagnée tente le mot des civils (règle de la maison : oui). */
  derniereChance: boolean;
  /** Une Ardoise peut être tirée pour parler la première (règle de la maison : non). */
  ardoiseEnPremier: boolean;
}

export type Devoilement = 'role' | 'camp';

/** Les variantes de la maison, réglables ensemble. */
export type Variantes = Pick<Reglages, 'devoilement' | 'derniereChance' | 'ardoiseEnPremier'>;

/** Ce que la table sait du rôle d'un raccompagné : le rôle, ou « infiltré » à l'aveugle. */
export type RoleAnnonce = Role | 'infiltre';

/** Comment l'éliminé a été désigné. */
export type ModeElimination = 'main-levee' | 'secret' | 'tirage';

export interface Elimination {
  joueur: string;
  role: Role;
  /** Le tour de parole au bout duquel il est tombé. */
  tour: number;
  par: ModeElimination;
}

export interface TentativeArdoise {
  joueur: string;
  proposition: string;
  reussie: boolean;
}

/** Le décompte d'un tour de vote secret terminé. */
export interface Decompte {
  tourDeVote: 1 | 2;
  /** Voix par joueur désignable (0 compris). */
  voix: Record<string, number>;
  /** Les joueurs en tête (un seul : il est éliminé). */
  enTete: string[];
}

export interface Vote {
  mode: ModeVote;
  /** 1 : premier tour ; 2 : revote entre les ex-aequo. */
  tourDeVote: 1 | 2;
  /** Qui peut être désigné. */
  candidats: string[];
  /** Qui vote (vote secret) : les survivants, dans l'ordre de parole. */
  votants: string[];
  /** Bulletins déposés : votant → désigné. Secret : le client ne les montre pas. */
  bulletins: Record<string, string>;
  decomptes: Decompte[];
}

/**
 * Le mot qu'un joueur a dit à voix haute pendant un tour de parole, noté pour
 * le carnet. Jamais un mot secret : seulement ce que la table a entendu.
 */
export interface Indice {
  joueur: string;
  /** Le tour de parole (1, 2…) où il l'a dit. */
  tour: number;
  mot: string;
}

export interface ResultatManche {
  camp: Camp;
  /** Tous les joueurs du camp gagnant, éliminés compris (l'Ardoise seule si elle a trouvé). */
  gagnants: string[];
  /** Points marqués pendant cette manche, par joueur (0 pour les perdants). */
  points: Record<string, number>;
}

/** Ce qui s'est passé, dans l'ordre : de quoi animer sans rien deviner. */
export type Evenement =
  | { type: 'distribution'; manche: number }
  | { type: 'tour-de-parole'; tour: number; premier: string; sens: Sens }
  | { type: 'vote-ouvert'; tour: number; mode: ModeVote }
  | { type: 'vote-annule'; tour: number }
  | { type: 'egalite'; exAequo: string[]; suite: 'revote' | 'tirage' }
  | { type: 'tirage'; parmi: string[]; designe: string }
  | { type: 'elimination'; joueur: string; role: Role; par: ModeElimination }
  | { type: 'tentative'; joueur: string; proposition: string; reussie: boolean }
  | { type: 'victoire'; camp: Camp; gagnants: string[] };

export interface Manche {
  numero: number;
  paireId: string;
  categorie: IdCategorie;
  difficulte: Difficulte;
  motCivils: string;
  motTaupes: string;
  roles: Record<string, Role>;
  /** Joueurs ayant déjà vu leur mot pendant la distribution. */
  vus: string[];
  eliminations: Elimination[];
  /** Tour de parole en cours (1, 2…), compté depuis le début de la manche. */
  tour: number;
  /** Rang du tour en cours depuis le dernier vote (1 à `toursAvantVote`). */
  tourEntreVotes: number;
  sens: Sens;
  /** Survivants dans l'ordre de parole du tour (le premier n'est jamais une Ardoise). */
  ordre: string[];
  vote: Vote | null;
  tentatives: TentativeArdoise[];
  /** Les mots notés au carnet, dans l'ordre où ils ont été notés. */
  indices: Indice[];
  resultat: ResultatManche | null;
  journal: Evenement[];
}

export interface Partie {
  version: 1;
  /** État du générateur aléatoire. */
  rng: number;
  phase: Phase;
  /** Les joueurs dans l'ordre de la table. */
  joueurs: Joueur[];
  prochainId: number;
  reglages: Reglages;
  /** Paires déjà jouées dans la soirée (ids), pour ne pas les resservir. */
  pairesJouees: string[];
  manchesJouees: number;
  manche: Manche | null;
}

/** Ce qu'un joueur a le droit de voir quand il prend l'appareil. */
export type VueSecrete =
  | { joueur: string; nom: string; type: 'mot'; mot: string }
  | { joueur: string; nom: string; type: 'ardoise' };
