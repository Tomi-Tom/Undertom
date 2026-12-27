/**
 * L'accueil : une ruelle, une porte de laque noire sans enseigne, si ce n'est
 * l'imposte peinte à la feuille d'or. On frappe trois coups, le judas
 * s'ouvre, deux yeux demandent « C'est pour combien ? », et l'on entre au
 * registre.
 *
 * Le gabarit est celui de la collection (`DosDeBoite`) : le numéro, le
 * statut, le pitch du catalogue, le retour à l'arcade et le son. La porte et
 * la ruelle sont posées derrière lui, dans le décor.
 */

import { DosDeBoite } from '@tombp/arcade';
import { useEffect, useRef, useState } from 'react';

import { BAREME_PAR_DEFAUT, VARIANTES_PAR_DEFAUT, type Reglages } from '@undertom/engine';

import { Jeton } from '../composants/Insignes.js';
import { Judas, Marqueterie, RayonsImposte } from '../composants/Decor.js';
import { ARCADE_ID } from '../lib/identite.js';
import { attendre } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { Dialogue } from '../composants/Dialogue.js';
import { Cle } from '../composants/ArriereBoutique.js';

export interface AccueilProps {
  membres: readonly string[];
  surEntrer: () => void;
  /** La petite porte du salon privé : chacun son téléphone. */
  surEnLigne?: (() => void) | undefined;
  /** Le salon privé n'est pas encore joignable (pas de Worker déployé). */
  enLigneBientot?: boolean;
  /** Les règles de la table, pour que « Les règles » disent les usages réglés. */
  reglages?: Reglages | undefined;
  /** Ouvre l'arrière-boutique (son, confort, usages). */
  surArriereBoutique?: (() => void) | undefined;
}

export function Porte({ frappe, judasOuvert, surFrapper }: { frappe: number; judasOuvert: boolean; surFrapper: () => void }) {
  return (
    <div className={`porte${frappe ? ' frappe' : ''}`} key={frappe} aria-hidden="true">
      <div className="encadrement" />
      <div className="imposte">
        <div className="verre" />
        <RayonsImposte />
        <div className="titre-verre">UNDERTOM</div>
        <div className="sous-verre">IMPORT · EXPORT · FERMÉ</div>
      </div>
      <div className="vantail">
        <Marqueterie w={100} h={160} />
        <div className="judas-porte">
          <Judas ouvert={judasOuvert} yeux={judasOuvert} />
          <div className="fil-lumiere" />
        </div>
        {/* Le heurtoir se touche du doigt ; le bouton « Frapper trois coups » le double pour le clavier. */}
        <div className="heurtoir" onClick={surFrapper}>
          <svg viewBox="0 0 60 60">
            <circle cx="30" cy="10" r="7" fill="url(#g-laiton)" />
            <path
              d="M30 14 C10 18 8 46 30 54 C52 46 50 18 30 14 Z M30 22 C18 26 18 42 30 47 C42 42 42 26 30 22 Z"
              fill="url(#g-laiton)"
              fillRule="evenodd"
            />
          </svg>
        </div>
        <div className="poignee" />
      </div>
    </div>
  );
}

export function Accueil({ membres, surEntrer, surEnLigne, enLigneBientot = false, reglages, surArriereBoutique }: AccueilProps) {
  const [frappe, setFrappe] = useState(0);
  const [judas, setJudas] = useState(false);
  const [regles, setRegles] = useState(false);
  const enCours = useRef(false);
  const vivant = useRef(true);
  useEffect(() => {
    vivant.current = true;
    return () => {
      vivant.current = false;
    };
  }, []);

  // En principe on joue en ligne, chacun son téléphone : frapper mène au salon
  // privé. Le téléphone qu'on se passe reste une option (et le seul choix tant
  // que le salon n'est pas joignable).
  const enLignePrincipal = surEnLigne !== undefined && !enLigneBientot;
  const frapper = async (versLaTable = !enLignePrincipal) => {
    if (enCours.current) return;
    enCours.current = true;
    jouer('troisCoups');
    setFrappe((f) => f + 1);
    await attendre(800);
    if (!vivant.current) return;
    setJudas(true);
    jouer('judasCoulisse');
    await attendre(1300);
    if (!vivant.current) return;
    setJudas(false);
    jouer('judasClac');
    enCours.current = false;
    if (versLaTable || !surEnLigne) surEntrer();
    else surEnLigne();
  };

  return (
    <section className="vue v-accueil" aria-label="Accueil">
      <div className="ruelle" aria-hidden="true">
        <div className="mur" />
        <div className="mur b2" />
        <div className="reverbere" />
        <div className="mur-ton" />
        <div className="trottoir">
          <div className="flaque" />
        </div>
      </div>
      <Porte frappe={frappe} judasOuvert={judas} surFrapper={() => void frapper()} />
      <DosDeBoite id={ARCADE_ID} className="dos-undertom">
        {/* Le sous-titre de la maison : le catalogue dit encore « un seul téléphone » (et « en chantier »),
            alors que le salon privé existe ; on le masque et on dit les deux façons d'entrer. */}
        <p className="sous-maison">
          Undercover · 3 à 20 joueurs · {enLignePrincipal ? 'en ligne, chacun son téléphone, ou un seul qu’on se passe' : 'un téléphone qu’on se passe'}
        </p>
        <p className="accroche">
          Ici, votre mot est <em>le mot de passe</em>. Presque tout le monde a le bon.
        </p>
        {/* Trois étages : on frappe (la table, un téléphone) ; le salon privé (chacun le sien) ;
            puis les plaquettes de la maison (les règles, et la place d'une seconde plaquette). */}
        <div className="actions">
          <button
            type="button"
            className="laiton grand frapper"
            onClick={() => void frapper()}
            aria-label="Frapper trois coups"
            aria-describedby="frapper-dit"
          >
            <span className="deux-lignes">
              Frapper trois coups
              <small id="frapper-dit">
                {enLignePrincipal ? 'En ligne, chacun son téléphone' : 'Une table, un téléphone qu’on se passe'}
              </small>
            </span>
          </button>
          {surEnLigne && (
            <button
              type="button"
              className="cuivre porte-privee"
              onClick={enLignePrincipal ? () => void frapper(true) : surEnLigne}
              aria-label={
                enLignePrincipal
                  ? 'Un seul téléphone : on se le passe autour de la table'
                  : 'Le salon privé : chacun son téléphone (bientôt)'
              }
            >
              {enLignePrincipal ? (
                // Le téléphone posé au milieu de la table, qu'on se passe.
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 18h18 M8 18l1-12h6l1 12 M11 9h2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              ) : (
                // Le téléphone chandelier de 1927 : on appelle le salon.
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 3h6l-1 3h-4z M12 6v11 M8 21h8l-1-4H9z M15 8c3 0 4 2 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              )}
              <span>
                {enLignePrincipal ? 'Un seul téléphone' : 'Le salon privé'}
                <small>
                  {enLignePrincipal ? 'On se le passe autour de la table' : <span className="bientot-tag">Bientôt</span>}
                </small>
              </span>
            </button>
          )}
          <div className="plaquettes">
            <button type="button" className="plaquette" onClick={() => setRegles(true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 3h11l3 3v15H5z M8 9h8 M8 13h8 M8 17h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Les règles
            </button>
            {surArriereBoutique && (
              <button type="button" className="plaquette" onClick={surArriereBoutique} aria-haspopup="dialog">
                <Cle />
                L’arrière-boutique
              </button>
            )}
          </div>
        </div>
        {membres.length > 0 && (
          <div className="ce-soir">
            <span>Ce soir au registre :</span>
            {membres.slice(0, 10).map((m, i) => (
              <Jeton key={m} place={i} />
            ))}
            <span>
              {membres.length} membre{membres.length > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </DosDeBoite>
      <div className={`bulle${judas ? ' on' : ''}`} aria-live="polite">
        {judas ? 'C’est pour combien ?' : ''}
      </div>
      {regles && <Regles reglages={reglages} surFermer={() => setRegles(false)} />}
    </section>
  );
}

/**
 * Les règles, lisibles en trente secondes : qui est qui, le déroulé, qui
 * gagne, les points. Elles disent les usages réglés à l'arrière-boutique
 * (dévoilement, dernière chance, barème) ; sans table, ceux de la maison.
 */
export function Regles({ surFermer, reglages }: { surFermer: () => void; reglages?: Reglages | undefined }) {
  const b = reglages?.bareme ?? BAREME_PAR_DEFAUT;
  const devoilement = reglages?.devoilement ?? VARIANTES_PAR_DEFAUT.devoilement;
  const chance = reglages?.derniereChance ?? VARIANTES_PAR_DEFAUT.derniereChance;
  const ardoiseEnPremier = reglages?.ardoiseEnPremier ?? VARIANTES_PAR_DEFAUT.ardoiseEnPremier;
  return (
    <Dialogue
      titre="Les règles de la maison"
      entete={<h2>Les règles de la maison</h2>}
      className="regles"
      surFermer={surFermer}
    >
      <ul className="roles-regles" aria-label="Qui est qui">
        <li>
          <b>Les civils</b>
          <span>ont tous le même mot de passe. Ils sont les plus nombreux.</span>
        </li>
        <li>
          <b>La taupe</b>
          <span>a un mot presque pareil, et ne sait pas qu’elle est la taupe.</span>
        </li>
        <li>
          <b>L’Ardoise</b>
          <span>n’a aucun mot, et le sait. Elle écoute, et elle bluffe.</span>
        </li>
      </ul>
      <ol className="deroule">
        <li>Chacun lit son mot au judas, en secret.</li>
        <li>
          Au comptoir, chacun dit <b>un seul mot</b> en rapport avec le sien, sans jamais dire le sien. Un, deux ou trois tours, selon le registre.
          {ardoiseEnPremier && ' Ce soir, l’Ardoise peut même ouvrir le tour.'}
        </li>
        <li>
          La table vote : le videur raccompagne celui qui <b>n’a rien à faire ici</b>,{' '}
          {devoilement === 'camp' ? 'et l’on apprend seulement s’il était civil ou intrus.' : 'et son rôle est dévoilé.'}
        </li>
        <li>On recommence jusqu’à la victoire.</li>
      </ol>
      <div className="gagner">
        <p>
          <b>Les civils gagnent</b> quand il ne reste plus d’intrus. <b>Les intrus gagnent</b> s’il ne reste qu’un civil.
          {chance ? (
            <>
              {' '}
              Une <b>Ardoise raccompagnée</b> qui devine le mot des civils gagne seule.
            </>
          ) : (
            ' Ce soir, l’Ardoise raccompagnée n’a pas de seconde chance.'
          )}
        </p>
      </div>
      <p className="bareme">
        Civils gagnants : +{b.civil} chacun · Taupe : +{b.taupe} · Ardoise : +{b.ardoise}
      </p>
      <button type="button" className="laiton fermer" onClick={surFermer} data-focus-initial>
        Compris
      </button>
      <button type="button" className="fermer-x" aria-label="Fermer les règles" onClick={surFermer}>
        ×
      </button>
    </Dialogue>
  );
}
