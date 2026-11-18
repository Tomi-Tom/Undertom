import { describe, expect, it } from 'vitest';

import { NOMS_SONS, SYNTHESES, brancherFichier, jouer, journalSons } from '../lib/sons.js';

describe('le module des sons', () => {
  it('a une synthèse pour chaque événement du jeu', () => {
    expect(NOMS_SONS).toEqual(
      expect.arrayContaining(['troisCoups', 'judasCoulisse', 'judasClac', 'poincon', 'grincement', 'porteClaque', 'retournement', 'cuivresTaupe', 'notesCivil', 'souffleArdoise', 'victoire', 'tromboneRate', 'jeton', 'ticTac', 'sonnette']),
    );
    for (const n of NOMS_SONS) expect(typeof SYNTHESES[n]).toBe('function');
  });

  it('reste muet et ne jette pas tant qu’aucun geste n’a ouvert le son', () => {
    for (const n of NOMS_SONS) expect(() => jouer(n)).not.toThrow();
    expect(journalSons.at(-1)).toBe('sonnette');
  });

  it('accepte qu’on branche un vrai fichier sans toucher aux écrans', () => {
    expect(() => brancherFichier('porteClaque', '/sons/porte.opus')).not.toThrow();
    expect(() => jouer('porteClaque')).not.toThrow();
  });
});
