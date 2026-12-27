/**
 * Le tour du comptoir, téléphone posé au milieu de la table : le nom de qui
 * parle se lit de loin, le suivant est annoncé, un seul grand bouton fait
 * avancer. Le mot dit se note au vol pour le carnet, si la table veut.
 */

import { useEffect, useState, type FormEvent } from 'react';

import { INDICE_LONGUEUR_MAX, indiceDuTour, ordreDeParole, toursRestants } from '@undertom/engine';

import { DessinInsigne, Jeton, allure, lettresDuNom } from '../composants/Insignes.js';
import { Lampe, Minuteur, type ParoleProps } from '../ecrans/Parole.js';
import { useScene } from '../lib/scene.js';
import { Pied } from './pieces.js';
import { vibrer } from './telephone.js';

export function ParolePoche({ partie, pos, surSuivant, surPrecedent, surTourSuivant, surVote, surIndice, surRevoir }: ParoleProps) {
  const { clavier } = useScene();
  const [brouillon, setBrouillon] = useState('');
  const m = partie.manche;
  const ordre = ordreDeParole(partie);
  const n = ordre.length;
  const i = Math.min(pos, n - 1);
  const actuel = ordre[i] ?? '';
  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const nomDe = (id: string) => partie.joueurs.find((j) => j.id === id)?.nom ?? '';
  const dernier = i >= n - 1;
  const restants = toursRestants(partie);
  const note = indiceDuTour(partie, actuel) ?? '';

  useEffect(() => {
    setBrouillon(note);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actuel, m?.tour, m?.numero]);
  if (!m) return null;

  /** Note le mot (s'il a changé), puis passe à la suite. */
  const puis = (suite: () => void) => {
    if (brouillon.trim() !== note && !surIndice(actuel, brouillon)) return;
    vibrer(10);
    suite();
  };
  const principal = !dernier ? surSuivant : restants > 0 ? surTourSuivant : surVote;
  const a = allure(place(actuel));
  const nom = nomDe(actuel);

  return (
    <section className="po-vue po-comptoir" aria-label="Le tour du comptoir">
      {!clavier && <Lampe gauche={null} />}
      <div className="po-orateur" key={`${m.tour}-${actuel}`}>
        <span className="po-medaille" style={{ color: a.couleur }} aria-hidden="true">
          <DessinInsigne insigne={a.insigne} />
        </span>
        <p className="po-rang">
          {i === 0 ? 'Premier à parler' : `Parole ${i + 1} sur ${n}`}
        </p>
        <h2 aria-live="polite" style={lettresDuNom(nom)}>
          {nom}
        </h2>
        <p>dit un seul mot, en rapport avec le sien.</p>
      </div>
      {partie.reglages.minuteurParole !== null && <Minuteur duree={partie.reglages.minuteurParole} cle={`${m.numero}-${m.tour}-${i}`} />}
      <form
        className="po-champ"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          puis(principal);
        }}
        autoComplete="off"
      >
        <label htmlFor="po-indice">Son mot, pour le carnet</label>
        <input
          id="po-indice"
          value={brouillon}
          onChange={(e) => setBrouillon(e.target.value)}
          maxLength={INDICE_LONGUEUR_MAX}
          placeholder="si la table veut"
          enterKeyHint={dernier ? 'done' : 'next'}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
        />
      </form>
      {!clavier && (
        <ol className="po-ordre" aria-label="L’ordre de parole">
          {ordre.map((id, k) => (
            <li key={id} className={k < i ? 'passe' : k === i ? 'actif' : ''} aria-current={k === i ? 'step' : undefined}>
              <Jeton place={place(id)} />
              {k < i && <i aria-hidden="true">✓</i>}
              <span className="sr">{nomDe(id)}</span>
            </li>
          ))}
        </ol>
      )}
      <Pied>
        {!clavier && (
          <div className="po-secondaires">
            {i > 0 && (
              <button type="button" className="filet" onClick={surPrecedent} aria-label={`Revenir à ${nomDe(ordre[i - 1] ?? '')}`}>
                Précédent
              </button>
            )}
            <button type="button" className="filet" onClick={surRevoir}>
              Revoir un mot
            </button>
            {(!dernier || restants > 0) && (
              <button type="button" className="filet" onClick={() => puis(surVote)}>
                Voter déjà
              </button>
            )}
          </div>
        )}
        <button
          type="button"
          className="laiton po-principal"
          // Le clavier reste ouvert : on note vingt mots d'affilée sans le rappeler.
          onPointerDown={(e) => clavier && e.preventDefault()}
          onClick={() => puis(principal)}
        >
          {!dernier ? `Au suivant : ${nomDe(ordre[i + 1] ?? '')}` : restants > 0 ? `Tour suivant (${m.tourEntreVotes + 1} sur ${partie.reglages.toursAvantVote})` : 'Passer au vote'}
        </button>
      </Pied>
    </section>
  );
}
