/**
 * La distribution, au vestibule : les cartes de membre sur le lambris. On
 * prend le téléphone, on touche sa carte, on confirme que c'est bien soi, on
 * lit son mot au judas, on rend le téléphone. La carte est alors poinçonnée
 * « ENTRÉ ».
 *
 * Le même écran sert à « revoir mon mot » pendant la manche : on ne voit que
 * les survivants, et on revient où l'on était.
 */

import { BoutonSon } from '@tombp/arcade';
import { useState } from 'react';

import { restentAVoir, survivants, vueSecrete, type Partie } from '@undertom/engine';

import { useEchap } from '../composants/Dialogue.js';
import { Guichet } from '../composants/Guichet.js';
import { QuitterManche } from '../composants/Quitter.js';
import { Carte } from '../composants/Insignes.js';
import { Marqueterie } from '../composants/Decor.js';
import { useScene, type Mode } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';

export function tailleCartes(n: number, mode: Mode): number {
  if (mode === 'por') return n <= 4 ? 132 : n <= 6 ? 112 : n <= 9 ? 100 : n <= 12 ? 84 : 66;
  // À 15-20, dix cartes par ligne sur deux lignes : la salle est pleine, pas lointaine.
  return n <= 6 ? 236 : n <= 8 ? 196 : n <= 10 ? 176 : n <= 14 ? 160 : 146;
}

export interface DistributionProps {
  partie: Partie;
  revoir: boolean;
  surVu: (id: string) => void;
  surCommencer: () => void;
  surRetour: () => void;
  /** Abandonner la distribution pour revenir au registre (hors « revoir mon mot »). */
  surRegistre?: () => void;
}

export function Distribution({ partie, revoir, surVu, surCommencer, surRetour, surRegistre }: DistributionProps) {
  const { mode } = useScene();
  const [qui, setQui] = useState<string | null>(null);
  const [etape, setEtape] = useState<'qui' | 'secret'>('qui');
  const [dernier, setDernier] = useState<string | null>(null);
  // Échap : « ce n'est pas moi » à la question, retour depuis « revoir mon mot ».
  // Jamais pendant la lecture du mot : le judas se referme au relâcher.
  useEchap(qui !== null && etape === 'qui' ? () => setQui(null) : qui === null && revoir ? surRetour : null);
  const m = partie.manche;
  if (!m) return null;

  const ids = revoir ? survivants(partie) : partie.joueurs.map((j) => j.id);
  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const nomDe = (id: string) => partie.joueurs.find((j) => j.id === id)?.nom ?? '';
  const reste = revoir ? 0 : restentAVoir(partie).length;
  const w = tailleCartes(ids.length, mode);

  if (qui !== null) {
    const p = place(qui);
    const nom = nomDe(qui);
    return (
      <section className="vue v-judas" aria-label="Le judas">
        <div className="porte-pres">
          <Marqueterie w={100} h={100} />
        </div>
        {etape === 'qui' ? (
          <div className="qui-toi">
            <Carte place={p} nom={nom} w={mode === 'por' ? 120 : 200} />
            <h2>Tu es {nom} ?</h2>
            <p>
              {revoir
                ? 'Les autres, détournez les yeux. Le portier te le redit une fois, à voix basse.'
                : 'Les autres, regardez ailleurs. Le mot de passe ne se dit qu’une fois, à voix basse.'}
            </p>
            <div className="actions">
              <button type="button" className="laiton grand" onClick={() => setEtape('secret')} autoFocus>
                C’est moi
              </button>
              <button type="button" className="filet" onClick={() => setQui(null)}>
                Ce n’est pas moi
              </button>
            </div>
          </div>
        ) : (
          <Guichet
            nom={nom}
            lireSecret={() => vueSecrete(partie, qui)}
            libelleRetenu={revoir ? 'C’est retenu, je repose le téléphone' : 'C’est retenu, je rends le téléphone'}
            surRetenu={() => {
              setQui(null);
              setEtape('qui');
              if (revoir) {
                surRetour();
                return;
              }
              jouer('poincon');
              setDernier(qui);
              surVu(qui);
            }}
          />
        )}
      </section>
    );
  }

  return (
    <section className="vue v-distrib" aria-label="Distribution des mots de passe">
      <div className="lambris" />
      {!revoir && surRegistre && <QuitterManche surRegistre={surRegistre} rester="Rester à la porte" />}
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="entete">
        <h2>{revoir ? 'Revoir mon mot' : 'À la porte, un par un'}</h2>
        <p>
          {revoir
            ? 'Touche ta carte. Les autres détournent les yeux.'
            : reste
              ? 'Prends le téléphone, touche ta carte, lis ton mot de passe, puis rends-le.'
              : 'Tout le monde a son mot. Posez le téléphone au milieu de la table.'}
        </p>
      </div>
      <div className="tablee" style={{ gap: mode === 'por' && w < 90 ? '8px 6px' : undefined }}>
        {ids.map((id) => {
          const vu = m.vus.includes(id);
          const p = place(id);
          const nom = nomDe(id);
          return (
            <Carte
              key={id}
              place={p}
              nom={nom}
              w={w}
              poinconnee={!revoir && vu}
              className={dernier === id ? 'vient-entrer' : ''}
              desactivee={!revoir && vu}
              libelle={revoir ? `Revoir le mot de ${nom}` : vu ? `${nom}, déjà entré` : `${nom} : venir lire son mot`}
              surClic={() => {
                if (!revoir && vu) return;
                setEtape('qui');
                setQui(id);
              }}
            />
          );
        })}
      </div>
      <div className="pied-vue">
        {revoir ? (
          <button type="button" className="laiton grand" onClick={surRetour}>
            Retour
          </button>
        ) : (
          <>
            <span className="note" aria-live="polite">
              {reste ? `Encore ${reste} à la porte.` : ''}
            </span>
            <button type="button" className="laiton grand" disabled={reste > 0} onClick={surCommencer}>
              Tout le monde est entré
            </button>
          </>
        )}
      </div>
    </section>
  );
}
