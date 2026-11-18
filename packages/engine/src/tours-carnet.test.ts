/**
 * Plusieurs tours de parole avant le vote, et le carnet des mots notés.
 */
import { describe, expect, it } from 'vitest';
import {
  annulerVote,
  carnet,
  deposerBulletin,
  votantsRestants,
  continuer,
  definirToursAvantVote,
  indiceDuTour,
  INDICE_LONGUEUR_MAX,
  lancerManche,
  mancheSuivante,
  noterIndice,
  nouvellePartie,
  ouvrirVote,
  revenirAuxReglages,
  tourSuivant,
  toursRestants,
  vueSecrete,
} from './partie.js';
import { problemesPartie, restaurer, serialiser } from './sauvegarde.js';
import { ErreurUndertom } from './erreurs.js';
import { distribuer, eliminerAMainLevee, enParole, idsDeRole, noms, partie, sansProbleme } from './outils-test.js';
import type { Partie } from './types.js';

function codeDe(f: () => unknown): string | null {
  try {
    f();
    return null;
  } catch (e) {
    return e instanceof ErreurUndertom ? e.code : 'autre';
  }
}

describe('tours avant le vote', () => {
  it('vaut 1 par défaut, se règle de 1 à 3 aux réglages seulement', () => {
    const p = partie(6);
    expect(p.reglages.toursAvantVote).toBe(1);
    expect(definirToursAvantVote(p, 3).reglages.toursAvantVote).toBe(3);
    expect(nouvellePartie({ graine: 1, noms: noms(4), toursAvantVote: 2 }).reglages.toursAvantVote).toBe(2);
    for (const faux of [0, 4, 1.5, Number.NaN]) expect(codeDe(() => definirToursAvantVote(p, faux))).toBe('parole');
    expect(codeDe(() => definirToursAvantVote(lancerManche(p), 2))).toBe('phase');
  });

  it('à 1 tour, pas de tour suivant : le vote tout de suite', () => {
    const p = enParole(6);
    expect(toursRestants(p)).toBe(0);
    expect(codeDe(() => tourSuivant(p))).toBe('parole');
  });

  it('à 3 tours, enchaîne trois tours (mêmes survivants, même sens), puis seulement le vote', () => {
    let p = enParole(6, undefined, { toursAvantVote: 3 });
    const sens = p.manche!.sens;
    expect([p.manche!.tour, p.manche!.tourEntreVotes, toursRestants(p)]).toEqual([1, 1, 2]);
    p = tourSuivant(p);
    expect([p.manche!.tour, p.manche!.tourEntreVotes, toursRestants(p)]).toEqual([2, 2, 1]);
    p = tourSuivant(p);
    expect([p.manche!.tour, p.manche!.tourEntreVotes, toursRestants(p)]).toEqual([3, 3, 0]);
    expect(p.manche!.sens).toBe(sens);
    expect(p.manche!.roles[p.manche!.ordre[0]!]).not.toBe('ardoise');
    expect([...p.manche!.ordre].sort()).toEqual(p.joueurs.map((j) => j.id).sort());
    expect(p.manche!.journal.filter((e) => e.type === 'tour-de-parole')).toHaveLength(3);
    sansProbleme(p);
    expect(codeDe(() => tourSuivant(p))).toBe('parole');
    p = ouvrirVote(p);
    expect(p.phase).toBe('vote');
    expect(toursRestants(p)).toBe(0);
  });

  it('le vote reste possible avant la fin des tours prévus', () => {
    const p = ouvrirVote(enParole(6, undefined, { toursAvantVote: 3 }));
    expect(p.phase).toBe('vote');
    sansProbleme(p);
  });

  it('après une élimination, on refait le même nombre de tours', () => {
    let p = enParole(9, undefined, { toursAvantVote: 2 });
    p = tourSuivant(p);
    const civil = idsDeRole(p, 'civil')[0]!;
    p = continuer(eliminerAMainLevee(p, civil));
    expect(p.phase).toBe('parole');
    expect([p.manche!.tour, p.manche!.tourEntreVotes, toursRestants(p)]).toEqual([3, 1, 1]);
    expect(p.manche!.eliminations[0]!.tour).toBe(2);
    p = tourSuivant(p);
    expect(toursRestants(p)).toBe(0);
    sansProbleme(p);
  });
});

describe('revenir du vote au comptoir', () => {
  it('tant que personne n’a voté, au même tour, avec le même ordre et le carnet', () => {
    let p = enParole(6, undefined, { toursAvantVote: 2 });
    p = noterIndice(p, p.manche!.ordre[0]!, 'zinc');
    const avant = p;
    p = annulerVote(ouvrirVote(p));
    expect(p.phase).toBe('parole');
    expect(p.manche!.ordre).toEqual(avant.manche!.ordre);
    expect([p.manche!.tour, p.manche!.tourEntreVotes, toursRestants(p)]).toEqual([1, 1, 1]);
    expect(p.manche!.indices).toEqual(avant.manche!.indices);
    expect(p.manche!.journal.at(-1)).toEqual({ type: 'vote-annule', tour: 1 });
    sansProbleme(p);
    p = annulerVote(ouvrirVote(p, 'secret'));
    expect(p.phase).toBe('parole');
  });

  it('plus une fois un bulletin déposé', () => {
    let p = ouvrirVote(enParole(6), 'secret');
    const v = votantsRestants(p)[0]!;
    p = deposerBulletin(p, v, p.manche!.vote!.candidats.find((c) => c !== v)!);
    expect(codeDe(() => annulerVote(p))).toBe('vote');
    expect(codeDe(() => annulerVote(enParole(6)))).toBe('phase');
  });
});

describe('le carnet', () => {
  it('note le mot dit par chacun, par tour ; le corrige ; l’efface si vide', () => {
    let p = enParole(5, undefined, { toursAvantVote: 2 });
    const [a, b] = p.manche!.ordre as [string, string];
    p = noterIndice(p, a, '  grand   noir ');
    expect(indiceDuTour(p, a)).toBe('grand noir');
    p = noterIndice(p, a, 'serré');
    expect(indiceDuTour(p, a)).toBe('serré');
    p = noterIndice(p, b, '');
    expect(indiceDuTour(p, b)).toBeNull();
    p = noterIndice(p, b, 'tasse');
    p = noterIndice(p, b, '   ');
    expect(indiceDuTour(p, b)).toBeNull();
    expect(p.manche!.indices).toEqual([{ joueur: a, tour: 1, mot: 'serré' }]);
    p = tourSuivant(p);
    expect(indiceDuTour(p, a)).toBeNull();
    p = noterIndice(p, a, 'matin');
    const c = carnet(p);
    expect(c.tours).toBe(2);
    const ligneA = c.lignes.find((l) => l.id === a)!;
    expect(ligneA.mots).toEqual([
      { tour: 1, mot: 'serré' },
      { tour: 2, mot: 'matin' },
    ]);
    expect(c.lignes.find((l) => l.id === b)!.mots).toEqual([
      { tour: 1, mot: null },
      { tour: 2, mot: null },
    ]);
    sansProbleme(p);
  });

  it('refuse un mot trop long, son propre mot secret, un éliminé, hors de la parole', () => {
    let p = enParole(6, undefined, { toursAvantVote: 2 });
    const civil = idsDeRole(p, 'civil')[0]!;
    const taupe = idsDeRole(p, 'taupe')[0]!;
    const ardoise = idsDeRole(p, 'ardoise')[0]!;
    const m = p.manche!;
    expect(codeDe(() => noterIndice(p, civil, 'x'.repeat(INDICE_LONGUEUR_MAX + 1)))).toBe('indice');
    expect(codeDe(() => noterIndice(p, civil, 'x'.repeat(INDICE_LONGUEUR_MAX)))).toBeNull();
    // Son propre mot (même avec accents ou majuscules différents) : refusé.
    expect(codeDe(() => noterIndice(p, civil, m.motCivils.toUpperCase()))).toBe('indice');
    expect(codeDe(() => noterIndice(p, taupe, ` ${m.motTaupes} `))).toBe('indice');
    // Le mot de l'autre camp n'est pas refusé : le refus trahirait les rôles.
    expect(codeDe(() => noterIndice(p, taupe, m.motCivils))).toBeNull();
    expect(codeDe(() => noterIndice(p, civil, m.motTaupes))).toBeNull();
    expect(codeDe(() => noterIndice(p, ardoise, m.motCivils))).toBeNull();
    expect(codeDe(() => noterIndice(p, 'j99', 'x'))).toBe('joueur-inconnu');
    p = continuer(eliminerAMainLevee(p, idsDeRole(p, 'civil')[1]!));
    expect(codeDe(() => noterIndice(p, idsDeRole(p, 'civil')[1]!, 'x'))).toBe('joueur-elimine');
    expect(codeDe(() => noterIndice(ouvrirVote(p), civil, 'x'))).toBe('phase');
  });

  it('montre les éliminés avec leur rôle et leurs mots jusqu’à leur sortie, jamais un mot secret', () => {
    let p = enParole(7, undefined, { toursAvantVote: 2 });
    const civil = idsDeRole(p, 'civil')[0]!;
    for (const id of p.manche!.ordre) p = noterIndice(p, id, `t1 ${id}`);
    p = tourSuivant(p);
    for (const id of p.manche!.ordre) p = noterIndice(p, id, `t2 ${id}`);
    p = eliminerAMainLevee(p, civil);
    let c = carnet(p);
    const sorti = c.lignes.find((l) => l.id === civil)!;
    expect(sorti).toMatchObject({ elimine: true, role: 'civil', sortiAuTour: 2 });
    expect(sorti.mots.map((x) => x.mot)).toEqual([`t1 ${civil}`, `t2 ${civil}`]);
    for (const l of c.lignes.filter((x) => x.id !== civil)) expect(l.role).toBeNull();
    p = continuer(p);
    p = noterIndice(p, p.manche!.ordre[0]!, 'encore');
    c = carnet(p);
    expect(c.tours).toBe(3);
    expect(c.lignes.find((l) => l.id === civil)!.mots).toHaveLength(2);
    const texte = JSON.stringify(c);
    expect(texte).not.toContain(p.manche!.motCivils);
    expect(texte).not.toContain(p.manche!.motTaupes);
  });

  it('dévoile tous les rôles à la fin, et repart vide à la manche suivante', () => {
    let p = enParole(3);
    p = noterIndice(p, p.manche!.ordre[0]!, 'premier');
    p = continuer(eliminerAMainLevee(p, idsDeRole(p, 'taupe')[0]!));
    expect(p.phase).toBe('fin');
    expect(carnet(p).lignes.every((l) => l.role !== null)).toBe(true);
    expect(carnet(p).lignes.some((l) => l.mots.some((x) => x.mot === 'premier'))).toBe(true);
    p = mancheSuivante(p);
    expect(p.manche!.indices).toEqual([]);
    expect(carnet(p)).toMatchObject({ tours: 0 });
    expect(carnet(p).lignes.every((l) => l.mots.length === 0)).toBe(true);
    expect(carnet(revenirAuxReglages(p))).toEqual({ tours: 0, lignes: [] });
    // La vue secrète, elle, ne parle jamais du carnet.
    p = distribuer(p);
    expect(Object.keys(vueSecrete(p, p.joueurs[0]!.id)).sort()).toEqual(
      vueSecrete(p, p.joueurs[0]!.id).type === 'ardoise' ? ['joueur', 'nom', 'type'] : ['joueur', 'mot', 'nom', 'type'],
    );
  });
});

describe('sauvegarde des tours et du carnet', () => {
  function enCours(): Partie {
    let p = enParole(6, undefined, { toursAvantVote: 3 });
    p = noterIndice(p, p.manche!.ordre[0]!, 'zinc');
    p = tourSuivant(p);
    return noterIndice(p, p.manche!.ordre[1]!, 'comptoir');
  }

  it('survit au rechargement et continue pareil', () => {
    const p = enCours();
    const q = restaurer(serialiser(p));
    expect(q).toEqual(p);
    expect(tourSuivant(q)).toEqual(tourSuivant(p));
    expect(carnet(q)).toEqual(carnet(p));
  });

  it('reprend une ancienne sauvegarde sans tours ni carnet', () => {
    const p = enParole(5);
    const ancienne = JSON.parse(serialiser(p)) as Record<string, any>;
    delete ancienne.reglages.toursAvantVote;
    delete ancienne.manche.indices;
    delete ancienne.manche.tourEntreVotes;
    const q = restaurer(JSON.stringify(ancienne));
    expect(q.reglages.toursAvantVote).toBe(1);
    expect(q.manche!.indices).toEqual([]);
    expect(q.manche!.tourEntreVotes).toBe(1);
    expect(q).toEqual(p);
  });

  it('refuse un carnet ou des tours trafiqués', () => {
    const p = enCours();
    const trafique = (f: (q: Partie) => void) => {
      const q = JSON.parse(serialiser(p)) as Partie;
      f(q);
      return problemesPartie(q);
    };
    expect(trafique((q) => (q.reglages.toursAvantVote = 4))).not.toEqual([]);
    expect(trafique((q) => (q.manche!.tourEntreVotes = 4))).not.toEqual([]);
    expect(trafique((q) => q.manche!.indices.push({ joueur: 'j99', tour: 1, mot: 'x' }))).not.toEqual([]);
    expect(trafique((q) => q.manche!.indices.push({ joueur: 'j1', tour: 9, mot: 'x' }))).not.toEqual([]);
    expect(trafique((q) => q.manche!.indices.push({ joueur: 'j1', tour: 1, mot: '' }))).not.toEqual([]);
    expect(trafique((q) => q.manche!.indices.push({ ...q.manche!.indices[0]! }))).not.toEqual([]);
    expect(trafique((q) => (q.manche!.indices[0]!.mot = 'x'.repeat(INDICE_LONGUEUR_MAX + 1)))).not.toEqual([]);
    expect(trafique(() => undefined)).toEqual([]);
  });
});
