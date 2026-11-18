/**
 * Le confort de lecture réglé à l'arrière-boutique, posé sur la page :
 * `data-texte="grand"` et `data-contraste="fort"` sur `<html>`. Les styles
 * (`arriere-boutique.css`) font le reste ; les écrans n'en savent rien.
 */

import { useEffect } from 'react';

import { usePreferences } from './preferences.js';

export function useConfort(): void {
  const [p] = usePreferences();
  useEffect(() => {
    const html = document.documentElement;
    if (p.texte === 'grand') html.dataset.texte = 'grand';
    else delete html.dataset.texte;
    if (p.contraste) html.dataset.contraste = 'fort';
    else delete html.dataset.contraste;
  }, [p.texte, p.contraste]);
}
