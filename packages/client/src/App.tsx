/**
 * Undertom — le bar clandestin. L'application tient la partie du moteur et
 * choisit l'écran d'après `partie.phase` ; elle ne réimplémente aucune règle.
 *
 * Reprise : après chaque action, la partie est rangée dans le navigateur. Au
 * rechargement, on reprend où l'on était — mais jamais sur un écran qui
 * montrerait un mot : le judas et « revoir mon mot » ne sont jamais
 * sauvegardés, on revient à la liste des cartes.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import {
  ErreurUndertom,
  annulerVote,
  commencerParole,
  continuer,
  departagerAuSort,
  deposerBulletin,
  designer,
  lancerManche,
  mancheSuivante,
  marquerVu,
  noterIndice,
  nouvellePartie,
  ordreDeParole,
  ouvrirVote,
  revenirAuxReglages,
  tenterMot,
  tourSuivant,
  type Partie,
} from '@undertom/engine';

import { ArriereBoutique, BoutonArriereBoutique, type Onglet, type ReglesTable } from './composants/ArriereBoutique.js';
import { BoutonCarnet, Carnet } from './composants/Carnet.js';
import { Atmosphere } from './composants/Decor.js';
import { DefinitionsSvg } from './composants/Insignes.js';
import { Accueil, Regles } from './ecrans/Accueil.js';
import { Ardoise } from './ecrans/Ardoise.js';
import { Distribution } from './ecrans/Distribution.js';
import { Elimination } from './ecrans/Elimination.js';
import { Fin } from './ecrans/Fin.js';
import { Parole } from './ecrans/Parole.js';
import { Registre } from './ecrans/Registre.js';
import { Vote, type Scrutin } from './ecrans/Vote.js';
import {
  ecrireMembres,
  ecrirePalier,
  ecrireSauvegarde,
  lireMembres,
  lireSauvegarde,
  type EtatParole,
  type Palier,
} from './lib/memoire.js';
import { useAmbiance } from './lib/ambiance.js';
import { useConfort } from './lib/confort.js';
import { appliquerTable } from './lib/table.js';
import { AccueilPoche } from './poche/Accueil.js';
import { DistributionPoche } from './poche/Distribution.js';
import { FinPoche } from './poche/Fin.js';
import { MenuPoche } from './poche/Menu.js';
import { ParolePoche } from './poche/Parole.js';
import { Barre, BoutonCarnetPoche } from './poche/pieces.js';
import { RegistrePoche } from './poche/Registre.js';
import { useEcranAllume } from './poche/telephone.js';
import { VotePoche } from './poche/Vote.js';
import { SceneContexte, palierInitial, rythme, useDimensions, useMouvementReduit, type Scene } from './lib/scene.js';

/** Les mêmes écrans, les mêmes données : ceux de la salle, et ceux qu'on tient dans la main. */
const SALLE = { Accueil, Registre, Distribution, Parole, Vote, Fin };
const POCHE: typeof SALLE = {
  Accueil: AccueilPoche,
  Registre: RegistrePoche,
  Distribution: DistributionPoche,
  Parole: ParolePoche,
  Vote: VotePoche,
  Fin: FinPoche,
};

function partieNeuve(): Partie {
  const graine = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;
  try {
    return nouvellePartie({ graine, noms: lireMembres() });
  } catch {
    return nouvellePartie({ graine });
  }
}

interface Depart {
  partie: Partie;
  parole: EtatParole | null;
  ecran: 'accueil' | 'jeu';
  repris: boolean;
}

function depart(): Depart {
  const s = lireSauvegarde();
  if (s) {
    return { partie: s.partie, parole: s.parole, ecran: s.partie.phase === 'reglages' ? 'accueil' : 'jeu', repris: s.partie.phase !== 'reglages' };
  }
  return { partie: partieNeuve(), parole: null, ecran: 'accueil', repris: false };
}

export function App({ surEnLigne, enLigneBientot = false }: { surEnLigne?: () => void; enLigneBientot?: boolean } = {}) {
  const [init] = useState(depart);
  const [partie, setPartie] = useState<Partie>(init.partie);
  /** La partie la plus récente, même entre deux rendus : noter un mot puis passer au vote dans le même geste. */
  const derniere = useRef(partie);
  derniere.current = partie;
  const [parole, setParole] = useState<EtatParole | null>(init.parole);
  const [ecran, setEcran] = useState<'accueil' | 'jeu'>(init.ecran);
  /** Vrai tant qu'on montre l'état repris d'une sauvegarde (pas d'animation rejouée). */
  const [repris, setRepris] = useState(init.repris);
  const [revoir, setRevoir] = useState(false);
  const [scrutin, setScrutin] = useState<Scrutin | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [carnetOuvert, setCarnetOuvert] = useState(false);
  /** L'élimination dont le verdict est affiché : avant, le carnet ne doit pas vendre la mèche. */
  const [verdictVu, setVerdictVu] = useState<string | null>(null);
  const [palier, setPalier] = useState<Palier>(palierInitial);
  const reduit = useMouvementReduit();
  const dims = useDimensions();
  rythme.reduit = reduit;
  /** L'arrière-boutique ouverte, et sur quel tiroir. */
  const [arriere, setArriere] = useState<Onglet | null>(null);
  /** Au téléphone, le menu de la barre du haut, et les règles qu'il ouvre. */
  const [menu, setMenu] = useState(false);
  const [regles, setRegles] = useState(false);
  // Passé la porte, le bar bruisse (si on a allumé l'ambiance).
  useAmbiance(ecran === 'jeu');
  useConfort();
  const { poche } = dims;
  const E = poche ? POCHE : SALLE;
  useEcranAllume(poche && ecran === 'jeu' && partie.phase !== 'reglages');

  // Chaque changement de la partie est rangé ; les noms du registre aussi.
  useEffect(() => {
    ecrireSauvegarde({ partie, parole });
  }, [partie, parole]);
  const noms = partie.joueurs.map((j) => j.nom).join('\u0000');
  useEffect(() => {
    if (partie.joueurs.length > 0 || noms === '') ecrireMembres(partie.joueurs.map((j) => j.nom));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noms]);

  /** Variante synchrone : calcule la suite à partir de la partie affichée. */
  const faire = useCallback(
    (f: (p: Partie) => Partie): Partie | null => {
      try {
        const q = f(derniere.current);
        derniere.current = q;
        setPartie(q);
        setRepris(false);
        setErreur(null);
        return q;
      } catch (e) {
        setErreur(e instanceof ErreurUndertom ? e.message : 'Quelque chose a coincé. Réessayez.');
        return null;
      }
    },
    [],
  );

  /** Pour le registre : la transition, ou le message d'erreur à afficher sur la page. */
  const agir = (f: (p: Partie) => Partie): string | null => {
    try {
      setPartie(f(partie));
      setRepris(false);
      return null;
    } catch (e) {
      return e instanceof ErreurUndertom ? e.message : 'Quelque chose a coincé. Réessayez.';
    }
  };

  const m = partie.manche;
  const cleElimination = `${m?.numero}-${m?.eliminations.length}`;
  // La position dans le tour de parole : remise à zéro à chaque nouveau tour.
  const pos = m && parole && parole.manche === m.numero && parole.tour === m.tour ? parole.pos : 0;
  const allerAuRegistre = () => {
    faire(revenirAuxReglages);
    setScrutin(null);
    setRevoir(false);
    setParole(null);
    setEcran('jeu');
  };

  const surBulletin = (votant: string, cible: string) => {
    const avant = partie.manche?.vote?.decomptes.length ?? 0;
    const q = faire((p) => deposerBulletin(p, votant, cible));
    const v = q?.manche?.vote;
    if (!q || !v || v.decomptes.length === avant) return;
    const d = v.decomptes[v.decomptes.length - 1];
    if (!d) return;
    const journal = q.manche?.journal ?? [];
    const dernier = journal[journal.length - 1];
    const suite: Scrutin['suite'] = q.phase === 'vote' ? 'revote' : d.enTete.length > 1 ? 'tirage' : 'elimine';
    const designe = q.phase === 'elimination' && dernier?.type === 'elimination' ? dernier.joueur : null;
    setScrutin({ voix: d.voix, enTete: d.enTete, tourDeVote: d.tourDeVote, suite, designe, mainLevee: false });
  };

  const surSort = (ids: string[]) => {
    const q = faire((p) => departagerAuSort(p, ids));
    const j = q?.manche?.journal ?? [];
    const tirage = [...j].reverse().find((e) => e.type === 'tirage');
    if (q && tirage?.type === 'tirage') {
      setScrutin({ voix: {}, enTete: tirage.parmi, tourDeVote: 1, suite: 'tirage', designe: tirage.designe, mainLevee: true });
    }
  };

  let contenu: ReactNode = null;
  if (ecran === 'accueil') {
    contenu = (
      <E.Accueil
        membres={partie.joueurs.map((j) => j.nom)}
        surEnLigne={surEnLigne}
        enLigneBientot={enLigneBientot}
        reglages={partie.reglages}
        surArriereBoutique={() => setArriere('son')}
        surEntrer={() => {
          if (partie.phase !== 'reglages') faire(revenirAuxReglages);
          setEcran('jeu');
        }}
      />
    );
  } else if (revoir && m && (partie.phase === 'parole' || partie.phase === 'vote')) {
    contenu = <E.Distribution partie={partie} revoir surVu={() => undefined} surCommencer={() => undefined} surRetour={() => setRevoir(false)} />;
  } else if (scrutin && (partie.phase === 'vote' || partie.phase === 'elimination')) {
    contenu = (
      <E.Vote
        partie={partie}
        scrutin={scrutin}
        surDesigner={() => undefined}
        surSort={() => undefined}
        surBulletin={() => undefined}
        surRevoir={() => undefined}
        surRaccompagner={() => setScrutin(null)}
        surRevote={() => setScrutin(null)}
        surComptoir={() => undefined}
      />
    );
  } else {
    switch (partie.phase) {
      case 'reglages':
        contenu = (
          <E.Registre
            partie={partie}
            agir={agir}
            palier={palier}
            surPalier={(p) => {
              setPalier(p);
              ecrirePalier(p);
            }}
            surDistribuer={() => {
              setParole(null);
              faire(lancerManche);
            }}
            surFermer={() => setEcran('accueil')}
            surArriereBoutique={() => setArriere('usages')}
          />
        );
        break;
      case 'distribution':
        contenu = (
          <E.Distribution
            key={m?.numero}
            partie={partie}
            revoir={false}
            surVu={(id) => faire((p) => marquerVu(p, id))}
            surCommencer={() => {
              const q = faire(commencerParole);
              if (q?.manche) setParole({ manche: q.manche.numero, tour: q.manche.tour, pos: 0 });
            }}
            surRetour={() => undefined}
            surRegistre={allerAuRegistre}
          />
        );
        break;
      case 'parole':
        contenu = m && (
          <E.Parole
            partie={partie}
            pos={pos}
            surSuivant={() => setParole({ manche: m.numero, tour: m.tour, pos: Math.min(pos + 1, ordreDeParole(partie).length - 1) })}
            surPrecedent={() => setParole({ manche: m.numero, tour: m.tour, pos: Math.max(0, pos - 1) })}
            surTourSuivant={() => {
              const q = faire(tourSuivant);
              if (q?.manche) setParole({ manche: q.manche.numero, tour: q.manche.tour, pos: 0 });
            }}
            surIndice={(id, mot) => faire((p) => noterIndice(p, id, mot)) !== null}
            surVote={() => faire((p) => ouvrirVote(p))}
            surRevoir={() => setRevoir(true)}
            surRegistre={allerAuRegistre}
          />
        );
        break;
      case 'vote':
        contenu = (
          <E.Vote
            key={`${m?.numero}-${m?.tour}-${m?.vote?.tourDeVote}`}
            partie={partie}
            scrutin={null}
            surDesigner={(id) => faire((p) => designer(p, id))}
            surSort={surSort}
            surBulletin={surBulletin}
            surRevoir={() => setRevoir(true)}
            surRaccompagner={() => setScrutin(null)}
            surRevote={() => setScrutin(null)}
            surComptoir={() => faire(annulerVote)}
          />
        );
        break;
      case 'elimination':
        contenu = (
          <Elimination
            key={`${m?.numero}-${m?.eliminations.length}`}
            partie={partie}
            instant={repris}
            surVerdict={() => setVerdictVu(cleElimination)}
            surContinuer={() => {
              const q = faire(continuer);
              if (q?.phase === 'parole' && q.manche) setParole({ manche: q.manche.numero, tour: q.manche.tour, pos: 0 });
            }}
          />
        );
        break;
      case 'ardoise':
        contenu = (
          <Ardoise
            key={`${m?.numero}-${m?.eliminations.length}`}
            partie={partie}
            instant={repris}
            surTenter={(mot) => faire((p) => tenterMot(p, mot))}
            surContinuer={() => {
              const q = faire(continuer);
              if (q?.phase === 'parole' && q.manche) setParole({ manche: q.manche.numero, tour: q.manche.tour, pos: 0 });
            }}
          />
        );
        break;
      case 'fin':
        contenu = (
          <E.Fin
            key={m?.numero}
            partie={partie}
            instant={repris}
            surMancheSuivante={() => {
              setParole(null);
              faire(mancheSuivante);
            }}
            surRegistre={allerAuRegistre}
          />
        );
        break;
    }
  }

  // Le carnet : consultable à tout moment de la manche, jamais au judas.
  const avecCarnet =
    ecran === 'jeu' &&
    !revoir &&
    m !== null &&
    ['parole', 'vote', 'elimination', 'ardoise', 'fin'].includes(partie.phase) &&
    (partie.phase !== 'elimination' || verdictVu === cleElimination);

  const enManche = ecran === 'jeu' && partie.phase !== 'reglages';
  const auMenu = (suite: () => void) => () => {
    setMenu(false);
    suite();
  };

  // Les usages de la table : réglables aux réglages seulement, lus pendant la manche.
  const table: ReglesTable = {
    reglages: partie.reglages,
    verrou: partie.phase === 'reglages' ? null : 'Une manche est en cours : les usages se changent au registre, entre deux manches.',
    changer: (c) => agir((p) => appliquerTable(p, c)),
  };
  // La clé de l'arrière-boutique, dans le coin pendant la partie (le registre a la sienne ; jamais au judas).
  const avecCle = ecran === 'jeu' && partie.phase !== 'reglages' && !revoir;

  const scene: Scene = useMemo(() => ({ ...dims, palier, reduit }), [dims, palier, reduit]);
  const decalX = (window.innerWidth - dims.W * dims.k) / 2;
  const decalY = (window.innerHeight - dims.H * dims.k) / 2;
  const transformation = poche ? 'none' : `translate(${decalX}px, ${decalY}px) scale(${dims.k})`;

  return (
    <SceneContexte.Provider value={scene}>
      <div
        className={`scene-racine ${dims.mode} ${palier}${reduit ? ' reduit' : ''}${poche ? ' poche' : ''}`}
        data-phase={ecran === 'accueil' ? 'accueil' : partie.phase}
        data-couche={dims.couche || undefined}
        data-clavier={dims.clavier || undefined}
      >
        <DefinitionsSvg />
        <div id="stage">
          <div id="scene" style={{ transform: transformation, '--t0': transformation } as CSSProperties}>
            {poche && enManche && m && (
              <Barre
                titre={partie.phase === 'parole' ? `Manche ${m.numero}, tour ${m.tour}` : `Manche ${m.numero}`}
                surMenu={() => setMenu(true)}
              >
                {avecCarnet && <BoutonCarnetPoche surOuvrir={() => setCarnetOuvert(true)} />}
              </Barre>
            )}
            {contenu}
            {avecCarnet && !poche && <BoutonCarnet surOuvrir={() => setCarnetOuvert(true)} />}
            {avecCarnet && carnetOuvert && <Carnet partie={partie} surFermer={() => setCarnetOuvert(false)} />}
            {menu && poche && enManche && (
              <MenuPoche
                titre="Le bar"
                surFermer={() => setMenu(false)}
                entrees={[
                  { libelle: 'Les règles', dit: 'Qui est qui, qui gagne, les points', surClic: auMenu(() => setRegles(true)) },
                  { libelle: 'Son, confort et usages', dit: 'Volume, vibrations, grands caractères', surClic: auMenu(() => setArriere('son')) },
                  {
                    libelle: 'Retourner au registre',
                    dit: 'Changer les membres ou la soirée',
                    confirmer: { question: 'La manche s’arrête là et personne ne marque.', oui: 'Oui, retourner au registre' },
                    surClic: auMenu(allerAuRegistre),
                  },
                ]}
              />
            )}
            {regles && <Regles reglages={partie.reglages} surFermer={() => setRegles(false)} />}
            {avecCle && !poche && <BoutonArriereBoutique surOuvrir={() => setArriere('son')} />}
            {arriere && <ArriereBoutique onglet={arriere} table={table} surFermer={() => setArriere(null)} />}
            {!poche && <Atmosphere />}
            {erreur && (
              <div className="bandeau-erreur" role="alert" onClick={() => setErreur(null)}>
                {erreur}
              </div>
            )}
          </div>
        </div>
      </div>
    </SceneContexte.Provider>
  );
}
