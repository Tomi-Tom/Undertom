/**
 * Le salon privé, avant la manche : le registre de cuir, comme à la grande
 * salle, mais ce sont les membres qui s'inscrivent eux-mêmes en entrant avec
 * le code. Page de gauche : le code à chuchoter, l'invitation à partager, les
 * membres (le patron peut raccompagner quelqu'un). Page de droite : la
 * soirée, que seul le patron règle — les autres la lisent.
 */

import { BoutonSon, LienArcade } from '@tombp/arcade';
import { useState } from 'react';

import {
  CATEGORIES,
  JOUEURS_MAX,
  JOUEURS_MIN,
  TOURS_AVANT_VOTE_MAX,
  TOURS_AVANT_VOTE_MIN,
  compositionSuggeree,
  problemeComposition,
  type Difficulte,
  type IdCategorie,
} from '@undertom/engine';
import type { ChangementReglages, VueSalon } from '@undertom/server/protocole';

import { Cle } from '../composants/ArriereBoutique.js';
import { Jeton } from '../composants/Insignes.js';
import { ARCADE_ID } from '../lib/identite.js';
import { useScene } from '../lib/scene.js';
import { CodeSalon, attentePatron, partager, type Envoyer } from './commun.js';

import { MINUTEURS } from '../lib/table.js';
const DIFFICULTES: { d: Difficulte; nom: string }[] = [
  { d: 1, nom: 'Facile' },
  { d: 2, nom: 'Moyen' },
  { d: 3, nom: 'Difficile' },
];
const TOURS = Array.from({ length: TOURS_AVANT_VOTE_MAX - TOURS_AVANT_VOTE_MIN + 1 }, (_, k) => TOURS_AVANT_VOTE_MIN + k);
const CHIFFRES = ['', 'I', 'II', 'III', 'IV', 'V'];

function pluriel(n: number, mot: string): string {
  return `${n} ${mot}${n > 1 ? 's' : ''}`;
}

export function SalonPrive({
  vue,
  envoyer,
  enLigne,
  surArriereBoutique,
}: {
  vue: VueSalon;
  envoyer: Envoyer;
  enLigne: boolean;
  /** Ouvre l'arrière-boutique sur les usages (le patron les règle, les autres les lisent). */
  surArriereBoutique?: () => void;
}) {
  const { mode } = useScene();
  const portrait = mode === 'por';
  const [page, setPage] = useState<'membres' | 'soiree'>('membres');
  const [partage, setPartage] = useState<string | null>(null);
  const [aRaccompagner, setARaccompagner] = useState<string | null>(null);

  const p = vue.partie;
  const r = p.reglages;
  const estHote = vue.hote === vue.moi;
  const n = p.joueurs.length;
  const c = r.composition;
  const civils = n - c.taupes - c.ardoises;
  const assez = n >= JOUEURS_MIN;
  const probleme = assez ? problemeComposition(n, c) : null;
  const peut = (taupes: number, ardoises: number) => estHote && assez && problemeComposition(n, { taupes, ardoises }) === null;
  const suggestion = assez ? compositionSuggeree(n) : null;
  const regler = (changement: ChangementReglages) => envoyer({ t: 'reglages', changement });

  const basculerCategorie = (id: IdCategorie) => {
    const cats = r.categories.includes(id) ? r.categories.filter((x) => x !== id) : [...r.categories, id];
    if (cats.length > 0) regler({ categories: cats });
  };
  const basculerDifficulte = (d: Difficulte) => {
    const ds = r.difficultes.includes(d) ? r.difficultes.filter((x) => x !== d) : [...r.difficultes, d];
    if (ds.length > 0) regler({ difficultes: ds });
  };

  const inviter = async () => {
    const res = await partager(vue.code);
    setPartage(res === 'copie' ? 'Lien copié : collez-le dans la conversation.' : res === 'rien' ? `Donnez le code : ${vue.code}.` : null);
  };

  const membres = (
    <div className="page g salon-membres">
      <h2>
        Le salon privé<small>Le code se chuchote : chacun l’entre sur son téléphone.</small>
      </h2>
      <div className="invitation">
        <CodeSalon code={vue.code} />
        <div className="actions-invit">
          <button type="button" className="laiton" onClick={() => void inviter()}>
            Inviter
          </button>
          <span className="note-invit" aria-live="polite">
            {partage ?? 'Le lien, ou le code à voix haute.'}
          </span>
        </div>
      </div>
      <div className="regle-deco" />
      <ul className="membres" aria-label="Les membres du salon">
        {vue.membres
          .filter((m) => !m.parti)
          .map((m) => (
            <li key={m.id} className={`${m.connecte ? '' : 'hors-ligne'}${m.id === vue.moi ? ' moi' : ''}`}>
              <Jeton place={m.place} />
              <span className="no">N° {String(m.place + 1).padStart(2, '0')}</span>
              <span className="n">
                {m.nom}
                {m.id === vue.moi && <em> (toi)</em>}
              </span>
              {m.hote && <span className="patron">patron</span>}
              {!m.connecte && <span className="etat-membre">la ligne est coupée</span>}
              {m.points > 0 && <span className="pts">{m.points} pts</span>}
              {estHote && m.id !== vue.moi && (
                <button type="button" className="suppr" aria-label={`Raccompagner ${m.nom}`} onClick={() => setARaccompagner(m.id)}>
                  ×
                </button>
              )}
            </li>
          ))}
      </ul>
      <div className="compte">
        {n < JOUEURS_MIN
          ? `Encore ${pluriel(JOUEURS_MIN - n, 'membre')} au moins pour ouvrir.`
          : n >= JOUEURS_MAX
            ? `${n} membres : le salon est plein.`
            : `${n} membres. Jusqu’à ${JOUEURS_MAX}.`}
      </div>
      {portrait && (
        <div className="pied-page">
          <button type="button" className="laiton" onClick={() => setPage('soiree')}>
            Tourner la page : la soirée
          </button>
        </div>
      )}
    </div>
  );

  const soiree = (
    <div className={`page d${estHote ? '' : ' lecture'}`}>
      <h2>
        La soirée<small>{estHote ? 'Tu es le patron : la soirée est à ton goût.' : 'Le patron règle la soirée ; tu la lis par-dessus son épaule.'}</small>
      </h2>
      <div className="regle-deco" />
      <fieldset className="dosage" disabled={!estHote}>
        <div className="compo-ligne">
          <div className="dose">
            <div className="lib">
              <b>Taupes</b>
              <span>un mot presque bon</span>
            </div>
            <div className="pas">
              <button type="button" aria-label="Une taupe de moins" disabled={!peut(c.taupes - 1, c.ardoises)} onClick={() => regler({ composition: { taupes: c.taupes - 1, ardoises: c.ardoises } })}>
                −
              </button>
              <output aria-label="Taupes">{c.taupes}</output>
              <button type="button" aria-label="Une taupe de plus" disabled={!peut(c.taupes + 1, c.ardoises)} onClick={() => regler({ composition: { taupes: c.taupes + 1, ardoises: c.ardoises } })}>
                +
              </button>
            </div>
          </div>
          <div className="dose">
            <div className="lib">
              <b>Ardoises</b>
              <span>aucun mot</span>
            </div>
            <div className="pas">
              <button type="button" aria-label="Une ardoise de moins" disabled={!peut(c.taupes, c.ardoises - 1)} onClick={() => regler({ composition: { taupes: c.taupes, ardoises: c.ardoises - 1 } })}>
                −
              </button>
              <output aria-label="Ardoises">{c.ardoises}</output>
              <button type="button" aria-label="Une ardoise de plus" disabled={!peut(c.taupes, c.ardoises + 1)} onClick={() => regler({ composition: { taupes: c.taupes, ardoises: c.ardoises + 1 } })}>
                +
              </button>
            </div>
          </div>
        </div>
        <div className="conseil">
          {suggestion
            ? `Conseillé pour ${n} : ${pluriel(suggestion.taupes, 'taupe')}${suggestion.ardoises ? `, ${pluriel(suggestion.ardoises, 'ardoise')}` : ', pas d’ardoise'}. Il reste ${pluriel(civils, 'civil')}.`
            : 'Il faut au moins trois membres au salon.'}
          {estHote && r.compositionManuelle && assez && (
            <button type="button" onClick={() => regler({ composition: null })}>
              Reprendre le conseil
            </button>
          )}
        </div>
      </fieldset>
      <div className="titre-bloc">Les mots</div>
      <fieldset className="categories" aria-label="Catégories de mots" disabled={!estHote}>
        {CATEGORIES.map((cat) => (
          <button key={cat.id} type="button" aria-pressed={r.categories.includes(cat.id)} onClick={() => basculerCategorie(cat.id)}>
            {cat.nom}
          </button>
        ))}
        {estHote && r.categories.length < CATEGORIES.length && (
          <button type="button" className="toutes" onClick={() => regler({ categories: CATEGORIES.map((x) => x.id) })}>
            Toutes
          </button>
        )}
      </fieldset>
      <fieldset className="categories difficultes" aria-label="Difficulté des mots" disabled={!estHote}>
        {DIFFICULTES.map(({ d, nom }) => (
          <button key={d} type="button" aria-pressed={r.difficultes.includes(d)} onClick={() => basculerDifficulte(d)}>
            {nom}
          </button>
        ))}
      </fieldset>
      <div className="titre-bloc">La maison</div>
      <fieldset className="tours-vote" aria-label="Tours de parole avant le vote" disabled={!estHote}>
        <span>Tours de comptoir avant le vote</span>
        <div className="crans">
          {TOURS.map((t) => (
            <button key={t} type="button" aria-pressed={r.toursAvantVote === t} aria-label={`${t} tour${t > 1 ? 's' : ''}`} onClick={() => regler({ toursAvantVote: t })}>
              <b>{CHIFFRES[t]}</b>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="options">
        <button
          type="button"
          className="case"
          disabled={!estHote}
          aria-pressed={r.minuteurParole !== null}
          onClick={() => regler({ minuteurParole: MINUTEURS[(MINUTEURS.indexOf(r.minuteurParole) + 1) % MINUTEURS.length] ?? null })}
        >
          <i />
          {r.minuteurParole === null ? 'Sans minuteur' : `Minuteur de ${r.minuteurParole} s`}
        </button>
        <button type="button" className="case" disabled={!estHote} aria-pressed={r.modeVote === 'secret'} onClick={() => regler({ modeVote: r.modeVote === 'secret' ? 'main-levee' : 'secret' })}>
          <i />
          {r.modeVote === 'secret' ? 'Vote secret' : 'Vote à découvert'}
        </button>
        {surArriereBoutique && (
          <button type="button" className="case arriere" onClick={surArriereBoutique} aria-haspopup="dialog">
            <Cle />
            L’arrière-boutique
          </button>
        )}
      </div>
      <div className="pied">
        {portrait && (
          <button type="button" className="filet" onClick={() => setPage('membres')}>
            Les membres
          </button>
        )}
        {estHote ? (
          <button type="button" className="laiton grand" disabled={!enLigne || !assez || probleme !== null} onClick={() => envoyer({ t: 'lancer' })}>
            Distribuer les mots de passe
          </button>
        ) : (
          <p className="attente-patron">{attentePatron(vue, 'distribuera les mots de passe.')}</p>
        )}
      </div>
    </div>
  );

  const cible = aRaccompagner ? vue.membres.find((m) => m.id === aRaccompagner) : undefined;

  return (
    <section className="vue v-reglages v-salon" aria-label="Le salon privé">
      <div className="capiton" />
      <div className="barre-cadre">
        <LienArcade id={ARCADE_ID} />
        <BoutonSon />
      </div>
      <div className="registre">{portrait ? (page === 'membres' ? membres : soiree) : (
        <>
          {membres}
          {soiree}
        </>
      )}</div>
      <div className="erreur" role="alert">
        {estHote && assez ? probleme : null}
      </div>
      {cible && (
        <div className="confirmation" role="dialog" aria-modal="true" aria-label="Raccompagner un membre">
          <p>Raccompagner {cible.nom} à la porte du salon ? Son téléphone ne pourra plus revenir.</p>
          <div className="actions">
            <button
              type="button"
              className="laiton"
              onClick={() => {
                envoyer({ t: 'expulser', joueur: cible.id });
                setARaccompagner(null);
              }}
            >
              Raccompagner
            </button>
            <button type="button" className="filet" onClick={() => setARaccompagner(null)} autoFocus>
              Le garder
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
