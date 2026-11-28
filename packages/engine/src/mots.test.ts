import { describe, expect, it } from 'vitest';
import {
  ANCIENNE_CARTE,
  CATEGORIES,
  estIdCategorie,
  FAMILLES,
  IDS_CATEGORIES,
  idPaire,
  PAIRES,
  paireParId,
  pairesDisponibles,
} from './mots.js';
import { formeCanonique, memeMot } from './normalisation.js';

describe('réserve de mots', () => {
  it('au moins 1 500 paires, dans au moins 40 catégories', () => {
    expect(PAIRES.length).toBeGreaterThanOrEqual(1500);
    expect(IDS_CATEGORIES.length).toBeGreaterThanOrEqual(40);
  });

  it('chaque catégorie est assez fournie (≥ 25 paires, trois difficultés)', () => {
    for (const c of IDS_CATEGORIES) {
      const liste = PAIRES.filter((p) => p.categorie === c);
      expect(liste.length, c).toBeGreaterThanOrEqual(25);
      expect(new Set(liste.map((p) => p.difficulte)).size, c).toBe(3);
    }
  });

  it('chaque difficulté a de quoi tenir une soirée (≥ 200 paires)', () => {
    for (const d of [1, 2, 3] as const) {
      expect(PAIRES.filter((p) => p.difficulte === d).length).toBeGreaterThanOrEqual(200);
    }
  });

  it('les familles rangent chaque catégorie une fois et une seule, dans l’ordre d’affichage', () => {
    expect(FAMILLES.flatMap((f) => f.categories)).toEqual([...IDS_CATEGORIES]);
    expect(new Set(FAMILLES.map((f) => f.id)).size).toBe(FAMILLES.length);
  });

  it('les catégories d’avant la carte existent toujours (sauvegardes et salons restent valables)', () => {
    expect(ANCIENNE_CARTE).toHaveLength(14);
    for (const id of ANCIENNE_CARTE) expect(estIdCategorie(id), id).toBe(true);
  });

  it('les catégories affichées couvrent exactement les identifiants', () => {
    expect(CATEGORIES.map((c) => c.id)).toEqual([...IDS_CATEGORIES]);
  });

  it('aucune paire en double, même dans l’autre sens ou à l’accent près', () => {
    const vues = new Map<string, string>();
    for (const p of PAIRES) {
      const cle = [formeCanonique(p.mots[0]), formeCanonique(p.mots[1])].sort().join('+');
      expect(vues.has(cle), `${p.mots.join(' / ')} déjà en ${vues.get(cle)}`).toBe(false);
      vues.set(cle, p.categorie);
    }
  });

  it('les identifiants sont uniques et retrouvables', () => {
    expect(new Set(PAIRES.map((p) => p.id)).size).toBe(PAIRES.length);
    for (const p of PAIRES) expect(paireParId(p.id)).toBe(p);
    expect(idPaire('Thé', 'Café')).toBe(idPaire('café', 'thé'));
  });

  it('aucune paire de deux mots identiques après normalisation', () => {
    for (const p of PAIRES) {
      expect(memeMot(p.mots[0], p.mots[1]), p.mots.join(' / ')).toBe(false);
      expect(formeCanonique(p.mots[0])).not.toBe(formeCanonique(p.mots[1]));
    }
  });

  it('les mots sont propres : non vides, sans espace de bord, majuscule initiale', () => {
    for (const p of PAIRES) {
      for (const mot of p.mots) {
        expect(mot.trim()).toBe(mot);
        expect(mot.length).toBeGreaterThan(1);
        expect(mot.length).toBeLessThanOrEqual(24);
        expect(mot).not.toMatch(/\s{2}|'/); // apostrophe typographique seulement
        expect(mot[0], mot).toBe((mot[0] as string).toLocaleUpperCase('fr'));
      }
    }
  });

  it('l’Ardoise reconnaît chaque mot de la réserve tapé sans accents, en capitales, avec article', () => {
    const sansAccents = (m: string) => m.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (const p of PAIRES) {
      for (const mot of p.mots) {
        expect(memeMot(sansAccents(mot).toUpperCase(), mot), mot).toBe(true);
        expect(memeMot(`le ${mot}`, mot), mot).toBe(true);
        expect(memeMot(mot.replace(/[-’ ]/g, ''), mot), mot).toBe(true);
        // …et ne confond jamais les deux mots de la paire.
        const autre = p.mots[0] === mot ? p.mots[1] : p.mots[0];
        expect(memeMot(`les ${autre}`, mot), `${mot} / ${autre}`).toBe(false);
      }
    }
  });

  it('les difficultés sont 1, 2 ou 3', () => {
    for (const p of PAIRES) expect([1, 2, 3]).toContain(p.difficulte);
  });

  it('pairesDisponibles filtre par catégorie et difficulté', () => {
    const l = pairesDisponibles(['animaux'], [3]);
    expect(l.length).toBeGreaterThan(0);
    expect(l.every((p) => p.categorie === 'animaux' && p.difficulte === 3)).toBe(true);
    expect(pairesDisponibles([], [1, 2, 3])).toEqual([]);
  });

  it('les paires du brief sont là', () => {
    for (const [a, b] of [['Café', 'Thé'], ['Piscine', 'Plage'], ['Guitare', 'Violon'], ['Boulanger', 'Pâtissier']] as const) {
      expect(paireParId(idPaire(a, b)), `${a}/${b}`).toBeDefined();
    }
  });
});
