/**
 * L'ambiance du bar : brouhaha feutré, verres, piano dans la pièce d'à côté,
 * en boucle sans couture, très bas.
 *
 * **Coupée par défaut**, comme dans les autres jeux de la collection : on
 * l'allume dans le registre (« La maison »), et le réglage se mémorise par
 * appareil (`undertom.ambiance`). Le volume de la collection s'y applique
 * comme au reste : couper le son la coupe aussi. Elle se tait quand l'onglet
 * est caché, et ses 71 Ko ne se téléchargent que si on l'allume.
 */

import { useEffect, useSyncExternalStore } from 'react';

import { ambiance } from './sons.js';

export const CLE_AMBIANCE = 'undertom.ambiance';

const abonnes = new Set<() => void>();

export function lireAmbiance(): boolean {
  try {
    return globalThis.localStorage?.getItem(CLE_AMBIANCE) === 'oui';
  } catch {
    return false;
  }
}

export function ecrireAmbiance(active: boolean): void {
  try {
    globalThis.localStorage?.setItem(CLE_AMBIANCE, active ? 'oui' : 'non');
  } catch {
    /* stockage refusé : le réglage vaut pour la visite */
  }
  for (const abonne of abonnes) abonne();
}

function abonner(rappel: () => void): () => void {
  abonnes.add(rappel);
  return () => abonnes.delete(rappel);
}

/** Le réglage, et de quoi le changer. */
export function useReglageAmbiance(): [boolean, (active: boolean) => void] {
  const active = useSyncExternalStore(abonner, lireAmbiance, () => false);
  return [active, ecrireAmbiance];
}

/**
 * Fait tourner l'ambiance tant que `dedans` est vrai (on a passé la porte),
 * que le réglage le permet et que l'onglet est visible.
 */
export function useAmbiance(dedans: boolean): void {
  const [active] = useReglageAmbiance();
  useEffect(() => {
    const appliquer = (): void => ambiance(dedans && active && !document.hidden);
    appliquer();
    document.addEventListener('visibilitychange', appliquer);
    return () => {
      document.removeEventListener('visibilitychange', appliquer);
      ambiance(false);
    };
  }, [dedans, active]);
}
