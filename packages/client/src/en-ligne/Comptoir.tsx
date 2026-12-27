/**
 * Le tour du comptoir, en ligne. Le salon tient qui parle ; à son tour,
 * chacun tape sur son téléphone le mot qu'il dit (à voix haute en visio, ou
 * seulement par écrit), et tout le monde le voit arriver sur le zinc, sous sa
 * carte. Puis on débat, et le patron ouvre le vote.
 *
 * Un joueur dont la ligne est coupée depuis trop longtemps voit son tour
 * passer ; le patron peut aussi passer le tour d'un distrait.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';

import { INDICE_LONGUEUR_MAX, survivants } from '@undertom/engine';
import type { VueSalon } from '@undertom/server/protocole';

import { ArriereBar } from '../composants/Decor.js';
import { Carte, Jeton, lettresDuNom } from '../composants/Insignes.js';
import { Lampe } from '../ecrans/Parole.js';
import { useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { attentePatron, lire, useSecondes, type Envoyer } from './commun.js';

export function Anneau({ reste, duree }: { reste: number; duree: number }) {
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
          style={{ strokeDashoffset: String(276.5 * (1 - Math.min(1, reste / duree))) }}
        />
      </svg>
      <div className="chiffre">{reste}</div>
    </div>
  );
}

export interface ComptoirProps {
  vue: VueSalon;
  envoyer: Envoyer;
  enLigne: boolean;
  decalage: number;
  surRevoir: () => void;
  surCarnet: () => void;
  /** Numéro du dernier refus du salon (mon propre mot secret, trop long…) : le champ se rouvre. */
  nRefus: number;
}

export function Comptoir({ vue, envoyer, enLigne, decalage, surRevoir, surCarnet, nRefus }: ComptoirProps) {
  const { mode, W } = useScene();
  const pay = mode === 'pay';
  const { nomDe, placeDe, estHote } = lire(vue);
  const rangee = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLInputElement>(null);
  const [lampe, setLampe] = useState<number | null>(null);
  const [mot, setMot] = useState('');
  const [envoye, setEnvoye] = useState(false);
  const p = vue.partie;
  const m = p.manche;
  const parole = vue.parole;
  const ordre = m?.ordre ?? [];
  const n = ordre.length;
  const pos = parole?.pos ?? 0;
  const debat = pos >= n;
  const actuel = debat ? null : (ordre[pos] ?? null);
  const monTour = actuel === vue.moi;
  const vivants = new Set(survivants(p));
  const sortis = p.joueurs.map((j) => j.id).filter((id) => !vivants.has(id));
  const total = n + sortis.length;
  const secondes = useSecondes(parole?.jusqua ?? null, decalage);
  const duree = p.reglages.minuteurParole;
  const tours = p.reglages.toursAvantVote;
  const motDuTour = (id: string) => m?.indices.find((x) => x.joueur === id && x.tour === m.tour)?.mot ?? null;
  const passe = (id: string) => parole?.passes.includes(id) ?? false;

  // À mon tour : le champ prend la main, une sonnette discrète.
  const cle = `${m?.numero}-${m?.tour}-${pos}`;
  useEffect(() => {
    setEnvoye(false);
    setMot('');
    if (monTour) {
      jouer('sonnette');
      const id = window.setTimeout(() => champ.current?.focus({ preventScroll: true }), 80);
      return () => window.clearTimeout(id);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  // Un refus du salon rend la main au champ.
  useEffect(() => {
    setEnvoye(false);
    champ.current?.focus({ preventScroll: true });
  }, [nRefus]);

  // À plus de dix, des pastilles nommées : sur une carte trop petite, le prénom ne se lit plus.
  const w = pay && total <= 10 ? Math.min(176, Math.floor(1760 / Math.max(1, total)) - 18) : 0;
  useLayoutEffect(() => {
    if (!pay || debat) {
      setLampe(null);
      return;
    }
    const r = rangee.current;
    const el = r?.children[pos] as HTMLElement | undefined;
    if (!r || !el) return;
    setLampe(r.offsetLeft + el.offsetLeft + el.offsetWidth / 2);
  }, [pos, pay, total, W, debat]);

  if (!m || !parole) return null;

  const dire = (e: FormEvent) => {
    e.preventDefault();
    const propre = mot.replace(/\s+/g, ' ').trim();
    if (!propre || envoye) {
      champ.current?.focus();
      return;
    }
    setEnvoye(true);
    jouer('toucher');
    envoyer({ t: 'indice', mot: propre });
  };

  const serie = m.tourEntreVotes;
  const enTete = debat ? `Tour ${serie} sur ${tours} · tout le monde a parlé` : `Tour ${serie} sur ${tours} · parole ${pos + 1} sur ${n}`;
  const actuelMembre = actuel ? vue.membres.find((x) => x.id === actuel) : undefined;

  let texte: string;
  if (debat) texte = serie < tours ? 'Le tour suivant arrive.' : 'Débattez : qui n’a rien à faire ici ? Puis on vote, chacun sur son téléphone.';
  else if (monTour) texte = pos === 0 ? 'Tu commences. Un seul mot, ou une courte expression, en rapport avec le tien. Jamais ton mot.' : 'À toi. Un seul mot, ou une courte expression. Jamais ton mot.';
  else if (actuelMembre && !actuelMembre.connecte) texte = `La ligne de ${nomDe(actuel ?? '')} est coupée. Son tour passera s’il ne revient pas.`;
  else texte = `${nomDe(actuel ?? '')} cherche son mot…`;

  return (
    <section className="vue v-parole v-comptoir" aria-label="Le tour du comptoir">
      <div className="arriere-bar">
        <ArriereBar W={W} H={pay ? 700 : 520} graine={9} />
      </div>
      <div className="comptoir">
        <div className="rampe" />
      </div>
      {pay && !debat && <Lampe gauche={lampe} />}
      {!pay && actuel && (
        <div className="vedette" key={actuel}>
          <Carte place={placeDe(actuel)} nom={nomDe(actuel)} w={92} />
        </div>
      )}
      <div className={`parle${monTour ? ' a-moi' : ''}`}>
        <div className="tour">{enTete}</div>
        <h2 aria-live="polite" style={lettresDuNom(debat || monTour ? 'parler' : nomDe(actuel ?? ''))}>{debat ? 'Le débat' : monTour ? 'À toi de parler' : nomDe(actuel ?? '')}</h2>
        <p>{texte}</p>
      </div>
      {!debat && duree !== null && secondes !== null && <Anneau reste={secondes} duree={duree} />}
      {monTour && (
        <form className="mon-indice" onSubmit={dire} autoComplete="off">
          <input
            ref={champ}
            value={mot}
            onChange={(e) => setMot(e.target.value)}
            maxLength={INDICE_LONGUEUR_MAX}
            placeholder="Ton mot pour la table"
            aria-label="Ton mot pour la table"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            disabled={envoye}
          />
          <button type="submit" className="laiton grand" disabled={!enLigne || envoye || !mot.trim()}>
            Le dire au comptoir
          </button>
        </form>
      )}
      {pay ? (
        <div className={`rangee rangee-mots${w === 0 ? ' jetons' : ''}`} ref={rangee} aria-label="Ce que chacun a dit à ce tour">
          {[...ordre, ...sortis].map((id, k) => {
            const dehors = k >= n;
            const dit = motDuTour(id);
            const mb = vue.membres.find((x) => x.id === id);
            const cls = ['place', !dehors && !debat && k < pos && 'passe', !dehors && k === pos && 'actif', dehors && 'dehors', mb && !mb.connecte && 'hors-ligne'].filter(Boolean).join(' ');
            return (
              <div className={cls} key={id}>
                {w === 0 ? (
                  <>
                    <Jeton place={placeDe(id)} />
                    <span className="qui">{nomDe(id)}</span>
                  </>
                ) : (
                  <Carte place={placeDe(id)} nom={nomDe(id)} w={w} dehors={dehors} />
                )}
                <div className={`rang${dit ? ' dit' : ''}`}>{dehors ? 'dehors' : dit ? `« ${dit} »` : passe(id) ? 'passe' : k === pos ? 'parle' : String(k + 1)}</div>
              </div>
            );
          })}
        </div>
      ) : (
        <ol className="zinc-mots" aria-label="Ce que chacun a dit à ce tour">
          {ordre.map((id, k) => {
            const dit = motDuTour(id);
            const mb = vue.membres.find((x) => x.id === id);
            return (
              <li key={id} className={[k === pos && 'actif', k < pos && 'passe', mb && !mb.connecte && 'hors-ligne'].filter(Boolean).join(' ')}>
                <Jeton place={placeDe(id)} />
                <span className="n">{nomDe(id)}</span>
                <span className="dit">{dit ? `« ${dit} »` : passe(id) ? 'passe' : k === pos ? '…' : ''}</span>
              </li>
            );
          })}
        </ol>
      )}
      <div className="actions-parole">
        <button type="button" className="filet" onClick={surRevoir}>
          Revoir mon mot
        </button>
        <button type="button" className="filet" onClick={surCarnet}>
          Le carnet
        </button>
        {estHote && !debat && !monTour && (
          <button type="button" className="filet" disabled={!enLigne} onClick={() => envoyer({ t: 'passer' })}>
            Passer son tour
          </button>
        )}
        {estHote ? (
          <button type="button" className={debat ? 'laiton grand' : 'filet'} disabled={!enLigne} onClick={() => envoyer({ t: 'ouvrir-vote' })}>
            Passer au vote
          </button>
        ) : (
          debat && <p className="attente-patron">{attentePatron(vue, 'ouvrira le vote.')}</p>
        )}
      </div>
      <div className="coin-son">
        <BoutonSon />
      </div>
    </section>
  );
}
