/**
 * La carte révoquée au poinçon de laiton — le geste d'Undertom.
 *
 * Pas de tampon encreur (c'est celui de Belotom) : ici la carte de membre est
 * **percée**, comme on poinçonnait les cartes au contrôle. D'un coup de pince,
 * le coin est coupé net ; puis les perforations courent sur le bas de la
 * carte et forment le verdict, en lettres de trous : RÉVOQUÉE pour la taupe,
 * À TORT pour un civil, SANS MOT pour l'Ardoise.
 */

import type { CSSProperties } from 'react';

import type { RoleAnnonce } from '@undertom/engine';

/** Une police de 5 × 7 trous. Chaque ligne, cinq colonnes, 1 = un trou. */
const LETTRES: Record<string, readonly string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

/** Les accents : deux trous en biais au-dessus de la lettre. */
const ACCENTS: Record<string, { base: string; trous: [number, number][] }> = {
  É: { base: 'E', trous: [[3, -2], [2, -1]] },
  À: { base: 'A', trous: [[1, -2], [2, -1]] },
};

export const VERDICTS: Record<RoleAnnonce, string> = {
  taupe: 'RÉVOQUÉE',
  civil: 'À TORT',
  ardoise: 'SANS MOT',
  infiltre: 'RÉVOQUÉE',
};

export interface Trou {
  x: number;
  y: number;
  /** Ordre de percement, de gauche à droite. */
  n: number;
}

/** Les trous d'un mot, en unités de grille (colonne, ligne de -2 à 6). */
export function perforer(mot: string): { trous: Trou[]; colonnes: number } {
  const trous: Trou[] = [];
  let x = 0;
  for (const car of mot) {
    const accent = ACCENTS[car];
    const base = accent ? accent.base : car;
    const motif = LETTRES[base] ?? LETTRES[' '];
    if (!motif) continue;
    const largeur = (motif[0] ?? '').length;
    for (let c = 0; c < largeur; c++) {
      for (let l = 0; l < 7; l++) {
        if (motif[l]?.[c] === '1') trous.push({ x: x + c, y: l, n: 0 });
      }
    }
    for (const [c, l] of accent?.trous ?? []) trous.push({ x: x + c, y: l, n: 0 });
    x += largeur + 1;
  }
  const colonnes = Math.max(1, x - 1);
  trous.sort((a, b) => a.x - b.x || a.y - b.y);
  trous.forEach((t, i) => {
    t.n = i;
  });
  return { trous, colonnes };
}

export interface RevocationProps {
  role: RoleAnnonce;
  /** `coin` : le coin vient d'être coupé ; `perfore` : les trous sont percés. */
  etape: 'rien' | 'coin' | 'perfore';
  /** Durée de la course du poinçon sur les lettres, en ms (0 : tout d'un coup). */
  course: number;
}

export function Revocation({ role, etape, course }: RevocationProps) {
  const mot = VERDICTS[role];
  const { trous, colonnes } = perforer(mot);
  const total = trous.length;
  return (
    <div className={`revocation etape-${etape}`} aria-hidden={etape === 'rien' ? 'true' : undefined}>
      <div className="coin-tombe" />
      <div className="poincon-outil" />
      {etape === 'perfore' && (
        <svg
          className="perfo"
          viewBox={`-1 -3 ${colonnes + 2} 11`}
          role="img"
          aria-label={`Carte révoquée : ${mot.toLowerCase()}`}
        >
          {trous.map((t) => (
            <circle
              key={`${t.x}-${t.y}`}
              cx={t.x + 0.5}
              cy={t.y + 0.5}
              r={0.36}
              style={{ animationDelay: `${course > 0 ? Math.round((t.n / total) * course) : 0}ms` } as CSSProperties}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
