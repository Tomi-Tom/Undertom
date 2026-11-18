/**
 * Ce que le téléphone garde du salon : le code, le jeton de reprise et le
 * nom. Rien d'autre — ni le mot, ni la partie : au retour, le salon renvoie
 * la vue. Stockage protégé comme partout dans le jeu.
 */

const CLE = 'undertom.salon';
const CLE_NOM = 'undertom.nom';

export interface Place {
  code: string;
  jeton: string;
}

function lire(cle: string): string | null {
  try {
    return window.localStorage.getItem(cle);
  } catch {
    return null;
  }
}

function ecrire(cle: string, v: string | null): void {
  try {
    if (v === null) window.localStorage.removeItem(cle);
    else window.localStorage.setItem(cle, v);
  } catch {
    // On joue sans mémoire.
  }
}

export function lirePlace(): Place | null {
  const brut = lire(CLE);
  if (!brut) return null;
  try {
    const v = JSON.parse(brut) as Partial<Place>;
    return typeof v.code === 'string' && typeof v.jeton === 'string' ? { code: v.code, jeton: v.jeton } : null;
  } catch {
    return null;
  }
}

export function ecrirePlace(p: Place | null): void {
  ecrire(CLE, p ? JSON.stringify(p) : null);
}

export function lireNom(): string {
  return lire(CLE_NOM) ?? '';
}

export function ecrireNom(nom: string): void {
  ecrire(CLE_NOM, nom);
}
