/**
 * Le vote en ligne, sur la banquette : chacun, sur son téléphone, touche la
 * carte de celui qui n'a rien à faire ici et glisse son jeton dans le seau.
 * Vote secret (par défaut) : on voit qui a voté, jamais pour qui. Vote à
 * découvert : les jetons se posent sous les cartes à mesure.
 *
 * Quand le dernier jeton tombe (ou que le patron clôt le vote), le salon
 * dépouille ; chaque téléphone met en scène le même dépouillement que la
 * grande salle. Les absents s'abstiennent.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useRef, useState } from 'react';

import type { VueSalon } from '@undertom/server/protocole';

import { SeauAGlace } from '../composants/Decor.js';
import { Carte, Jeton } from '../composants/Insignes.js';
import { tailleCartes } from '../ecrans/Distribution.js';
import { attendre, useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { attentePatron, lire, type Envoyer } from './commun.js';

export function Banquette({ vue, envoyer, enLigne, surRevoir }: { vue: VueSalon; envoyer: Envoyer; enLigne: boolean; surRevoir: () => void }) {
  const { mode } = useScene();
  const portrait = mode === 'por';
  const { nomDe, placeDe, estHote } = lire(vue);
  const [vise, setVise] = useState<string | null>(null);
  const [chute, setChute] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const vivant = useRef(true);
  useEffect(() => {
    vivant.current = true;
    return () => {
      vivant.current = false;
    };
  }, []);

  const v = vue.vote;
  const tour = v?.tourDeVote;
  useEffect(() => {
    setVise(null);
    setEnvoi(false);
  }, [tour]);
  if (!v) return null;

  const jeVote = v.votants.includes(vue.moi);
  const aVote = v.monBulletin !== null;
  const revote = v.tourDeVote === 2;
  const candidats = jeVote && !aVote ? v.candidats.filter((c) => c !== vue.moi) : v.candidats;
  const w = tailleCartes(Math.max(candidats.length, v.candidats.length), mode);
  const manquent = v.votants.filter((id) => !v.ontVote.includes(id));
  const decouvert = v.bulletins !== null;
  const jetonsSous = (id: string) => (decouvert ? Object.entries(v.bulletins ?? {}).filter(([, c]) => c === id).map(([q]) => q) : []);

  const glisser = async () => {
    if (!vise || envoi || !enLigne) return;
    setEnvoi(true);
    jouer('jeton');
    setChute((c) => c + 1);
    await attendre(520);
    if (!vivant.current) return;
    envoyer({ t: 'voter', cible: vise });
    setVise(null);
  };

  const choisir = jeVote && !aVote && !envoi;
  let titre: string;
  let dit: string;
  if (choisir) {
    titre = revote ? 'On revote entre eux' : 'Qui n’a rien à faire ici ?';
    dit = decouvert ? 'Touche la carte, puis pose ton jeton. Tout le monde verra pour qui.' : 'Touche la carte, puis glisse ton jeton dans le seau. Personne ne saura.';
  } else if (jeVote) {
    titre = 'Ton jeton est dans le seau';
    dit = manquent.length ? `On attend ${manquent.map(nomDe).join(', ')}.` : 'Le seau est plein.';
  } else {
    titre = revote ? 'On revote entre eux' : 'La table vote';
    dit = manquent.length ? `Tu ne votes pas cette fois. On attend ${manquent.map(nomDe).join(', ')}.` : 'Le seau est plein.';
  }

  return (
    <section className="vue v-vote v-banquette" aria-label="Le vote">
      <div className="banquette" />
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="entete">
        <p className="moment">
          Manche {vue.partie.manche?.numero} · le vote · {v.ontVote.length} sur {v.votants.length} ont voté
        </p>
        <h2>{titre}</h2>
        <p>{dit}</p>
      </div>
      <div className={`tablee choix${vise ? ' designe' : ''}`}>
        {candidats.map((id) => {
          const mb = vue.membres.find((x) => x.id === id);
          const sous = jetonsSous(id);
          const carte = choisir ? (
            <Carte
              key={id}
              place={placeDe(id)}
              nom={nomDe(id)}
              w={w}
              className={`${vise === id ? 'vise' : ''}${mb && !mb.connecte ? ' hors-ligne' : ''}`}
              presse={vise === id}
              libelle={`Désigner ${nomDe(id)}`}
              surClic={() => setVise(vise === id ? null : id)}
            />
          ) : (
            <Carte key={id} place={placeDe(id)} nom={nomDe(id)} w={w} className={`${v.monBulletin === id ? 'vise' : ''}${mb && !mb.connecte ? ' hors-ligne' : ''}`} />
          );
          return (
            <div className="avec-jetons" key={id}>
              {carte}
              {decouvert && (
                <div className="jetons-nommes" aria-label={`${sous.length} jeton${sous.length > 1 ? 's' : ''}`}>
                  {sous.map((q) => (
                    <Jeton key={q} place={placeDe(q)} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!decouvert && (
        <div className="seau-coin">
          <SeauAGlace jetons={v.ontVote.length} secousse={chute + v.ontVote.length} />
          {chute > 0 && <div className="jeton-chute" key={chute} aria-hidden="true" />}
        </div>
      )}
      <ul className="ont-vote" aria-label="Qui a voté">
        {v.votants.map((id) => (
          <li key={id} className={v.ontVote.includes(id) ? 'oui' : ''} title={nomDe(id)}>
            <Jeton place={placeDe(id)} />
            <span className="sr">{`${nomDe(id)} ${v.ontVote.includes(id) ? 'a voté' : 'n’a pas encore voté'}`}</span>
          </li>
        ))}
      </ul>
      {vise && choisir ? (
        <div className="confirme on">
          <p>
            {decouvert ? 'Ton jeton devant ' : 'Ton jeton contre '}
            <b>{nomDe(vise)}</b> ?
          </p>
          <button type="button" className="laiton grand" disabled={envoi || !enLigne} onClick={() => void glisser()}>
            {decouvert ? 'Poser le jeton' : 'Glisser le jeton'}
          </button>
          <button type="button" className="filet" onClick={() => setVise(null)}>
            Annuler
          </button>
        </div>
      ) : (
        <div className="pied-vue">
          <button type="button" className="filet" onClick={surRevoir}>
            Revoir mon mot
          </button>
          {estHote && manquent.length > 0 && (
            <button type="button" className="filet" disabled={!enLigne} onClick={() => envoyer({ t: 'clore-vote' })}>
              {portrait ? 'Clore le vote' : 'Clore le vote (les autres s’abstiennent)'}
            </button>
          )}
          {!estHote && manquent.length > 0 && !choisir && <span className="note">{attentePatron(vue, 'peut clore le vote.')}</span>}
        </div>
      )}
    </section>
  );
}
