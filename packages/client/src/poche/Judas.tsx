/**
 * Le geste d'Undertom, au téléphone : on fait coulisser le volet du judas, et
 * on le **retient** — il a un ressort. Le mot se découvre derrière, à mesure.
 *
 * Même règle d'or qu'au grand judas (`Guichet`) : le mot n'entre dans la page
 * que pendant le geste, écrit à la main dans le DOM, et il en sort **avant**
 * que le volet ne se referme. Il se referme tout seul quand on lâche, quand le
 * téléphone tourne, quand l'écran s'éteint ou qu'on change d'application ; et
 * il ne se rouvre jamais sans un nouveau geste.
 *
 * Recevoir le téléphone en main ne l'ouvre pas : il faut glisser. Qui ne peut
 * pas glisser maintient le bouton dessous, ou la barre d'espace.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import type { VueSecrete } from '@undertom/engine';

import { ecrireSecret } from '../composants/Guichet.js';
import { DessinInsigne, allure, lettresDuNom } from '../composants/Insignes.js';
import { useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { Pied } from './pieces.js';
import { vibrer } from './telephone.js';

/** Ce que le doigt parcourt pour ouvrir en grand, d'un côté ou de l'autre. */
const COURSE = 92;
/** Avant cela, on n'a fait que toucher : rien ne s'ouvre, rien n'est écrit. */
const JEU = 14;
const RELACHE_MS = 350;

/** La plus grande taille où le mot tient, entier, dans la fente. */
function ajuster(fente: HTMLElement): void {
  const mot = fente.querySelector<HTMLElement>('.mot-secret, .mot-ardoise b');
  if (!mot || fente.clientWidth === 0) return;
  for (let taille = 64; taille >= 20; taille -= 2) {
    mot.style.fontSize = `${taille}px`;
    if (mot.scrollWidth <= fente.clientWidth - 20 && fente.scrollHeight <= fente.clientHeight) return;
  }
}

export interface GuichetPocheProps {
  place: number;
  nom: string;
  /** Au-dessus du nom : « Passe le téléphone à ». */
  surtitre: string;
  /** Lu pendant le geste, jamais avant. */
  lireSecret: () => VueSecrete;
  surRetenu: () => void;
  libelleRetenu: string;
  /** Sous l'action : changer de personne, revenir. */
  autre?: ReactNode;
  /** Où l'on en est (« 3 entrés sur 20 »). */
  avancee?: ReactNode;
}

export function GuichetPoche({ place, nom, surtitre, lireSecret, surRetenu, libelleRetenu, autre, avancee }: GuichetPocheProps) {
  const judas = useRef<HTMLDivElement>(null);
  const geste = useRef<{ id: number; x: number } | null>(null);
  const ouvert = useRef(false);
  const grand = useRef(false);
  const [dejaLu, setDejaLu] = useState(false);
  /** Le doigt qui lâche « maintiens ici » ne doit pas appuyer sur le bouton qui prend sa place. */
  const fermeA = useRef(0);
  const { k } = useScene();

  /** Place le volet : -1 à gauche, 0 fermé, 1 à droite. */
  const placer = (course: number) => {
    judas.current?.style.setProperty('--course', String(course));
  };

  const ouvrir = useCallback(() => {
    const el = judas.current?.querySelector<HTMLElement>('.derriere');
    if (ouvert.current || !el || document.hidden) return;
    ouvert.current = true;
    ecrireSecret(el, lireSecret());
    ajuster(el);
    judas.current?.classList.add('ouvert');
    jouer('judasCoulisse');
  }, [lireSecret]);

  const fermer = useCallback((sonore = true) => {
    // D'abord vider la fente, ensuite seulement refermer le volet.
    const el = judas.current?.querySelector<HTMLElement>('.derriere');
    if (el) el.textContent = '';
    geste.current = null;
    judas.current?.classList.remove('ouvert', 'tenu');
    placer(0);
    if (!ouvert.current) return;
    ouvert.current = false;
    fermeA.current = performance.now();
    // Un volet à peine entrouvert n'a rien laissé lire : on n'a pas « retenu ».
    if (grand.current) setDejaLu(true);
    grand.current = false;
    if (sonore) {
      jouer('judasClac');
      vibrer(12);
    }
  }, []);

  const enGrand = () => {
    if (grand.current) return;
    grand.current = true;
    vibrer(18);
  };

  useEffect(() => {
    const fermerNet = () => fermer(false);
    const surVisibilite = () => {
      if (document.hidden) fermer(false);
    };
    // Le téléphone tourne, l'écran s'éteint, on change d'application : le mot s'en va.
    const surFenetre = ['blur', 'pagehide', 'resize', 'orientationchange'] as const;
    document.addEventListener('visibilitychange', surVisibilite);
    for (const type of surFenetre) window.addEventListener(type, fermerNet);
    const el = judas.current;
    return () => {
      document.removeEventListener('visibilitychange', surVisibilite);
      for (const type of surFenetre) window.removeEventListener(type, fermerNet);
      const f = el?.querySelector<HTMLElement>('.derriere');
      if (f) f.textContent = '';
    };
  }, [fermer]);

  /** Sans glisser : maintenu, le volet s'ouvre en grand. */
  const maintenir = () => {
    if (ouvert.current) return;
    ouvrir();
    if (!ouvert.current) return;
    placer(1);
    enGrand();
  };
  const auClavier = {
    onKeyDown: (e: KeyboardEvent) => {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
        e.preventDefault();
        maintenir();
      }
    },
    onKeyUp: (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') fermer();
    },
    onBlur: () => fermer(),
  };

  const a = allure(place);
  return (
    <section className="po-vue po-guichet" aria-label="Le judas">
      <div className="po-approche">
        <p>{surtitre}</p>
        <h2 style={lettresDuNom(nom)}>
          <span className="po-medaille" style={{ color: a.couleur }} aria-hidden="true">
            <DessinInsigne insigne={a.insigne} />
          </span>
          <span>{nom}</span>
        </h2>
        {avancee && <div className="po-avancee">{avancee}</div>}
      </div>
      <div
        ref={judas}
        className="judas po-judas"
        data-testid="judas"
        role="button"
        tabIndex={0}
        aria-label={`${nom}, fais coulisser le volet et retiens-le pour lire ton mot`}
        onPointerDown={(e) => {
          if (geste.current || ouvert.current) return;
          e.preventDefault();
          geste.current = { id: e.pointerId, x: e.clientX };
          e.currentTarget.classList.add('tenu');
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Capture refusée : la perte du pointeur refermera quand même.
          }
        }}
        onPointerMove={(e) => {
          const g = geste.current;
          if (!g || g.id !== e.pointerId) return;
          const dx = (e.clientX - g.x) / k;
          const course = Math.max(-1, Math.min(1, dx / COURSE));
          if (Math.abs(dx) < JEU) {
            if (ouvert.current) {
              // Ramené à sa place à la main : c'est refermé, doigt posé ou non.
              fermer();
            } else placer(course);
            return;
          }
          ouvrir();
          if (!ouvert.current) return;
          placer(course);
          if (Math.abs(course) > 0.72) enGrand();
        }}
        onPointerUp={() => fermer()}
        onPointerCancel={() => fermer()}
        onLostPointerCapture={() => fermer()}
        onContextMenu={(e) => e.preventDefault()}
        {...auClavier}
      >
        <div className="plaque" />
        <div className="fente">
          <div className="derriere" />
          <div className="volet" />
        </div>
        <div className="lueur" />
        <div className="po-rail" aria-hidden="true">
          <i className="po-fleche g" />
          <i className="po-poignee" />
          <i className="po-fleche d" />
        </div>
      </div>
      <p className="po-consigne">
        {dejaLu ? (
          'Refermé. Tu peux y regarder encore.'
        ) : (
          <>
            <b>Glisse le volet et retiens-le.</b> Dès que tu lâches, il se referme.
          </>
        )}
      </p>
      <Pied>
        {dejaLu ? (
          <button
            key="retenu"
            type="button"
            className="laiton po-principal"
            onClick={() => {
              if (performance.now() - fermeA.current < RELACHE_MS) return;
              fermer(false);
              surRetenu();
            }}
          >
            {libelleRetenu}
          </button>
        ) : (
          <button
            key="maintenir"
            type="button"
            className="cuivre po-maintenir"
            onPointerDown={(e) => {
              e.preventDefault();
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // Tant pis : relâcher ailleurs refermera par la perte du focus.
              }
              maintenir();
            }}
            onPointerUp={() => fermer()}
            onPointerCancel={() => fermer()}
            onLostPointerCapture={() => fermer()}
            onContextMenu={(e) => e.preventDefault()}
            {...auClavier}
          >
            Ou maintiens ici pour lire
          </button>
        )}
        {autre}
      </Pied>
    </section>
  );
}
