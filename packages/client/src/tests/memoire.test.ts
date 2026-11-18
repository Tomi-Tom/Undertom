import { afterEach, describe, expect, it, vi } from 'vitest';

import { nouvellePartie } from '@undertom/engine';

import { ecrireMembres, ecrireSauvegarde, lireMembres, lireSauvegarde } from '../lib/memoire.js';
import { allure, INSIGNES } from '../composants/Insignes.js';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('la mémoire du navigateur', () => {
  it('garde les noms du registre', () => {
    ecrireMembres(['Tom', 'Léa']);
    expect(lireMembres()).toEqual(['Tom', 'Léa']);
  });

  it('survit à un stockage interdit ou abîmé', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('interdit');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('plein');
    });
    expect(lireMembres()).toEqual([]);
    expect(() => ecrireMembres(['Tom'])).not.toThrow();
    expect(lireSauvegarde()).toBeNull();
  });

  it('refuse une sauvegarde incohérente', () => {
    localStorage.setItem('undertom.partie', '{"partie":{"version":1,"phase":"vote"}}');
    expect(lireSauvegarde()).toBeNull();
    localStorage.setItem('undertom.membres', 'pas du json');
    expect(lireMembres()).toEqual([]);
  });

  it('range et relit une partie, hasard compris', () => {
    const p = nouvellePartie({ graine: 7, noms: ['A', 'B', 'C'] });
    ecrireSauvegarde({ partie: p, parole: null });
    expect(lireSauvegarde()?.partie).toEqual(p);
  });
});

describe('les membres', () => {
  it('vingt places, vingt insignes différents', () => {
    const ins = Array.from({ length: 20 }, (_, i) => allure(i).insigne);
    expect(new Set(ins).size).toBe(20);
    expect(INSIGNES).toHaveLength(20);
  });
});
