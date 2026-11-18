import { describe, expect, it } from 'vitest';

import { VERDICTS, perforer } from '../composants/Revocation.js';

describe('la révocation au poinçon', () => {
  it('perce un verdict par rôle, accents compris', () => {
    expect(VERDICTS).toEqual({ taupe: 'RÉVOQUÉE', civil: 'À TORT', ardoise: 'SANS MOT', infiltre: 'RÉVOQUÉE' });
    for (const mot of Object.values(VERDICTS)) {
      const { trous, colonnes } = perforer(mot);
      expect(trous.length).toBeGreaterThan(40);
      expect(colonnes).toBeGreaterThan(20);
      // Pas deux trous au même endroit, et percés de gauche à droite.
      expect(new Set(trous.map((t) => `${t.x},${t.y}`)).size).toBe(trous.length);
      expect(trous.every((t, i) => i === 0 || t.x >= (trous[i - 1]?.x ?? 0))).toBe(true);
    }
    // Les accents montent au-dessus de la ligne.
    expect(perforer('É').trous.some((t) => t.y < 0)).toBe(true);
  });
});
