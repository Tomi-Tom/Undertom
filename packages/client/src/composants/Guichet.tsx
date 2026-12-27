/**
 * Le geste du secret : le grand judas qu'on maintient ouvert.
 *
 * Règle d'or : le mot n'entre dans la page **que pendant l'appui**, et il en
 * sort **avant** que le volet ne commence à se refermer. Il est écrit à la
 * main dans le DOM (et non par React) pour que son retrait soit immédiat et
 * synchrone : au relâcher, la fente est vidée dans le même gestionnaire
 * d'évènement, puis le volet claque. Aucune animation, aucun état React,
 * aucun attribut ne garde le mot.
 *
 * Fermetures : relâcher, perdre le pointeur, quitter le judas au clavier,
 * changer d'onglet, démonter l'écran.
 */

import { useCallback, useEffect, useRef, useState } from 'react';

import type { VueSecrete } from '@undertom/engine';

import { jouer } from '../lib/sons.js';
import { useScene } from '../lib/scene.js';
import { Judas } from './Decor.js';

/** La taille du mot pour qu'il tienne dans la fente. */
export function tailleMot(mot: string, portrait: boolean): number {
  const largeur = portrait ? 262 : 960;
  const max = portrait ? 66 : 150;
  return Math.min(max, Math.floor(largeur / (Math.max(3, mot.length) * 0.74)));
}

/** Écrit le secret dans la fente, à la main ; `taille` fixe celle du mot, en pixels. */
export function ecrireSecret(el: HTMLElement, vue: VueSecrete, taille?: (mot: string) => number): void {
  el.textContent = '';
  const chuchote = document.createElement('div');
  chuchote.className = 'chuchote';
  if (vue.type === 'ardoise') {
    chuchote.textContent = '— Toi, je ne te connais pas.';
    const bloc = document.createElement('div');
    bloc.className = 'mot-ardoise';
    const b = document.createElement('b');
    b.textContent = 'Aucun mot.';
    bloc.append(b, document.createTextNode('Tu es l’Ardoise : écoute, et bluffe.'));
    el.append(chuchote, bloc);
  } else {
    chuchote.textContent = '— Le mot de passe, c’est…';
    const mot = document.createElement('div');
    mot.className = 'mot-secret';
    if (taille) mot.style.fontSize = `${taille(vue.mot)}px`;
    mot.textContent = vue.mot;
    el.append(chuchote, mot);
  }
}

export interface GuichetProps {
  nom: string;
  /** Lu au moment de l'appui, jamais avant. */
  lireSecret: () => VueSecrete;
  surRetenu: () => void;
  libelleRetenu: string;
}

export function Guichet({ nom, lireSecret, surRetenu, libelleRetenu }: GuichetProps) {
  const { mode } = useScene();
  const portrait = mode === 'por';
  const judas = useRef<HTMLDivElement>(null);
  const ouvertRef = useRef(false);
  const [dejaLu, setDejaLu] = useState(false);

  const fente = () => judas.current?.querySelector<HTMLElement>('.derriere') ?? null;

  const ouvrir = useCallback(() => {
    if (ouvertRef.current) return;
    const el = fente();
    if (!el) return;
    ouvertRef.current = true;
    ecrireSecret(el, lireSecret(), (mot) => tailleMot(mot, portrait));
    judas.current?.classList.add('ouvert');
    jouer('judasCoulisse');
  }, [lireSecret, portrait]);

  const fermer = useCallback((sonore = true) => {
    // D'abord vider la fente, ensuite seulement refermer le volet.
    const el = fente();
    if (el) el.textContent = '';
    judas.current?.classList.remove('ouvert');
    if (ouvertRef.current) {
      ouvertRef.current = false;
      if (sonore) jouer('judasClac');
      setDejaLu(true);
    }
  }, []);

  useEffect(() => {
    const surVisibilite = () => {
      if (document.hidden) fermer(false);
    };
    const surFlou = () => fermer(false);
    document.addEventListener('visibilitychange', surVisibilite);
    window.addEventListener('blur', surFlou);
    const el = judas.current;
    el?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('visibilitychange', surVisibilite);
      window.removeEventListener('blur', surFlou);
      const f = el?.querySelector<HTMLElement>('.derriere');
      if (f) f.textContent = '';
    };
  }, [fermer]);

  return (
    <div className="secret">
      <div className="consigne-judas haut">
        <h2>{nom}, approche</h2>
        <p>Le portier n’ouvre que pour toi.</p>
      </div>
      <div className="grand-judas">
        <Judas
          ref={judas}
          ouvert={false}
          tabIndex={0}
          role="button"
          aria-label="Maintenir pour ouvrir le judas et lire ton mot"
          data-testid="judas"
          onPointerDown={(e) => {
            e.preventDefault();
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Capture refusée : le relâcher hors du judas fermera quand même via lostpointercapture.
            }
            ouvrir();
          }}
          onPointerUp={() => fermer()}
          onPointerCancel={() => fermer()}
          onLostPointerCapture={() => fermer()}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
              e.preventDefault();
              ouvrir();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === ' ' || e.key === 'Enter') fermer();
          }}
          onBlur={() => fermer()}
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
      <div className="consigne-judas bas">
        <div className="tenir">
          <i />
          <span>{portrait ? 'Maintiens le volet ouvert.' : 'Maintiens le volet ouvert (ou la barre d’espace). Lâche : il se referme.'}</span>
        </div>
        <div className="actions">
          {dejaLu && (
            <button type="button" className="laiton grand" onClick={() => { fermer(false); surRetenu(); }}>
              {libelleRetenu}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
