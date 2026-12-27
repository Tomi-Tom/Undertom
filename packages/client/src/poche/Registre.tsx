/**
 * Le registre, au téléphone : une page, les prénoms, et rien d'autre. Le champ
 * se pose juste au-dessus du clavier et y reste : on tape, « Entrée », on tape
 * le suivant. Une plaque touchée propose de rayer ; un second toucher raye.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import {
  ErreurUndertom,
  JOUEURS_MAX,
  JOUEURS_MIN,
  NOM_LONGUEUR_MAX,
  ajouterJoueur,
  definirCategories,
  definirComposition,
  definirMinuteur,
  definirModeVote,
  definirToursAvantVote,
  problemeComposition,
  remettreScoresAZero,
  retirerJoueur,
  type Partie,
} from '@undertom/engine';

import type { RegistreProps } from '../ecrans/Registre.js';
import type { Palier } from '../lib/memoire.js';
import { useScene } from '../lib/scene.js';
import { Membre, Pied, Tablee } from './pieces.js';
import { useRetour } from './retour.js';
import { Soiree, pluriel, resumeSoiree, type ChangementSoiree } from './Soiree.js';
import { vibrer } from './telephone.js';

const PALIERS: { p: Palier; nom: string }[] = [
  { p: 'eco', nom: 'Économie' },
  { p: 'equi', nom: 'Équilibré' },
  { p: 'splen', nom: 'Splendide' },
];

export function appliquerSoiree(p: Partie, c: ChangementSoiree): Partie {
  let q = p;
  if (c.composition !== undefined) q = definirComposition(q, c.composition);
  if (c.categories || c.difficultes) q = definirCategories(q, c.categories ?? q.reglages.categories, c.difficultes ?? q.reglages.difficultes);
  if (c.modeVote) q = definirModeVote(q, c.modeVote);
  if (c.toursAvantVote !== undefined) q = definirToursAvantVote(q, c.toursAvantVote);
  if (c.minuteurParole !== undefined) q = definirMinuteur(q, c.minuteurParole);
  return q;
}

export function RegistrePoche({ partie, agir, surDistribuer, palier, surPalier, surFermer, surArriereBoutique }: RegistreProps) {
  const { clavier } = useScene();
  const [nouveau, setNouveau] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const [aRayer, setARayer] = useState<string | null>(null);
  const [soiree, setSoiree] = useState(false);
  const champ = useRef<HTMLInputElement>(null);
  const page = useRef<HTMLDivElement>(null);
  useRetour(aRayer ? () => setARayer(null) : null);

  const n = partie.joueurs.length;
  const assez = n >= JOUEURS_MIN;
  const probleme = assez ? problemeComposition(n, partie.reglages.composition) : null;
  const avecPoints = partie.joueurs.some((j) => j.points > 0);

  // Le dernier inscrit reste en vue, clavier ouvert compris.
  useEffect(() => {
    const el = page.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [n, clavier]);

  const inscrire = (e: FormEvent) => {
    e.preventDefault();
    champ.current?.focus();
    // « Léa, Tom, Zoé » d'un coup (dictée, message collé) : chacun sa plaque.
    const noms = nouveau.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
    if (noms.length === 0) return;
    // Un nom refusé au milieu de la liste : les premiers sont inscrits, il reste au champ avec les suivants.
    let reste = '';
    let refus: string | null = null;
    const err = agir((p) => {
      let q = p;
      for (const [i, nom] of noms.entries()) {
        try {
          q = ajouterJoueur(q, nom);
        } catch (x) {
          if (i === 0) throw x;
          reste = noms.slice(i).join(', ');
          refus = x instanceof ErreurUndertom ? x.message : 'Ce nom n’a pas pu être inscrit.';
          break;
        }
      }
      return q;
    });
    setErreur(err ?? refus);
    setNouveau(err ? nouveau : reste);
    if (!err) vibrer(10);
  };

  return (
    <section className="po-vue po-registre po-papier" aria-label="Le registre des membres">
      {!clavier && (
        <div className="po-tete">
          <button type="button" className="po-encre-nu" onClick={surFermer} aria-label="Fermer le registre et revenir à la porte">
            ‹ La porte
          </button>
          <BoutonSon />
        </div>
      )}
      <div className="po-page" ref={page} onClick={(e) => e.target === e.currentTarget && setARayer(null)}>
        <div className="po-entete">
          <h2>Le registre</h2>
          <p>{n === 0 ? 'Qui est là ce soir ? Dans l’ordre où vous êtes assis.' : 'Dans l’ordre où vous êtes assis. Touche un nom pour le rayer.'}</p>
        </div>
        {n > 0 && (
          <Tablee n={n} enListe libelle="Les membres inscrits">
            {partie.joueurs.map((j, i) => (
              <Membre
                key={j.id}
                place={i}
                nom={aRayer === j.id ? 'Rayer ?' : j.nom}
                note={j.points > 0 && aRayer !== j.id ? `${j.points} pts` : undefined}
                className={aRayer === j.id ? 'raye' : ''}
                libelle={aRayer === j.id ? `Rayer ${j.nom} pour de bon` : `${j.nom} : toucher pour rayer`}
                surClic={() => {
                  if (aRayer !== j.id) {
                    setARayer(j.id);
                    return;
                  }
                  setARayer(null);
                  setErreur(agir((p) => retirerJoueur(p, j.id)));
                }}
              />
            ))}
          </Tablee>
        )}
        {avecPoints && !clavier && (
          <button type="button" className="po-encre" onClick={() => agir(remettreScoresAZero)}>
            Remettre les points à zéro
          </button>
        )}
      </div>
      <div className="po-pied po-pied-registre">
        <p className="po-erreur" role="alert">
          {erreur ?? probleme}
        </p>
        {n < JOUEURS_MAX ? (
          <form className="po-inscrire" onSubmit={inscrire} autoComplete="off">
            <input
              ref={champ}
              value={nouveau}
              onChange={(e) => {
                setNouveau(e.target.value);
                setErreur(null);
              }}
              onFocus={() => setARayer(null)}
              // Large : on peut coller toute la tablée, noms séparés par des virgules.
              maxLength={JOUEURS_MAX * (NOM_LONGUEUR_MAX + 2)}
              placeholder={n === 0 ? 'Premier prénom' : 'Prénom suivant'}
              aria-label="Nom du nouveau membre"
              enterKeyHint="next"
              autoCapitalize="words"
              autoCorrect="off"
              spellCheck={false}
            />
            <button className="po-encre plein" type="submit" onPointerDown={(e) => e.preventDefault()}>
              Inscrire
            </button>
          </form>
        ) : (
          <p className="po-conseil">{n} membres : la salle est pleine.</p>
        )}
        {!clavier && (
          <>
            <button type="button" className="po-encre po-soiree" onClick={() => setSoiree(true)} aria-haspopup="dialog">
              <b>La soirée</b>
              <span>{assez ? resumeSoiree(partie.reglages) : `encore ${pluriel(JOUEURS_MIN - n, 'membre')} pour ouvrir`}</span>
            </button>
            <button type="button" className="laiton po-principal" disabled={!assez || probleme !== null} onClick={surDistribuer}>
              Distribuer les mots
            </button>
          </>
        )}
      </div>
      {soiree && (
        <Soiree
          n={n}
          reglages={partie.reglages}
          dit="Qui se glisse parmi vous, et de quoi on parle."
          changer={(c) => setErreur(agir((p) => appliquerSoiree(p, c)))}
          surFermer={() => setSoiree(false)}
          surArriereBoutique={surArriereBoutique}
        >
          <fieldset className="po-choix">
            <legend>L’éclairage de la salle</legend>
            <div>
              {PALIERS.map((x) => (
                <button key={x.p} type="button" aria-pressed={palier === x.p} onClick={() => surPalier(x.p)}>
                  {x.nom}
                </button>
              ))}
            </div>
          </fieldset>
        </Soiree>
      )}
    </section>
  );
}
