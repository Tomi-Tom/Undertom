/**
 * La fin de manche : la carte de la maison, un menu art déco encadré de
 * laiton, posé sur le comptoir éteint. L'issue, les deux mots enfin dits,
 * toutes les cartes retournées, puis l'addition : nom, rôle, pointillés,
 * gain, total de la soirée qui défile.
 *
 * C'est l'écran de fin de la collection (`EcranFin`, sans son bip fabriqué) : ses trois actions
 * dans leur ordre (rejouer, l'arcade, partager), puis les nôtres.
 */

import { EcranFin } from '../composants/EcranFin.js';
import { useEffect, useRef, type RefObject } from 'react';

import { revelation, type Partie, type Role } from '@undertom/engine';

import { ArriereBar } from '../composants/Decor.js';
import { Carte, Jeton, ROLES } from '../composants/Insignes.js';
import { ARCADE_ID } from '../lib/identite.js';
import { rythme, useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';

export interface FinProps {
  partie: Partie;
  instant: boolean;
  /** Absent en ligne pour qui n'est pas le patron : la suite ne se décide pas ici. */
  surMancheSuivante?: (() => void) | undefined;
  surRegistre: () => void;
  /** En ligne : les actions de ce téléphone, à la place de « Changer les membres ». */
  actions?: { libelle: string; surClic: () => void }[];
  /** En ligne : une ligne pour qui attend le patron. */
  attente?: string | null;
}

export const TITRES = {
  civils: 'Les civils gardent la maison',
  infiltres: 'Les intrus tiennent le bar',
  ardoise: 'Entrée au culot',
} as const;

/** Les totaux (`.total`, `data-de` → `data-a`) défilent de l'ancien au nouveau. */
export function useTotaux(liste: RefObject<HTMLElement | null>, fige: boolean): void {
  useEffect(() => {
    if (fige || rythme.instantane) return;
    const tot = [...(liste.current?.querySelectorAll<HTMLElement>('.total') ?? [])];
    for (const t of tot) t.textContent = t.dataset.de ?? '';
    const t0 = performance.now();
    let id = 0;
    const pas = (t: number) => {
      const e = Math.min(1, (t - t0 - 500) / 900);
      for (const el of tot) {
        const de = Number(el.dataset.de);
        const a = Number(el.dataset.a);
        el.textContent = String(Math.round(de + (a - de) * Math.max(0, e)));
      }
      if (e < 1) id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(id);
  }, [liste, fige]);
}

/** L'issue de la manche, en une phrase, avec le barème de la table. */
export function phraseIssue(partie: Partie): string {
  const r = revelation(partie);
  const b = partie.reglages.bareme;
  const gagnant = r.joueurs.find((j) => j.gagnant);
  return r.camp === 'civils'
    ? `Plus un seul intrus dans la salle. Chaque civil marque ${b.civil} points.`
    : r.camp === 'infiltres'
      ? `Il ne reste qu’un civil au comptoir. Taupe : ${b.taupe} points, Ardoise : ${b.ardoise}.`
      : `${gagnant?.nom ?? 'L’Ardoise'} a trouvé le mot sans l’avoir jamais lu. ${b.ardoise} points pour l’Ardoise.`;
}

export function Fin({ partie, instant, surMancheSuivante, surRegistre, actions, attente = null }: FinProps) {
  const { mode, W, reduit } = useScene();
  const pay = mode === 'pay';
  const r = revelation(partie);
  const m = partie.manche;
  const liste = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (instant) return;
    const id = window.setTimeout(() => jouer(r.camp === 'civils' ? 'victoireCivils' : 'victoireInfiltres'), 450);
    return () => window.clearTimeout(id);
  }, [instant]);

  useTotaux(liste, instant || reduit);

  if (!m) return null;

  const taupes = r.joueurs.filter((j) => j.role === 'taupe').length;
  const issue = phraseIssue(partie);
  const tete = [...r.joueurs].sort((a, c) => c.pointsTotal - a.pointsTotal)[0];
  const lignes = [
    issue,
    `${r.joueurs.filter((j) => j.elimine).length} raccompagné${r.joueurs.filter((j) => j.elimine).length > 1 ? 's' : ''} à la porte en ${m.tour} tour${m.tour > 1 ? 's' : ''}.`,
    tete && tete.pointsTotal > 0 ? `En tête de la soirée : ${tete.nom}, ${tete.pointsTotal} points.` : 'La soirée ne fait que commencer.',
  ];
  const n = r.joueurs.length;
  const wCarte = n <= 4 ? 150 : n <= 8 ? 128 : n <= 12 ? 92 : 62;
  const classement = r.joueurs
    .map((j, i) => ({ j, i }))
    .sort((a, c) => c.j.pointsTotal - a.j.pointsTotal || a.i - c.i);

  return (
    <section className="vue v-fin" aria-label="Fin de manche">
      <div className="arriere-bar eteinte" aria-hidden="true">
        <ArriereBar W={W} H={pay ? 700 : 520} graine={21} />
      </div>
      <div className="comptoir" aria-hidden="true">
        <div className="rampe" />
      </div>
      <div className={`menu${n > 12 ? ' serre' : ''}`}>
        <svg className="fronton" viewBox="0 0 260 60" aria-hidden="true">
          <path d="M130 2 L160 30 L130 58 L100 30 Z" fill="none" stroke="#c9a24a" strokeWidth="2" />
          <path d="M130 14 L146 30 L130 46 L114 30 Z" fill="#c9a24a" />
          <path d="M0 30 H92 M168 30 H260 M20 24 H92 M168 24 H240 M20 36 H92 M168 36 H240" stroke="#c9a24a" strokeWidth="1.5" />
        </svg>
        <EcranFin
          id={ARCADE_ID}
          className="carte-maison"
          verdict={TITRES[r.camp]}
          chiffre={`Manche ${m.numero}`}
          lignes={lignes}
          couleur="gagne"
          surRejouer={surMancheSuivante}
          actions={actions ?? [{ libelle: 'Changer les membres', surClic: surRegistre }]}
        >
          {attente && <p className="attente-patron">{attente}</p>}
          <div className="mots-fin">
            <div>
              <span>LE MOT DES CIVILS</span>
              <b>{r.motCivils}</b>
            </div>
            <div className="t">
              <span>{taupes > 1 ? 'LE MOT DES TAUPES' : 'LE MOT DE LA TAUPE'}</span>
              <b>{r.motTaupes}</b>
            </div>
          </div>
          {pay && (
            <div className="cartes-fin" aria-label="Toutes les cartes retournées">
              {r.joueurs.map((j, i) => (
                <Carte key={j.id} place={i} nom={j.nom} w={wCarte} role={j.role} retournee dehors={false} className={j.elimine ? 'raccompagnee' : ''} libelle={`${j.nom} : ${ROLES[j.role].nom}`} />
              ))}
            </div>
          )}
          <ul className="addition" ref={liste} aria-label="L'addition">
            {classement.map(({ j, i }) => (
              <li key={j.id} className={j.gagnant ? 'gagnant' : ''}>
                <Jeton place={i} />
                <span className="n">{j.nom}</span>
                <span className={`role ${j.role satisfies Role}`}>{ROLES[j.role].nom}</span>
                <span className="pts-points" />
                <span className={`gain${j.pointsManche ? '' : ' zero'}`}>{j.pointsManche ? `+${j.pointsManche}` : '0'}</span>
                <span className="total" data-de={j.pointsTotal - j.pointsManche} data-a={j.pointsTotal}>
                  {j.pointsTotal}
                </span>
              </li>
            ))}
          </ul>
        </EcranFin>
      </div>
    </section>
  );
}
