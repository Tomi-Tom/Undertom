/**
 * Le salon privé avant la manche : le code en grand à chuchoter, ceux qui sont
 * là, et pour le patron, la soirée et le départ.
 */

import { BoutonSon } from '@tombp/arcade';
import { useState } from 'react';

import { JOUEURS_MAX, JOUEURS_MIN, problemeComposition } from '@undertom/engine';
import type { ChangementReglages, VueSalon } from '@undertom/server/protocole';

import { attentePatron, partager, type Envoyer } from '../en-ligne/commun.js';
import { Feuille, Membre, Pied, Tablee } from './pieces.js';
import { Soiree, pluriel, resumeSoiree } from './Soiree.js';

export function SalonPoche({ vue, envoyer, enLigne, surArriereBoutique }: { vue: VueSalon; envoyer: Envoyer; enLigne: boolean; surArriereBoutique?: () => void }) {
  const [soiree, setSoiree] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [aRaccompagner, setARaccompagner] = useState<string | null>(null);
  const r = vue.partie.reglages;
  const estHote = vue.hote === vue.moi;
  const n = vue.partie.joueurs.length;
  const presents = vue.membres.filter((m) => !m.parti);
  const assez = n >= JOUEURS_MIN;
  const probleme = assez ? problemeComposition(n, r.composition) : null;
  const cible = presents.find((m) => m.id === aRaccompagner);

  const inviter = async () => {
    const res = await partager(vue.code);
    setNote(res === 'copie' ? 'Lien copié : colle-le dans la conversation.' : res === 'rien' ? 'Donne le code à voix haute.' : null);
  };

  return (
    <section className="po-vue po-registre po-papier po-salon" aria-label="Le salon privé">
      <div className="po-invitation">
        <div>
          <span>Le code du salon</span>
          <strong aria-label={`Code du salon : ${vue.code.split('').join(' ')}`}>{vue.code}</strong>
        </div>
        <button type="button" className="po-encre plein" onClick={() => void inviter()}>
          Inviter
        </button>
        <BoutonSon />
      </div>
      <div className="po-page">
        <p className="po-conseil" aria-live="polite">
          {note ??
            (n < JOUEURS_MIN
              ? `Encore ${pluriel(JOUEURS_MIN - n, 'membre')} au moins pour ouvrir.`
              : n >= JOUEURS_MAX
                ? `${n} membres : le salon est plein.`
                : `${n} membres${estHote ? '. Touche une plaque pour raccompagner.' : '.'}`)}
        </p>
        <Tablee n={presents.length} enListe libelle="Les membres du salon">
          {presents.map((m) => (
            <Membre
              key={m.id}
              place={m.place}
              nom={m.nom}
              className={m.connecte ? '' : 'hors-ligne'}
              note={!m.connecte ? 'ligne coupée' : m.id === vue.moi ? (m.hote ? 'toi, patron' : 'toi') : m.hote ? 'patron' : m.points > 0 ? `${m.points} pts` : undefined}
              libelle={`${m.nom} : toucher pour raccompagner`}
              surClic={estHote && m.id !== vue.moi ? () => setARaccompagner(m.id) : undefined}
            />
          ))}
        </Tablee>
      </div>
      <div className="po-pied po-pied-registre">
        <p className="po-erreur" role="alert">
          {estHote ? probleme : null}
        </p>
        <button type="button" className="po-encre po-soiree" onClick={() => setSoiree(true)} aria-haspopup="dialog">
          <b>La soirée</b>
          <span>{assez ? resumeSoiree(r) : estHote ? 'taupes, mots, vote' : 'à lire'}</span>
        </button>
        {estHote ? (
          <button type="button" className="laiton po-principal" disabled={!enLigne || !assez || probleme !== null} onClick={() => envoyer({ t: 'lancer' })}>
            Distribuer les mots
          </button>
        ) : (
          <p className="po-attente">{attentePatron(vue, 'distribuera les mots.')}</p>
        )}
      </div>
      {soiree && (
        <Soiree
          n={n}
          reglages={r}
          lecture={!estHote}
          dit={estHote ? 'Tu es le patron : elle est à ton goût.' : 'Le patron la règle, tu la lis par-dessus son épaule.'}
          modesVote={['À découvert', 'Secret']}
          changer={(c) => envoyer({ t: 'reglages', changement: c as ChangementReglages })}
          surFermer={() => setSoiree(false)}
          surArriereBoutique={surArriereBoutique}
        />
      )}
      {cible && (
        <Feuille titre={`Raccompagner ${cible.nom} ?`} className="po-papier" surFermer={() => setARaccompagner(null)}>
          <p className="po-question">Son téléphone ne pourra plus revenir dans ce salon.</p>
          <button type="button" className="po-encre plein" onClick={() => setARaccompagner(null)}>
            Garder {cible.nom}
          </button>
          <button
            type="button"
            className="po-encre"
            onClick={() => {
              envoyer({ t: 'expulser', joueur: cible.id });
              setARaccompagner(null);
            }}
          >
            Raccompagner à la porte
          </button>
        </Feuille>
      )}
    </section>
  );
}
