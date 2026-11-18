/**
 * Le seuil du salon privé : la petite porte du fond, celle des habitués.
 * On y donne son nom au registre, puis on réserve un salon (on en devient
 * le patron) ou l'on donne le code chuchoté par qui vous invite.
 *
 * Sans salon joignable (le site publié avant que le Worker soit en ligne),
 * la porte reste close : « bientôt ».
 */

import { BoutonSon } from '@tombp/arcade';
import { useRef, useState, type FormEvent } from 'react';

import { NOM_LONGUEUR_MAX } from '@undertom/engine';
import { LONGUEUR_CODE, normaliserCode } from '@undertom/server/protocole';

import { Judas, Marqueterie } from '../composants/Decor.js';

export interface SeuilProps {
  disponible: boolean;
  codeInitial: string;
  nomInitial: string;
  occupe: boolean;
  message: string | null;
  surCreer: (nom: string) => void;
  surRejoindre: (code: string, nom: string) => void;
  surRetour: () => void;
}

export function Seuil({ disponible, codeInitial, nomInitial, occupe, message, surCreer, surRejoindre, surRetour }: SeuilProps) {
  const [nom, setNom] = useState(nomInitial);
  const [code, setCode] = useState(codeInitial);
  const [erreur, setErreur] = useState<string | null>(null);
  const champNom = useRef<HTMLInputElement>(null);
  const champCode = useRef<HTMLInputElement>(null);
  const invite = codeInitial !== '';

  const exigerNom = (): string | null => {
    const n = nom.replace(/\s+/g, ' ').trim();
    if (!n) {
      setErreur('Ton nom d’abord : c’est lui qu’on lira sur ta carte.');
      champNom.current?.focus();
      return null;
    }
    return n;
  };

  const creer = () => {
    const n = exigerNom();
    if (n) surCreer(n);
  };

  const rejoindre = (e: FormEvent) => {
    e.preventDefault();
    const n = exigerNom();
    if (!n) return;
    const c = normaliserCode(code);
    if (!c) {
      setErreur(`Le code : ${LONGUEUR_CODE} lettres, comme KZQB.`);
      champCode.current?.focus();
      return;
    }
    surRejoindre(c, n);
  };

  const texte = erreur ?? message;

  return (
    <section className="vue v-seuil" aria-label="Le salon privé">
      <div className="capiton" />
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="seuil-porte" aria-hidden="true">
        <Marqueterie w={100} h={160} />
        <div className="seuil-judas">
          <Judas ouvert={occupe} yeux={occupe} />
        </div>
        <div className="plaque-privee">PRIVÉ</div>
      </div>
      <div className="carton">
        <h2>
          Le salon privé
          <small>Chacun son téléphone, où qu’il soit. Un appel en visio à côté, et le bar est ouvert.</small>
        </h2>
        {!disponible ? (
          <div className="bientot">
            <p>
              La petite porte du fond n’ouvre pas encore. <b>Bientôt</b> : un code, et chacun jouera sur son propre téléphone.
            </p>
            <p>En attendant, la grande salle est ouverte : un seul téléphone, qu’on se passe autour de la table.</p>
          </div>
        ) : (
          <>
            <label className="champ-nom">
              <span>Ton nom au registre</span>
              <input
                ref={champNom}
                value={nom}
                onChange={(e) => {
                  setNom(e.target.value);
                  setErreur(null);
                }}
                maxLength={NOM_LONGUEUR_MAX}
                autoComplete="nickname"
                enterKeyHint="next"
                placeholder="Ton nom"
                autoFocus={!nomInitial}
              />
            </label>
            <div className={`deux-portes${invite ? ' invite' : ''}`}>
              <form className="rejoindre" onSubmit={rejoindre} autoComplete="off">
                <span className="titre-porte">{invite ? 'On t’attend' : 'On t’a donné un code'}</span>
                <input
                  ref={champCode}
                  className="champ-code"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.toUpperCase().slice(0, LONGUEUR_CODE + 2));
                    setErreur(null);
                  }}
                  aria-label="Le code du salon"
                  placeholder="KZQB"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                />
                <button type="submit" className="laiton" disabled={occupe}>
                  Entrer au salon
                </button>
              </form>
              <div className="ou" aria-hidden="true">
                ou
              </div>
              <div className="reserver">
                <span className="titre-porte">Ouvrir le sien</span>
                <p>Tu deviens le patron : tu règles la soirée et tu donnes le code aux autres.</p>
                <button type="button" className={invite ? 'filet' : 'laiton'} disabled={occupe} onClick={creer}>
                  Réserver un salon
                </button>
              </div>
            </div>
          </>
        )}
        <div className="message-seuil" role="alert">
          {occupe && !texte ? 'On frappe à la petite porte…' : texte}
        </div>
        <button type="button" className="filet retour-seuil" onClick={surRetour}>
          Revenir à la grande salle
        </button>
      </div>
    </section>
  );
}
