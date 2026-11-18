import { describe, expect, it } from 'vitest';
import {
  commencerParole,
  definirCategories,
  definirComposition,
  lancerManche,
  marquerVu,
  mancheSuivante,
  ordreDeParole,
  restentAVoir,
  revenirAuxReglages,
  survivants,
  vueSecrete,
} from './partie.js';
import { pairesDisponibles, paireParId } from './mots.js';
import { distribuer, eliminerEtContinuer, enParole, idsDeRole, partie, sansProbleme, vivants } from './outils-test.js';
import type { Partie } from './types.js';

describe('tirage et distribution', () => {
  it('attribue exactement la composition, à des joueurs tirés au sort', () => {
    for (const [n, t, a] of [[3, 1, 0], [5, 1, 1], [12, 3, 1], [20, 5, 2], [20, 7, 2]] as const) {
      const p = lancerManche(definirComposition(partie(n), { taupes: t, ardoises: a }));
      expect(idsDeRole(p, 'taupe')).toHaveLength(t);
      expect(idsDeRole(p, 'ardoise')).toHaveLength(a);
      expect(idsDeRole(p, 'civil')).toHaveLength(n - t - a);
      sansProbleme(p);
    }
    // Sur plusieurs graines, chacun finit par être taupe.
    const taupes = new Set<string>();
    for (let g = 0; g < 200; g++) taupes.add(idsDeRole(lancerManche(partie(5, undefined, { graine: g })), 'taupe')[0] as string);
    expect(taupes.size).toBe(5);
  });

  it('tire au sort quel mot va aux civils', () => {
    const cotes = new Set<number>();
    for (let g = 0; g < 100; g++) {
      const m = lancerManche(partie(4, undefined, { graine: g })).manche!;
      const paire = paireParId(m.paireId)!;
      expect([...paire.mots].sort()).toEqual([m.motCivils, m.motTaupes].sort());
      cotes.add(paire.mots.indexOf(m.motCivils));
    }
    expect(cotes).toEqual(new Set([0, 1]));
  });

  it('respecte catégories et difficultés', () => {
    let p = definirCategories(partie(4), ['sport', 'nature'], [3]);
    for (let i = 0; i < 10; i++) {
      p = lancerManche(revenirAuxReglages(p));
      expect(['sport', 'nature']).toContain(p.manche!.categorie);
      expect(p.manche!.difficulte).toBe(3);
    }
  });

  it('ne ressert pas une paire de la soirée tant qu’il en reste, puis rouvre la réserve sans répéter la dernière', () => {
    let p: Partie = definirCategories(partie(4), ['animaux']);
    const reserve = pairesDisponibles(['animaux']).length;
    const vues: string[] = [];
    for (let i = 0; i < reserve; i++) {
      p = lancerManche(revenirAuxReglages(p));
      vues.push(p.manche!.paireId);
    }
    expect(new Set(vues).size).toBe(reserve);
    p = lancerManche(revenirAuxReglages(p));
    expect(p.manche!.paireId).not.toBe(vues[vues.length - 1]);
    expect(p.pairesJouees).toEqual([p.manche!.paireId]);
    sansProbleme(p);
  });

  it('une catégorie réduite à une seule paire la ressert indéfiniment', () => {
    let p = definirCategories(partie(4), ['animaux'], [1]);
    const ids = pairesDisponibles(['animaux'], [1]).map((x) => x.id);
    for (let i = 0; i < ids.length + 3; i++) p = lancerManche(revenirAuxReglages(p));
    expect(ids).toContain(p.manche!.paireId);
  });

  it('la soirée se souvient des paires d’une manche à l’autre', () => {
    let p = enParole(3);
    const premiere = p.manche!.paireId;
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    expect(p.phase).toBe('fin');
    p = mancheSuivante(p);
    expect(p.manche!.paireId).not.toBe(premiere);
    expect(p.pairesJouees).toEqual([premiere, p.manche!.paireId]);
  });

  it('même graine, mêmes tirages ; graine différente, autre manche', () => {
    const a = lancerManche(partie(8, undefined, { graine: 123 }));
    const b = lancerManche(partie(8, undefined, { graine: 123 }));
    expect(a).toEqual(b);
    const c = lancerManche(partie(8, undefined, { graine: 124 }));
    expect(c.manche).not.toEqual(a.manche);
  });
});

describe('vue secrète', () => {
  it('un civil et une taupe voient un mot, rien d’autre — jamais leur rôle', () => {
    const p = lancerManche(partie(6));
    const m = p.manche!;
    for (const id of [...idsDeRole(p, 'civil'), ...idsDeRole(p, 'taupe')]) {
      const v = vueSecrete(p, id);
      expect(v.type).toBe('mot');
      expect(Object.keys(v).sort()).toEqual(['joueur', 'mot', 'nom', 'type']);
      expect(JSON.stringify(v)).not.toMatch(/taupe|civil|ardoise/i);
      if (v.type === 'mot') expect(v.mot).toBe(m.roles[id] === 'taupe' ? m.motTaupes : m.motCivils);
    }
  });

  it('l’Ardoise sait qu’elle n’a pas de mot, et ne voit aucun des deux', () => {
    const p = lancerManche(partie(6));
    const id = idsDeRole(p, 'ardoise')[0]!;
    const v = vueSecrete(p, id);
    expect(v).toEqual({ joueur: id, nom: p.joueurs.find((j) => j.id === id)!.nom, type: 'ardoise' });
    expect(JSON.stringify(v)).not.toContain(p.manche!.motCivils);
    expect(JSON.stringify(v)).not.toContain(p.manche!.motTaupes);
  });

  it('on peut revoir son mot pendant toute la manche, pas aux réglages ni à la fin', () => {
    let p = enParole(4);
    const id = p.joueurs[0]!.id;
    expect(vueSecrete(p, id)).toBeDefined();
    expect(() => vueSecrete(revenirAuxReglages(p), id)).toThrow();
    p = eliminerEtContinuer(eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!), idsDeRole(p, 'civil')[1]!);
    expect(p.phase).toBe('fin');
    expect(() => vueSecrete(p, id)).toThrow();
    expect(() => vueSecrete(p, 'j99')).toThrow();
  });

  it('la parole n’ouvre qu’une fois que tout le monde a vu son mot', () => {
    let p = lancerManche(partie(4));
    expect(restentAVoir(p)).toEqual(['j1', 'j2', 'j3', 'j4']);
    p = marquerVu(marquerVu(p, 'j2'), 'j2');
    expect(restentAVoir(p)).toEqual(['j1', 'j3', 'j4']);
    expect(() => commencerParole(p)).toThrow(/Tout le monde/);
    p = marquerVu(marquerVu(marquerVu(p, 'j1'), 'j3'), 'j4');
    expect(commencerParole(p).phase).toBe('parole');
    expect(() => marquerVu(p, 'j99')).toThrow();
  });
});

describe('ordre de parole', () => {
  it('jamais une Ardoise en premier, tous les survivants une fois, dans le sens de la table', () => {
    const premiers = new Set<string>();
    const sens = new Set<string>();
    for (let g = 0; g < 400; g++) {
      const p = enParole(7, { taupes: 1, ardoises: 2 }, { graine: g });
      const ordre = ordreDeParole(p);
      expect(p.manche!.roles[ordre[0]!]).not.toBe('ardoise');
      expect([...ordre].sort()).toEqual(p.joueurs.map((j) => j.id).sort());
      const table = p.joueurs.map((j) => j.id);
      const tour = p.manche!.sens === 'horaire' ? table : [...table].reverse();
      const i = tour.indexOf(ordre[0]!);
      expect(ordre).toEqual([...tour.slice(i), ...tour.slice(0, i)]);
      premiers.add(ordre[0]!);
      sens.add(p.manche!.sens);
    }
    expect(premiers.size).toBe(7); // selon les tirages, chacun a pu être non-Ardoise et commencer
    expect(sens).toEqual(new Set(['horaire', 'antihoraire']));
  });

  it('à 3 joueurs avec une Ardoise, elle ne commence jamais', () => {
    for (let g = 0; g < 200; g++) {
      const p = enParole(3, { taupes: 0, ardoises: 1 }, { graine: g });
      expect(p.manche!.roles[ordreDeParole(p)[0]!]).not.toBe('ardoise');
    }
  });

  it('au tour suivant, seuls les survivants parlent, et le sens est gardé', () => {
    let p = enParole(8, { taupes: 2, ardoises: 1 }, { graine: 9 });
    const sens = p.manche!.sens;
    const elimine = idsDeRole(p, 'civil')[0]!;
    p = eliminerEtContinuer(p, elimine);
    expect(p.phase).toBe('parole');
    expect(p.manche!.tour).toBe(2);
    expect(ordreDeParole(p)).not.toContain(elimine);
    expect([...ordreDeParole(p)].sort()).toEqual([...vivants(p)].sort());
    expect(survivants(p)).toEqual(vivants(p));
    expect(p.manche!.sens).toBe(sens);
    expect(p.manche!.journal.filter((e) => e.type === 'tour-de-parole')).toHaveLength(2);
  });
});
