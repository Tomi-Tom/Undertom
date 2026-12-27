/**
 * Les petites pièces partagées par les écrans du salon privé : lire la vue,
 * l'insigne du salon dans le coin, et le partage de l'invitation.
 */

import { useEffect, useState } from 'react';

import type { MessageClient, VueSalon } from '@undertom/server/protocole';

import { lienInvitation } from './adresse.js';
import type { Liaison } from './canal.js';

export type Envoyer = (m: MessageClient) => void;

export interface Lecture {
  nomDe: (id: string) => string;
  placeDe: (id: string) => number;
  estHote: boolean;
  nomHote: string;
}

export function lire(v: VueSalon): Lecture {
  const nomDe = (id: string) => v.membres.find((m) => m.id === id)?.nom ?? '';
  const placeDe = (id: string) => v.membres.find((m) => m.id === id)?.place ?? 0;
  return { nomDe, placeDe, estHote: v.hote === v.moi, nomHote: nomDe(v.hote) };
}

/** « Le patron (Alice) … » : la phrase d'attente des téléphones qui ne décident pas. */
export function attentePatron(v: VueSalon, quoi: string): string | null {
  if (v.hote === v.moi) return null;
  const nom = v.membres.find((m) => m.id === v.hote)?.nom;
  return nom ? `${nom}, le patron, ${quoi}` : `Le patron ${quoi}`;
}

/** « Zoé, Paul et 4 autres » : jamais une ligne coupée. */
export function liste(noms: readonly string[]): string {
  return noms.length <= 3 ? noms.join(', ') : `${noms.slice(0, 2).join(', ')} et ${noms.length - 2} autres`;
}

/** L'horloge du salon, à la seconde, pour les minuteurs. */
export function useSecondes(jusqua: number | null, decalage: number): number | null {
  const calc = () => (jusqua === null ? null : Math.max(0, Math.ceil((jusqua - (Date.now() + decalage)) / 1000)));
  const [s, setS] = useState(calc);
  useEffect(() => {
    setS(calc());
    if (jusqua === null) return;
    const id = window.setInterval(() => setS(calc()), 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jusqua, decalage]);
  return s;
}

/** Partager l'invitation : la feuille de partage du téléphone, sinon le presse-papiers. */
export async function partager(code: string): Promise<'partage' | 'copie' | 'rien'> {
  const url = lienInvitation(code);
  const texte = `Un salon privé t’attend au bar clandestin. Le code : ${code}.`;
  const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
  if (nav.share) {
    try {
      await nav.share({ title: 'Undertom — le salon privé', text: texte, url });
      return 'partage';
    } catch {
      // Refermé sans partager : on tente la copie.
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return 'copie';
  } catch {
    return 'rien';
  }
}

/** Le code en grosses lettres de laiton, détachées pour se lire à voix haute. */
export function CodeSalon({ code, petit = false }: { code: string; petit?: boolean }) {
  return (
    <span className={`code-salon${petit ? ' petit' : ''}`} aria-label={`Code du salon : ${code.split('').join(' ')}`}>
      {code.split('').map((c, i) => (
        <b key={i}>{c}</b>
      ))}
    </span>
  );
}

/** L'insigne du salon dans le coin : son code, l'état de la ligne, et le menu. */
export function PlaqueSalon({ vue, liaison, surMenu }: { vue: VueSalon; liaison: Liaison; surMenu: () => void }) {
  const etat = liaison === 'ouverte' ? 'ok' : 'coupe';
  return (
    <button type="button" className={`plaque-salon ${etat}`} onClick={surMenu} aria-label={`Salon ${vue.code}, ${etat === 'ok' ? 'en ligne' : 'reconnexion'} : ouvrir le menu`}>
      <i aria-hidden="true" />
      <span>Salon</span>
      <CodeSalon code={vue.code} petit />
      {etat !== 'ok' && <em>la ligne grésille…</em>}
    </button>
  );
}
