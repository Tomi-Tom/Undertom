/**
 * La distribution, de main en main : le téléphone appelle lui-même le suivant,
 * dans l'ordre du registre. On le reçoit, on fait coulisser le volet, on lit,
 * on lâche, on le passe. Deux gestes par personne, même à vingt.
 *
 * « Revoir mon mot » passe par la tablée des survivants, puis le même judas.
 */

import { useState, type CSSProperties } from 'react';

import { restentAVoir, survivants, vueSecrete } from '@undertom/engine';

import type { DistributionProps } from '../ecrans/Distribution.js';
import { jouer } from '../lib/sons.js';
import { GuichetPoche } from './Judas.js';
import { Feuille, Membre, Pied, Tablee, useAppareil } from './pieces.js';
import { vibrer } from './telephone.js';

export function DistributionPoche({ partie, revoir, surVu, surCommencer, surRetour }: DistributionProps) {
  const appareil = useAppareil();
  const [choisi, setChoisi] = useState<string | null>(null);
  const [choix, setChoix] = useState(false);
  const m = partie.manche;
  if (!m) return null;

  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const nomDe = (id: string) => partie.joueurs[place(id)]?.nom ?? '';
  const total = partie.joueurs.length;

  if (revoir) {
    if (choisi === null) {
      const ids = survivants(partie);
      return (
        <section className="po-vue po-laque" aria-label="Revoir un mot">
          <div className="po-entete">
            <h2>Qui relit son mot ?</h2>
            <p>Touche ta plaque, prends {appareil} pour toi.</p>
          </div>
          <Tablee n={ids.length} libelle="Les membres au comptoir">
            {ids.map((id) => (
              <Membre key={id} place={place(id)} nom={nomDe(id)} libelle={`Revoir le mot de ${nomDe(id)}`} surClic={() => setChoisi(id)} />
            ))}
          </Tablee>
          <Pied>
            <button type="button" className="cuivre po-large" onClick={surRetour}>
              Revenir à la table
            </button>
          </Pied>
        </section>
      );
    }
    return (
      <GuichetPoche
        key={choisi}
        place={place(choisi)}
        nom={nomDe(choisi)}
        surtitre="Pour toi seul"
        lireSecret={() => vueSecrete(partie, choisi)}
        libelleRetenu="C’est retenu"
        surRetenu={surRetour}
        autre={
          <button type="button" className="filet" onClick={() => setChoisi(null)}>
            Ce n’est pas moi
          </button>
        }
      />
    );
  }

  const restent = restentAVoir(partie);
  const qui = choisi !== null && restent.includes(choisi) ? choisi : restent[0];

  if (qui === undefined) {
    return (
      <section className="po-vue po-laque" aria-label="Tout le monde a son mot">
        <div className="po-entete">
          <h2>Tout le monde est entré</h2>
          <p>Posez {appareil} au milieu de la table.</p>
        </div>
        <Tablee n={total} libelle="Les membres entrés">
          {partie.joueurs.map((j, i) => (
            <Membre key={j.id} place={i} nom={j.nom} className="entre" />
          ))}
        </Tablee>
        <Pied>
          <button type="button" className="laiton po-principal" onClick={surCommencer}>
            Ouvrir le comptoir
          </button>
        </Pied>
      </section>
    );
  }

  const suivant = restent.find((id) => id !== qui);
  const entres = total - restent.length;
  return (
    <>
      <GuichetPoche
        key={qui}
        place={place(qui)}
        nom={nomDe(qui)}
        surtitre={`${entres === 0 ? 'Donne' : 'Passe'} ${appareil} à`}
        avancee={
          <>
            <span className="po-jauge" style={{ '--part': entres / total } as CSSProperties} aria-hidden="true" />
            <span>{entres === 0 ? `${total} à faire entrer` : `${entres} entré${entres > 1 ? 's' : ''} sur ${total}`}</span>
          </>
        }
        lireSecret={() => vueSecrete(partie, qui)}
        libelleRetenu={suivant ? `C’est retenu, à ${nomDe(suivant)}` : 'C’est retenu'}
        surRetenu={() => {
          jouer('poincon');
          vibrer([14, 40, 22]);
          setChoisi(null);
          surVu(qui);
        }}
        autre={
          suivant && (
            <button type="button" className="filet" onClick={() => setChoix(true)}>
              Ce n’est pas {nomDe(qui)} ?
            </button>
          )
        }
      />
      {choix && (
        <Feuille titre={`Qui tient ${appareil} ?`} surFermer={() => setChoix(false)}>
          <Tablee n={restent.length} libelle="Ceux qui n’ont pas encore lu leur mot">
            {restent.map((id) => (
              <Membre
                key={id}
                place={place(id)}
                nom={nomDe(id)}
                libelle={`${nomDe(id)} : venir lire son mot`}
                surClic={() => {
                  setChoisi(id);
                  setChoix(false);
                }}
              />
            ))}
          </Tablee>
        </Feuille>
      )}
    </>
  );
}
