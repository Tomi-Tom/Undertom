/**
 * La porte, au téléphone : elle tient toute la rue, et les deux façons
 * d'entrer sont sous le pouce. On frappe, le judas s'ouvre, on entre. Un
 * second toucher passe la mise en scène.
 */

import { BoutonSon, LienArcade } from '@tombp/arcade';
import { useEffect, useRef, useState } from 'react';

import { Cle } from '../composants/ArriereBoutique.js';
import { Porte, Regles, type AccueilProps } from '../ecrans/Accueil.js';
import { ARCADE_ID } from '../lib/identite.js';
import { attendre } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { vibrer } from './telephone.js';

export function AccueilPoche({ membres, surEntrer, surEnLigne, enLigneBientot = false, reglages, surArriereBoutique }: AccueilProps) {
  const [frappe, setFrappe] = useState(0);
  const [judas, setJudas] = useState(false);
  const [regles, setRegles] = useState(false);
  const enCours = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      enCours.current = null;
    },
    [],
  );

  const versLeSalon = enLigneBientot ? undefined : surEnLigne;
  const enLigne = versLeSalon !== undefined;
  const entrer = async (suite: () => void) => {
    // Déjà en train de frapper : on a compris, on entre.
    if (enCours.current) {
      const vite = enCours.current;
      enCours.current = null;
      vite();
      return;
    }
    enCours.current = suite;
    jouer('troisCoups');
    vibrer([22, 130, 22, 130, 30]);
    setFrappe((f) => f + 1);
    await attendre(720);
    if (enCours.current !== suite) return;
    setJudas(true);
    jouer('judasCoulisse');
    await attendre(780);
    if (enCours.current !== suite) return;
    enCours.current = null;
    suite();
  };
  const principal = () => void entrer(versLeSalon ?? surEntrer);
  const n = membres.length;

  return (
    <section className="po-vue po-accueil" aria-label="Accueil">
      <div className="po-tete">
        <LienArcade id={ARCADE_ID} />
        <BoutonSon />
      </div>
      <h1 className="sr">Undertom</h1>
      <div className="po-seuil-porte">
        <Porte frappe={frappe} judasOuvert={judas} surFrapper={principal} />
        <div className={`po-bulle${judas ? ' on' : ''}`} aria-live="polite">
          {judas ? 'C’est pour combien ?' : ''}
        </div>
      </div>
      <div className="po-entrees">
        <p className="po-accroche">Un mot de passe chacun. Presque tout le monde a le bon. De 3 à 20.</p>
        <button type="button" className="laiton po-principal frapper" onClick={principal} aria-label="Frapper trois coups" aria-describedby="po-frapper-dit">
          <span className="po-deux">
            Frapper trois coups
            <small id="po-frapper-dit">{enLigne ? 'En ligne, chacun son téléphone' : 'Un téléphone qu’on se passe'}</small>
          </span>
        </button>
        {enLigne && (
          <button type="button" className="cuivre po-large porte-privee" onClick={() => void entrer(surEntrer)}>
            <span className="po-deux">
              Un seul téléphone
              <small>{n > 0 ? `On se le passe. ${n} membre${n > 1 ? 's' : ''} au registre` : 'On se le passe autour de la table'}</small>
            </span>
          </button>
        )}
        <div className="po-secondaires">
          <button type="button" className="filet" onClick={() => setRegles(true)} aria-haspopup="dialog">
            Les règles
          </button>
          {surArriereBoutique && (
            <button type="button" className="filet po-avec-cle" onClick={surArriereBoutique} aria-haspopup="dialog">
              <Cle />
              Son et confort
            </button>
          )}
        </div>
      </div>
      {regles && <Regles reglages={reglages} surFermer={() => setRegles(false)} />}
    </section>
  );
}
