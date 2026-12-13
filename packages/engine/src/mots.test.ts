import { describe, expect, it } from 'vitest';
import {
  ANCIENNE_CARTE,
  CATEGORIES,
  estIdCategorie,
  estTheme,
  FAMILLES,
  IDS_CATEGORIES,
  IDS_GENERALES,
  IDS_THEMES,
  idPaire,
  LIENS,
  liensDisponibles,
  PAIRES_LIENS,
  PAIRES,
  paireParId,
  pairesDisponibles,
  RAYONS,
  rayonDuTheme,
  THEMES,
} from './mots.js';
import { formeCanonique, memeMot } from './normalisation.js';

describe('réserve de mots', () => {
  it('au moins 1 500 paires générales, dans au moins 40 catégories', () => {
    expect(PAIRES.filter((p) => !estTheme(p.categorie)).length).toBeGreaterThanOrEqual(1500);
    expect(IDS_GENERALES.length).toBeGreaterThanOrEqual(40);
  });

  it('chaque catégorie générale est assez fournie (≥ 25 paires, trois difficultés)', () => {
    for (const c of IDS_GENERALES) {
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
    expect(FAMILLES.flatMap((f) => f.categories)).toEqual([...IDS_GENERALES]);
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

  it('les identifiants de catégorie sont uniques, en kebab-case, générales puis thèmes', () => {
    expect(new Set(IDS_CATEGORIES).size).toBe(IDS_CATEGORIES.length);
    expect(IDS_CATEGORIES).toEqual([...IDS_GENERALES, ...IDS_THEMES]);
    for (const id of IDS_CATEGORIES) expect(id, id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('les paires du brief sont là', () => {
    for (const [a, b] of [['Café', 'Thé'], ['Piscine', 'Plage'], ['Guitare', 'Violon'], ['Boulanger', 'Pâtissier']] as const) {
      expect(paireParId(idPaire(a, b)), `${a}/${b}`).toBeDefined();
    }
  });
});

describe('la bibliothèque de thèmes', () => {
  it('des rayons fournis : au moins 7 rayons, 90 thèmes et 2 000 paires', () => {
    expect(RAYONS.length).toBeGreaterThanOrEqual(7);
    expect(THEMES.length).toBeGreaterThanOrEqual(90);
    expect(PAIRES.filter((p) => estTheme(p.categorie)).length).toBeGreaterThanOrEqual(2000);
  });

  it('chaque rayon a au moins quatre thèmes, et des identifiants uniques', () => {
    expect(new Set(RAYONS.map((r) => r.id)).size).toBe(RAYONS.length);
    for (const r of RAYONS) expect(r.themes.length, r.nom).toBeGreaterThanOrEqual(4);
  });

  it('chaque thème est assez fourni (≥ 20 paires, au moins deux difficultés)', () => {
    for (const t of THEMES) {
      expect(t.paires.length, t.nom).toBeGreaterThanOrEqual(20);
      expect(new Set(t.paires.map((p) => p[2])).size, t.nom).toBeGreaterThanOrEqual(2);
    }
  });

  it('les noms de thèmes sont uniques et propres', () => {
    const noms = THEMES.map((t) => t.nom);
    expect(new Set(noms).size).toBe(noms.length);
    for (const n of noms) {
      expect(n.trim(), n).toBe(n);
      expect(n.length, n).toBeLessThanOrEqual(40);
      expect(n, n).not.toMatch(/\s{2}|'/);
    }
  });

  it('un thème se retrouve dans son rayon, une catégorie générale n’en a pas', () => {
    for (const r of RAYONS) for (const t of r.themes) expect(rayonDuTheme(t.id)).toBe(r);
    expect(rayonDuTheme('cuisine')).toBeUndefined();
    expect(estTheme('cuisine')).toBe(false);
  });

  it('un thème se joue seul', () => {
    for (const t of THEMES) expect(pairesDisponibles([t.id]).length, t.nom).toBe(t.paires.length);
  });
});

describe('les liens entre thèmes', () => {
  it('chaque lien relie deux catégories existantes et différentes, dont au moins un thème', () => {
    for (const l of LIENS) {
      const [a, b] = l.entre;
      expect(estIdCategorie(a), a).toBe(true);
      expect(estIdCategorie(b), b).toBe(true);
      expect(a, `${a} / ${b}`).not.toBe(b);
      expect(estTheme(a) || estTheme(b), `${a} / ${b}`).toBe(true);
      expect(l.paires.length, `${a} / ${b}`).toBeGreaterThan(0);
    }
  });

  it('un même couple de catégories n’a qu’un lien', () => {
    const cles = LIENS.map((l) => [...l.entre].sort().join('+'));
    expect(new Set(cles).size).toBe(cles.length);
  });

  it('une paire-pont ne sort que si ses deux catégories sont cochées', () => {
    for (const p of PAIRES_LIENS.slice(0, 200)) {
      const [a, b] = p.lien!;
      expect(pairesDisponibles([a, b]).some((q) => q.id === p.id)).toBe(true);
      expect(pairesDisponibles([a]).some((q) => q.id === p.id)).toBe(false);
      expect(pairesDisponibles([b]).some((q) => q.id === p.id)).toBe(false);
      expect(liensDisponibles([a, b]).some((q) => q.id === p.id)).toBe(true);
      expect(paireParId(p.id)).toBe(p);
    }
  });

  it('un thème joué seul ne reçoit aucune paire-pont', () => {
    for (const t of THEMES) expect(liensDisponibles([t.id]), t.nom).toEqual([]);
  });
});
