/**
 * Les réglages : le registre des membres, un livre de cuir aux pages ivoire
 * posé sur la banquette. À gauche, les membres dans l'ordre où l'on est
 * assis ; à droite, la soirée : qui se glisse parmi vous, de quoi on parle,
 * et les usages de la maison. Au téléphone, on tourne la page.
 */

import { LienArcade, BoutonSon } from '@tombp/arcade';
import { useRef, useState, type FormEvent } from 'react';

import {
  CATEGORIES,
  JOUEURS_MAX,
  JOUEURS_MIN,
  NOM_LONGUEUR_MAX,
  ajouterJoueur,
  compositionSuggeree,
  definirCategories,
  definirComposition,
  definirMinuteur,
  definirModeVote,
  definirToursAvantVote,
  TOURS_AVANT_VOTE_MAX,
  TOURS_AVANT_VOTE_MIN,
  problemeComposition,
  remettreScoresAZero,
  retirerJoueur,
  type Difficulte,
  type IdCategorie,
  type Partie,
} from '@undertom/engine';

import { Cle } from '../composants/ArriereBoutique.js';
import { useEchap } from '../composants/Dialogue.js';
import { Jeton } from '../composants/Insignes.js';
import { ARCADE_ID } from '../lib/identite.js';
import type { Palier } from '../lib/memoire.js';
import { useScene } from '../lib/scene.js';
import { MINUTEURS } from '../lib/table.js';
const DIFFICULTES: { d: Difficulte; nom: string }[] = [
  { d: 1, nom: 'Facile' },
  { d: 2, nom: 'Moyen' },
  { d: 3, nom: 'Difficile' },
];
const PALIERS: { p: Palier; nom: string; dit: string }[] = [
  { p: 'eco', nom: 'Économie', dit: 'ni fumée ni grain, la lampe saute sans glisser' },
  { p: 'equi', nom: 'Équilibré', dit: 'grain fixe, fumée immobile, la lampe glisse' },
  { p: 'splen', nom: 'Splendide', dit: 'fumée qui dérive, suspension qui oscille, soleil tournant' },
];

export interface RegistreProps {
  partie: Partie;
  /** Applique une transition du moteur ; rend le message d'erreur éventuel. */
  agir: (f: (p: Partie) => Partie) => string | null;
  surDistribuer: () => void;
  palier: Palier;
  surPalier: (p: Palier) => void;
  /** Refermer le registre et revenir à la porte. */
  surFermer: () => void;
  /** Ouvre l'arrière-boutique sur les usages (son et confort y sont aussi). */
  surArriereBoutique?: () => void;
}

function pluriel(n: number, mot: string): string {
  return `${n} ${mot}${n > 1 ? 's' : ''}`;
}

const TOURS = Array.from({ length: TOURS_AVANT_VOTE_MAX - TOURS_AVANT_VOTE_MIN + 1 }, (_, k) => TOURS_AVANT_VOTE_MIN + k);
const CHIFFRES = ['', 'I', 'II', 'III', 'IV', 'V'];

export function Registre({ partie, agir, surDistribuer, palier, surPalier, surFermer, surArriereBoutique }: RegistreProps) {
  const { mode } = useScene();
  const portrait = mode === 'por';
  const [page, setPage] = useState<'membres' | 'soiree'>('membres');
  const [nouveau, setNouveau] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  // Échap : au téléphone, la page de la soirée revient d'abord aux membres ; sinon on referme.
  useEchap(portrait && page === 'soiree' ? () => setPage('membres') : surFermer);

  const r = partie.reglages;
  const n = partie.joueurs.length;
  const c = r.composition;
  const civils = n - c.taupes - c.ardoises;
  const assez = n >= JOUEURS_MIN;
  const probleme = assez ? problemeComposition(n, c) : null;
  const peut = (taupes: number, ardoises: number) => assez && problemeComposition(n, { taupes, ardoises }) === null;
  const suggestion = assez ? compositionSuggeree(n) : null;
  const avecPoints = partie.joueurs.some((j) => j.points > 0);

  const inscrire = (e: FormEvent) => {
    e.preventDefault();
    if (!nouveau.trim()) {
      champ.current?.focus();
      return;
    }
    const err = agir((p) => ajouterJoueur(p, nouveau));
    setErreur(err);
    if (!err) setNouveau('');
    champ.current?.focus();
  };

  const doser = (taupes: number, ardoises: number) => setErreur(agir((p) => definirComposition(p, { taupes, ardoises })));
  const basculerCategorie = (id: IdCategorie) => {
    const cats = r.categories.includes(id) ? r.categories.filter((x) => x !== id) : [...r.categories, id];
    if (cats.length === 0) return;
    setErreur(agir((p) => definirCategories(p, cats)));
  };
  const toutesCategories = () => setErreur(agir((p) => definirCategories(p, CATEGORIES.map((x) => x.id))));
  const basculerDifficulte = (d: Difficulte) => {
    const ds = r.difficultes.includes(d) ? r.difficultes.filter((x) => x !== d) : [...r.difficultes, d];
    if (ds.length === 0) return;
    setErreur(agir((p) => definirCategories(p, r.categories, ds)));
  };
  const minuteurSuivant = () => {
    const i = MINUTEURS.indexOf(r.minuteurParole);
    const suivant = MINUTEURS[(i + 1) % MINUTEURS.length] ?? null;
    agir((p) => definirMinuteur(p, suivant));
  };

  const membres = (
    <div className="page g">
      <h2>
        Le registre<small>Les membres de ce soir, dans l’ordre où vous êtes assis.</small>
      </h2>
      <div className="regle-deco" />
      <ul className="membres" aria-label="Les membres inscrits">
        {partie.joueurs.map((j, i) => (
          <li key={j.id}>
            <Jeton place={i} />
            <span className="no">N° {String(i + 1).padStart(2, '0')}</span>
            <span className="n">{j.nom}</span>
            {j.points > 0 && <span className="pts">{j.points} pts</span>}
            <button type="button" className="suppr" aria-label={`Rayer ${j.nom}`} onClick={() => setErreur(agir((p) => retirerJoueur(p, j.id)))}>
              ×
            </button>
          </li>
        ))}
      </ul>
      {n < JOUEURS_MAX && (
        <form className="ajout" onSubmit={inscrire} autoComplete="off">
          <input
            ref={champ}
            value={nouveau}
            onChange={(e) => setNouveau(e.target.value)}
            maxLength={NOM_LONGUEUR_MAX}
            placeholder="Nouveau membre"
            aria-label="Nom du nouveau membre"
            enterKeyHint="done"
          />
          <button className="laiton" type="submit">
            Inscrire
          </button>
        </form>
      )}
      <div className="compte">
        {n < JOUEURS_MIN
          ? `Encore ${pluriel(JOUEURS_MIN - n, 'membre')} au moins pour ouvrir.`
          : n >= JOUEURS_MAX
            ? `${n} membres : la salle est pleine.`
            : `${n} membres. Jusqu’à ${JOUEURS_MAX}.`}
        {avecPoints && (
          <button type="button" className="lien-discret" onClick={() => agir(remettreScoresAZero)}>
            Remettre les points à zéro
          </button>
        )}
      </div>
      {portrait && (
        <div className="pied-page">
          <button type="button" className="laiton" disabled={!assez} onClick={() => setPage('soiree')}>
            Tourner la page : la soirée
          </button>
        </div>
      )}
    </div>
  );

  const soiree = (
    <div className="page d">
      <h2>
        La soirée<small>Qui se glisse parmi vous, et de quoi on parle.</small>
      </h2>
      <div className="regle-deco" />
      <div className="dosage">
        <div className="compo-ligne">
          <div className="dose">
            <div className="lib">
              <b>Taupes</b>
              <span>un mot presque bon</span>
            </div>
            <div className="pas">
              <button type="button" aria-label="Une taupe de moins" disabled={!peut(c.taupes - 1, c.ardoises)} onClick={() => doser(c.taupes - 1, c.ardoises)}>
                −
              </button>
              <output aria-label="Taupes">{c.taupes}</output>
              <button type="button" aria-label="Une taupe de plus" disabled={!peut(c.taupes + 1, c.ardoises)} onClick={() => doser(c.taupes + 1, c.ardoises)}>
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
              <button type="button" aria-label="Une ardoise de moins" disabled={!peut(c.taupes, c.ardoises - 1)} onClick={() => doser(c.taupes, c.ardoises - 1)}>
                −
              </button>
              <output aria-label="Ardoises">{c.ardoises}</output>
              <button type="button" aria-label="Une ardoise de plus" disabled={!peut(c.taupes, c.ardoises + 1)} onClick={() => doser(c.taupes, c.ardoises + 1)}>
                +
              </button>
            </div>
          </div>
        </div>
        <div className="conseil">
          {suggestion
            ? `Conseillé pour ${n} : ${pluriel(suggestion.taupes, 'taupe')}${suggestion.ardoises ? `, ${pluriel(suggestion.ardoises, 'ardoise')}` : ', pas d’ardoise'}. Il reste ${pluriel(civils, 'civil')}.`
            : 'Inscrivez au moins trois membres.'}
          {r.compositionManuelle && assez && (
            <button type="button" onClick={() => agir((p) => definirComposition(p, null))}>
              Reprendre le conseil
            </button>
          )}
        </div>
      </div>
      <div className="titre-bloc">Les mots</div>
      <div className="categories" role="group" aria-label="Catégories de mots">
        {CATEGORIES.map((cat) => (
          <button key={cat.id} type="button" aria-pressed={r.categories.includes(cat.id)} onClick={() => basculerCategorie(cat.id)}>
            {cat.nom}
          </button>
        ))}
        {r.categories.length < CATEGORIES.length && (
          <button type="button" className="toutes" onClick={toutesCategories}>
            Toutes
          </button>
        )}
      </div>
      <div className="categories difficultes" role="group" aria-label="Difficulté des mots">
        {DIFFICULTES.map(({ d, nom }) => (
          <button key={d} type="button" aria-pressed={r.difficultes.includes(d)} onClick={() => basculerDifficulte(d)}>
            {nom}
          </button>
        ))}
      </div>
      <div className="titre-bloc">La maison</div>
      <div className="options">
        <button type="button" className="case" aria-pressed={r.minuteurParole !== null} onClick={minuteurSuivant}>
          <i />
          {r.minuteurParole === null ? 'Sans minuteur' : `Minuteur de ${r.minuteurParole} s`}
        </button>
        <button
          type="button"
          className="case"
          aria-pressed={r.modeVote === 'secret'}
          onClick={() => agir((p) => definirModeVote(p, r.modeVote === 'secret' ? 'main-levee' : 'secret'))}
        >
          <i />
          Vote secret
        </button>
        {surArriereBoutique && (
          <button type="button" className="case arriere" onClick={surArriereBoutique} aria-haspopup="dialog">
            <Cle />
            L’arrière-boutique
          </button>
        )}
      </div>
      <div className="tours-vote" role="group" aria-label="Tours de parole avant le vote">
        <span>Tours avant le vote</span>
        <div className="crans">
          {TOURS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={r.toursAvantVote === t}
              aria-label={`${t} tour${t > 1 ? 's' : ''}`}
              onClick={() => setErreur(agir((p) => definirToursAvantVote(p, t)))}
            >
              <b>{CHIFFRES[t]}</b>
            </button>
          ))}
        </div>
      </div>
      <div className="eclairage" role="group" aria-label="Éclairage de la salle">
        <span>Éclairage</span>
        {PALIERS.map((x) => (
          <button key={x.p} type="button" aria-pressed={palier === x.p} title={x.dit} onClick={() => surPalier(x.p)}>
            {x.nom}
          </button>
        ))}
      </div>
      <div className="pied">
        {portrait && (
          <button type="button" className="filet" onClick={() => setPage('membres')}>
            Les membres
          </button>
        )}
        <button type="button" className="laiton grand" disabled={!assez || probleme !== null} onClick={surDistribuer}>
          Distribuer les mots de passe
        </button>
      </div>
    </div>
  );

  return (
    <section className="vue v-reglages" aria-label="Le registre des membres">
      <div className="capiton" />
      <div className="barre-cadre">
        <LienArcade id={ARCADE_ID} />
        <div className="droite-cadre">
          <button type="button" className="fermer-registre" onClick={surFermer} aria-label="Fermer le registre et revenir à la porte">
            <span aria-hidden="true">×</span> Fermer le registre
          </button>
          <BoutonSon />
        </div>
      </div>
      <div className="registre">
        {portrait ? (page === 'membres' ? membres : soiree) : (
          <>
            {membres}
            {soiree}
          </>
        )}
      </div>
      <div className="erreur" role="alert">
        {erreur ?? (assez ? probleme : null)}
      </div>
    </section>
  );
}
