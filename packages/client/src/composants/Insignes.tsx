/**
 * Les membres du club : une couleur de joaillerie ET un insigne art déco.
 *
 * Vingt insignes pour vingt places : deux joueurs d'une même table n'ont
 * jamais le même dessin, si bien qu'on se reconnaît sans lire et sans voir
 * les couleurs. La couleur ne fait que doubler l'insigne.
 */

import { memo, type CSSProperties, type ReactNode } from 'react';

import type { RoleAnnonce } from '@undertom/engine';

export const COULEURS = [
  '#2e9d6a',
  '#c23a4a',
  '#3a6fd0',
  '#e09a2a',
  '#9461cf',
  '#27aeb0',
  '#ec7457',
  '#e8dcc0',
  '#de86ad',
  '#a7b1bc',
] as const;

export const INSIGNES = [
  'eventail',
  'soleil',
  'chevrons',
  'losange',
  'lune',
  'etoile',
  'coupe',
  'cle',
  'plume',
  'lotus',
  'tour',
  'eclair',
  'anneaux',
  'arches',
  'fontaine',
  'couronne',
  'ancre',
  'oeil',
  'sablier',
  'trefle',
] as const;

export type Insigne = (typeof INSIGNES)[number];

export interface Allure {
  couleur: string;
  insigne: Insigne;
}

/** L'allure du membre assis à la place `i` (0 à 19) : jamais deux fois le même insigne. */
export function allure(i: number): Allure {
  return {
    couleur: COULEURS[i % COULEURS.length] as string,
    insigne: INSIGNES[i % INSIGNES.length] as Insigne,
  };
}

/** Les dessins, une fois dans la page, en `currentColor`. */
export function DefinitionsSvg() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-laiton" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dd96" />
          <stop offset=".45" stopColor="#c9a24a" />
          <stop offset=".7" stopColor="#8e6a26" />
          <stop offset="1" stopColor="#e3c06c" />
        </linearGradient>
        <linearGradient id="g-laiton-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5a1e" />
          <stop offset=".5" stopColor="#f0d590" />
          <stop offset="1" stopColor="#7a5a1e" />
        </linearGradient>
        <radialGradient id="g-globe" cx=".5" cy=".7" r=".7">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset=".5" stopColor="#ffd58a" />
          <stop offset="1" stopColor="#c98a3a" />
        </radialGradient>
        <symbol id="i-eventail" viewBox="0 0 40 40">
          <path d="M20 34 L3 17 A24 24 0 0 1 37 17 Z" fill="currentColor" />
          <path d="M20 34 L9 11 M20 34 L20 8 M20 34 L31 11" stroke="#0e0c0b" strokeWidth="2" />
          <circle cx="20" cy="34" r="3" fill="currentColor" />
        </symbol>
        <symbol id="i-soleil" viewBox="0 0 40 40">
          <path d="M6 30 A14 14 0 0 1 34 30 Z" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="2.6">
            <path d="M20 12 V4 M10 15 L5 9 M30 15 L35 9 M5 23 H0 M35 23 H40" />
          </g>
          <rect x="2" y="32" width="36" height="3" fill="currentColor" />
        </symbol>
        <symbol id="i-chevrons" viewBox="0 0 40 40">
          <path d="M4 14 L20 4 L36 14 V20 L20 10 L4 20 Z M4 25 L20 15 L36 25 V31 L20 21 L4 31 Z" fill="currentColor" />
          <path d="M12 36 L20 31 L28 36 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-losange" viewBox="0 0 40 40">
          <path d="M20 2 L38 20 L20 38 L2 20 Z" fill="currentColor" />
          <path d="M20 10 L30 20 L20 30 L10 20 Z" fill="#0e0c0b" />
          <path d="M20 15 L25 20 L20 25 L15 20 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-lune" viewBox="0 0 40 40">
          <path d="M26 3 A17 17 0 1 0 37 28 A14 14 0 1 1 26 3 Z" fill="currentColor" />
          <path d="M31 6 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5 z" fill="currentColor" />
        </symbol>
        <symbol id="i-etoile" viewBox="0 0 40 40">
          <path d="M20 1 L24 16 L39 20 L24 24 L20 39 L16 24 L1 20 L16 16 Z" fill="currentColor" />
          <circle cx="20" cy="20" r="4" fill="#0e0c0b" />
        </symbol>
        <symbol id="i-coupe" viewBox="0 0 40 40">
          <path d="M4 5 H36 L22 21 V33 H29 V37 H11 V33 H18 V21 Z" fill="currentColor" />
          <circle cx="26" cy="11" r="3" fill="#0e0c0b" />
        </symbol>
        <symbol id="i-cle" viewBox="0 0 40 40">
          <circle cx="12" cy="20" r="9" fill="currentColor" />
          <circle cx="12" cy="20" r="4" fill="#0e0c0b" />
          <path d="M20 18 H38 V22 H35 V28 H31 V22 H28 V26 H24 V22 H20 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-plume" viewBox="0 0 40 40">
          <path d="M32 3 C14 6 7 20 8 35 L12 31 C14 21 20 13 32 3 Z" fill="currentColor" />
          <path d="M8 35 L22 15" stroke="#0e0c0b" strokeWidth="1.8" />
          <path d="M14 30 L22 26 M17 24 L26 19 M21 18 L29 11" stroke="currentColor" strokeWidth="3" />
        </symbol>
        <symbol id="i-lotus" viewBox="0 0 40 40">
          <path d="M20 4 C27 12 27 24 20 32 C13 24 13 12 20 4 Z" fill="currentColor" />
          <path d="M4 14 C14 14 19 24 19 32 C10 30 5 23 4 14 Z M36 14 C26 14 21 24 21 32 C30 30 35 23 36 14 Z" fill="currentColor" />
          <rect x="6" y="34" width="28" height="3" fill="currentColor" />
        </symbol>
        <symbol id="i-tour" viewBox="0 0 40 40">
          <path d="M17 2 H23 V8 H27 V14 H31 V22 H35 V38 H5 V22 H9 V14 H13 V8 H17 Z" fill="currentColor" />
          <path d="M18 14 V34 M22 14 V34" stroke="#0e0c0b" strokeWidth="1.6" />
        </symbol>
        <symbol id="i-eclair" viewBox="0 0 40 40">
          <path d="M24 1 L8 23 H18 L14 39 L32 15 H21 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-anneaux" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="20" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </symbol>
        <symbol id="i-arches" viewBox="0 0 40 40">
          <path d="M3 37 V20 A17 17 0 0 1 37 20 V37 H31 V20 A11 11 0 0 0 9 20 V37 Z" fill="currentColor" />
          <path d="M14 37 V21 A6 6 0 0 1 26 21 V37 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-fontaine" viewBox="0 0 40 40">
          <path d="M3 38 H37 V33 H31 V27 H26 V21 H23 V9 H17 V21 H14 V27 H9 V33 H3 Z" fill="currentColor" />
          <path d="M20 9 C12 4 6 8 5 15 M20 9 C28 4 34 8 35 15" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <path d="M20 21 V36" stroke="#0e0c0b" strokeWidth="1.6" />
        </symbol>
        <symbol id="i-couronne" viewBox="0 0 40 40">
          <path d="M4 31 L5 11 L13 21 L20 5 L27 21 L35 11 L36 31 Z" fill="currentColor" />
          <rect x="4" y="33" width="32" height="4" fill="currentColor" />
          <circle cx="20" cy="24" r="3" fill="#0e0c0b" />
        </symbol>
        <symbol id="i-ancre" viewBox="0 0 40 40">
          <circle cx="20" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M18 11 H22 V33 H18 Z M11 16 H29 V19 H11 Z" fill="currentColor" />
          <path d="M5 23 C6 32 13 37 20 37 C27 37 34 32 35 23 L31 25 C29 31 25 33 20 33 C15 33 11 31 9 25 Z" fill="currentColor" />
        </symbol>
        <symbol id="i-oeil" viewBox="0 0 40 40">
          <path d="M1 20 C9 8 31 8 39 20 C31 32 9 32 1 20 Z" fill="currentColor" />
          <circle cx="20" cy="20" r="8" fill="#0e0c0b" />
          <circle cx="20" cy="20" r="4" fill="currentColor" />
        </symbol>
        <symbol id="i-sablier" viewBox="0 0 40 40">
          <rect x="6" y="2" width="28" height="4" fill="currentColor" />
          <rect x="6" y="34" width="28" height="4" fill="currentColor" />
          <path d="M9 7 H31 L22 20 L31 33 H9 L18 20 Z" fill="currentColor" />
          <path d="M14 10 H26 L20 18 Z" fill="#0e0c0b" />
        </symbol>
        <symbol id="i-trefle" viewBox="0 0 40 40">
          <circle cx="20" cy="11" r="8" fill="currentColor" />
          <circle cx="11" cy="22" r="8" fill="currentColor" />
          <circle cx="29" cy="22" r="8" fill="currentColor" />
          <path d="M18 22 H22 L24 38 H16 Z" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  );
}

export function DessinInsigne({ insigne, className = 'ins' }: { insigne: Insigne; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <use href={`#i-${insigne}`} />
    </svg>
  );
}

/** Le jeton rond : la même couleur, le même insigne, pour les listes. */
export const Jeton = memo(function Jeton({ place, className = 'jeton' }: { place: number; className?: string }) {
  const a = allure(place);
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill={a.couleur} />
      <circle cx="24" cy="24" r="22" fill="none" stroke="#c9a24a" strokeWidth="2.5" />
      <use href={`#i-${a.insigne}`} x="11" y="11" width="26" height="26" color="#14100c" />
    </svg>
  );
});

export const ROLES: Record<RoleAnnonce, { nom: string; dit: string }> = {
  civil: { nom: 'Civil', dit: 'Le bon mot de passe.' },
  taupe: { nom: 'Taupe', dit: 'Un mot presque bon.' },
  ardoise: { nom: 'Ardoise', dit: 'Aucun mot. Du culot.' },
  // À l'aveugle : la maison dit seulement qu'il n'avait rien à faire ici.
  infiltre: { nom: 'Infiltré', dit: 'Taupe ou Ardoise : la maison ne dit pas.' },
};

export interface CarteProps {
  place: number;
  nom: string;
  /** Largeur de la carte, en pixels du plateau. */
  w: number;
  role?: RoleAnnonce | undefined;
  retournee?: boolean;
  poinconnee?: boolean;
  dehors?: boolean;
  className?: string;
  /** Ce qu'on pose sur le dos (la révocation). */
  surLeDos?: ReactNode;
  /** Bouton ou simple dessin. */
  surClic?: (() => void) | undefined;
  libelle?: string;
  desactivee?: boolean;
  style?: CSSProperties;
  presse?: boolean;
}

/** De quoi écrire un prénom en grand sans jamais couper un mot : la longueur du plus long. */
export function lettresDuNom(nom: string): CSSProperties {
  return { '--lettres': Math.max(4, ...nom.split(/[\s-]+/).map((mot, i, tous) => mot.length + (i < tous.length - 1 ? 1 : 0))) } as CSSProperties;
}

/** La carte de membre : bandeau de couleur, médaillon, prénom à l'encre ; au dos, le rôle. */
export const Carte = memo(function Carte({
  place,
  nom,
  w,
  role,
  retournee = false,
  poinconnee = false,
  dehors = false,
  className = '',
  surLeDos,
  surClic,
  libelle,
  desactivee = false,
  style,
  presse,
}: CarteProps) {
  const a = allure(place);
  const classes = [
    'carte',
    w < 100 && 'petite',
    w < 150 && 'menue',
    retournee && 'retournee',
    poinconnee && 'poinconnee',
    dehors && 'dehors',
    role && `r-${role}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const css = { '--c': a.couleur, '--w': `${w}px`, ...lettresDuNom(nom), ...style } as CSSProperties;
  const contenu = (
    <div className="flip">
      <div className="face avant">
        <div className="medaille">
          <DessinInsigne insigne={a.insigne} />
        </div>
        <div className="nom">{nom}</div>
        <div className="entre">ENTRÉ</div>
      </div>
      <div className="face dos">
        {role && (
          <>
            <div className="r-ins">
              <DessinInsigne insigne={a.insigne} />
            </div>
            <div className="r-nom">{nom}</div>
            <div className="r-role">{ROLES[role].nom}</div>
            <div className="r-dit">{ROLES[role].dit}</div>
          </>
        )}
        {surLeDos}
      </div>
    </div>
  );
  if (surClic) {
    return (
      <button
        type="button"
        className={classes}
        style={css}
        onClick={desactivee ? undefined : surClic}
        aria-label={libelle ?? nom}
        aria-disabled={desactivee || undefined}
        aria-pressed={presse}
        data-place={place}
      >
        {contenu}
      </button>
    );
  }
  return (
    <div className={classes} style={css} data-place={place} role="img" aria-label={libelle ?? nom}>
      {contenu}
    </div>
  );
});
