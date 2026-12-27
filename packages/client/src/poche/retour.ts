/**
 * Le bouton « retour » du téléphone referme la fenêtre du dessus au lieu de
 * quitter le bar. Tant qu'une fenêtre au moins est ouverte, une entrée — une
 * seule, quel que soit leur nombre — attend dans l'historique.
 */

import { useEffect, useRef } from 'react';

const pile: (() => void)[] = [];
let posee = false;
/** Les retours que l'on fait nous-mêmes, pour ranger l'historique. */
let anous = 0;
let ecoute = false;

function accorder(): void {
  window.setTimeout(() => {
    if (pile.length > 0 && !posee) {
      posee = true;
      window.history.pushState({ fenetre: true }, '');
    } else if (pile.length === 0 && posee) {
      posee = false;
      anous += 1;
      window.history.back();
    }
  }, 0);
}

function surRetour(): void {
  if (anous > 0) {
    anous -= 1;
    return;
  }
  if (!posee) return;
  posee = false;
  pile[pile.length - 1]?.();
  // Une fenêtre reste ouverte dessous : elle aura droit à son propre retour.
  accorder();
}

/** `null` : rien à refermer. */
export function useRetour(fermer: (() => void) | null): void {
  const ref = useRef(fermer);
  ref.current = fermer;
  const actif = fermer !== null;
  useEffect(() => {
    if (!actif) return;
    if (!ecoute) {
      ecoute = true;
      window.addEventListener('popstate', surRetour);
    }
    const mien = () => ref.current?.();
    pile.push(mien);
    accorder();
    return () => {
      pile.splice(pile.indexOf(mien), 1);
      accorder();
    };
  }, [actif]);
}
