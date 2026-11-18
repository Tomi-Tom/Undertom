/**
 * L'ambiance du bar : brouhaha feutré, verres, conversations, en boucle sans
 * couture, très bas.
 *
 * **Coupée par défaut**, comme dans les autres jeux de la collection : on
 * l'allume à l'arrière-boutique, avec son propre volume, et le réglage se
 * mémorise par appareil (`undertom.preferences`). Le volume de la collection
 * s'y applique comme au reste : couper le son la coupe aussi. Elle se tait
 * quand l'onglet est caché, et son fichier ne se télécharge que si on
 * l'allume.
 */

import { useEffect } from 'react';

import { lirePreferences, reglerPreferences, usePreferences } from './preferences.js';
import { ambiance, reglerVolumeAmbiance } from './sons.js';

export function lireAmbiance(): boolean {
  return lirePreferences().ambiance;
}

export function ecrireAmbiance(active: boolean): void {
  reglerPreferences({ ambiance: active });
}

/** Le réglage, et de quoi le changer. */
export function useReglageAmbiance(): [boolean, (active: boolean) => void] {
  const [p] = usePreferences();
  return [p.ambiance, ecrireAmbiance];
}

/**
 * Fait tourner l'ambiance tant que `dedans` est vrai (on a passé la porte),
 * que le réglage le permet et que l'onglet est visible.
 */
export function useAmbiance(dedans: boolean): void {
  const [p] = usePreferences();
  const active = p.ambiance;
  useEffect(() => {
    const appliquer = (): void => ambiance(dedans && active && !document.hidden);
    appliquer();
    document.addEventListener('visibilitychange', appliquer);
    return () => {
      document.removeEventListener('visibilitychange', appliquer);
      ambiance(false);
    };
  }, [dedans, active]);
  // Le curseur de l'ambiance agit tout de suite, sans relancer la boucle.
  useEffect(() => reglerVolumeAmbiance(), [p.volumeAmbiance]);
}
