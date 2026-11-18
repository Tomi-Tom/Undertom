import { describe, expect, it } from 'vitest';
import {
  choixPossibles,
  continuer,
  departagerAuSort,
  deposerBulletin,
  derniereElimination,
  designer,
  ouvrirVote,
  votantsRestants,
} from './partie.js';
import { enParole, idsDeRole, sansProbleme } from './outils-test.js';
import type { Partie } from './types.js';

/** Fait voter chaque votant restant selon `choix(votant)`. */
function voterTous(p: Partie, choix: (votant: string) => string): Partie {
  let q = p;
  for (const v of votantsRestants(q)) {
    q = deposerBulletin(q, v, choix(v));
    sansProbleme(q);
  }
  return q;
}

describe('vote à main levée', () => {
  it('la table désigne : élimination et rôle révélé', () => {
    let p = enParole(5, { taupes: 1, ardoises: 0 });
    p = ouvrirVote(p);
    expect(p.phase).toBe('vote');
    expect(p.manche!.vote!.mode).toBe('main-levee');
    const taupe = idsDeRole(p, 'taupe')[0]!;
    p = designer(p, taupe);
    expect(p.phase).toBe('elimination');
    expect(derniereElimination(p)).toEqual({ joueur: taupe, role: 'taupe', tour: 1, par: 'main-levee' });
    expect(p.manche!.journal.at(-1)).toEqual({ type: 'elimination', joueur: taupe, role: 'taupe', par: 'main-levee' });
    sansProbleme(p);
  });

  it('on ne désigne ni un inconnu ni un éliminé', () => {
    let p = enParole(6);
    const civil = idsDeRole(p, 'civil')[0]!;
    p = continuer(designer(ouvrirVote(p), civil));
    expect(p.phase).toBe('parole');
    const q = ouvrirVote(p);
    expect(() => designer(q, civil)).toThrow(/déjà éliminé/);
    expect(() => designer(q, 'j99')).toThrow(/inconnu/);
  });

  it('la table hésite : tirage au sort entre ex-aequo désignés', () => {
    const designes = new Set<string>();
    for (let g = 0; g < 60; g++) {
      let p = ouvrirVote(enParole(6, undefined, { graine: g }));
      p = departagerAuSort(p, ['j1', 'j2', 'j2']);
      const e = derniereElimination(p)!;
      expect(['j1', 'j2']).toContain(e.joueur);
      expect(e.par).toBe('tirage');
      expect(p.manche!.journal.find((x) => x.type === 'tirage')).toMatchObject({ parmi: ['j1', 'j2'] });
      designes.add(e.joueur);
    }
    expect(designes.size).toBe(2);
    const p = ouvrirVote(enParole(6));
    expect(() => departagerAuSort(p, ['j1'])).toThrow(/deux/);
  });

  it('pas de bulletin en main levée, pas de désignation en secret', () => {
    const p = enParole(5);
    expect(() => deposerBulletin(ouvrirVote(p, 'main-levee'), 'j1', 'j2')).toThrow(/main levée/);
    expect(() => designer(ouvrirVote(p, 'secret'), 'j2')).toThrow(/secret/);
    expect(() => designer(p, 'j2')).toThrow(); // pas encore au vote
  });
});

describe('vote secret', () => {
  it('suit le mode des réglages, et les votants sont les survivants dans l’ordre de parole', () => {
    let p = enParole(5, undefined, { modeVote: 'secret' });
    p = ouvrirVote(p);
    expect(p.manche!.vote!.mode).toBe('secret');
    expect(votantsRestants(p)).toEqual(p.manche!.ordre);
    expect(choixPossibles(p, 'j1')).not.toContain('j1');
    expect(choixPossibles(p, 'j1')).toHaveLength(4);
  });

  it('une majorité claire élimine', () => {
    let p = ouvrirVote(enParole(5), 'secret');
    p = voterTous(p, (v) => (v === 'j3' ? 'j1' : 'j3'));
    expect(p.phase).toBe('elimination');
    expect(derniereElimination(p)).toMatchObject({ joueur: 'j3', par: 'secret' });
    expect(p.manche!.vote!.decomptes).toEqual([
      { tourDeVote: 1, voix: expect.objectContaining({ j3: 4, j1: 1 }), enTete: ['j3'] },
    ]);
  });

  it('une majorité relative suffit (pas besoin de la moitié)', () => {
    let p = ouvrirVote(enParole(7, { taupes: 2, ardoises: 1 }), 'secret');
    const cibles: Record<string, string> = { j1: 'j2', j2: 'j1', j3: 'j1', j4: 'j5', j5: 'j6', j6: 'j7', j7: 'j3' };
    p = voterTous(p, (v) => cibles[v]!);
    expect(derniereElimination(p)!.joueur).toBe('j1');
  });

  it('égalité : revote entre les ex-aequo, qui tranche', () => {
    let p = ouvrirVote(enParole(4), 'secret');
    // j1 et j2 à 2 voix chacun.
    const tour1: Record<string, string> = { j1: 'j2', j2: 'j1', j3: 'j1', j4: 'j2' };
    p = voterTous(p, (v) => tour1[v]!);
    expect(p.phase).toBe('vote');
    const v = p.manche!.vote!;
    expect(v.tourDeVote).toBe(2);
    expect([...v.candidats].sort()).toEqual(['j1', 'j2']);
    expect(v.bulletins).toEqual({});
    expect(votantsRestants(p)).toHaveLength(4); // tout le monde revote
    expect(p.manche!.journal.at(-1)).toEqual({ type: 'egalite', exAequo: expect.any(Array), suite: 'revote' });
    expect(choixPossibles(p, 'j1')).toEqual(['j2']);
    expect(() => deposerBulletin(p, 'j3', 'j4')).toThrow(/ne peut pas être désigné/);
    p = voterTous(p, (votant) => (votant === 'j2' ? 'j1' : 'j2'));
    expect(p.phase).toBe('elimination');
    expect(derniereElimination(p)).toMatchObject({ joueur: 'j2', par: 'secret' });
    expect(p.manche!.vote!.decomptes).toHaveLength(2);
  });

  it('égalité au revote : tirage au sort entre les ex-aequo', () => {
    const tires = new Set<string>();
    for (let g = 0; g < 40; g++) {
      let p = ouvrirVote(enParole(4, undefined, { graine: g }), 'secret');
      const t1: Record<string, string> = { j1: 'j2', j2: 'j1', j3: 'j1', j4: 'j2' };
      p = voterTous(p, (v) => t1[v]!);
      p = voterTous(p, (v) => ({ j1: 'j2', j2: 'j1', j3: 'j1', j4: 'j2' })[v]!);
      expect(p.phase).toBe('elimination');
      const e = derniereElimination(p)!;
      expect(e.par).toBe('tirage');
      expect(['j1', 'j2']).toContain(e.joueur);
      const types = p.manche!.journal.map((x) => x.type);
      expect(types.slice(-4)).toEqual(['egalite', 'egalite', 'tirage', 'elimination']);
      tires.add(e.joueur);
    }
    expect(tires.size).toBe(2);
  });

  it('égalité à trois ou plus, puis revote qui en départage deux', () => {
    let p = ouvrirVote(enParole(6, { taupes: 1, ardoises: 1 }), 'secret');
    // j1, j2, j3 à 2 voix ; j4, j5, j6 à 0.
    const t1: Record<string, string> = { j1: 'j2', j2: 'j3', j3: 'j1', j4: 'j1', j5: 'j2', j6: 'j3' };
    p = voterTous(p, (v) => t1[v]!);
    expect([...p.manche!.vote!.candidats].sort()).toEqual(['j1', 'j2', 'j3']);
    const t2: Record<string, string> = { j1: 'j3', j2: 'j3', j3: 'j1', j4: 'j3', j5: 'j1', j6: 'j2' };
    p = voterTous(p, (v) => t2[v]!);
    expect(derniereElimination(p)).toMatchObject({ joueur: 'j3', par: 'secret' });
  });

  it('égalité parfaite à 3 survivants (une voix chacun) : revote puis tirage', () => {
    let p = ouvrirVote(enParole(3), 'secret');
    p = voterTous(p, (v) => ({ j1: 'j2', j2: 'j3', j3: 'j1' })[v]!);
    expect(p.manche!.vote!.tourDeVote).toBe(2);
    expect(p.manche!.vote!.candidats).toHaveLength(3);
    p = voterTous(p, (v) => ({ j1: 'j3', j2: 'j1', j3: 'j2' })[v]!);
    expect(p.phase).toBe('elimination');
    expect(derniereElimination(p)!.par).toBe('tirage');
  });

  it('refuse le vote contre soi, le double vote, l’inconnu et l’éliminé', () => {
    let p = enParole(5);
    const civil = idsDeRole(p, 'civil')[0]!;
    p = continuer(designer(ouvrirVote(p), civil));
    p = ouvrirVote(p, 'secret');
    const [a, b] = votantsRestants(p) as [string, string];
    expect(() => deposerBulletin(p, a, a)).toThrow(/soi-même/);
    expect(() => deposerBulletin(p, a, civil)).toThrow(/ne peut pas/);
    expect(() => deposerBulletin(p, civil, a)).toThrow(/ne vote pas/);
    expect(() => deposerBulletin(p, 'j99', a)).toThrow(/ne vote pas/);
    p = deposerBulletin(p, a, b);
    expect(() => deposerBulletin(p, a, b)).toThrow(/déjà voté/);
    expect(votantsRestants(p)).not.toContain(a);
  });
});
