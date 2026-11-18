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

import { Jeton } from '../composants/Insignes.js';
import { Judas, Marqueterie, RayonsImposte } from '../composants/Decor.js';
import { ARCADE_ID } from '../lib/identite.js';
import { attendre } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';

export interface AccueilProps {
  membres: readonly string[];
  surEntrer: () => void;
}

function Porte({ frappe, judasOuvert, surFrapper }: { frappe: number; judasOuvert: boolean; surFrapper: () => void }) {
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

export function Accueil({ membres, surEntrer }: AccueilProps) {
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

  const frapper = async () => {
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
    surEntrer();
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
        <p className="accroche">
          Ici, votre mot est <em>le mot de passe</em>. Presque tout le monde a le bon.
        </p>
        <div className="actions">
          <button type="button" className="laiton grand" onClick={() => void frapper()}>
            Frapper trois coups
          </button>
          <button type="button" className="filet" onClick={() => setRegles(true)}>
            Les règles de la maison
          </button>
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
      {regles && <Regles surFermer={() => setRegles(false)} />}
    </section>
  );
}

export function Regles({ surFermer }: { surFermer: () => void }) {
  const bouton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    bouton.current?.focus({ preventScroll: true });
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') surFermer();
    };
    document.addEventListener('keydown', surTouche);
    return () => document.removeEventListener('keydown', surTouche);
  }, [surFermer]);
  return (
    <div className="regles" role="dialog" aria-modal="true" aria-label="Les règles de la maison">
      <h2>Les règles de la maison</h2>
      <ol>
        <li>
          Chacun vient à la porte à son tour et lit son <b>mot de passe</b> au judas. Les <b>civils</b> ont tous le même.
        </li>
        <li>
          La <b>taupe</b> a un mot presque pareil, et ne sait pas qu’elle est la taupe.
        </li>
        <li>
          L’<b>Ardoise</b> n’a aucun mot. Elle le sait : elle écoute et elle bluffe.
        </li>
        <li>
          Tour du comptoir : chacun dit <b>un seul mot</b> en rapport avec le sien.
        </li>
        <li>
          On débat, puis on désigne qui <b>n’a rien à faire ici</b>. Le videur le raccompagne et sa carte est révoquée.
        </li>
        <li>
          Une Ardoise raccompagnée a une chance : si elle devine le mot des civils, <b>elle gagne seule</b>.
        </li>
        <li>
          Les civils gagnent quand il n’y a plus d’intrus. Les intrus gagnent s’il ne reste qu’<b>un seul civil</b>.
        </li>
      </ol>
      <p className="bareme">Civils gagnants : +2 chacun · Taupe : +10 · Ardoise : +6.</p>
      <button ref={bouton} type="button" className="laiton fermer" onClick={surFermer}>
        Compris
      </button>
    </div>
  );
}
