/**
 * La petite porte du salon privé : son nom, puis réserver un salon ou donner
 * le code qu'on vous a chuchoté, lettre à lettre, sur les touches de la maison.
 */

import { BoutonSon } from '@tombp/arcade';
import { useRef, useState, type FormEvent } from 'react';

import { NOM_LONGUEUR_MAX } from '@undertom/engine';
import { ALPHABET_CODE, LONGUEUR_CODE, normaliserCode } from '@undertom/server/protocole';

import { Judas } from '../composants/Decor.js';
import type { SeuilProps } from '../en-ligne/Seuil.js';
import { useScene } from '../lib/scene.js';
import { Pied } from './pieces.js';
import { useRetour } from './retour.js';
import { vibrer } from './telephone.js';

export function SeuilPoche({ disponible, codeInitial, nomInitial, occupe, message, surCreer, surRejoindre, surRetour }: SeuilProps) {
  const { clavier } = useScene();
  const [nom, setNom] = useState(nomInitial);
  const [code, setCode] = useState('');
  const [compose, setCompose] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  const invite = normaliserCode(codeInitial);
  useRetour(compose ? () => setCompose(false) : null);

  const exigerNom = (): string | null => {
    const n = nom.replace(/\s+/g, ' ').trim();
    if (n) return n;
    setErreur('Ton prénom d’abord : c’est lui qu’on lira sur ta plaque.');
    champ.current?.focus();
    return null;
  };
  const avecNom = (suite: (n: string) => void) => () => {
    const n = exigerNom();
    if (!n) return;
    champ.current?.blur();
    suite(n);
  };
  const principal = invite ? avecNom((n) => surRejoindre(invite, n)) : avecNom(surCreer);
  const taper = (lettre: string) => {
    if (occupe || code.length >= LONGUEUR_CODE) return;
    const suite = code + lettre;
    vibrer(10);
    setErreur(null);
    setCode(suite);
    const complet = suite.length === LONGUEUR_CODE ? normaliserCode(suite) : null;
    if (complet) surRejoindre(complet, nom.trim());
  };
  const texte = erreur ?? message;

  if (!disponible) {
    return (
      <section className="po-vue po-laque po-seuil" aria-label="Le salon privé">
        <div className="po-entete">
          <h2>Le salon privé</h2>
          <p>La petite porte du fond n’ouvre pas encore. En attendant, la grande salle est ouverte : un seul téléphone, qu’on se passe.</p>
        </div>
        <Pied>
          <button type="button" className="laiton po-principal" onClick={surRetour}>
            Revenir à la grande salle
          </button>
        </Pied>
      </section>
    );
  }

  if (compose) {
    return (
      <section className="po-vue po-laque po-seuil" aria-label="Le code du salon">
        <div className="po-entete">
          <h2>Le code ?</h2>
          <p>Quatre lettres, qu’on t’a chuchotées.</p>
        </div>
        <div className="po-code" role="img" aria-label={code ? `Code : ${code.split('').join(' ')}` : 'Code vide'}>
          {Array.from({ length: LONGUEUR_CODE }, (_, i) => (
            <b key={i} className={i === code.length ? 'attend' : ''}>
              {code[i] ?? ''}
            </b>
          ))}
        </div>
        <p className="po-erreur" role="alert">
          {occupe && !texte ? 'On frappe à la petite porte…' : texte}
        </p>
        <div className="po-touches">
          {ALPHABET_CODE.split('').map((l) => (
            <button key={l} type="button" onClick={() => taper(l)}>
              {l}
            </button>
          ))}
        </div>
        <Pied className="cote-a-cote">
          <button type="button" className="filet" onClick={() => setCompose(false)}>
            Retour
          </button>
          <button type="button" className="cuivre" disabled={code === ''} onClick={() => setCode(code.slice(0, -1))}>
            Effacer
          </button>
        </Pied>
      </section>
    );
  }

  return (
    <section className="po-vue po-laque po-seuil" aria-label="Le salon privé">
      {!clavier && (
        <div className="po-tete">
          <button type="button" className="filet" onClick={surRetour}>
            ‹ La porte
          </button>
          <BoutonSon />
        </div>
      )}
      <div className="po-entete">
        <h2>{invite ? 'On t’attend' : 'Le salon privé'}</h2>
        <p>{invite ? `Au salon ${invite}. Dis ton prénom, et entre.` : 'Chacun son téléphone, autour de la table ou en visio.'}</p>
      </div>
      <form
        className="po-champ grand"
        autoComplete="off"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          if (exigerNom()) champ.current?.blur();
        }}
      >
        <label htmlFor="po-nom">Ton prénom</label>
        <input
          id="po-nom"
          ref={champ}
          value={nom}
          onChange={(e) => {
            setNom(e.target.value);
            setErreur(null);
          }}
          maxLength={NOM_LONGUEUR_MAX}
          autoComplete="nickname"
          autoCapitalize="words"
          enterKeyHint="done"
          placeholder="Ton prénom"
        />
        <p className="po-erreur" role="alert">
          {occupe && !texte ? 'On frappe à la petite porte…' : texte}
        </p>
      </form>
      {!clavier && (
        <div className="po-seuil-judas" aria-hidden="true">
          <Judas ouvert={occupe} yeux={occupe} />
        </div>
      )}
      <Pied>
        <button type="button" className="laiton po-principal" disabled={occupe} onPointerDown={(e) => clavier && e.preventDefault()} onClick={principal}>
          {invite ? 'Entrer au salon' : 'Réserver un salon'}
        </button>
        {!clavier &&
          (invite ? (
            <button type="button" className="filet" disabled={occupe} onClick={avecNom(surCreer)}>
              Réserver le mien plutôt
            </button>
          ) : (
            <button
              type="button"
              className="cuivre po-large"
              disabled={occupe}
              onClick={avecNom(() => {
                setCode('');
                setErreur(null);
                setCompose(true);
              })}
            >
              J’ai un code
            </button>
          ))}
      </Pied>
    </section>
  );
}
