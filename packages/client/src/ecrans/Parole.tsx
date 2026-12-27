/**
 * Le tour de parole, au comptoir. Derrière : le miroir à redans et l'étagère.
 * Devant : les cartes posées sur le zinc, dans l'ordre de parole, et la
 * suspension de verre pressé qui glisse au-dessus de celui qui parle.
 *
 * L'ordre vient du moteur (jamais une Ardoise en premier) ; l'écran ne fait
 * qu'avancer le doigt. Minuteur facultatif : un anneau de laiton qui se vide,
 * un tic-tac sur les cinq dernières secondes, la sonnette à la fin.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';

import { INDICE_LONGUEUR_MAX, indiceDuTour, ordreDeParole, survivants, toursRestants, type Partie } from '@undertom/engine';

import { useEchap } from '../composants/Dialogue.js';
import { QuitterManche } from '../composants/Quitter.js';
import { ArriereBar } from '../composants/Decor.js';
import { Carte, Jeton, lettresDuNom } from '../composants/Insignes.js';
import { useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';

export interface ParoleProps {
  partie: Partie;
  pos: number;
  surSuivant: () => void;
  /** Revenir à l'orateur d'avant (un « suivant » touché trop vite). */
  surPrecedent: () => void;
  /** Le tour est fini et les réglages en prévoient un autre avant le vote. */
  surTourSuivant: () => void;
  surVote: () => void;
  /** Note au carnet le mot que ce joueur vient de dire ; rend vrai si c'est noté. */
  surIndice: (joueur: string, mot: string) => boolean;
  surRevoir: () => void;
  surRegistre: () => void;
}

export function Minuteur({ duree, cle }: { duree: number; cle: string }) {
  const [reste, setReste] = useState(duree);
  useEffect(() => {
    setReste(duree);
    let r = duree;
    const id = window.setInterval(() => {
      r -= 1;
      if (r <= 0) {
        setReste(0);
        jouer('sonnette');
        window.clearInterval(id);
        return;
      }
      if (r <= 5) jouer('ticTac');
      setReste(r);
    }, 1000);
    return () => window.clearInterval(id);
  }, [duree, cle]);
  const fini = reste <= 0;
  return (
    <div className={`minuteur${fini ? ' fini' : ''}`} role="timer" aria-label={`${reste} secondes`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="fond-m" cx="50" cy="50" r="44" fill="none" strokeWidth="7" />
        <circle
          className="reste"
          cx="50"
          cy="50"
          r="44"
          fill="none"
          strokeWidth="7"
          strokeDasharray="276.5"
          style={{ strokeDashoffset: String(276.5 * (1 - reste / duree)) }}
        />
      </svg>
      <div className="chiffre">{reste}</div>
    </div>
  );
}

export function Lampe({ gauche }: { gauche: number | null }) {
  return (
    <div className="lampe" style={gauche === null ? undefined : { left: `${gauche}px` }} aria-hidden="true">
      <div className="balance">
        <div className="tige" />
        <svg className="globe" viewBox="0 0 100 80">
          <rect x="44" y="0" width="12" height="10" fill="url(#g-laiton-h)" />
          <path d="M50 8 C24 10 10 34 6 64 H94 C90 34 76 10 50 8 Z" fill="url(#g-globe)" />
          <g stroke="rgba(150,90,30,.45)" strokeWidth="1.2">
            <path d="M50 9 V64 M38 11 L30 64 M62 11 L70 64 M27 18 L16 64 M73 18 L84 64" />
            <path d="M14 40 H86 M9 54 H91" stroke="rgba(255,255,255,.4)" />
          </g>
          <rect x="4" y="62" width="92" height="5" fill="url(#g-laiton-h)" />
        </svg>
        <div className="cone" />
      </div>
      <div className="tache" />
    </div>
  );
}

/** Un appareil tactile : on n'ouvre pas le clavier virtuel de soi-même. */
function tactile(): boolean {
  try {
    return window.matchMedia('(pointer: coarse)').matches;
  } catch {
    return false;
  }
}

export function Parole({ partie, pos, surSuivant, surPrecedent, surTourSuivant, surVote, surIndice, surRevoir, surRegistre }: ParoleProps) {
  const { mode, W } = useScene();
  const pay = mode === 'pay';
  const rangee = useRef<HTMLDivElement>(null);
  const [lampe, setLampe] = useState<number | null>(null);
  const [brouillon, setBrouillon] = useState('');
  const champ = useRef<HTMLInputElement>(null);
  const m = partie.manche;
  const ordre = ordreDeParole(partie);
  const vivants = new Set(survivants(partie));
  const sortis = partie.joueurs.map((j) => j.id).filter((id) => !vivants.has(id));
  const n = ordre.length;
  const i = Math.min(pos, n - 1);
  const actuel = ordre[i] ?? '';
  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const nomDe = (id: string) => partie.joueurs.find((j) => j.id === id)?.nom ?? '';
  const dernier = i >= n - 1;
  const total = n + sortis.length;
  const restants = toursRestants(partie);
  const tav = partie.reglages.toursAvantVote;
  const note = indiceDuTour(partie, actuel) ?? '';

  // Chaque orateur trouve le champ avec ce qu'il a déjà noté (rien, d'ordinaire).
  useEffect(() => {
    setBrouillon(note);
    if (!tactile()) champ.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actuel, m?.tour, m?.numero]);

  /** Note le mot (s'il a changé), puis passe à la suite. */
  const puis = (suite: () => void) => {
    if (brouillon.trim() !== note && !surIndice(actuel, brouillon)) return;
    suite();
  };
  const principal = !dernier ? surSuivant : restants > 0 ? surTourSuivant : surVote;
  const valider = (e: FormEvent) => {
    e.preventDefault();
    puis(principal);
  };
  useEchap(i > 0 ? surPrecedent : null);

  // Taille des cartes sur le zinc ; au portrait ou à plus de dix, des pastilles nommées (sur une carte trop petite, le prénom ne se lit plus).
  const w = pay && total <= 10 ? Math.min(176, Math.floor(1760 / total) - 18) : 0;

  useLayoutEffect(() => {
    if (!pay) {
      setLampe(null);
      return;
    }
    const r = rangee.current;
    const el = r?.children[i] as HTMLElement | undefined;
    if (!r || !el) return;
    setLampe(r.offsetLeft + el.offsetLeft + el.offsetWidth / 2);
  }, [i, pay, total, W]);

  if (!m) return null;

  return (
    <section className="vue v-parole" aria-label="Le tour du comptoir">
      <div className="arriere-bar">
        <ArriereBar W={W} H={pay ? 700 : 520} graine={9} />
      </div>
      <div className="comptoir">
        <div className="rampe" />
      </div>
      <Lampe gauche={lampe} />
      {!pay && (
        <div className="vedette" key={`${m.tour}-${actuel}`}>
          <Carte place={place(actuel)} nom={nomDe(actuel)} w={118} />
        </div>
      )}
      <div className="parle">
        <div className="tour">
          {tav > 1 ? `Tour ${m.tourEntreVotes} sur ${tav}` : `Tour ${m.tour}`} · parole {i + 1} sur {n}
        </div>
        <h2 aria-live="polite" style={lettresDuNom(nomDe(actuel))}>
          {nomDe(actuel)}
        </h2>
        <p>
          {i === 0
            ? 'Commence. Un seul mot, ou une courte expression, en rapport avec le tien.'
            : 'Un seul mot, ou une courte expression. À voix basse, comme au comptoir.'}
        </p>
        <form className="indice" onSubmit={valider} autoComplete="off">
          <label htmlFor="champ-indice">Pour le carnet</label>
          <input
            id="champ-indice"
            ref={champ}
            value={brouillon}
            onChange={(e) => setBrouillon(e.target.value)}
            maxLength={INDICE_LONGUEUR_MAX}
            placeholder="le mot dit, si la table veut"
            enterKeyHint={dernier ? 'done' : 'next'}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby="aide-indice"
          />
          <span id="aide-indice" className="sr">
            Facultatif. Le mot que {nomDe(actuel)} vient de dire, jamais son mot de passe. Entrée pour passer à la suite.
          </span>
        </form>
      </div>
      {partie.reglages.minuteurParole !== null && (
        <Minuteur duree={partie.reglages.minuteurParole} cle={`${m.numero}-${m.tour}-${i}`} />
      )}
      <div className="actions-parole">
        <button type="button" className="filet" onClick={surRevoir}>
          Revoir mon mot
        </button>
        {i > 0 && (
          <button type="button" className="filet" onClick={surPrecedent} aria-label={`Revenir à ${nomDe(ordre[i - 1] ?? '')}`}>
            Précédent
          </button>
        )}
        <button type="button" className="laiton grand" onClick={() => puis(principal)}>
          {!dernier
            ? `Suivant : ${nomDe(ordre[i + 1] ?? '')}`
            : restants > 0
              ? `Tour suivant (${m.tourEntreVotes + 1} sur ${tav})`
              : 'Passer au vote'}
        </button>
        {(!dernier || restants > 0) && (
          <button type="button" className="filet" onClick={() => puis(surVote)}>
            {restants > 0 ? 'Voter tout de suite' : 'Passer au vote'}
          </button>
        )}
      </div>
      <div className={`rangee${w === 0 ? ' jetons' : ''}`} ref={rangee} aria-label="L'ordre de parole">
        {[...ordre, ...sortis].map((id, k) => {
          const dehors = k >= n;
          const cls = ['place', !dehors && k < i && 'passe', !dehors && k === i && 'actif', dehors && 'dehors'].filter(Boolean).join(' ');
          return (
            <div className={cls} key={id}>
              {w === 0 ? (
                <>
                  <Jeton place={place(id)} />
                  <span className="qui">{nomDe(id)}</span>
                </>
              ) : <Carte place={place(id)} nom={nomDe(id)} w={w} dehors={dehors} />}
              <div className="rang">{dehors ? 'dehors' : k < i ? '✓' : k === i ? 'parle' : String(k + 1)}</div>
            </div>
          );
        })}
      </div>
      <QuitterManche surRegistre={surRegistre} rester="Rester au comptoir" />
      <div className="coin-son">
        <BoutonSon />
      </div>
    </section>
  );
}
