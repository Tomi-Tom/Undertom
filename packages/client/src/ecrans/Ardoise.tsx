/**
 * Le culot de l'Ardoise : elle frappe une dernière fois, le judas s'ouvre sur
 * les yeux du portier, et elle chuchote le mot des civils sur une plaque
 * ivoire. Le moteur juge (accents, majuscules, espaces, articles et pluriels
 * pardonnés). Trouvé : la porte s'ouvre en grand, elle gagne seule. Raté : le
 * judas claque et le trombone fait « wah-wah ».
 *
 * Le mot des civils n'apparaît que si elle l'a trouvé : en cas d'échec la
 * manche peut continuer, et il ne doit pas fuiter.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { campVainqueur, derniereElimination, tentativeEnCours, type Partie } from '@undertom/engine';

import { Judas } from '../composants/Decor.js';
import { jouer } from '../lib/sons.js';

export interface ArdoiseProps {
  partie: Partie;
  /** Une reprise : la tentative éventuelle est déjà jugée, pas de son. */
  instant: boolean;
  surTenter: (proposition: string) => void;
  surContinuer: () => void;
}

export function Ardoise({ partie, instant, surTenter, surContinuer }: ArdoiseProps) {
  const [mot, setMot] = useState('');
  const champ = useRef<HTMLInputElement>(null);
  const suite = useRef<HTMLButtonElement>(null);
  const elim = derniereElimination(partie);
  const tentative = tentativeEnCours(partie);
  const sonne = useRef(instant);
  const nom = partie.joueurs.find((j) => j.id === elim?.joueur)?.nom ?? '';

  useEffect(() => {
    if (!tentative) {
      const id = window.setTimeout(() => champ.current?.focus({ preventScroll: true }), 50);
      return () => window.clearTimeout(id);
    }
    if (!sonne.current) {
      sonne.current = true;
      if (tentative.reussie) jouer('ardoiseTrouve');
      else {
        jouer('judasClac');
        window.setTimeout(() => jouer('tromboneRate'), 120);
      }
    }
    suite.current?.focus({ preventScroll: true });
    return undefined;
  }, [tentative]);

  const m = partie.manche;
  if (!m || !elim) return null;

  const envoyer = (e: FormEvent) => {
    e.preventDefault();
    if (!mot.trim()) {
      champ.current?.focus();
      return;
    }
    champ.current?.blur();
    surTenter(mot);
  };

  // Après une tentative ratée, la manche continue-t-elle ?
  const finApresRate = campVainqueur(m) !== null;
  const ouvert = !tentative || tentative.reussie;

  return (
    <section className="vue v-ardoise" aria-label="L'Ardoise tente sa chance">
      <div className="fond-porte" />
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="ard-titre">
        <h2>{nom} tente le culot</h2>
        <p>Elle frappe une dernière fois. Le judas s’ouvre : il lui faut le mot des civils.</p>
      </div>
      <div className="ard-judas">
        <Judas ouvert={ouvert} yeux={ouvert} />
      </div>
      {!tentative && (
        <form className="ard-form" onSubmit={envoyer} autoComplete="off">
          <label htmlFor="ard-mot">« Le mot de passe ? »</label>
          <input
            id="ard-mot"
            ref={champ}
            value={mot}
            onChange={(e) => setMot(e.target.value)}
            maxLength={40}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="…"
          />
          <div className="actions">
            <button className="laiton grand" type="submit">
              Chuchoter
            </button>
            <button type="button" className="filet" onClick={() => surTenter('')}>
              Elle renonce
            </button>
          </div>
        </form>
      )}
      {tentative && (
        <div className={`ard-result on ${tentative.reussie ? 'gagne' : 'perdu'}`} role="status">
          <h2>{tentative.reussie ? 'Entrée au culot !' : tentative.proposition ? 'Raté.' : 'Elle reste dehors'}</h2>
          <p>
            {tentative.reussie
              ? `${nom} a trouvé le mot des civils : « ${m.motCivils} ». L’Ardoise gagne seule.`
              : tentative.proposition
                ? `Ce n’était pas le mot. Le judas claque, ${nom} reste dehors.`
                : `${nom} renonce. Le judas se referme.`}
          </p>
          <button ref={suite} type="button" className="laiton grand" onClick={surContinuer}>
            {tentative.reussie || finApresRate ? 'Voir la fin de manche' : 'Reprendre le tour'}
          </button>
        </div>
      )}
    </section>
  );
}
