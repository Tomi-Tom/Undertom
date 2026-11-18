import { describe, expect, it } from 'vitest';
import {
  compositionSuggeree,
  compositionValide,
  infiltresMax,
  JOUEURS_MAX,
  JOUEURS_MIN,
  problemeComposition,
  verifierComposition,
} from './composition.js';
import { ErreurUndertom } from './erreurs.js';

describe('composition suggérée', () => {
  it('suit le tableau du README', () => {
    const attendu: Record<number, [number, number]> = {
      3: [1, 0], 4: [1, 0], 5: [1, 1], 6: [1, 1], 7: [2, 1], 8: [2, 1], 9: [2, 1],
      10: [3, 1], 11: [3, 1], 12: [3, 1], 13: [3, 2], 14: [3, 2], 15: [3, 2],
      16: [4, 2], 17: [4, 2], 18: [4, 2], 19: [5, 2], 20: [5, 2],
    };
    for (let n = JOUEURS_MIN; n <= JOUEURS_MAX; n++) {
      const c = compositionSuggeree(n);
      expect([c.taupes, c.ardoises], `${n} joueurs`).toEqual(attendu[n]);
    }
  });

  it('respecte toujours la règle dure', () => {
    for (let n = JOUEURS_MIN; n <= JOUEURS_MAX; n++) {
      const c = compositionSuggeree(n);
      const civils = n - c.taupes - c.ardoises;
      expect(civils).toBeGreaterThan(c.taupes + c.ardoises);
      expect(civils).toBeGreaterThanOrEqual(2);
      expect(c.taupes).toBeGreaterThanOrEqual(1);
      expect(compositionValide(n, c)).toBe(true);
    }
  });

  it('ne force jamais d’Ardoise à 3 ni à 4 joueurs', () => {
    expect(compositionSuggeree(3).ardoises).toBe(0);
    expect(compositionSuggeree(4).ardoises).toBe(0);
  });

  it('ne baisse jamais quand on ajoute un joueur', () => {
    for (let n = JOUEURS_MIN; n < JOUEURS_MAX; n++) {
      const a = compositionSuggeree(n);
      const b = compositionSuggeree(n + 1);
      expect(b.taupes).toBeGreaterThanOrEqual(a.taupes);
      expect(b.ardoises).toBeGreaterThanOrEqual(a.ardoises);
    }
  });

  it('refuse un nombre de joueurs hors limites', () => {
    expect(() => compositionSuggeree(2)).toThrow(ErreurUndertom);
    expect(() => compositionSuggeree(21)).toThrow(ErreurUndertom);
    expect(() => compositionSuggeree(4.5)).toThrow(ErreurUndertom);
  });
});

describe('composition modifiable', () => {
  it('accepte exactement les compositions de la règle dure (balayage complet)', () => {
    for (let n = JOUEURS_MIN; n <= JOUEURS_MAX; n++) {
      for (let t = 0; t <= n; t++) {
        for (let a = 0; a <= n - t; a++) {
          const civils = n - t - a;
          const attendu = t + a >= 1 && civils >= 2 && civils > t + a;
          expect(compositionValide(n, { taupes: t, ardoises: a }), `${n} : ${t}T ${a}A`).toBe(attendu);
        }
      }
      expect(infiltresMax(n)).toBe(Math.max(...Array.from({ length: n }, (_, i) => i).filter((i) => n - i > i && n - i >= 2)));
    }
  });

  it('à 3 joueurs : 1 taupe ou 1 ardoise, jamais 2 infiltrés', () => {
    expect(compositionValide(3, { taupes: 1, ardoises: 0 })).toBe(true);
    expect(compositionValide(3, { taupes: 0, ardoises: 1 })).toBe(true);
    expect(compositionValide(3, { taupes: 1, ardoises: 1 })).toBe(false);
    expect(compositionValide(3, { taupes: 2, ardoises: 0 })).toBe(false);
  });

  it('à 4 joueurs : un seul infiltré (2 contre 2 ne passe pas)', () => {
    expect(compositionValide(4, { taupes: 1, ardoises: 0 })).toBe(true);
    expect(compositionValide(4, { taupes: 1, ardoises: 1 })).toBe(false);
  });

  it('à 20 joueurs : jusqu’à 9 infiltrés', () => {
    expect(compositionValide(20, { taupes: 7, ardoises: 2 })).toBe(true);
    expect(compositionValide(20, { taupes: 8, ardoises: 2 })).toBe(false);
  });

  it('dit pourquoi elle refuse', () => {
    expect(problemeComposition(5, { taupes: 0, ardoises: 0 })).toMatch(/au moins une/);
    expect(problemeComposition(5, { taupes: 2, ardoises: 1 })).toMatch(/plus de civils/);
    expect(problemeComposition(5, { taupes: -1, ardoises: 1 })).toMatch(/entiers/);
    expect(problemeComposition(5, { taupes: 1.5, ardoises: 0 })).toMatch(/entiers/);
    expect(problemeComposition(2, { taupes: 1, ardoises: 0 })).toMatch(/entre 3 et 20/);
    expect(() => verifierComposition(5, { taupes: 3, ardoises: 0 })).toThrow(/plus de civils/);
  });
});
