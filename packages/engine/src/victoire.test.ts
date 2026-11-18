import { describe, expect, it } from 'vitest';
import {
  campVainqueur,
  classement,
  continuer,
  definirBareme,
  lancerManche,
  mancheSuivante,
  ouvrirVote,
  POINTS_ARDOISE,
  POINTS_CIVIL,
  POINTS_TAUPE,
  revelation,
  revenirAuxReglages,
  tentativeEnCours,
  tenterMot,
} from './partie.js';
import {
  distribuer,
  eliminerAMainLevee,
  eliminerEtContinuer,
  enParole,
  idsDeRole,
  partie,
  sansProbleme,
  vivantsDeRole,
} from './outils-test.js';
import type { Partie } from './types.js';

function points(p: Partie): Record<string, number> {
  return Object.fromEntries(p.joueurs.map((j) => [j.id, j.points]));
}

/** Élimine l'Ardoise `id`, lui fait proposer `mot`, et passe le résultat. */
function ardoiseTente(p: Partie, id: string, mot: string): Partie {
  let q = eliminerAMainLevee(p, id);
  expect(q.manche!.eliminations.at(-1)!.role).toBe('ardoise');
  q = continuer(q);
  expect(q.phase).toBe('ardoise');
  q = tenterMot(q, mot);
  expect(q.phase).toBe('ardoise'); // on reste pour afficher le résultat
  sansProbleme(q);
  return continuer(q);
}

describe('barème', () => {
  it('constantes du brief', () => {
    expect([POINTS_CIVIL, POINTS_TAUPE, POINTS_ARDOISE]).toEqual([2, 10, 6]);
  });
});

describe('3 joueurs', () => {
  it('1 taupe éliminée : les civils gagnent, +2 chacun', () => {
    let p = enParole(3);
    const [taupe] = idsDeRole(p, 'taupe');
    p = eliminerEtContinuer(p, taupe!);
    expect(p.phase).toBe('fin');
    const r = p.manche!.resultat!;
    expect(r.camp).toBe('civils');
    expect([...r.gagnants].sort()).toEqual(idsDeRole(p, 'civil').sort());
    for (const c of idsDeRole(p, 'civil')) expect(points(p)[c]).toBe(2);
    expect(points(p)[taupe!]).toBe(0);
    sansProbleme(p);
  });

  it('1 civil éliminé : il ne reste qu’un civil, la taupe gagne tout de suite (+10)', () => {
    let p = enParole(3);
    const [taupe] = idsDeRole(p, 'taupe');
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!);
    expect(p.phase).toBe('fin');
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(p.manche!.resultat!.gagnants).toEqual([taupe]);
    expect(points(p)[taupe!]).toBe(10);
    expect(p.manche!.tour).toBe(1);
  });

  it('Ardoise seule éliminée qui trouve le mot : elle gagne seule (+6)', () => {
    let p = enParole(3, { taupes: 0, ardoises: 1 });
    const [ardoise] = idsDeRole(p, 'ardoise');
    const mot = p.manche!.motCivils;
    p = ardoiseTente(p, ardoise!, `  la ${mot.toUpperCase()}s `);
    expect(p.phase).toBe('fin');
    expect(p.manche!.resultat).toMatchObject({ camp: 'ardoise', gagnants: [ardoise] });
    expect(points(p)).toEqual(Object.fromEntries(p.joueurs.map((j) => [j.id, j.id === ardoise ? 6 : 0])));
    sansProbleme(p);
  });

  it('Ardoise seule éliminée qui se trompe : les civils gagnent', () => {
    let p = enParole(3, { taupes: 0, ardoises: 1 });
    const [ardoise] = idsDeRole(p, 'ardoise');
    p = ardoiseTente(p, ardoise!, p.manche!.motTaupes); // le mot de la taupe ne vaut rien
    expect(p.manche!.resultat!.camp).toBe('civils');
    expect(points(p)[ardoise!]).toBe(0);
    expect(p.manche!.tentatives).toEqual([{ joueur: ardoise, proposition: p.manche!.motTaupes, reussie: false }]);
  });

  it('Ardoise qui abandonne (proposition vide) : échec', () => {
    let p = enParole(3, { taupes: 0, ardoises: 1 });
    p = ardoiseTente(p, idsDeRole(p, 'ardoise')[0]!, '   ');
    expect(p.manche!.resultat!.camp).toBe('civils');
  });

  it('civil éliminé alors qu’une Ardoise reste : les infiltrés gagnent (+6 à l’Ardoise)', () => {
    let p = enParole(3, { taupes: 0, ardoises: 1 });
    const [ardoise] = idsDeRole(p, 'ardoise');
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!);
    expect(p.manche!.resultat).toMatchObject({ camp: 'infiltres', gagnants: [ardoise] });
    expect(points(p)[ardoise!]).toBe(6);
  });
});

describe('4 joueurs', () => {
  it('un civil tombe, la manche continue ; un second civil tombe : la taupe gagne', () => {
    let p = enParole(4);
    const civils = idsDeRole(p, 'civil');
    p = eliminerEtContinuer(p, civils[0]!);
    expect(p.phase).toBe('parole');
    expect(p.manche!.tour).toBe(2);
    expect(campVainqueur(p.manche!)).toBeNull();
    p = eliminerEtContinuer(p, civils[1]!);
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(p.manche!.tour).toBe(2);
  });

  it('un civil tombe puis la taupe : les civils gagnent, l’éliminé aussi (+2)', () => {
    let p = enParole(4);
    const civils = idsDeRole(p, 'civil');
    p = eliminerEtContinuer(p, civils[0]!);
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    expect(p.manche!.resultat!.camp).toBe('civils');
    for (const c of civils) expect(points(p)[c]).toBe(2);
    const rev = revelation(p);
    expect(rev.joueurs.find((j) => j.id === civils[0])).toMatchObject({ elimine: true, gagnant: true, pointsManche: 2 });
  });
});

describe('5 joueurs, 1 taupe et 1 Ardoise', () => {
  it('l’Ardoise tombe et rate, puis la taupe tombe : civils gagnants, l’Ardoise ne marque rien', () => {
    let p = enParole(5);
    const [ardoise] = idsDeRole(p, 'ardoise');
    p = ardoiseTente(p, ardoise!, 'n’importe quoi');
    expect(p.phase).toBe('parole');
    expect(p.manche!.tour).toBe(2);
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    expect(p.manche!.resultat!.camp).toBe('civils');
    expect(points(p)[ardoise!]).toBe(0);
  });

  it('la taupe tombe puis l’Ardoise, qui trouve : l’Ardoise gagne seule même si les civils allaient gagner', () => {
    let p = enParole(5);
    const [ardoise] = idsDeRole(p, 'ardoise');
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    expect(p.phase).toBe('parole');
    p = ardoiseTente(p, ardoise!, p.manche!.motCivils);
    expect(p.manche!.resultat).toMatchObject({ camp: 'ardoise', gagnants: [ardoise] });
    expect(Object.values(points(p)).reduce((a, b) => a + b, 0)).toBe(6);
  });

  it('la taupe tombe puis l’Ardoise, qui rate : civils gagnants', () => {
    let p = enParole(5);
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    p = ardoiseTente(p, idsDeRole(p, 'ardoise')[0]!, 'raté');
    expect(p.manche!.resultat!.camp).toBe('civils');
  });

  it('deux civils tombent : infiltrés gagnants, taupe +10 et Ardoise +6', () => {
    let p = enParole(5);
    const civils = idsDeRole(p, 'civil');
    p = eliminerEtContinuer(p, civils[0]!);
    expect(p.phase).toBe('parole');
    p = eliminerEtContinuer(p, civils[1]!);
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(points(p)[idsDeRole(p, 'taupe')[0]!]).toBe(10);
    expect(points(p)[idsDeRole(p, 'ardoise')[0]!]).toBe(6);
  });

  it('l’Ardoise tombe et rate, puis deux civils : les infiltrés gagnent, Ardoise éliminée comprise (+6)', () => {
    let p = enParole(5);
    const [ardoise] = idsDeRole(p, 'ardoise');
    const civils = idsDeRole(p, 'civil');
    p = ardoiseTente(p, ardoise!, 'raté');
    p = eliminerEtContinuer(p, civils[0]!);
    expect(p.phase).toBe('parole'); // 2 civils, 1 taupe
    p = eliminerEtContinuer(p, civils[1]!);
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(p.manche!.resultat!.gagnants).toContain(ardoise);
    expect(points(p)[ardoise!]).toBe(6);
  });

  it('une Ardoise ne tente qu’une fois, et seulement à son étape', () => {
    let p = enParole(5);
    expect(() => tenterMot(p, 'x')).toThrow();
    p = continuer(eliminerAMainLevee(p, idsDeRole(p, 'ardoise')[0]!));
    expect(tentativeEnCours(p)).toBeNull();
    expect(() => continuer(p)).toThrow(/pas encore proposé/);
    p = tenterMot(p, 'x');
    expect(tentativeEnCours(p)).toMatchObject({ proposition: 'x', reussie: false });
    expect(() => tenterMot(p, 'y')).toThrow(/déjà/);
  });

  it('le nettoyage de la proposition garde ce qu’elle a tapé, aux espaces près', () => {
    let p = enParole(5);
    p = continuer(eliminerAMainLevee(p, idsDeRole(p, 'ardoise')[0]!));
    p = tenterMot(p, '  les   chats  ');
    expect(p.manche!.tentatives[0]!.proposition).toBe('les chats');
  });
});

describe('plusieurs taupes', () => {
  it('7 joueurs, 2 taupes, 1 Ardoise : il faut éliminer les trois', () => {
    let p = enParole(7);
    const [t1, t2] = idsDeRole(p, 'taupe');
    p = eliminerEtContinuer(p, t1!);
    expect(p.phase).toBe('parole');
    p = ardoiseTente(p, idsDeRole(p, 'ardoise')[0]!, 'raté');
    expect(p.phase).toBe('parole');
    p = eliminerEtContinuer(p, t2!);
    expect(p.manche!.resultat!.camp).toBe('civils');
    expect(p.manche!.resultat!.gagnants).toHaveLength(4);
  });

  it('les deux taupes gagnent ensemble, même celle qui est tombée', () => {
    let p = enParole(7, { taupes: 2, ardoises: 0 });
    const [t1, t2] = idsDeRole(p, 'taupe');
    p = eliminerEtContinuer(p, t1!);
    const civils = idsDeRole(p, 'civil');
    for (let i = 0; i < civils.length - 1; i++) {
      expect(p.phase).toBe('parole');
      p = eliminerEtContinuer(p, civils[i]!);
    }
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(points(p)[t1!]).toBe(10);
    expect(points(p)[t2!]).toBe(10);
    expect(vivantsDeRole(p, 'civil')).toHaveLength(1);
  });
});

describe('20 joueurs', () => {
  it('5 taupes et 2 Ardoises : chasse complète, les civils gagnent', () => {
    let p = enParole(20);
    expect(idsDeRole(p, 'civil')).toHaveLength(13);
    for (const t of idsDeRole(p, 'taupe')) {
      expect(p.phase).toBe('parole');
      p = eliminerEtContinuer(p, t);
    }
    const [a1, a2] = idsDeRole(p, 'ardoise');
    p = ardoiseTente(p, a1!, 'raté');
    expect(p.phase).toBe('parole');
    p = ardoiseTente(p, a2!, 'raté aussi');
    expect(p.manche!.resultat!.camp).toBe('civils');
    expect(p.manche!.tour).toBe(7);
    expect(Object.values(points(p)).filter((x) => x === 2)).toHaveLength(13);
    sansProbleme(p);
  });

  it('les civils tombent un à un : les infiltrés gagnent quand il en reste un', () => {
    let p = enParole(20);
    const civils = idsDeRole(p, 'civil');
    for (let i = 0; i < 12; i++) {
      expect(p.phase).toBe('parole');
      p = eliminerEtContinuer(p, civils[i]!);
    }
    expect(p.manche!.resultat!.camp).toBe('infiltres');
    expect(p.manche!.resultat!.gagnants).toHaveLength(7);
    const total = Object.values(points(p)).reduce((a, b) => a + b, 0);
    expect(total).toBe(5 * 10 + 2 * 6);
  });

  it('la seconde Ardoise trouve le mot : elle gagne seule, la première ne marque rien', () => {
    let p = enParole(20);
    const [a1, a2] = idsDeRole(p, 'ardoise');
    p = ardoiseTente(p, a1!, 'raté');
    p = ardoiseTente(p, a2!, p.manche!.motCivils.toLowerCase());
    expect(p.manche!.resultat).toMatchObject({ camp: 'ardoise', gagnants: [a2] });
    expect(points(p)[a1!]).toBe(0);
    expect(points(p)[a2!]).toBe(6);
  });
});

describe('fin de manche et soirée', () => {
  it('la révélation dévoile mots, rôles et points', () => {
    let p = enParole(5);
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!);
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[1]!);
    const r = revelation(p);
    expect(r.camp).toBe('infiltres');
    expect(r.motCivils).toBe(p.manche!.motCivils);
    expect(r.motTaupes).toBe(p.manche!.motTaupes);
    expect(r.joueurs.map((j) => j.role).sort()).toEqual(['ardoise', 'civil', 'civil', 'civil', 'taupe']);
    expect(r.joueurs.filter((j) => j.elimine)).toHaveLength(2);
    expect(() => revelation(enParole(5))).toThrow();
  });

  it('les points s’additionnent de manche en manche ; la suivante garde les joueurs et change mots et rôles', () => {
    let p = enParole(6, undefined, { graine: 5 });
    const joueurs = p.joueurs.map((j) => j.id);
    const totaux: Record<string, number> = Object.fromEntries(joueurs.map((id) => [id, 0]));
    const paires = new Set<string>();
    const tirages = new Set<string>();
    for (let manche = 1; manche <= 12; manche++) {
      expect(p.manche!.numero).toBe(manche);
      paires.add(p.manche!.paireId);
      tirages.add(JSON.stringify(p.manche!.roles));
      // Alternance : civils gagnants, puis infiltrés.
      if (manche % 2 === 1) {
        for (const id of [...idsDeRole(p, 'taupe'), ...idsDeRole(p, 'ardoise')]) {
          p = eliminerAMainLevee(p, id);
          p = continuer(p);
          if (p.phase === 'ardoise') p = continuer(tenterMot(p, 'raté'));
        }
      } else {
        const civils = idsDeRole(p, 'civil');
        while (p.phase !== 'fin') p = eliminerEtContinuer(p, civils.shift()!);
      }
      expect(p.phase).toBe('fin');
      for (const [id, pts] of Object.entries(p.manche!.resultat!.points)) totaux[id]! += pts;
      expect(points(p)).toEqual(totaux);
      expect(p.manchesJouees).toBe(manche);
      p = distribuer(mancheSuivante(p));
      expect(p.joueurs.map((j) => j.id)).toEqual(joueurs);
    }
    expect(paires.size).toBe(12);
    expect(tirages.size).toBeGreaterThan(6);
    expect(classement(p)[0]!.points).toBe(Math.max(...Object.values(totaux)));
  });

  it('abandonner une manche ne donne aucun point', () => {
    let p = enParole(4);
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!);
    p = revenirAuxReglages(p);
    expect(p.phase).toBe('reglages');
    expect(p.manche).toBeNull();
    expect(p.joueurs.every((j) => j.points === 0)).toBe(true);
    expect(p.manchesJouees).toBe(0);
    sansProbleme(p);
  });

  it('un barème modifié est appliqué', () => {
    let p = definirBareme(partie(3), { civil: 1, taupe: 3, ardoise: 2 });
    p = distribuer(lancerManche(p));
    p = eliminerEtContinuer(p, idsDeRole(p, 'civil')[0]!);
    expect(points(p)[idsDeRole(p, 'taupe')[0]!]).toBe(3);
  });

  it('pas de vote une fois la manche finie, et mancheSuivante seulement à la fin', () => {
    let p = enParole(3);
    expect(() => mancheSuivante(p)).toThrow();
    p = eliminerEtContinuer(p, idsDeRole(p, 'taupe')[0]!);
    expect(() => ouvrirVote(p)).toThrow();
    expect(() => continuer(p)).toThrow();
  });
});
