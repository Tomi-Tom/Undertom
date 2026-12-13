import { describe, expect, it } from 'vitest';
import {
  ajouterJoueur,
  BAREME_PAR_DEFAUT,
  definirBareme,
  definirCategories,
  definirComposition,
  definirJoueurs,
  definirMinuteur,
  definirModeVote,
  deplacerJoueur,
  lancerManche,
  nouvellePartie,
  remettreScoresAZero,
  renommerJoueur,
  retirerJoueur,
} from './partie.js';
import { IDS_GENERALES } from './mots.js';
import { noms, partie } from './outils-test.js';
import type { Partie } from './types.js';

function codeErreur(f: () => unknown): string | undefined {
  try {
    f();
  } catch (e) {
    return (e as { code?: string }).code;
  }
  return undefined;
}

describe('nouvelle partie', () => {
  it('commence aux réglages, toutes les catégories générales (pas les thèmes), vote à main levée, barème du brief', () => {
    const p = nouvellePartie({ graine: 1 });
    expect(p.phase).toBe('reglages');
    expect(p.joueurs).toEqual([]);
    expect(p.reglages.categories).toEqual([...IDS_GENERALES]);
    expect(p.reglages.modeVote).toBe('main-levee');
    expect(p.reglages.bareme).toEqual({ civil: 2, taupe: 10, ardoise: 6 });
    expect(BAREME_PAR_DEFAUT).toEqual({ civil: 2, taupe: 10, ardoise: 6 });
    expect(p.manche).toBeNull();
  });

  it('prend toutes les options d’un coup', () => {
    const p = nouvellePartie({
      graine: 7,
      noms: noms(6),
      composition: { taupes: 2, ardoises: 0 },
      categories: ['animaux', 'cuisine'],
      difficultes: [1],
      modeVote: 'secret',
      minuteurParole: 30,
      bareme: { civil: 1, taupe: 5, ardoise: 3 },
    });
    expect(p.joueurs.map((j) => j.nom)).toEqual(noms(6));
    expect(p.reglages.composition).toEqual({ taupes: 2, ardoises: 0 });
    expect(p.reglages.compositionManuelle).toBe(true);
    expect(p.reglages.categories).toEqual(['cuisine', 'animaux']); // ordre d'affichage
    expect(p.reglages.difficultes).toEqual([1]);
    expect(p.reglages.modeVote).toBe('secret');
    expect(p.reglages.minuteurParole).toBe(30);
    expect(p.reglages.bareme).toEqual({ civil: 1, taupe: 5, ardoise: 3 });
  });
});

describe('joueurs', () => {
  it('nettoie les noms et donne des identifiants stables', () => {
    const p = definirJoueurs(nouvellePartie({ graine: 1 }), ['  Alice ', 'Bruno   Martin', 'Chloé']);
    expect(p.joueurs.map((j) => j.nom)).toEqual(['Alice', 'Bruno Martin', 'Chloé']);
    expect(p.joueurs.map((j) => j.id)).toEqual(['j1', 'j2', 'j3']);
  });

  it('refuse les noms vides, en double (même à la casse ou à l’accent près) ou trop longs', () => {
    const p = nouvellePartie({ graine: 1 });
    expect(codeErreur(() => definirJoueurs(p, ['Alice', '   ', 'Chloé']))).toBe('nom-vide');
    expect(codeErreur(() => definirJoueurs(p, ['Alice', 'alice']))).toBe('nom-en-double');
    expect(codeErreur(() => definirJoueurs(p, ['Léa', 'Lea']))).toBe('nom-en-double');
    expect(codeErreur(() => definirJoueurs(p, ['Jean Paul', 'jean-paul']))).toBe('nom-en-double');
    expect(codeErreur(() => definirJoueurs(p, ['Alice', 'B'.repeat(21)]))).toBe('nom-trop-long');
    expect(definirJoueurs(p, ['Alice', 'B'.repeat(20)]).joueurs).toHaveLength(2);
  });

  it('refuse plus de 20 joueurs mais accepte une table incomplète pendant la saisie', () => {
    const p = nouvellePartie({ graine: 1 });
    const vingt = Array.from({ length: 20 }, (_, i) => `Joueur ${i + 1}`);
    expect(definirJoueurs(p, vingt).joueurs).toHaveLength(20);
    expect(codeErreur(() => definirJoueurs(p, [...vingt, 'Un de trop']))).toBe('nombre-joueurs');
    expect(definirJoueurs(p, ['Seul']).joueurs).toHaveLength(1);
  });

  it('ne lance pas de manche à moins de 3', () => {
    expect(codeErreur(() => lancerManche(partie(2)))).toBe('nombre-joueurs');
    expect(lancerManche(partie(3)).phase).toBe('distribution');
  });

  it('un joueur qui reste garde son identifiant et ses points', () => {
    let p = partie(4);
    p = { ...p, joueurs: p.joueurs.map((j, i) => ({ ...j, points: i * 2 })) };
    const q = definirJoueurs(p, ['chloé', 'Alice', 'Zoé']);
    expect(q.joueurs.map((j) => [j.id, j.nom, j.points])).toEqual([
      ['j3', 'chloé', 4],
      ['j1', 'Alice', 0],
      ['j5', 'Zoé', 0],
    ]);
  });

  it('ajouter, retirer, renommer, déplacer', () => {
    let p = partie(3);
    p = ajouterJoueur(p, 'Zoé');
    expect(p.joueurs.map((j) => j.nom)).toEqual(['Alice', 'Bruno', 'Chloé', 'Zoé']);
    p = { ...p, joueurs: p.joueurs.map((j) => (j.nom === 'Bruno' ? { ...j, points: 12 } : j)) };
    p = renommerJoueur(p, 'j2', '  Bru ');
    expect(p.joueurs[1]).toEqual({ id: 'j2', nom: 'Bru', points: 12 });
    expect(() => renommerJoueur(p, 'j2', 'alice')).toThrow(/Deux joueurs/);
    p = deplacerJoueur(p, 'j4', 0);
    expect(p.joueurs.map((j) => j.nom)).toEqual(['Zoé', 'Alice', 'Bru', 'Chloé']);
    p = deplacerJoueur(p, 'j4', 99);
    expect(p.joueurs.map((j) => j.nom)).toEqual(['Alice', 'Bru', 'Chloé', 'Zoé']);
    p = retirerJoueur(p, 'j1');
    expect(p.joueurs.map((j) => j.id)).toEqual(['j2', 'j3', 'j4']);
    expect(codeErreur(() => retirerJoueur(p, 'j99'))).toBe('joueur-inconnu');
  });

  it('ne modifie jamais la partie reçue', () => {
    const p = partie(5);
    const avant = JSON.stringify(p);
    ajouterJoueur(p, 'Zoé');
    definirComposition(p, { taupes: 2, ardoises: 0 });
    lancerManche(p);
    expect(JSON.stringify(p)).toBe(avant);
  });
});

describe('composition dans les réglages', () => {
  it('suit la suggestion tant qu’on n’y touche pas', () => {
    let p = partie(4);
    expect(p.reglages.composition).toEqual({ taupes: 1, ardoises: 0 });
    p = ajouterJoueur(p, 'Zoé');
    expect(p.reglages.composition).toEqual({ taupes: 1, ardoises: 1 });
    expect(p.reglages.compositionManuelle).toBe(false);
  });

  it('garde la composition choisie si elle tient encore, sinon revient à la suggestion', () => {
    let p = definirComposition(partie(7), { taupes: 1, ardoises: 0 });
    p = ajouterJoueur(p, 'Zoé');
    expect(p.reglages.composition).toEqual({ taupes: 1, ardoises: 0 });
    expect(p.reglages.compositionManuelle).toBe(true);

    let q = definirComposition(partie(7), { taupes: 2, ardoises: 1 });
    q = retirerJoueur(q, 'j1'); // 6 joueurs : 3 infiltrés contre 3 civils, refusé
    expect(q.reglages.composition).toEqual({ taupes: 1, ardoises: 1 });
    expect(q.reglages.compositionManuelle).toBe(false);
  });

  it('refuse une composition hors règle, et null revient à la suggestion', () => {
    const p = partie(5);
    expect(codeErreur(() => definirComposition(p, { taupes: 2, ardoises: 1 }))).toBe('composition');
    expect(codeErreur(() => definirComposition(partie(2), { taupes: 1, ardoises: 0 }))).toBe('composition');
    const q = definirComposition(definirComposition(p, { taupes: 2, ardoises: 0 }), null);
    expect(q.reglages.composition).toEqual({ taupes: 1, ardoises: 1 });
    expect(q.reglages.compositionManuelle).toBe(false);
  });

  it('accepte une Ardoise seule, sans taupe', () => {
    const p = definirComposition(partie(3), { taupes: 0, ardoises: 1 });
    expect(lancerManche(p).phase).toBe('distribution');
  });
});

describe('autres réglages', () => {
  it('catégories : au moins une, connues, avec des paires', () => {
    const p = partie(4);
    expect(codeErreur(() => definirCategories(p, []))).toBe('categories');
    expect(codeErreur(() => definirCategories(p, ['inconnue' as never]))).toBe('categories');
    expect(codeErreur(() => definirCategories(p, ['animaux'], []))).toBe('categories');
    expect(definirCategories(p, ['animaux', 'animaux']).reglages.categories).toEqual(['animaux']);
  });

  it('vote, minuteur, barème', () => {
    let p: Partie = partie(4);
    p = definirModeVote(p, 'secret');
    expect(p.reglages.modeVote).toBe('secret');
    expect(() => definirModeVote(p, 'autre' as never)).toThrow();
    p = definirMinuteur(p, 45);
    expect(p.reglages.minuteurParole).toBe(45);
    expect(definirMinuteur(p, null).reglages.minuteurParole).toBeNull();
    expect(() => definirMinuteur(p, 0)).toThrow();
    expect(() => definirMinuteur(p, 2.5)).toThrow();
    expect(() => definirBareme(p, { civil: -1, taupe: 1, ardoise: 1 })).toThrow();
    expect(definirBareme(p, { civil: 3, taupe: 8, ardoise: 5 }).reglages.bareme).toEqual({ civil: 3, taupe: 8, ardoise: 5 });
  });

  it('les réglages sont figés pendant une manche', () => {
    const p = lancerManche(partie(4));
    expect(codeErreur(() => ajouterJoueur(p, 'Zoé'))).toBe('phase');
    expect(codeErreur(() => definirComposition(p, null))).toBe('phase');
    expect(codeErreur(() => definirCategories(p, ['animaux']))).toBe('phase');
  });

  it('remettre les scores à zéro', () => {
    let p = partie(3);
    p = { ...p, joueurs: p.joueurs.map((j) => ({ ...j, points: 10 })) };
    expect(remettreScoresAZero(p).joueurs.every((j) => j.points === 0)).toBe(true);
  });
});
