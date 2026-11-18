/**
 * La distribution, en ligne : chacun a son propre judas, sur son téléphone.
 * Le même geste qu'à la grande salle (maintenir le volet ouvert), sans
 * « tu es bien toi ? » puisque personne ne prend le téléphone d'un autre.
 * Puis le vestibule : les cartes se poinçonnent à mesure que les autres
 * entrent ; le comptoir s'ouvre tout seul quand le dernier a lu son mot.
 *
 * Le même judas sert à « revoir mon mot » pendant la manche.
 */

import { BoutonSon } from '@tombp/arcade';
import { useState } from 'react';

import type { VueSalon } from '@undertom/server/protocole';

import { Guichet } from '../composants/Guichet.js';
import { Carte } from '../composants/Insignes.js';
import { Marqueterie } from '../composants/Decor.js';
import { useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { tailleCartes } from '../ecrans/Distribution.js';
import { attentePatron, type Envoyer } from './commun.js';

export function JudasPerso({ vue, libelle, surRetenu }: { vue: VueSalon; libelle: string; surRetenu: () => void }) {
  const secret = vue.secret;
  if (!secret) return null;
  return (
    <section className="vue v-judas" aria-label="Le judas">
      <div className="porte-pres">
        <Marqueterie w={100} h={100} />
      </div>
      <Guichet nom={secret.nom} lireSecret={() => secret} libelleRetenu={libelle} surRetenu={surRetenu} />
    </section>
  );
}

export function Vestibule({ vue, envoyer }: { vue: VueSalon; envoyer: Envoyer }) {
  const { mode } = useScene();
  const m = vue.partie.manche;
  const [revoir, setRevoir] = useState(false);
  if (!m) return null;
  const jeVois = vue.secret !== null;
  const dejaVu = m.vus.includes(vue.moi);

  if (jeVois && (!dejaVu || revoir)) {
    return (
      <JudasPerso
        vue={vue}
        libelle={dejaVu ? 'C’est retenu' : 'C’est retenu, j’entre'}
        surRetenu={() => {
          if (!dejaVu) {
            jouer('poincon');
            envoyer({ t: 'vu' });
          }
          setRevoir(false);
        }}
      />
    );
  }

  const ids = vue.partie.joueurs.map((j) => j.id);
  const reste = ids.filter((id) => !m.vus.includes(id));
  const w = tailleCartes(ids.length, mode);
  const estHote = vue.hote === vue.moi;
  const membre = (id: string) => vue.membres.find((x) => x.id === id);

  return (
    <section className="vue v-distrib" aria-label="Le vestibule">
      <div className="lambris" />
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="entete">
        <h2>{jeVois ? 'Tu es entré' : 'La prochaine manche'}</h2>
        <p>
          {jeVois
            ? reste.length
              ? 'Les autres lisent leur mot au judas, chacun sur son téléphone.'
              : 'Tout le monde est entré. Le comptoir ouvre.'
            : 'Une manche est en cours : tu t’assiéras à la suivante. Regarde-les entrer.'}
        </p>
      </div>
      <div className="tablee" style={{ gap: mode === 'por' && w < 90 ? '8px 6px' : undefined }}>
        {ids.map((id) => {
          const vu = m.vus.includes(id);
          const mb = membre(id);
          return (
            <Carte
              key={id}
              place={mb?.place ?? 0}
              nom={mb?.nom ?? ''}
              w={w}
              poinconnee={vu}
              className={mb && !mb.connecte ? 'hors-ligne' : ''}
              libelle={`${mb?.nom ?? ''}${vu ? ', entré' : ', au judas'}`}
            />
          );
        })}
      </div>
      <div className="pied-vue">
        <span className="note" aria-live="polite">
          {reste.length ? `Encore ${reste.length} à la porte.` : ''}
        </span>
        {jeVois && (
          <button type="button" className="filet" onClick={() => setRevoir(true)}>
            Revoir mon mot
          </button>
        )}
        {estHote && reste.length > 0 && (
          <button type="button" className="filet" onClick={() => envoyer({ t: 'ne-plus-attendre' })}>
            Ne plus les attendre
          </button>
        )}
        {!estHote && reste.length > 0 && <span className="note">{attentePatron(vue, 'peut ouvrir le comptoir sans eux.')}</span>}
      </div>
    </section>
  );
}
