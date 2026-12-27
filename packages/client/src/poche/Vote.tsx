/**
 * Le vote, au téléphone.
 *
 *  - **À main levée** : la maison compte jusqu'à trois, chacun pointe du doigt,
 *    on touche la plaque la plus désignée.
 *  - **Secret** : le téléphone passe de main en main ; on touche une plaque, le
 *    jeton tombe dans le seau à glace, et l'écran suivant ne montre plus rien.
 *
 * Puis le dépouillement : les jetons ressortent un chacun à la fois, si bien
 * qu'on ne sait qu'au dernier.
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { choixPossibles, votantsRestants } from '@undertom/engine';

import { SeauAGlace } from '../composants/Decor.js';
import { DessinInsigne, allure, lettresDuNom } from '../composants/Insignes.js';
import { useDepouillement, type Scrutin, type VoteProps } from '../ecrans/Vote.js';
import { attendre } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { Membre, Pied, Tablee, useAppareil } from './pieces.js';
import { vibrer } from './telephone.js';

/** Un décompte dit par la maison : un, deux, trois, pointez. */
function Compte({ surFini }: { surFini: () => void }) {
  const [k, setK] = useState(1);
  const fini = useRef(surFini);
  fini.current = surFini;
  useEffect(() => {
    let vivant = true;
    void (async () => {
      for (let i = 1; i <= 3; i++) {
        setK(i);
        jouer('ticTac');
        vibrer(20);
        await attendre(720);
        if (!vivant) return;
      }
      setK(4);
      jouer('sonnette');
      await attendre(1300);
      if (vivant) fini.current();
    })();
    return () => {
      vivant = false;
    };
  }, []);
  return (
    <button type="button" className="po-compte" onClick={surFini} aria-label="Passer le décompte">
      <b key={k} role="status" data-fin={k === 4 || undefined}>
        {k === 4 ? 'Pointez !' : k}
      </b>
    </button>
  );
}

/** Le jeton, le seau, et ce qui se dit au-dessus du bouton. */
export function Confirmer({ children, seau, surAnnuler }: { children: ReactNode; seau?: { jetons: number; chute: number }; surAnnuler?: () => void }) {
  return (
    <div className="po-confirme">
      <p>{children}</p>
      {seau && (
        <div className="po-seau" aria-hidden="true">
          <SeauAGlace jetons={seau.jetons} secousse={seau.chute} />
          {seau.chute > 0 && <i className="po-jeton-chute" key={seau.chute} />}
        </div>
      )}
      {surAnnuler && (
        <button type="button" className="filet" onClick={surAnnuler}>
          Annuler
        </button>
      )}
    </div>
  );
}

export function VotePoche({ partie, scrutin, surDesigner, surSort, surBulletin, surRevoir, surRaccompagner, surRevote, surComptoir }: VoteProps) {
  const appareil = useAppareil();
  const [vise, setVise] = useState<string | null>(null);
  const [hesite, setHesite] = useState<string[] | null>(null);
  const [etape, setEtape] = useState<'passe' | 'choix'>('passe');
  const [compte, setCompte] = useState(false);
  const [compteFait, setCompteFait] = useState(false);
  const [chute, setChute] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const vivant = useRef(true);
  const envoiEnCours = useRef(false);
  useEffect(() => {
    vivant.current = true;
    return () => {
      vivant.current = false;
    };
  }, []);

  const v = partie.manche?.vote ?? null;
  const nomDe = (id: string) => partie.joueurs.find((j) => j.id === id)?.nom ?? '';
  const place = (id: string) => partie.joueurs.findIndex((j) => j.id === id);
  const secret = v?.mode === 'secret';

  // Le téléphone tourne ou s'endort au milieu d'un vote secret : la plaque touchée s'oublie.
  useEffect(() => {
    if (!secret) return;
    const oublier = () => {
      if (envoiEnCours.current) return;
      setVise(null);
      setEtape('passe');
    };
    const surVisibilite = () => document.hidden && oublier();
    document.addEventListener('visibilitychange', surVisibilite);
    window.addEventListener('orientationchange', oublier);
    return () => {
      document.removeEventListener('visibilitychange', surVisibilite);
      window.removeEventListener('orientationchange', oublier);
    };
  }, [secret]);

  if (scrutin) return <DepouillementPoche scrutin={scrutin} nomDe={nomDe} place={place} surRaccompagner={surRaccompagner} surRevote={surRevote} />;
  if (!v) return null;

  const jetons = Object.keys(v.bulletins).length;
  const votant = secret ? (votantsRestants(partie)[0] ?? null) : null;
  const revote = v.tourDeVote === 2;
  const retourPossible = !revote && jetons === 0;
  const retour = retourPossible && (
    <button type="button" className="filet" onClick={surComptoir}>
      Retour au comptoir
    </button>
  );

  if (secret && votant && etape === 'passe') {
    const a = allure(place(votant));
    const reste = votantsRestants(partie).length;
    return (
      <section className="po-vue po-velours po-passe" aria-label="Le vote secret">
        <div className="po-approche">
          <p>{revote ? 'Égalité : on revote entre eux. Passe à' : jetons === 0 ? `Vote secret. Donne ${appareil} à` : `Passe ${appareil} à`}</p>
          <h2 style={lettresDuNom(nomDe(votant))}>
            <span className="po-medaille" style={{ color: a.couleur }} aria-hidden="true">
              <DessinInsigne insigne={a.insigne} />
            </span>
            <span>{nomDe(votant)}</span>
          </h2>
        </div>
        <div className="po-grand-seau">
          <SeauAGlace jetons={jetons} secousse={jetons} />
        </div>
        <p className="po-consigne" aria-live="polite">
          {jetons === 0 ? `${reste} jetons à glisser. Les autres ne regardent pas.` : `${jetons} jeton${jetons > 1 ? 's' : ''} dans le seau, encore ${reste}.`}
        </p>
        <Pied>
          <button
            type="button"
            className="laiton po-principal"
            onClick={() => {
              setVise(null);
              setEtape('choix');
            }}
          >
            Je suis {nomDe(votant)}
          </button>
          {retour}
        </Pied>
      </section>
    );
  }

  const candidats = secret && votant ? choixPossibles(partie, votant) : v.candidats;
  const titre = revote ? 'On revote entre eux' : 'Qui n’a rien à faire ici ?';
  const dit = hesite
    ? 'Touchez ceux entre qui la table hésite.'
    : secret && votant
      ? `${nomDe(votant)}, touche une plaque. Personne ne saura.`
      : compteFait
        ? 'Comptez les doigts, puis touchez la plaque la plus désignée.'
        : 'Débattez. Puis, à trois, chacun pointe quelqu’un du doigt.';

  const glisser = async () => {
    if (!votant || !vise || envoi) return;
    setEnvoi(true);
    envoiEnCours.current = true;
    jouer('jeton');
    vibrer(25);
    setChute((c) => c + 1);
    await attendre(520);
    envoiEnCours.current = false;
    if (!vivant.current) return;
    const cible = vise;
    setVise(null);
    setEtape('passe');
    setEnvoi(false);
    surBulletin(votant, cible);
  };

  return (
    <section className="po-vue po-velours" aria-label="Le vote">
      <div className="po-entete">
        <h2>{titre}</h2>
        <p>{dit}</p>
      </div>
      <Tablee n={candidats.length} libelle="Qui désigner" className={vise || hesite?.length ? 'designe' : ''}>
        {candidats.map((id) => {
          const choisi = hesite ? hesite.includes(id) : vise === id;
          return (
            <Membre
              key={id}
              place={place(id)}
              nom={nomDe(id)}
              className={choisi ? 'vise' : ''}
              presse={choisi}
              libelle={hesite ? `Hésiter sur ${nomDe(id)}` : `Désigner ${nomDe(id)}`}
              surClic={() => {
                if (envoi) return;
                vibrer(10);
                if (hesite) setHesite(hesite.includes(id) ? hesite.filter((x) => x !== id) : [...hesite, id]);
                else setVise(vise === id ? null : id);
              }}
            />
          );
        })}
      </Tablee>
      {hesite ? (
        <Pied>
          <Confirmer surAnnuler={() => setHesite(null)}>{hesite.length < 2 ? 'Touchez au moins deux plaques.' : `Le sort choisit parmi ${hesite.length}.`}</Confirmer>
          <button type="button" className="laiton po-principal" disabled={hesite.length < 2} onClick={() => surSort(hesite)}>
            Laisser le sort décider
          </button>
        </Pied>
      ) : vise ? (
        <Pied>
          <Confirmer surAnnuler={() => setVise(null)} {...(secret ? { seau: { jetons, chute: envoi ? chute : 0 } } : {})}>
            {secret ? 'Ton jeton contre ' : 'Le videur raccompagne '}
            <b>{nomDe(vise)}</b> ?
          </Confirmer>
          <button type="button" className="laiton po-principal" disabled={envoi} onClick={() => (secret ? void glisser() : surDesigner(vise))}>
            {secret ? 'Glisser le jeton' : 'Raccompagner'}
          </button>
        </Pied>
      ) : secret ? (
        <Pied>
          <button type="button" className="cuivre po-large" onClick={() => setEtape('passe')}>
            Je ne suis pas {votant ? nomDe(votant) : ''}
          </button>
        </Pied>
      ) : (
        <Pied>
          <button type="button" className={`${compteFait ? 'cuivre' : 'laiton'} po-principal`} onClick={() => setCompte(true)}>
            {compteFait ? 'Recompter jusqu’à trois' : 'Compter jusqu’à trois'}
          </button>
          <div className="po-secondaires">
            {retourPossible && (
              <button type="button" className="filet" onClick={surComptoir}>
                Au comptoir
              </button>
            )}
            <button type="button" className="filet" onClick={surRevoir}>
              Revoir un mot
            </button>
            <button type="button" className="filet" onClick={() => setHesite([])}>
              On hésite
            </button>
          </div>
        </Pied>
      )}
      {compte && (
        <Compte
          surFini={() => {
            setCompte(false);
            setCompteFait(true);
          }}
        />
      )}
    </section>
  );
}

export function DepouillementPoche({
  scrutin,
  nomDe,
  place,
  abstentions = 0,
  surRaccompagner,
  surRevote,
}: {
  scrutin: Scrutin;
  nomDe: (id: string) => string;
  place: (id: string) => number;
  abstentions?: number;
  surRaccompagner: () => void;
  surRevote: () => void;
}) {
  const d = useDepouillement(scrutin, nomDe, true);
  const reste = d.ordreJetons.length - d.sortis;
  useEffect(() => {
    if (d.sortis > 0) vibrer(d.fini ? [20, 60, 40] : 8);
  }, [d.sortis, d.fini]);
  const elu = d.roulette ?? (d.fini && scrutin.suite === 'elimine' ? d.designe : null);
  const suite = (() => {
    if (!d.fini) return null;
    if (scrutin.suite === 'revote')
      return (
        <button type="button" className="laiton po-principal" onClick={surRevote}>
          Revoter entre eux
        </button>
      );
    if (scrutin.suite === 'tirage' && !d.sortFait)
      return (
        <button type="button" className="laiton po-principal" disabled={d.sortLance} onClick={() => void d.lancerSort()}>
          Laisser le sort décider
        </button>
      );
    if (!d.designe) return null;
    return (
      <>
        <Confirmer>
          La table désigne <b>{nomDe(d.designe)}</b>.
        </Confirmer>
        <button type="button" className="laiton po-principal" onClick={surRaccompagner}>
          Raccompagner
        </button>
      </>
    );
  })();
  return (
    <section className="po-vue po-velours po-depouillement" aria-label="Le dépouillement">
      <div className="po-entete">
        <h2 aria-live="polite">{d.titre}</h2>
        <p>
          {d.dit}
          {abstentions > 0 && ` ${abstentions} abstention${abstentions > 1 ? 's' : ''}.`}
        </p>
      </div>
      <Tablee n={d.ids.length} enListe libelle="Les jetons de chacun" className={elu ? 'designe' : ''}>
        {d.ids.map((id) => {
          const n = d.ordreJetons.slice(0, d.sortis).filter((x) => x === id).length;
          return (
            <Membre
              key={id}
              place={place(id)}
              nom={nomDe(id)}
              className={elu === id ? 'vise' : ''}
              note={
                scrutin.mainLevee ? null : (
                  <span className="po-jetons" key={n} data-n={n} aria-label={`${n} jeton${n > 1 ? 's' : ''}`}>
                    <i aria-hidden="true" />
                    {n}
                  </span>
                )
              }
            />
          );
        })}
      </Tablee>
      <Pied>
        {!d.fini && (
          <div className="po-vidage">
            <SeauAGlace jetons={reste} secousse={d.sortis} />
            <p>{reste > 1 ? `Encore ${reste} jetons…` : 'Le dernier jeton…'}</p>
          </div>
        )}
        {suite}
      </Pied>
    </section>
  );
}
