import { describe, expect, it } from 'vitest';
import {
  continuer,
  deposerBulletin,
  lancerManche,
  marquerVu,
  ouvrirVote,
  tenterMot,
  votantsRestants,
  commencerParole,
} from './partie.js';
import { ANCIENNE_CARTE, IDS_CATEGORIES } from './mots.js';
import { problemesPartie, restaurer, serialiser } from './sauvegarde.js';
import { eliminerAMainLevee, idsDeRole, partie } from './outils-test.js';
import type { Partie } from './types.js';

/** Une manche jouée pas à pas, en gardant chaque étape. */
function etapes(): Partie[] {
  const l: Partie[] = [];
  let p = partie(7, undefined, { graine: 77 });
  l.push(p);
  p = lancerManche(p);
  l.push(p);
  for (const j of p.joueurs) p = marquerVu(p, j.id);
  l.push(p);
  p = commencerParole(p);
  l.push(p);
  p = ouvrirVote(p, 'secret');
  l.push(p);
  // Bulletins : la moitié, puis le reste (égalité possible : on suit le moteur).
  const ardoise = idsDeRole(p, 'ardoise')[0]!;
  for (const v of votantsRestants(p)) {
    p = deposerBulletin(p, v, v === ardoise ? p.manche!.vote!.candidats.find((c) => c !== v)! : ardoise);
    l.push(p);
  }
  expect(p.phase).toBe('elimination');
  p = continuer(p);
  l.push(p);
  expect(p.phase).toBe('ardoise');
  p = tenterMot(p, 'raté');
  l.push(p);
  p = continuer(p);
  l.push(p);
  for (const t of idsDeRole(p, 'taupe')) {
    p = eliminerAMainLevee(p, t);
    l.push(p);
    p = continuer(p);
    l.push(p);
  }
  expect(p.phase).toBe('fin');
  return l;
}

describe('sauvegarde et reprise', () => {
  const toutes = etapes();

  it('couvre toutes les étapes', () => {
    expect(new Set(toutes.map((p) => p.phase))).toEqual(
      new Set(['reglages', 'distribution', 'parole', 'vote', 'elimination', 'ardoise', 'fin']),
    );
  });

  it('à chaque étape, la partie relue est identique et cohérente', () => {
    for (const p of toutes) {
      expect(problemesPartie(p)).toEqual([]);
      const relue = restaurer(serialiser(p));
      expect(relue).toEqual(p);
      expect(restaurer(p)).toEqual(p); // un objet déjà parsé passe aussi
    }
  });

  it('une partie reprise après rechargement continue exactement comme l’autre (hasard compris)', () => {
    const a = partie(9, undefined, { graine: 2024 });
    const b = restaurer(serialiser(a));
    const suite = (p: Partie) => {
      let q = lancerManche(p);
      q = restaurer(JSON.stringify(q));
      for (const j of q.joueurs) q = marquerVu(q, j.id);
      return commencerParole(restaurer(serialiser(q)));
    };
    expect(suite(b)).toEqual(suite(a));
  });

  it('refuse une sauvegarde illisible, d’une autre version, ou trafiquée', () => {
    expect(() => restaurer('{pas du json')).toThrow(/illisible/);
    expect(() => restaurer('null')).toThrow(/version/);
    expect(() => restaurer(JSON.stringify({ version: 2 }))).toThrow(/version/);
    expect(() => restaurer(JSON.stringify({ version: 1 }))).toThrow(/incohérente/);

    const enVote = toutes.find((p) => p.phase === 'vote')!;
    const trafique = (f: (p: Partie) => void) => {
      const q = JSON.parse(serialiser(enVote)) as Partie;
      f(q);
      return () => restaurer(serialiser(q));
    };
    expect(trafique((q) => (q.manche!.roles[q.joueurs[0]!.id] = 'taupe'))).toThrow(/incohérente/);
    expect(trafique((q) => (q.manche!.motCivils = 'Autre chose'))).toThrow(/mots/);
    expect(trafique((q) => (q.phase = 'nimporte' as never))).toThrow(/étape/);
    expect(trafique((q) => (q.rng = -1))).toThrow(/hasard/);
    expect(trafique((q) => q.manche!.ordre.reverse())).not.toThrow(); // un autre ordre reste légal…
    expect(trafique((q) => q.manche!.ordre.pop())).toThrow(/ordre/); // …mais pas un survivant oublié
    expect(trafique((q) => (q.pairesJouees = ['inconnue']))).toThrow(/paire/);
    expect(trafique((q) => (q.joueurs[1]!.id = q.joueurs[0]!.id))).toThrow(/incohérente/);
  });

  it('une sauvegarde d’avant la carte des mots reste valable ; « tout coché » s’étend aux nouvelles catégories', () => {
    const avant = (categories: string[]) => {
      const q = JSON.parse(serialiser(toutes[0]!)) as Partie;
      q.reglages.categories = categories as Partie['reglages']['categories'];
      return restaurer(serialiser(q)).reglages.categories;
    };
    expect(avant([...ANCIENNE_CARTE].reverse())).toEqual([...IDS_CATEGORIES]);
    expect(avant(['cuisine', 'animaux'])).toEqual(['cuisine', 'animaux']);
    expect(avant(['desserts'])).toEqual(['desserts']);
  });
});
