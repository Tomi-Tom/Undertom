/**
 * La manche en ligne, chacun sur son téléphone : son judas à soi, le
 * vestibule, le comptoir où les mots arrivent un à un, la banquette du vote.
 */

import { useEffect, useRef, useState, type FormEvent } from 'react';

import { INDICE_LONGUEUR_MAX } from '@undertom/engine';
import type { VueSalon } from '@undertom/server/protocole';

import { Jeton } from '../composants/Insignes.js';
import { Anneau, type ComptoirProps } from '../en-ligne/Comptoir.js';
import { attentePatron, lire, useSecondes, type Envoyer } from '../en-ligne/commun.js';
import { attendre, useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { GuichetPoche } from './Judas.js';
import { Membre, Pied, Tablee } from './pieces.js';
import { vibrer } from './telephone.js';
import { Confirmer } from './Vote.js';

/** « Zoé, Paul et 4 autres » : jamais une ligne coupée. */
function liste(noms: readonly string[]): string {
  return noms.length <= 3 ? noms.join(', ') : `${noms.slice(0, 2).join(', ')} et ${noms.length - 2} autres`;
}

export function JudasPersoPoche({ vue, libelle, surRetenu }: { vue: VueSalon; libelle: string; surRetenu: () => void }) {
  const { secret } = vue;
  if (!secret) return null;
  return <GuichetPoche place={lire(vue).placeDe(vue.moi)} nom={secret.nom} surtitre="Pour toi seul" lireSecret={() => secret} libelleRetenu={libelle} surRetenu={surRetenu} />;
}

export function VestibulePoche({ vue, envoyer }: { vue: VueSalon; envoyer: Envoyer }) {
  const m = vue.partie.manche;
  const [revoir, setRevoir] = useState(false);
  if (!m) return null;
  const jeVois = vue.secret !== null;
  const dejaVu = m.vus.includes(vue.moi);
  if (jeVois && (!dejaVu || revoir)) {
    return (
      <JudasPersoPoche
        vue={vue}
        libelle={dejaVu ? 'C’est retenu' : 'C’est retenu, j’entre'}
        surRetenu={() => {
          if (!dejaVu) {
            jouer('poincon');
            vibrer([14, 40, 22]);
            envoyer({ t: 'vu' });
          }
          setRevoir(false);
        }}
      />
    );
  }
  const { nomDe, placeDe, estHote } = lire(vue);
  const ids = vue.partie.joueurs.map((j) => j.id);
  const reste = ids.filter((id) => !m.vus.includes(id));
  return (
    <section className="po-vue po-laque" aria-label="Le vestibule">
      <div className="po-entete">
        <h2>{jeVois ? 'Te voilà entré' : 'La prochaine manche'}</h2>
        <p aria-live="polite">
          {!jeVois
            ? 'Une manche est en cours : tu t’assiéras à la suivante.'
            : reste.length
              ? `On attend ${liste(reste.map(nomDe))}.`
              : 'Tout le monde est entré. Le comptoir ouvre.'}
        </p>
      </div>
      <Tablee n={ids.length} libelle="Qui est entré">
        {ids.map((id) => {
          const vu = m.vus.includes(id);
          const coupe = vue.membres.find((x) => x.id === id)?.connecte === false;
          return <Membre key={id} place={placeDe(id)} nom={nomDe(id)} className={`${vu ? 'entre' : ''}${coupe ? ' hors-ligne' : ''}`} note={coupe ? 'ligne coupée' : vu ? 'entré' : 'au judas'} />;
        })}
      </Tablee>
      <Pied>
        {!estHote && reste.length > 0 && <p className="po-attente">{attentePatron(vue, 'peut ouvrir sans eux.')}</p>}
        <div className="po-secondaires">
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
        </div>
      </Pied>
    </section>
  );
}

export function ComptoirPoche({ vue, envoyer, enLigne, decalage, surRevoir, nRefus }: ComptoirProps) {
  const { clavier } = useScene();
  const { nomDe, placeDe, estHote } = lire(vue);
  const [mot, setMot] = useState('');
  const [envoye, setEnvoye] = useState(false);
  const zinc = useRef<HTMLOListElement>(null);
  const p = vue.partie;
  const m = p.manche;
  const { parole } = vue;
  const ordre = m?.ordre ?? [];
  const n = ordre.length;
  const pos = parole?.pos ?? 0;
  const debat = pos >= n;
  const actuel = debat ? null : (ordre[pos] ?? null);
  const monTour = actuel === vue.moi;
  const secondes = useSecondes(parole?.jusqua ?? null, decalage);
  const duree = p.reglages.minuteurParole;
  const tours = p.reglages.toursAvantVote;

  // À mon tour : la sonnette et une secousse. Le clavier attend qu'on touche le champ, il cacherait les mots des autres.
  const cle = `${m?.numero}-${m?.tour}-${pos}`;
  useEffect(() => {
    setEnvoye(false);
    setMot('');
    if (monTour) jouer('sonnette');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);
  useEffect(() => setEnvoye(false), [nRefus]);
  useEffect(() => {
    const ligne = zinc.current?.children[Math.min(pos, n - 1)] as HTMLElement | undefined;
    if (zinc.current && ligne) zinc.current.scrollTop = ligne.offsetTop - zinc.current.clientHeight / 2;
  }, [pos, n, clavier]);
  if (!m || !parole) return null;

  const dire = (e: FormEvent) => {
    e.preventDefault();
    const propre = mot.replace(/\s+/g, ' ').trim();
    if (!propre || envoye) return;
    setEnvoye(true);
    jouer('toucher');
    vibrer(14);
    (document.activeElement as HTMLElement | null)?.blur();
    envoyer({ t: 'indice', mot: propre });
  };
  const coupe = actuel !== null && vue.membres.find((x) => x.id === actuel)?.connecte === false;
  const serie = m.tourEntreVotes;
  return (
    <section className={`po-vue po-comptoir po-salle${monTour ? ' a-moi' : ''}`} aria-label="Le tour du comptoir">
      <div className="po-entete">
        <h2 aria-live="polite">{debat ? 'Le débat' : monTour ? 'À toi de parler' : nomDe(actuel ?? '')}</h2>
        <p>
          {debat
            ? serie < tours
              ? 'Le tour suivant arrive.'
              : 'Débattez : qui n’a rien à faire ici ?'
            : monTour
              ? 'Un seul mot, en rapport avec le tien. Jamais ton mot.'
              : coupe
                ? 'Sa ligne est coupée. Son tour passera s’il ne revient pas.'
                : 'cherche son mot…'}
        </p>
        {!debat && duree !== null && secondes !== null && <Anneau reste={secondes} duree={duree} />}
      </div>
      <ol className="po-zinc" ref={zinc} aria-label="Ce que chacun a dit à ce tour">
        {ordre.map((id, k) => {
          const dit = m.indices.find((x) => x.joueur === id && x.tour === m.tour)?.mot ?? null;
          const horsLigne = vue.membres.find((x) => x.id === id)?.connecte === false;
          return (
            <li key={id} className={[k === pos && 'actif', k < pos && 'passe', horsLigne && 'hors-ligne'].filter(Boolean).join(' ')}>
              <Jeton place={placeDe(id)} />
              <span className="n">{id === vue.moi ? 'Toi' : nomDe(id)}</span>
              <span className="dit">{dit ? `« ${dit} »` : parole.passes.includes(id) ? 'passe' : k === pos ? '…' : ''}</span>
            </li>
          );
        })}
      </ol>
      <Pied>
        {monTour && (
          <form className="po-dire" onSubmit={dire} autoComplete="off">
            <input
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
            <button type="submit" className="laiton po-principal" disabled={!enLigne || envoye || !mot.trim()}>
              Le dire au comptoir
            </button>
          </form>
        )}
        {debat &&
          (estHote ? (
            <button type="button" className="laiton po-principal" disabled={!enLigne} onClick={() => envoyer({ t: 'ouvrir-vote' })}>
              Passer au vote
            </button>
          ) : (
            <p className="po-attente">{attentePatron(vue, 'ouvrira le vote.')}</p>
          ))}
        {!clavier && (
          <div className="po-secondaires">
            <button type="button" className="filet" onClick={surRevoir}>
              Revoir mon mot
            </button>
            {estHote && !debat && !monTour && (
              <button type="button" className="filet" disabled={!enLigne} onClick={() => envoyer({ t: 'passer' })}>
                Passer son tour
              </button>
            )}
            {estHote && !debat && (
              <button type="button" className="filet" disabled={!enLigne} onClick={() => envoyer({ t: 'ouvrir-vote' })}>
                Voter déjà
              </button>
            )}
          </div>
        )}
      </Pied>
    </section>
  );
}

export function BanquettePoche({ vue, envoyer, enLigne, surRevoir }: { vue: VueSalon; envoyer: Envoyer; enLigne: boolean; surRevoir: () => void }) {
  const { nomDe, placeDe, estHote } = lire(vue);
  const [vise, setVise] = useState<string | null>(null);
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
  const choisir = jeVote && !aVote && !envoi;
  const candidats = choisir || envoi ? v.candidats.filter((c) => c !== vue.moi) : v.candidats;
  const manquent = v.votants.filter((id) => !v.ontVote.includes(id));
  const decouvert = v.bulletins !== null;
  const jetons = v.ontVote.length;

  const glisser = async () => {
    if (!vise || envoi || !enLigne) return;
    setEnvoi(true);
    jouer('jeton');
    vibrer(25);
    await attendre(520);
    if (!vivant.current) return;
    envoyer({ t: 'voter', cible: vise });
    setVise(null);
  };

  return (
    <section className="po-vue po-velours" aria-label="Le vote">
      <div className="po-entete">
        <h2>{choisir || envoi ? (revote ? 'On revote entre eux' : 'Qui n’a rien à faire ici ?') : jeVote ? 'Ton jeton est dans le seau' : revote ? 'On revote entre eux' : 'La table vote'}</h2>
        <p aria-live="polite">
          {choisir || envoi
            ? decouvert
              ? 'Touche une plaque. Tout le monde verra ton jeton.'
              : 'Touche une plaque. Personne ne saura.'
            : manquent.length
              ? `${jetons} jeton${jetons > 1 ? 's' : ''} sur ${v.votants.length}. On attend ${liste(manquent.map(nomDe))}.`
              : 'Le seau est plein.'}
        </p>
      </div>
      <Tablee n={candidats.length} libelle={choisir ? 'Qui désigner' : 'Les membres en cause'} className={vise ? 'designe' : ''}>
        {candidats.map((id) => {
          const coupe = vue.membres.find((x) => x.id === id)?.connecte === false;
          const sous = decouvert ? Object.entries(v.bulletins ?? {}).filter(([, c]) => c === id).map(([q]) => q) : [];
          return (
            <Membre
              key={id}
              place={placeDe(id)}
              nom={nomDe(id)}
              className={`${vise === id || v.monBulletin === id ? 'vise' : ''}${coupe ? ' hors-ligne' : ''}`}
              note={
                sous.length > 0 ? (
                  <span className="po-jetons-nommes" aria-label={`Jetons de ${sous.map(nomDe).join(', ')}`}>
                    {sous.map((q) => (
                      <Jeton key={q} place={placeDe(q)} />
                    ))}
                  </span>
                ) : undefined
              }
              presse={vise === id}
              libelle={`Désigner ${nomDe(id)}`}
              surClic={
                choisir
                  ? () => {
                      vibrer(10);
                      setVise(vise === id ? null : id);
                    }
                  : undefined
              }
            />
          );
        })}
      </Tablee>
      <Pied>
        {vise ? (
          <>
            <Confirmer surAnnuler={() => setVise(null)} {...(decouvert ? {} : { seau: { jetons, chute: envoi ? 1 : 0 } })}>
              {decouvert ? 'Ton jeton devant ' : 'Ton jeton contre '}
              <b>{nomDe(vise)}</b> ?
            </Confirmer>
            <button type="button" className="laiton po-principal" disabled={envoi || !enLigne} onClick={() => void glisser()}>
              {decouvert ? 'Poser le jeton' : 'Glisser le jeton'}
            </button>
          </>
        ) : (
          <div className="po-secondaires">
            <button type="button" className="filet" onClick={surRevoir}>
              Revoir mon mot
            </button>
            {estHote && manquent.length > 0 && (
              <button type="button" className="filet" disabled={!enLigne} onClick={() => envoyer({ t: 'clore-vote' })}>
                Clore le vote
              </button>
            )}
          </div>
        )}
      </Pied>
    </section>
  );
}
