/**
 * Les variantes de la maison : dévoilement à l'aveugle, dernière chance de
 * l'Ardoise, l'Ardoise qui parle la première, barème. Par défaut, les règles
 * d'origine ne bougent pas.
 */

import { describe, expect, it } from 'vitest';

import {
  BAREME_MAX,
  BAREME_PAR_DEFAUT,
  carnet,
  commencerParole,
  continuer,
  definirBareme,
  definirMinuteur,
  definirVariantes,
  lancerManche,
  marquerVu,
  nouvellePartie,
  revelation,
  roleAnnonce,
  tenterMot,
  VARIANTES_PAR_DEFAUT,
} from './partie.js';
import { problemesPartie, restaurer, serialiser } from './sauvegarde.js';
import { ErreurUndertom } from './erreurs.js';
import { distribuer, eliminerAMainLevee, enParole, idsDeRole, noms, partie, sansProbleme, vivantsDeRole } from './outils-test.js';
import type { Partie } from './types.js';

describe('les règles de la maison par défaut', () => {
  it('rôle dévoilé, dernière chance, jamais l’Ardoise en premier, barème 2 / 10 / 6', () => {
    const p = partie(6);
    expect(p.reglages.devoilement).toBe('role');
    expect(p.reglages.derniereChance).toBe(true);
    expect(p.reglages.ardoiseEnPremier).toBe(false);
    expect(p.reglages.bareme).toEqual({ civil: 2, taupe: 10, ardoise: 6 });
    expect(VARIANTES_PAR_DEFAUT).toEqual({ devoilement: 'role', derniereChance: true, ardoiseEnPremier: false });
    expect(BAREME_PAR_DEFAUT).toEqual({ civil: 2, taupe: 10, ardoise: 6 });
  });

  it('une sauvegarde d’avant les variantes reprend avec les règles de la maison', () => {
    const p = enParole(6, { taupes: 1, ardoises: 1 });
    const brut = JSON.parse(serialiser(p)) as { reglages: Record<string, unknown> };
    delete brut.reglages.devoilement;
    delete brut.reglages.derniereChance;
    delete brut.reglages.ardoiseEnPremier;
    const q = restaurer(JSON.stringify(brut));
    expect(q.reglages.devoilement).toBe('role');
    expect(q.reglages.derniereChance).toBe(true);
    expect(q.reglages.ardoiseEnPremier).toBe(false);
  });
});

describe('definirVariantes', () => {
  it('change seulement ce qu’on lui donne', () => {
    const p = definirVariantes(partie(5), { derniereChance: false });
    expect(p.reglages.derniereChance).toBe(false);
    expect(p.reglages.devoilement).toBe('role');
    const q = definirVariantes(p, { devoilement: 'camp', ardoiseEnPremier: true });
    expect(q.reglages).toMatchObject({ devoilement: 'camp', derniereChance: false, ardoiseEnPremier: true });
  });

  it('refuse une valeur inconnue, et pendant une manche', () => {
    expect(() => definirVariantes(partie(5), { devoilement: 'rien' as 'role' })).toThrow(ErreurUndertom);
    expect(() => definirVariantes(partie(5), { derniereChance: 'oui' as unknown as boolean })).toThrow(ErreurUndertom);
    expect(() => definirVariantes(enParole(5), { derniereChance: false })).toThrow(/étape/);
  });

  it('se règle dès la création', () => {
    const p = nouvellePartie({ graine: 1, noms: noms(4), variantes: { devoilement: 'camp' } });
    expect(p.reglages.devoilement).toBe('camp');
    expect(p.reglages.derniereChance).toBe(true);
  });
});

describe('le minuteur de parole', () => {
  it('accepte 30, 45, 60, 90 s ou rien', () => {
    let p = partie(4);
    for (const s of [30, 45, 60, 90, null]) {
      p = definirMinuteur(p, s);
      expect(p.reglages.minuteurParole).toBe(s);
    }
  });
});

describe('le barème', () => {
  it('borné de 0 à BAREME_MAX', () => {
    expect(definirBareme(partie(4), { civil: 0, taupe: BAREME_MAX, ardoise: 3 }).reglages.bareme).toEqual({ civil: 0, taupe: BAREME_MAX, ardoise: 3 });
    expect(() => definirBareme(partie(4), { civil: -1, taupe: 1, ardoise: 1 })).toThrow(ErreurUndertom);
    expect(() => definirBareme(partie(4), { civil: 1, taupe: BAREME_MAX + 1, ardoise: 1 })).toThrow(ErreurUndertom);
    expect(() => definirBareme(partie(4), { civil: 1.5, taupe: 1, ardoise: 1 })).toThrow(ErreurUndertom);
  });

  it('les points de fin de manche suivent le barème réglé', () => {
    let p = partie(5, { taupes: 1, ardoises: 0 });
    p = definirBareme(p, { civil: 3, taupe: 7, ardoise: 4 });
    p = distribuer(p);
    const taupe = idsDeRole(p, 'taupe')[0]!;
    p = continuer(eliminerAMainLevee(p, taupe));
    expect(p.phase).toBe('fin');
    const r = revelation(p);
    for (const j of r.joueurs) expect(j.pointsManche).toBe(j.role === 'civil' ? 3 : 0);
    sansProbleme(p);
  });
});

describe('la dernière chance de l’Ardoise', () => {
  it('par défaut, l’Ardoise raccompagnée tente le mot', () => {
    const p = enParole(6, { taupes: 1, ardoises: 1 });
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    expect(continuer(eliminerAMainLevee(p, ardoise)).phase).toBe('ardoise');
  });

  it('sans dernière chance, on enchaîne comme pour n’importe qui', () => {
    let p = definirVariantes(partie(6, { taupes: 1, ardoises: 1 }), { derniereChance: false });
    p = distribuer(p);
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    const q = continuer(eliminerAMainLevee(p, ardoise));
    expect(q.phase).toBe('parole');
    expect(q.manche!.tentatives).toEqual([]);
    sansProbleme(q);
    expect(() => tenterMot(q, 'café')).toThrow(ErreurUndertom);
  });

  it('sans dernière chance, l’Ardoise raccompagnée en dernier fait gagner les civils', () => {
    let p = definirVariantes(partie(4, { taupes: 0, ardoises: 1 }), { derniereChance: false });
    p = distribuer(p);
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    const q = continuer(eliminerAMainLevee(p, ardoise));
    expect(q.phase).toBe('fin');
    expect(q.manche!.resultat!.camp).toBe('civils');
    sansProbleme(q);
  });

  it('une étape « ardoise » sans dernière chance est incohérente', () => {
    const p = enParole(6, { taupes: 1, ardoises: 1 });
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    const q = continuer(eliminerAMainLevee(p, ardoise));
    const triche: Partie = { ...q, reglages: { ...q.reglages, derniereChance: false } };
    expect(problemesPartie(triche)).toContain('dernière chance hors des règles');
  });
});

describe('l’Ardoise peut parler la première', () => {
  /** Sur beaucoup de graines : qui ouvre le premier tour ? */
  function premiers(ardoiseEnPremier: boolean): { ardoise: number; total: number } {
    let ardoise = 0;
    let total = 0;
    for (let graine = 1; graine <= 150; graine++) {
      let p = partie(4, { taupes: 0, ardoises: 1 }, { graine });
      p = definirVariantes(p, { ardoiseEnPremier });
      p = lancerManche(p);
      for (const j of p.joueurs) p = marquerVu(p, j.id);
      p = commencerParole(p);
      sansProbleme(p);
      total += 1;
      if (p.manche!.roles[p.manche!.ordre[0]!] === 'ardoise') ardoise += 1;
    }
    return { ardoise, total };
  }

  it('jamais par défaut', () => {
    expect(premiers(false).ardoise).toBe(0);
  });

  it('parfois avec la variante, à peu près une fois sur quatre à quatre joueurs', () => {
    const { ardoise, total } = premiers(true);
    expect(ardoise).toBeGreaterThan(total * 0.12);
    expect(ardoise).toBeLessThan(total * 0.4);
  });
});

describe('le dévoilement à l’aveugle', () => {
  function aLAveugle(n: number, compo: { taupes: number; ardoises: number }): Partie {
    return distribuer(definirVariantes(partie(n, compo), { devoilement: 'camp' }));
  }

  it('par défaut, la table apprend le rôle', () => {
    const p = enParole(6, { taupes: 1, ardoises: 1 });
    const taupe = idsDeRole(p, 'taupe')[0]!;
    const q = eliminerAMainLevee(p, taupe);
    expect(roleAnnonce(q, taupe)).toBe('taupe');
  });

  it('une taupe raccompagnée n’est qu’« infiltrée », un civil reste civil', () => {
    let p = aLAveugle(7, { taupes: 2, ardoises: 0 });
    const taupe = idsDeRole(p, 'taupe')[0]!;
    p = eliminerAMainLevee(p, taupe);
    expect(roleAnnonce(p, taupe)).toBe('infiltre');
    expect(carnet(p).lignes.find((l) => l.id === taupe)!.role).toBe('infiltre');
    p = continuer(p);
    const civil = vivantsDeRole(p, 'civil')[0]!;
    p = eliminerAMainLevee(p, civil);
    expect(roleAnnonce(p, civil)).toBe('civil');
    expect(roleAnnonce(p, taupe)).toBe('infiltre');
    sansProbleme(p);
  });

  it('personne à table n’a de rôle annoncé', () => {
    const p = aLAveugle(6, { taupes: 1, ardoises: 1 });
    for (const j of p.joueurs) expect(roleAnnonce(p, j.id)).toBeNull();
    expect(carnet(p).lignes.every((l) => l.role === null)).toBe(true);
  });

  it('l’Ardoise reste « infiltrée » jusqu’à ce qu’elle tente sa chance, puis se dévoile', () => {
    let p = aLAveugle(6, { taupes: 1, ardoises: 1 });
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    p = eliminerAMainLevee(p, ardoise);
    expect(roleAnnonce(p, ardoise)).toBe('infiltre');
    p = continuer(p);
    expect(p.phase).toBe('ardoise');
    expect(roleAnnonce(p, ardoise)).toBe('ardoise');
    p = continuer(tenterMot(p, 'zzz'));
    expect(roleAnnonce(p, ardoise)).toBe('ardoise');
    sansProbleme(p);
  });

  it('à l’aveugle et sans dernière chance, l’Ardoise reste « infiltrée » jusqu’à la fin', () => {
    let p = distribuer(definirVariantes(partie(6, { taupes: 1, ardoises: 1 }), { devoilement: 'camp', derniereChance: false }));
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    p = continuer(eliminerAMainLevee(p, ardoise));
    expect(p.phase).toBe('parole');
    expect(roleAnnonce(p, ardoise)).toBe('infiltre');
  });

  it('en fin de manche, tout se dévoile', () => {
    let p = aLAveugle(5, { taupes: 1, ardoises: 0 });
    const taupe = idsDeRole(p, 'taupe')[0]!;
    p = continuer(eliminerAMainLevee(p, taupe));
    expect(p.phase).toBe('fin');
    expect(roleAnnonce(p, taupe)).toBe('taupe');
    expect(carnet(p).lignes.find((l) => l.id === taupe)!.role).toBe('taupe');
  });
});
