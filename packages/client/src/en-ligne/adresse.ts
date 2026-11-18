/**
 * Où joindre le salon. Trois cas :
 *  - `VITE_CHANNEL_URL` posé au build (le Worker en production, ou le
 *    serveur local des essais) : on l'utilise ;
 *  - en développement (`npm run dev`), Vite relaie `/ws` jusqu'au serveur
 *    local (port 3013) : même origine ;
 *  - sinon (le site publié avant que le Worker soit déployé) : pas de salon,
 *    l'accueil dit « bientôt ».
 */

import { CHEMIN_CANAL } from '@undertom/server/protocole';

export function adresseCanal(): string | null {
  const posee = (import.meta.env.VITE_CHANNEL_URL as string | undefined)?.trim();
  if (posee) {
    const u = posee.replace(/^http/, 'ws').replace(/\/+$/, '');
    return u.endsWith(CHEMIN_CANAL) ? u : `${u}${CHEMIN_CANAL}`;
  }
  if (import.meta.env.DEV) {
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${proto}//${window.location.host}${CHEMIN_CANAL}`;
  }
  return null;
}

/** Le lien d'invitation : la page du jeu, avec le code. */
export function lienInvitation(code: string): string {
  const u = new URL(window.location.href);
  u.search = '';
  u.hash = '';
  u.searchParams.set('salon', code);
  return u.toString();
}

/** Le code d'une invitation reçue (`?salon=KZQB`), s'il y en a un. */
export function codeInvite(): string | null {
  try {
    return new URLSearchParams(window.location.search).get('salon');
  } catch {
    return null;
  }
}

/** Retire `?salon=` de la barre d'adresse (une fois entré, ou en repartant). */
export function oublierInvitation(): void {
  try {
    const u = new URL(window.location.href);
    if (!u.searchParams.has('salon')) return;
    u.searchParams.delete('salon');
    window.history.replaceState(null, '', u.toString());
  } catch {
    // Rien.
  }
}
