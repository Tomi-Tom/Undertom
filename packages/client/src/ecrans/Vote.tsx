/**
 * Le vote, sur la banquette de velours vert : « Qui n'a rien à faire ici ? »
 *
 *  - **À main levée** : la table débat, on touche la carte désignée, on
 *    confirme. Si la table n'arrive pas à trancher, le sort décide entre
 *    ceux qu'elle hésite à désigner.
 *  - **Secret** : le téléphone passe de main en main. Chacun confirme que
 *    c'est bien lui, touche une carte et glisse son jeton de laiton dans le
 *    seau à glace. Puis on dépouille : les jetons ressortent sous les cartes.
 *    Égalité : on revote entre les ex æquo ; encore égalité : le sort.
 *
 * Toutes les règles sont au moteur ; cet écran ne fait que montrer.
 */

import { BoutonSon } from '@tombp/arcade';
import { useEffect, useRef, useState } from 'react';

import { choixPossibles, survivants, votantsRestants, type Partie } from '@undertom/engine';

import { SeauAGlace } from '../composants/Decor.js';
import { useEchap } from '../composants/Dialogue.js';
import { Carte } from '../composants/Insignes.js';
import { attendre, useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { tailleCartes } from './Distribution.js';

/** Ce que l'écran montre après le dernier bulletin, ou pendant que le sort tourne. */
export interface Scrutin {
  /** Voix par joueur (vide pour un tirage à main levée). */
  voix: Record<string, number>;
  enTete: string[];
  tourDeVote: 1 | 2;
  suite: 'elimine' | 'revote' | 'tirage';
  /** L'éliminé, connu du moteur (null pour un revote). */
  designe: string | null;
  mainLevee: boolean;
}

export interface VoteProps {
  partie: Partie;
  scrutin: Scrutin | null;
  surDesigner: (id: string) => void;
  surSort: (ids: string[]) => void;
  surBulletin: (votant: string, cible: string) => void;
  surRevoir: () => void;
  /** Refermer le vote et retourner au comptoir (tant que personne n'a voté). */
  surComptoir: () => void;
  surRaccompagner: () => void;
  surRevote: () => void;
}

export function Vote({ partie, scrutin, surDesigner, surSort, surBulletin, surRevoir, surRaccompagner, surRevote, surComptoir }: VoteProps) {
  const { mode } = useScene();
  const portrait = mode === 'por';
  const [vise, setVise] = useState<string | null>(null);
  const [hesite, setHesite] = useState<string[] | null>(null);
  const [etape, setEtape] = useState<'passe' | 'choix'>('passe');
  const [chute, setChute] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const vivant = useRef(true);
  useEffect(() => {
    vivant.current = true;
    return () => {
      vivant.current = false;
    };
  }, []);

  const m = partie.manche;
  const v = m?.vote ?? null;
  const nomDe = (id: string) => partie.joueurs.find((j) => j.id === id)?.nom ?? '';
  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const w = tailleCartes(survivants(partie).length, mode);
  const secret = scrutin ? !scrutin.mainLevee : v?.mode === 'secret';
  const jetonsDansLeSeau = v ? Object.keys(v.bulletins).length : 0;
  // Échap : on défait le dernier geste (carte visée, hésitation, « c'est moi »), sinon retour au comptoir.
  useEchap(
    scrutin || envoi || !v
      ? null
      : vise
        ? () => setVise(null)
        : hesite
          ? () => setHesite(null)
          : secret && etape === 'choix'
            ? () => setEtape('passe')
            : v.tourDeVote === 1 && jetonsDansLeSeau === 0
              ? surComptoir
              : null,
  );

  if (scrutin) {
    return (
      <section className="vue v-vote" aria-label="Le vote">
        <div className="banquette" />
        <Depouillement
          scrutin={scrutin}
          nomDe={nomDe}
          place={place}
          w={w}
          portrait={portrait}
          surRaccompagner={surRaccompagner}
          surRevote={surRevote}
        />
      </section>
    );
  }
  if (!m || !v) return null;

  const votant = secret ? (votantsRestants(partie)[0] ?? null) : null;
  const revote = v.tourDeVote === 2;
  // Retour au comptoir : tant que personne n'a rien décidé (le moteur le vérifie aussi).
  const retourPossible = !revote && jetonsDansLeSeau === 0;

  // ---------------------------------------------------------------- Secret : « c'est toi ? »
  if (secret && votant && etape === 'passe') {
    return (
      <section className="vue v-vote" aria-label="Le vote secret">
        <div className="banquette" />
        <div className="coin-son">
          <BoutonSon />
        </div>
        <div className="entete">
          <h2>{revote ? 'On revote entre eux' : 'Vote secret'}</h2>
          <p>Passe le téléphone à {nomDe(votant)}. Les autres ne regardent pas.</p>
        </div>
        <div className="passe-main">
          <Carte place={place(votant)} nom={nomDe(votant)} w={portrait ? 130 : 220} />
          <div className="seau-cadre">
            <SeauAGlace jetons={jetonsDansLeSeau} secousse={0} />
          </div>
        </div>
        <div className="confirme on">
          <p>
            C’est toi, <b>{nomDe(votant)}</b> ?
          </p>
          <button
            type="button"
            className="laiton grand"
            autoFocus
            onClick={() => {
              setVise(null);
              setEtape('choix');
            }}
          >
            C’est moi
          </button>
          {retourPossible && (
            <button type="button" className="filet" onClick={surComptoir}>
              Retour au comptoir
            </button>
          )}
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------------- Le choix
  const candidats = secret && votant ? choixPossibles(partie, votant) : v.candidats;
  const titre = secret && votant ? `${nomDe(votant)}, qui n’a rien à faire ici ?` : revote ? 'On revote entre eux' : 'Qui n’a rien à faire ici ?';
  const dit = hesite
    ? 'Touchez ceux entre qui la table hésite. Le sort choisira.'
    : secret
      ? 'Touche la carte, puis glisse ton jeton dans le seau. Personne ne saura.'
      : 'Débattez, puis touchez la carte que la table désigne.';

  const glisser = async () => {
    if (!votant || !vise || envoi) return;
    setEnvoi(true);
    jouer('jeton');
    setChute((c) => c + 1);
    await attendre(520);
    if (!vivant.current) return;
    const cible = vise;
    setVise(null);
    setEtape('passe');
    setEnvoi(false);
    surBulletin(votant, cible);
  };

  return (
    <section className="vue v-vote" aria-label="Le vote">
      <div className="banquette" />
      <div className="coin-son">
        <BoutonSon />
      </div>
      <div className="entete">
        <p className="moment">Manche {partie.manche?.numero} · le vote</p>
        <h2>{titre}</h2>
        <p>{dit}</p>
      </div>
      <div className={`tablee choix${vise || hesite ? ' designe' : ''}`}>
        {candidats.map((id) => {
          const choisi = hesite ? hesite.includes(id) : vise === id;
          return (
            <Carte
              key={id}
              place={place(id)}
              nom={nomDe(id)}
              w={w}
              className={choisi ? 'vise' : ''}
              presse={choisi}
              libelle={hesite ? `Hésiter sur ${nomDe(id)}` : `Désigner ${nomDe(id)}`}
              surClic={() => {
                if (envoi) return;
                if (hesite) {
                  setHesite(hesite.includes(id) ? hesite.filter((x) => x !== id) : [...hesite, id]);
                } else setVise(vise === id ? null : id);
              }}
            />
          );
        })}
      </div>
      {secret && (
        <div className="seau-coin">
          <SeauAGlace jetons={jetonsDansLeSeau} secousse={chute} />
          {chute > 0 && <div className="jeton-chute" key={chute} aria-hidden="true" />}
        </div>
      )}
      {vise && !hesite && (
        <div className="confirme on">
          <p>
            {secret ? 'Ton jeton contre ' : 'Le videur raccompagne '}
            <b>{nomDe(vise)}</b> ?
          </p>
          <button type="button" className="laiton grand" disabled={envoi} onClick={() => (secret ? void glisser() : surDesigner(vise))}>
            {secret ? 'Glisser le jeton' : 'Raccompagner'}
          </button>
          <button type="button" className="filet" onClick={() => setVise(null)}>
            Annuler
          </button>
        </div>
      )}
      {hesite && (
        <div className="confirme on">
          <p>
            {hesite.length < 2 ? 'Touchez au moins deux cartes.' : `Le sort choisit parmi ${hesite.length}.`}
          </p>
          <button type="button" className="laiton grand" disabled={hesite.length < 2} onClick={() => surSort(hesite)}>
            Laisser le sort décider
          </button>
          <button type="button" className="filet" onClick={() => setHesite(null)}>
            Annuler
          </button>
        </div>
      )}
      {secret && votant && !vise && (
        <div className="pied-vue">
          <button type="button" className="filet" onClick={() => setEtape('passe')}>
            Ce n’est pas moi
          </button>
        </div>
      )}
      {!secret && !vise && !hesite && (
        <div className="pied-vue">
          {retourPossible && (
            <button type="button" className="filet" onClick={surComptoir}>
              Retour au comptoir
            </button>
          )}
          <button type="button" className="filet" onClick={surRevoir}>
            Revoir mon mot
          </button>
          <button type="button" className="filet" onClick={() => setHesite([])}>
            La table hésite
          </button>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Dépouillement et sort

/** Le déroulé du dépouillement : les jetons qui ressortent un à un, puis, s'il le faut, le sort qui tourne. */
export function useDepouillement(scrutin: Scrutin, nomDe: (id: string) => string, entrelaces = false) {
  const ids = scrutin.mainLevee ? scrutin.enTete : Object.keys(scrutin.voix);
  const total = Object.values(scrutin.voix).reduce((a, b) => a + b, 0);
  const [sortis, setSortis] = useState(scrutin.mainLevee ? total : 0);
  const [roulette, setRoulette] = useState<string | null>(null);
  const [sortFait, setSortFait] = useState(false);
  const [sortLance, setSortLance] = useState(scrutin.mainLevee);
  const vivant = useRef(true);

  // Les jetons ressortent du seau un à un, dans l'ordre des cartes.
  // Entrelacés : un jeton chacun à la fois, si bien que le dernier tombe toujours chez qui est en tête.
  const ordreJetons: string[] = [];
  if (entrelaces) {
    for (let k = 0; k < total; k++) for (const id of ids) if (k < (scrutin.voix[id] ?? 0)) ordreJetons.push(id);
  } else for (const id of ids) for (let k = 0; k < (scrutin.voix[id] ?? 0); k++) ordreJetons.push(id);

  useEffect(() => {
    vivant.current = true;
    if (scrutin.mainLevee) return () => void (vivant.current = false);
    let k = 0;
    const suivant = async () => {
      while (vivant.current && k < ordreJetons.length) {
        await attendre(ordreJetons.length > 12 ? 110 : 190);
        if (!vivant.current) return;
        k += 1;
        setSortis(k);
        jouer('jeton');
      }
    };
    void suivant();
    return () => {
      vivant.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lancerSort = async () => {
    if (!scrutin.designe) return;
    setSortLance(true);
    const parmi = scrutin.enTete;
    const tours = 12 + parmi.length + parmi.indexOf(scrutin.designe);
    for (let t = 0; t < tours; t++) {
      setRoulette(parmi[t % parmi.length] ?? null);
      jouer('ticTac');
      await attendre(80 + t * 14);
      if (!vivant.current) return;
    }
    setRoulette(scrutin.designe);
    setSortFait(true);
  };

  useEffect(() => {
    if (scrutin.mainLevee) void lancerSort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fini = sortis >= ordreJetons.length;
  const max = Math.max(0, ...Object.values(scrutin.voix));
  const designe = scrutin.designe;

  let titre = '';
  let dit = '';
  if (!fini) {
    titre = 'Le dépouillement';
    dit = 'Les jetons ressortent du seau à glace, un à un.';
  } else if (scrutin.suite === 'elimine' && designe) {
    titre = 'Le seau à glace a parlé';
    dit = `${max} jeton${max > 1 ? 's' : ''} contre ${nomDe(designe)}.`;
  } else if (scrutin.suite === 'revote') {
    titre = 'Égalité';
    dit = `${scrutin.enTete.map(nomDe).join(', ')} : ${max} jeton${max > 1 ? 's' : ''} chacun. On revote entre eux.`;
  } else if (sortFait && designe) {
    titre = 'Le sort a parlé';
    dit = scrutin.mainLevee ? 'La table hésitait : le hasard tranche.' : 'Deux fois l’égalité : le hasard tranche.';
  } else {
    titre = scrutin.mainLevee ? 'Le sort tourne' : 'Encore une égalité';
    dit = scrutin.mainLevee
      ? `Entre ${scrutin.enTete.map(nomDe).join(', ')}.`
      : `${scrutin.enTete.map(nomDe).join(', ')} : ${max} jeton${max > 1 ? 's' : ''} chacun. Le sort va décider.`;
  }

  return { ids, ordreJetons, sortis, fini, designe, roulette, sortFait, sortLance, lancerSort, titre, dit };
}

export function Depouillement({
  scrutin,
  nomDe,
  place,
  w,
  portrait,
  surRaccompagner,
  surRevote,
}: {
  scrutin: Scrutin;
  nomDe: (id: string) => string;
  place: (id: string) => number;
  w: number;
  portrait: boolean;
  surRaccompagner: () => void;
  surRevote: () => void;
}) {
  const { ids, ordreJetons, sortis, fini, designe, roulette, sortFait, sortLance, lancerSort, titre, dit } = useDepouillement(scrutin, nomDe);
  const wCarte = Math.min(w, portrait ? 112 : 200);
  return (
    <>
      <div className="entete">
        <h2 aria-live="polite">{titre}</h2>
        <p>{dit}</p>
      </div>
      <div className={`tablee choix decompte-cartes${roulette || (fini && designe && scrutin.suite === 'elimine') ? ' designe' : ''}`}>
        {ids.map((id) => {
          const n = ordreJetons.slice(0, sortis).filter((x) => x === id).length;
          const vise = roulette === id || (fini && scrutin.suite === 'elimine' && designe === id);
          return (
            <div className="avec-jetons" key={id}>
              <Carte place={place(id)} nom={nomDe(id)} w={wCarte} className={vise ? 'vise' : ''} />
              {!scrutin.mainLevee && (
                <div className="jetons-vote" aria-label={`${n} jeton${n > 1 ? 's' : ''}`}>
                  {Array.from({ length: n }, (_, k) => (
                    <i key={k} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!scrutin.mainLevee && (
        <div className="seau-coin">
          <SeauAGlace jetons={ordreJetons.length - sortis} secousse={sortis} />
        </div>
      )}
      {fini && (
        <div className="confirme on">
          {scrutin.suite === 'revote' ? (
            <button type="button" className="laiton grand" onClick={surRevote} autoFocus>
              Revoter entre eux
            </button>
          ) : scrutin.suite === 'tirage' && !sortFait ? (
            <button type="button" className="laiton grand" disabled={sortLance} onClick={() => void lancerSort()}>
              Laisser le sort décider
            </button>
          ) : designe ? (
            <>
              <p>
                La table désigne <b>{nomDe(designe)}</b>.
              </p>
              <button type="button" className="laiton grand" onClick={surRaccompagner} autoFocus>
                Raccompagner
              </button>
            </>
          ) : null}
        </div>
      )}
    </>
  );
}
