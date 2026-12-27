/**
 * La soirée, dans une feuille de papier tirée du bas : qui se glisse parmi
 * vous, de quoi l'on parle, et les usages de la maison. La même sert au
 * registre et au salon privé, où seul le patron y touche.
 */

import type { ReactNode } from 'react';

import {
  JOUEURS_MIN,
  TOURS_AVANT_VOTE_MAX,
  TOURS_AVANT_VOTE_MIN,
  compositionSuggeree,
  problemeComposition,
  type Difficulte,
  type IdCategorie,
  type Reglages,
} from '@undertom/engine';

import { CarteDesMots } from '../composants/CarteDesMots.js';
import { MINUTEURS } from '../lib/table.js';
import { Feuille } from './pieces.js';

export interface ChangementSoiree {
  composition?: { taupes: number; ardoises: number } | null;
  categories?: IdCategorie[];
  difficultes?: Difficulte[];
  modeVote?: 'main-levee' | 'secret';
  toursAvantVote?: number;
  minuteurParole?: number | null;
}

export const pluriel = (n: number, mot: string): string => `${n} ${mot}${n > 1 ? 's' : ''}`;

/** La soirée en une ligne, sur le bouton qui l'ouvre. */
export function resumeSoiree(r: Reglages): string {
  const { taupes, ardoises } = r.composition;
  return [pluriel(taupes, 'taupe'), ardoises > 0 ? pluriel(ardoises, 'ardoise') : 'pas d’ardoise', r.modeVote === 'secret' ? 'vote secret' : 'main levée'].join(' · ');
}

function Choix<T extends string | number | null>({
  titre,
  valeurs,
  valeur,
  lecture,
  surChoisir,
}: {
  titre: string;
  valeurs: readonly { v: T; nom: string }[];
  valeur: T | readonly T[];
  lecture: boolean;
  surChoisir: (v: T) => void;
}) {
  const choisi = (v: T) => (Array.isArray(valeur) ? (valeur as readonly T[]).includes(v) : valeur === v);
  return (
    <fieldset className="po-choix" disabled={lecture}>
      <legend>{titre}</legend>
      <div>
        {valeurs.map((x) => (
          <button key={String(x.v)} type="button" aria-pressed={choisi(x.v)} onClick={() => surChoisir(x.v)}>
            {x.nom}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Soiree({
  n,
  reglages: r,
  lecture = false,
  dit,
  changer,
  surFermer,
  surArriereBoutique,
  modesVote = ['À main levée', 'Secret'],
  children,
}: {
  n: number;
  reglages: Reglages;
  /** Le patron seul y touche ; les autres lisent. */
  lecture?: boolean;
  dit: string;
  changer: (c: ChangementSoiree) => void;
  surFermer: () => void;
  surArriereBoutique?: (() => void) | undefined;
  modesVote?: readonly [string, string];
  children?: ReactNode;
}) {
  const c = r.composition;
  const assez = n >= JOUEURS_MIN;
  const conseil = assez ? compositionSuggeree(n) : null;
  const peut = (taupes: number, ardoises: number) => !lecture && assez && problemeComposition(n, { taupes, ardoises }) === null;
  const dose = (nom: string, sous: string, valeur: number, un: string, vers: (v: number) => { taupes: number; ardoises: number }) => (
    <div className="po-dose">
      <div>
        <b>{nom}</b>
        <span>{sous}</span>
      </div>
      <button type="button" aria-label={`Une ${un} de moins`} disabled={!peut(vers(valeur - 1).taupes, vers(valeur - 1).ardoises)} onClick={() => changer({ composition: vers(valeur - 1) })}>
        −
      </button>
      <output aria-label={nom}>{valeur}</output>
      <button type="button" aria-label={`Une ${un} de plus`} disabled={!peut(vers(valeur + 1).taupes, vers(valeur + 1).ardoises)} onClick={() => changer({ composition: vers(valeur + 1) })}>
        +
      </button>
    </div>
  );
  return (
    <Feuille titre="La soirée" dit={dit} className="po-papier" surFermer={surFermer}>
      {dose('Taupes', 'un mot presque bon', c.taupes, 'taupe', (taupes) => ({ taupes, ardoises: c.ardoises }))}
      {dose('Ardoises', 'aucun mot', c.ardoises, 'ardoise', (ardoises) => ({ taupes: c.taupes, ardoises }))}
      <p className="po-conseil">
        {conseil
          ? `Il reste ${pluriel(n - c.taupes - c.ardoises, 'civil')}. Conseillé à ${n} : ${pluriel(conseil.taupes, 'taupe')}${conseil.ardoises ? `, ${pluriel(conseil.ardoises, 'ardoise')}` : ', pas d’ardoise'}.`
          : 'Il faut au moins trois membres.'}
      </p>
      {!lecture && r.compositionManuelle && assez && (
        <button type="button" className="po-encre" onClick={() => changer({ composition: null })}>
          Reprendre le conseil
        </button>
      )}
      <Choix
        titre="Le vote"
        valeurs={[
          { v: 'main-levee', nom: modesVote[0] },
          { v: 'secret', nom: modesVote[1] },
        ]}
        valeur={r.modeVote}
        lecture={lecture}
        surChoisir={(modeVote) => changer({ modeVote: modeVote as 'main-levee' | 'secret' })}
      />
      <Choix
        titre="Tours de parole avant de voter"
        valeurs={Array.from({ length: TOURS_AVANT_VOTE_MAX - TOURS_AVANT_VOTE_MIN + 1 }, (_, k) => ({ v: TOURS_AVANT_VOTE_MIN + k, nom: String(TOURS_AVANT_VOTE_MIN + k) }))}
        valeur={r.toursAvantVote}
        lecture={lecture}
        surChoisir={(toursAvantVote) => changer({ toursAvantVote })}
      />
      <Choix
        titre="Le temps de chacun"
        valeurs={MINUTEURS.map((v) => ({ v, nom: v === null ? 'Libre' : `${v} s` }))}
        valeur={r.minuteurParole}
        lecture={lecture}
        surChoisir={(minuteurParole) => changer({ minuteurParole })}
      />
      <Choix
        titre="Les mots"
        valeurs={[
          { v: 1 as Difficulte, nom: 'Faciles' },
          { v: 2 as Difficulte, nom: 'Moyens' },
          { v: 3 as Difficulte, nom: 'Difficiles' },
        ]}
        valeur={r.difficultes}
        lecture={lecture}
        surChoisir={(d) => {
          const suite = r.difficultes.includes(d) ? r.difficultes.filter((x) => x !== d) : [...r.difficultes, d];
          if (suite.length > 0) changer({ difficultes: suite });
        }}
      />
      <CarteDesMots categories={r.categories} difficultes={r.difficultes} changer={lecture ? null : (categories) => changer({ categories })} />
      {children}
      {surArriereBoutique && (
        <button type="button" className="po-encre" onClick={surArriereBoutique} aria-haspopup="dialog">
          Les usages de la maison : barème, dévoilement…
        </button>
      )}
    </Feuille>
  );
}
