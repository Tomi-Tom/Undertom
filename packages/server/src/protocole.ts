/**
 * Le contrat réseau du salon privé : ce que le téléphone envoie, ce que le
 * salon répond. Lu par le serveur, le Worker et le client (types seulement,
 * plus quelques constantes sans dépendance).
 *
 * Le salon fait autorité : il fait tourner le moteur et n'envoie à chacun que
 * sa **vue** (`VueSalon`) — son mot à lui seul, jamais le rôle d'un autre
 * avant qu'il soit révélé, jamais le mot des civils à l'Ardoise.
 */

import type { Bareme, Composition, Devoilement, Difficulte, IdCategorie, ModeVote, Partie, VueSecrete } from '@undertom/engine';

/** Le chemin du canal, sur le serveur local comme sur le Worker. */
export const CHEMIN_CANAL = '/ws';

/** Version du contrat : un client trop ancien est prié de recharger. */
export const VERSION_PROTOCOLE = 1;

/**
 * Codes de salon : quatre lettres, sans I ni O (pris pour 1 et 0), comme les
 * tables de Motustom. 24⁴ ≈ 330 000 codes, lisibles à voix haute.
 */
export const ALPHABET_CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const LONGUEUR_CODE = 4;

/**
 * Le plus gros message accepté d'un téléphone (en caractères). Le plus gros
 * message légitime est le choix de la carte des mots : avec toute la
 * bibliothèque cochée (555 thèmes), ses identifiants pèsent près de 10 000
 * caractères.
 */
export const TAILLE_MESSAGE_MAX = 16384;

/** Met un code saisi au propre : majuscules, sans espaces ni tirets, O→… refusé. */
export function normaliserCode(brut: string): string | null {
  const c = brut
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[\s\-_.]/g, '');
  if (c.length !== LONGUEUR_CODE) return null;
  for (const ch of c) if (!ALPHABET_CODE.includes(ch)) return null;
  return c;
}

/** Un code au hasard. `aleatoire` rend un réel dans [0, 1). */
export function genererCode(aleatoire: () => number = Math.random): string {
  let c = '';
  for (let i = 0; i < LONGUEUR_CODE; i++) c += ALPHABET_CODE[Math.floor(aleatoire() * ALPHABET_CODE.length)];
  return c;
}

// ---------------------------------------------------------------------------
// Du téléphone au salon

/** Réglages que le patron peut toucher (un seul à la fois, ou plusieurs). */
export interface ChangementReglages {
  composition?: Composition | null;
  categories?: IdCategorie[];
  difficultes?: Difficulte[];
  modeVote?: ModeVote;
  minuteurParole?: number | null;
  toursAvantVote?: number;
  bareme?: Bareme;
  /** Les variantes de la maison (voir `definirVariantes` du moteur). */
  devoilement?: Devoilement;
  derniereChance?: boolean;
  ardoiseEnPremier?: boolean;
}

export type MessageClient =
  /** S'asseoir (nom) ou reprendre sa place (jeton). Toujours le premier message. */
  | { t: 'entrer'; nom?: string; jeton?: string; v?: number }
  | { t: 'reglages'; changement: ChangementReglages }
  | { t: 'lancer' }
  /** J'ai lu mon mot au judas. */
  | { t: 'vu' }
  /** Le patron n'attend plus ceux qui ne sont pas venus au judas. */
  | { t: 'ne-plus-attendre' }
  /** Mon mot pour la table, à mon tour. */
  | { t: 'indice'; mot: string }
  /** Le patron passe le tour de celui qui parle. */
  | { t: 'passer' }
  | { t: 'ouvrir-vote' }
  | { t: 'voter'; cible: string }
  /** Le patron clôt le vote : ceux qui n'ont pas voté s'abstiennent. */
  | { t: 'clore-vote' }
  | { t: 'continuer' }
  /** Le culot de l'Ardoise (elle seule). Vide : elle renonce. */
  | { t: 'tenter'; mot: string }
  | { t: 'manche-suivante' }
  /** Le patron ramène tout le monde au salon (abandonne la manche en cours). */
  | { t: 'au-salon' }
  | { t: 'expulser'; joueur: string }
  | { t: 'ceder'; joueur: string }
  | { t: 'partir' }
  | { t: 'ping' };

// ---------------------------------------------------------------------------
// Du salon au téléphone

export interface MembreVue {
  /** L'identifiant du joueur au moteur (`j3`), ou celui du siège pour qui attend la prochaine manche. */
  id: string;
  nom: string;
  /** Sa place : l'insigne et la couleur de sa carte. */
  place: number;
  connecte: boolean;
  /** Déconnecté depuis trop longtemps : son tour passe, son vote compte comme abstention. */
  absent: boolean;
  hote: boolean;
  /** Joue la manche en cours (faux : il attend la suivante, ou il est parti). */
  enJeu: boolean;
  /** Parti ou expulsé en pleine manche : il disparaîtra à la fin de la manche. */
  parti: boolean;
  points: number;
}

/** Le tour de parole vu du salon. */
export interface ParoleVue {
  /** Rang de celui qui parle dans l'ordre du tour ; égal à la longueur de l'ordre quand tout le monde a parlé. */
  pos: number;
  /** Fin du temps de parole (horloge du salon), si un minuteur est réglé. */
  jusqua: number | null;
  /** Les joueurs dont le tour a été passé, à ce tour. */
  passes: string[];
}

export interface VoteVue {
  mode: ModeVote;
  tourDeVote: 1 | 2;
  candidats: string[];
  votants: string[];
  /** Qui a déjà glissé son jeton (jamais pour qui, en vote secret). */
  ontVote: string[];
  /** Mon jeton, s'il est déposé. */
  monBulletin: string | null;
  /** Vote à découvert seulement : qui a voté contre qui. */
  bulletins: Record<string, string> | null;
}

/** Le dernier dépouillement, à mettre en scène une fois. */
export interface ScrutinVue {
  /** Numéro croissant : le téléphone sait s'il l'a déjà montré. */
  n: number;
  voix: Record<string, number>;
  enTete: string[];
  tourDeVote: 1 | 2;
  suite: 'elimine' | 'revote' | 'tirage';
  designe: string | null;
  abstentions: number;
}

export interface VueSalon {
  code: string;
  moi: string;
  hote: string;
  membres: MembreVue[];
  /**
   * La partie telle que ce joueur a le droit de la voir : mots et rôles
   * masqués (les rôles inconnus sont écrits « civil »), hasard retiré. À
   * l'aveugle, un infiltré raccompagné est écrit « taupe » (lire avec
   * `roleAnnonce`). À la fin de manche, tout est dévoilé.
   */
  partie: Partie;
  /** Mon mot (ou « tu es l'Ardoise »), seulement à moi, seulement pendant la manche. */
  secret: VueSecrete | null;
  parole: ParoleVue | null;
  vote: VoteVue | null;
  scrutin: ScrutinVue | null;
  /** Quand l'élimination en cours met fin à la manche (le téléphone ne peut pas le calculer). */
  finApresElimination: boolean;
  /** L'horloge du salon, pour caler les minuteurs. */
  maintenant: number;
  rev: number;
}

export type MessageServeur =
  | { t: 'bienvenue'; code: string; moi: string; jeton: string }
  | { t: 'etat'; vue: VueSalon }
  | { t: 'erreur'; message: string; code?: CodeErreurSalon }
  /** La connexion est fermée par le salon : expulsé, parti, remplacé par un autre onglet. */
  | { t: 'adieu'; raison: 'expulse' | 'parti' | 'remplace' | 'ferme' }
  | { t: 'pong' };

export type CodeErreurSalon =
  | 'salon-inconnu'
  | 'salon-plein'
  | 'jeton-inconnu'
  | 'nom'
  | 'pas-assis'
  | 'pas-hote'
  | 'pas-ton-tour'
  | 'message'
  | 'debit'
  | 'version'
  | 'moteur';
