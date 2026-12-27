/**
 * Une fenêtre posée sur la salle (règles, carnet, confirmation) : rôle
 * `dialog`, focus piégé à l'intérieur, Échap pour fermer, et le focus rendu
 * à ce qui l'a ouverte.
 */

import { useEffect, useRef, type ReactNode } from 'react';

import { useScene } from '../lib/scene.js';
import { useRetour } from '../poche/retour.js';

const FOCALISABLES = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export interface DialogueProps {
  titre: string;
  /** L'en-tête visible ; `titre` reste le nom de la fenêtre pour les lecteurs d'écran. */
  entete?: ReactNode;
  className: string;
  surFermer: () => void;
  children: ReactNode;
}

/** Vrai si une fenêtre modale est ouverte : les raccourcis de l'écran se taisent. */
export function dialogueOuvert(): boolean {
  return document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
}

/** Échap sur l'écran (hors fenêtre ouverte et hors saisie en cours ailleurs). */
export function useEchap(action: (() => void) | null): void {
  const ref = useRef(action);
  ref.current = action;
  useEffect(() => {
    const surTouche = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || !ref.current || dialogueOuvert()) return;
      e.preventDefault();
      ref.current();
    };
    document.addEventListener('keydown', surTouche);
    return () => document.removeEventListener('keydown', surTouche);
  }, []);
}

export function Dialogue({ titre, entete, className, surFermer, children }: DialogueProps) {
  const boite = useRef<HTMLDivElement>(null);
  const fermer = useRef(surFermer);
  fermer.current = surFermer;
  // Au téléphone, le bouton « retour » referme la fenêtre.
  useRetour(useScene().poche ? surFermer : null);

  useEffect(() => {
    const avant = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const el = boite.current;
    const premier = el?.querySelector<HTMLElement>('[data-focus-initial]') ?? el?.querySelector<HTMLElement>(FOCALISABLES);
    (premier ?? el)?.focus({ preventScroll: true });
    const surTouche = (e: KeyboardEvent) => {
      if (!el) return;
      // Deux fenêtres l'une sur l'autre (la carte des mots sur la soirée) : celle du dessus répond.
      const ouvertes = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
      if (ouvertes[ouvertes.length - 1] !== el) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        fermer.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const liste = [...el.querySelectorAll<HTMLElement>(FOCALISABLES)];
      if (liste.length === 0) {
        e.preventDefault();
        return;
      }
      const a = liste[0] as HTMLElement;
      const z = liste[liste.length - 1] as HTMLElement;
      if (!el.contains(document.activeElement)) {
        e.preventDefault();
        a.focus();
      } else if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    // En capture : la fenêtre passe avant les raccourcis de l'écran.
    document.addEventListener('keydown', surTouche, true);
    return () => {
      document.removeEventListener('keydown', surTouche, true);
      if (avant && document.contains(avant)) avant.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className="voile" onClick={(e) => e.target === e.currentTarget && surFermer()}>
      <div
        ref={boite}
        className={className}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
      >
        {entete}
        {children}
      </div>
    </div>
  );
}
