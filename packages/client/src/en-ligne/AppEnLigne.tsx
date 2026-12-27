/**
 * Undertom en ligne : le salon privé, chacun sur son téléphone.
 *
 * L'application ne tient ici aucune partie : elle affiche la vue que le
 * salon lui envoie (sa vue à elle, déjà filtrée) et envoie des intentions.
 * Les mêmes lieux qu'à la grande salle — judas, comptoir, banquette, videur,
 * culot, carte de la maison — en réutilisant leurs écrans quand ils
 * conviennent tels quels.
 *
 * Reprise : le jeton de la place est gardé dans le navigateur ; recharger la
 * page, ou rallumer un téléphone mis en veille, ramène à la même place.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import type { MessageClient, ScrutinVue, VueSalon } from '@undertom/server/protocole';

import { ArriereBoutique, Cle, type Onglet, type ReglesTable } from '../composants/ArriereBoutique.js';
import { Carnet } from '../composants/Carnet.js';
import { Atmosphere } from '../composants/Decor.js';
import { DefinitionsSvg } from '../composants/Insignes.js';
import { Regles } from '../ecrans/Accueil.js';
import { Ardoise } from '../ecrans/Ardoise.js';
import { Elimination } from '../ecrans/Elimination.js';
import { Fin } from '../ecrans/Fin.js';
import { Depouillement, type Scrutin } from '../ecrans/Vote.js';
import { useAmbiance } from '../lib/ambiance.js';
import { useConfort } from '../lib/confort.js';
import { ecrirePalier, type Palier } from '../lib/memoire.js';
import { SceneContexte, palierInitial, rythme, useDimensions, useMouvementReduit, useScene, type Scene } from '../lib/scene.js';
import { tailleCartes } from '../ecrans/Distribution.js';
import { BanquettePoche, ComptoirPoche, JudasPersoPoche, VestibulePoche } from '../poche/EnLigne.js';
import { FinPoche } from '../poche/Fin.js';
import { MenuPoche } from '../poche/Menu.js';
import { Barre, BoutonCarnetPoche } from '../poche/pieces.js';
import { SalonPoche } from '../poche/Salon.js';
import { SeuilPoche } from '../poche/Seuil.js';
import { useEcranAllume } from '../poche/telephone.js';
import { DepouillementPoche } from '../poche/Vote.js';
import { adresseCanal, codeInvite, oublierInvitation } from './adresse.js';
import { CanalSalon, type Demande, type EtatCanal } from './canal.js';
import { CodeSalon, PlaqueSalon, attentePatron, lire, partager } from './commun.js';
import { Banquette } from './Banquette.js';
import { Comptoir } from './Comptoir.js';
import { ecrireNom, lireNom, lirePlace } from './memoire.js';
import { SalonPrive } from './SalonPrive.js';
import { Seuil } from './Seuil.js';
import { JudasPerso, Vestibule } from './Vestibule.js';

/** Les mêmes écrans, les mêmes données : ceux de la salle, et ceux qu'on tient dans la main. */
const SALLE = { Seuil, SalonPrive, Vestibule, JudasPerso, Comptoir, Banquette };
const POCHE: typeof SALLE = {
  Seuil: SeuilPoche,
  SalonPrive: SalonPoche,
  Vestibule: VestibulePoche,
  JudasPerso: JudasPersoPoche,
  Comptoir: ComptoirPoche,
  Banquette: BanquettePoche,
};

/** Ce qu'on a déjà mis en scène, pour ne pas le rejouer après un rechargement. */
function dejaJoue(cle: string): boolean {
  try {
    return window.sessionStorage.getItem(`undertom.vu.${cle}`) === '1';
  } catch {
    return false;
  }
}
function marquerJoue(cle: string): void {
  try {
    window.sessionStorage.setItem(`undertom.vu.${cle}`, '1');
  } catch {
    // Rien.
  }
}

function versScrutin(s: ScrutinVue): Scrutin {
  return { voix: s.voix, enTete: s.enTete, tourDeVote: s.tourDeVote, suite: s.suite, designe: s.designe, mainLevee: false };
}

function Menu({
  vue,
  surQuitter,
  surSalon,
  surFermer,
  surRegles,
  surArriereBoutique,
}: {
  vue: VueSalon;
  surQuitter: () => void;
  surSalon: () => void;
  surFermer: () => void;
  surRegles: () => void;
  surArriereBoutique: () => void;
}) {
  const [note, setNote] = useState<string | null>(null);
  const estHote = vue.hote === vue.moi;
  const enManche = vue.partie.phase !== 'reglages';
  useEffect(() => {
    const t = (e: KeyboardEvent) => {
      if (e.key === 'Escape') surFermer();
    };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [surFermer]);
  return (
    <div className="confirmation menu-salon" role="dialog" aria-modal="true" aria-label="Le salon">
      <p>
        Salon <CodeSalon code={vue.code} petit /> · {vue.membres.filter((m) => !m.parti).length} membres
      </p>
      <div className="actions">
        <button
          type="button"
          className="laiton"
          onClick={async () => {
            const r = await partager(vue.code);
            setNote(r === 'copie' ? 'Lien copié.' : r === 'rien' ? `Le code : ${vue.code}` : null);
          }}
        >
          Inviter
        </button>
        {estHote && enManche && (
          <button type="button" className="filet" onClick={surSalon}>
            Tout le monde au salon
          </button>
        )}
        <button type="button" className="filet" onClick={surRegles}>
          Les règles
        </button>
        <button type="button" className="filet menu-arriere" onClick={surArriereBoutique} aria-haspopup="dialog">
          <Cle />
          L’arrière-boutique
        </button>
        <button type="button" className="filet" onClick={surQuitter}>
          Quitter le salon
        </button>
        <button type="button" className="filet" onClick={surFermer} autoFocus>
          Revenir à la table
        </button>
      </div>
      {note && <p className="note-menu">{note}</p>}
    </div>
  );
}

export function AppEnLigne({ surQuitter }: { surQuitter: () => void }) {
  const adresse = useMemo(adresseCanal, []);
  const [etat, setEtat] = useState<EtatCanal | null>(null);
  const canal = useRef<CanalSalon | null>(null);
  const [invite] = useState(() => codeInvite() ?? '');
  const [nom, setNom] = useState(lireNom);
  const [menu, setMenu] = useState(false);
  const [revoir, setRevoir] = useState(false);
  const [carnet, setCarnet] = useState(false);
  const [regles, setRegles] = useState(false);
  const [arriere, setArriere] = useState<Onglet | null>(null);
  const [bandeau, setBandeau] = useState<string | null>(null);
  const [vuScrutin, setVuScrutin] = useState(0);
  const [palier] = useState<Palier>(palierInitial);
  const reduit = useMouvementReduit();
  const dims = useDimensions();
  rythme.reduit = reduit;

  const brancher = useCallback(
    (d: Demande) => {
      if (!adresse) return;
      canal.current?.arreter();
      canal.current = new CanalSalon(adresse, d, (e) => setEtat(e));
    },
    [adresse],
  );

  // Au chargement : une place gardée (et pas d'invitation vers un autre salon) → on la reprend.
  useEffect(() => {
    const place = lirePlace();
    if (adresse && place && (!invite || invite.toUpperCase() === place.code)) {
      brancher({ creer: false, code: place.code, jeton: place.jeton });
    }
    return () => canal.current?.arreter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const vue = etat?.fin ? null : (etat?.vue ?? null);
  const enLigne = etat?.liaison === 'ouverte';
  useAmbiance(vue !== null && vue.partie.phase !== 'reglages');
  useConfort();
  const { poche } = dims;
  const E = poche ? POCHE : SALLE;
  useEcranAllume(poche && vue !== null && vue.partie.phase !== 'reglages');

  // Une fois assis, l'invitation n'a plus rien à faire dans l'adresse.
  useEffect(() => {
    if (vue) oublierInvitation();
  }, [vue]);

  // Le dépouillement déjà vu ne se rejoue pas.
  const code = vue?.code ?? '';
  useEffect(() => {
    if (!code) return;
    try {
      setVuScrutin(Number(window.sessionStorage.getItem(`undertom.scrutin.${code}`) ?? 0));
    } catch {
      setVuScrutin(0);
    }
  }, [code]);
  const voirScrutin = (n: number) => {
    setVuScrutin(n);
    try {
      window.sessionStorage.setItem(`undertom.scrutin.${code}`, String(n));
    } catch {
      // Rien.
    }
  };

  // Les erreurs du salon s'affichent dans un bandeau.
  const nErreur = etat?.erreur?.n ?? 0;
  useEffect(() => {
    if (etat?.erreur && !etat.fin) setBandeau(etat.erreur.message);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nErreur]);
  useEffect(() => {
    if (!bandeau) return;
    const id = window.setTimeout(() => setBandeau(null), 4500);
    return () => window.clearTimeout(id);
  }, [bandeau]);

  // Changement de phase : on referme le judas et le carnet ouverts.
  const phase = vue?.partie.phase;
  useEffect(() => {
    setRevoir(false);
    if (phase !== 'parole' && phase !== 'vote') setCarnet(false);
  }, [phase]);

  const envoyer = (m: MessageClient) => {
    if (!canal.current?.envoyer(m)) setBandeau('La ligne grésille : on rappelle le salon…');
  };

  const quitterTout = () => {
    canal.current?.arreter();
    canal.current = null;
    setEtat(null);
    oublierInvitation();
    surQuitter();
  };

  let contenu: ReactNode;
  if (!vue) {
    const occupe = etat !== null && !etat.fin;
    contenu = (
      <E.Seuil
        disponible={adresse !== null}
        codeInitial={invite.toUpperCase()}
        nomInitial={nom}
        occupe={occupe}
        message={etat?.fin?.message ?? (etat?.liaison === 'connexion' && etat.erreur ? etat.erreur.message : null)}
        surCreer={(n) => {
          setNom(n);
          ecrireNom(n);
          brancher({ creer: true, nom: n });
        }}
        surRejoindre={(c, n) => {
          setNom(n);
          ecrireNom(n);
          const place = lirePlace();
          brancher({ creer: false, code: c, nom: n, ...(place && place.code === c ? { jeton: place.jeton } : {}) });
        }}
        surRetour={quitterTout}
      />
    );
  } else {
    const p = vue.partie;
    const m = p.manche;
    const { nomDe, placeDe, estHote } = lire(vue);
    const scrutinAMontrer = vue.scrutin && vue.scrutin.n > vuScrutin && (p.phase === 'vote' || p.phase === 'elimination' || p.phase === 'ardoise') ? vue.scrutin : null;
    if (p.phase !== 'reglages' && p.phase !== 'fin' && revoir && vue.secret) {
      contenu = <E.JudasPerso vue={vue} libelle="C’est retenu" surRetenu={() => setRevoir(false)} />;
    } else if (scrutinAMontrer) {
      const w = tailleCartes(Object.keys(scrutinAMontrer.voix).length, dims.mode);
      contenu = poche ? (
        <DepouillementPoche
          key={scrutinAMontrer.n}
          scrutin={versScrutin(scrutinAMontrer)}
          nomDe={nomDe}
          place={placeDe}
          abstentions={scrutinAMontrer.abstentions}
          surRaccompagner={() => voirScrutin(scrutinAMontrer.n)}
          surRevote={() => voirScrutin(scrutinAMontrer.n)}
        />
      ) : (
        <section className="vue v-vote" aria-label="Le dépouillement">
          <div className="banquette" />
          <Depouillement
            key={scrutinAMontrer.n}
            scrutin={versScrutin(scrutinAMontrer)}
            nomDe={nomDe}
            place={placeDe}
            w={w}
            portrait={dims.mode === 'por'}
            surRaccompagner={() => voirScrutin(scrutinAMontrer.n)}
            surRevote={() => voirScrutin(scrutinAMontrer.n)}
          />
          {scrutinAMontrer.abstentions > 0 && (
            <p className="abstentions">
              {scrutinAMontrer.abstentions} abstention{scrutinAMontrer.abstentions > 1 ? 's' : ''}
            </p>
          )}
        </section>
      );
    } else {
      switch (p.phase) {
        case 'reglages':
          contenu = <E.SalonPrive vue={vue} envoyer={envoyer} enLigne={enLigne} surArriereBoutique={() => setArriere('usages')} />;
          break;
        case 'distribution':
          contenu = <E.Vestibule key={m?.numero} vue={vue} envoyer={envoyer} />;
          break;
        case 'parole':
          contenu = (
            <E.Comptoir
              vue={vue}
              envoyer={envoyer}
              enLigne={enLigne}
              decalage={etat?.decalage ?? 0}
              surRevoir={() => setRevoir(true)}
              surCarnet={() => setCarnet(true)}
              nRefus={etat?.erreur?.n ?? 0}
            />
          );
          break;
        case 'vote':
          contenu = <E.Banquette key={`${m?.numero}-${m?.tour}-${vue.vote?.tourDeVote}`} vue={vue} envoyer={envoyer} enLigne={enLigne} surRevoir={() => setRevoir(true)} />;
          break;
        case 'elimination': {
          const cle = `${vue.code}-elim-${m?.numero}-${m?.eliminations.length}`;
          const elim = m?.eliminations[m.eliminations.length - 1];
          const chance = p.reglages.derniereChance;
          const ardoiseMoi = chance && elim?.role === 'ardoise' && elim.joueur === vue.moi;
          // À l'aveugle, on ne dit pas ce qui suit l'intrus : ce serait dire qui il était.
          const aveugle = p.reglages.devoilement === 'camp' && elim !== undefined && elim.role !== 'civil';
          const suite =
            chance && elim?.role === 'ardoise' && !aveugle
              ? 'ouvre le culot de l’Ardoise.'
              : aveugle
                ? 'fait entrer la suite.'
                : vue.finApresElimination
                  ? 'dévoile la fin de manche.'
                  : 'reprend le tour.';
          contenu = (
            <EliminationEnLigne
              cle={cle}
              vue={vue}
              attente={estHote || ardoiseMoi ? null : attentePatron(vue, suite)}
              surContinuer={() => envoyer({ t: 'continuer' })}
            />
          );
          break;
        }
        case 'ardoise': {
          const elim = m?.eliminations[m.eliminations.length - 1];
          const cle = `${vue.code}-ard-${m?.numero}-${m?.eliminations.length}-${m?.tentatives.length}`;
          contenu = (
            <Ardoise
              key={`${m?.numero}-${m?.eliminations.length}`}
              partie={p}
              instant={dejaJoue(cle)}
              fin={vue.finApresElimination}
              peutTenter={elim?.joueur === vue.moi}
              attente={estHote ? null : attentePatron(vue, 'reprend la main.')}
              surTenter={(mot) => {
                marquerJoue(`${vue.code}-ard-${m?.numero}-${m?.eliminations.length}-1`);
                envoyer({ t: 'tenter', mot });
              }}
              surContinuer={() => envoyer({ t: 'continuer' })}
            />
          );
          break;
        }
        case 'fin': {
          const cle = `${vue.code}-fin-${m?.numero}`;
          contenu = (
            <FinEnLigne
              key={cle}
              cle={cle}
              partie={p}
              surMancheSuivante={estHote ? () => envoyer({ t: 'manche-suivante' }) : undefined}
              surRegistre={() => envoyer({ t: 'au-salon' })}
              actions={estHote ? [{ libelle: 'Retour au salon', surClic: () => envoyer({ t: 'au-salon' }) }] : []}
              attente={attentePatron(vue, 'sert la manche suivante.')}
            />
          );
          break;
        }
      }
    }
  }

  // Les usages : le patron les règle au salon, entre deux manches ; les autres les lisent.
  const tableEnLigne: ReglesTable | null = vue
    ? {
        reglages: vue.partie.reglages,
        verrou:
          vue.hote !== vue.moi
            ? 'Le patron règle les usages de la maison ; vous les lisez ici.'
            : vue.partie.phase !== 'reglages'
              ? 'Une manche est en cours : les usages se changent au salon, entre deux manches.'
              : null,
        changer: (c) => {
          envoyer({ t: 'reglages', changement: c });
          return null;
        },
      }
    : null;

  const actionsMenu = {
    surFermer: () => setMenu(false),
    surRegles: () => {
      setMenu(false);
      setRegles(true);
    },
    surArriereBoutique: () => {
      setMenu(false);
      setArriere('son');
    },
    surSalon: () => {
      envoyer({ t: 'au-salon' });
      setMenu(false);
    },
    surQuitter: () => {
      envoyer({ t: 'partir' });
      setMenu(false);
      quitterTout();
    },
  };

  const scene: Scene = useMemo(() => ({ ...dims, palier, reduit }), [dims, palier, reduit]);
  const decalX = (window.innerWidth - dims.W * dims.k) / 2;
  const decalY = (window.innerHeight - dims.H * dims.k) / 2;
  const transformation = poche ? 'none' : `translate(${decalX}px, ${decalY}px) scale(${dims.k})`;
  useEffect(() => ecrirePalier(palier), [palier]);

  return (
    <SceneContexte.Provider value={scene}>
      <div
        className={`scene-racine en-ligne ${dims.mode} ${palier}${reduit ? ' reduit' : ''}${poche ? ' poche' : ''}`}
        data-phase={vue ? vue.partie.phase : 'seuil'}
        data-couche={dims.couche || undefined}
        data-clavier={dims.clavier || undefined}
      >
        <DefinitionsSvg />
        <div id="stage">
          <div id="scene" style={{ transform: transformation, '--t0': transformation } as CSSProperties}>
            {poche && vue && etat && (
              <Barre
                titre={
                  <span className={`po-ligne ${enLigne ? 'ok' : 'coupe'}`}>
                    <i aria-hidden="true" />
                    Salon {vue.code}
                  </span>
                }
                surMenu={() => setMenu(true)}
              >
                {(vue.partie.phase === 'parole' || vue.partie.phase === 'vote') && <BoutonCarnetPoche surOuvrir={() => setCarnet(true)} />}
              </Barre>
            )}
            {poche && vue && !enLigne && (
              <p className="po-coupure" role="status">
                La ligne grésille. On rappelle le salon, ta place est gardée.
              </p>
            )}
            {contenu}
            {vue && carnet && (vue.partie.phase === 'parole' || vue.partie.phase === 'vote') && <Carnet partie={vue.partie} surFermer={() => setCarnet(false)} />}
            {!poche && <Atmosphere />}
            {vue && etat && !poche && <PlaqueSalon vue={vue} liaison={etat.liaison} surMenu={() => setMenu(true)} />}
            {vue && menu && poche && <MenuEnPoche vue={vue} {...actionsMenu} />}
            {vue && menu && !poche && (
              <Menu
                vue={vue}
                {...actionsMenu}
              />
            )}
            {regles && <Regles reglages={vue?.partie.reglages} surFermer={() => setRegles(false)} />}
            {arriere && <ArriereBoutique onglet={arriere} table={tableEnLigne} surFermer={() => setArriere(null)} />}
            {bandeau && (
              <div className="bandeau-erreur" role="alert" onClick={() => setBandeau(null)}>
                {bandeau}
              </div>
            )}
          </div>
        </div>
      </div>
    </SceneContexte.Provider>
  );
}

function MenuEnPoche({ vue, surQuitter, surSalon, surFermer, surRegles, surArriereBoutique }: Parameters<typeof Menu>[0]) {
  const [note, setNote] = useState<string | null>(null);
  const enManche = vue.partie.phase !== 'reglages';
  return (
    <MenuPoche
      titre={`Salon ${vue.code}`}
      surFermer={surFermer}
      entrees={[
        {
          libelle: 'Inviter',
          dit: note ?? `Le lien, ou le code ${vue.code} à voix haute`,
          surClic: () =>
            void partager(vue.code).then((r) => setNote(r === 'copie' ? 'Lien copié : colle-le dans la conversation' : r === 'rien' ? `Donne le code : ${vue.code}` : null)),
        },
        { libelle: 'Les règles', dit: 'Qui est qui, qui gagne, les points', surClic: surRegles },
        { libelle: 'Son, confort et usages', dit: 'Volume, vibrations, grands caractères', surClic: surArriereBoutique },
        ...(vue.hote === vue.moi && enManche
          ? [{ libelle: 'Tout le monde au salon', dit: 'Arrêter la manche', confirmer: { question: 'La manche s’arrête là et personne ne marque.', oui: 'Oui, tout le monde au salon' }, surClic: surSalon }]
          : []),
        { libelle: 'Quitter le salon', dit: 'Rendre sa place', confirmer: { question: 'Tu rends ta place. Pour revenir, il faudra le code.', oui: 'Oui, quitter le salon' }, surClic: surQuitter },
      ]}
    />
  );
}

function FinEnLigne({ cle, ...props }: { cle: string } & Omit<Parameters<typeof Fin>[0], 'instant'>) {
  const [instant] = useState(() => dejaJoue(cle));
  useEffect(() => marquerJoue(cle), [cle]);
  const { poche } = useScene();
  return poche ? <FinPoche {...props} instant={instant} /> : <Fin {...props} instant={instant} />;
}

function EliminationEnLigne({ cle, vue, attente, surContinuer }: { cle: string; vue: VueSalon; attente: string | null; surContinuer: () => void }) {
  const [instant] = useState(() => dejaJoue(cle));
  useEffect(() => marquerJoue(cle), [cle]);
  return <Elimination key={cle} partie={vue.partie} instant={instant} fin={vue.finApresElimination} attente={attente} surContinuer={surContinuer} />;
}
