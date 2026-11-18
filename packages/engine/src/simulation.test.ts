/**
 * Banc d'essai : 10 000 manches tirées au hasard, de 3 à 20 joueurs, toutes
 * compositions légales, les deux modes de vote, des égalités, des Ardoises
 * qui trouvent ou non. Après chaque action : aucune exception, aucun état
 * impossible (`problemesPartie`), aucune fuite de rôle dans la vue secrète.
 */
import { describe, expect, it } from 'vitest';
import { compositionValide, infiltresMax } from './composition.js';
import { IDS_CATEGORIES } from './mots.js';
import {
  annulerVote,
  choixPossibles,
  commencerParole,
  continuer,
  definirCategories,
  definirComposition,
  departagerAuSort,
  deposerBulletin,
  designer,
  definirToursAvantVote,
  definirVariantes,
  lancerManche,
  mancheSuivante,
  marquerVu,
  noterIndice,
  nouvellePartie,
  ouvrirVote,
  tourSuivant,
  toursRestants,
  revelation,
  tenterMot,
  votantsRestants,
  vueSecrete,
} from './partie.js';
import { Hasard } from './rng.js';
import { problemesPartie, restaurer, serialiser } from './sauvegarde.js';
import { noms } from './outils-test.js';
import type { Camp, Partie } from './types.js';

const MANCHES = 10_000;

function verifier(p: Partie): void {
  const pb = problemesPartie(p);
  if (pb.length > 0) throw new Error(`État impossible (${p.phase}) : ${pb.join(' ; ')}`);
}

describe('simulation', () => {
  it(`${MANCHES} manches aléatoires sans exception ni état impossible`, () => {
    const h = new Hasard(20261118);
    const camps: Record<Camp, number> = { civils: 0, infiltres: 0, ardoise: 0 };
    const parTirage = { oui: 0 };
    let egalites = 0;
    let manches = 0;
    let reprises = 0;
    let tours = 0;
    let annulations = 0;

    while (manches < MANCHES) {
      // Une soirée : réglages au hasard.
      const n = 3 + h.entier(18);
      let p = nouvellePartie({ graine: h.entier(2 ** 32), noms: noms(n) });
      const max = infiltresMax(n);
      let t = h.entier(max + 1);
      let a = h.entier(Math.min(2, max - t) + 1);
      if (t + a === 0) t = 1;
      if (compositionValide(n, { taupes: t, ardoises: a })) p = definirComposition(p, { taupes: t, ardoises: a });
      if (h.entier(3) === 0) {
        const cats = IDS_CATEGORIES.filter(() => h.pile());
        if (cats.length > 0) p = definirCategories(p, cats);
      }
      p = definirToursAvantVote(p, 1 + h.entier(3));
      // Une soirée sur deux joue avec des variantes de la maison.
      if (h.pile()) {
        p = definirVariantes(p, { devoilement: h.pile() ? 'camp' : 'role', derniereChance: h.pile(), ardoiseEnPremier: h.pile() });
      }
      verifier(p);
      p = lancerManche(p);
      const mancheParSoiree = 1 + h.entier(6);

      for (let k = 0; k < mancheParSoiree && manches < MANCHES; k++) {
        if (k > 0) p = mancheSuivante(p);
        verifier(p);
        const totalAvant = p.joueurs.reduce((s, j) => s + j.points, 0);

        // Distribution, dans un ordre quelconque.
        for (const id of h.melanger(p.joueurs.map((j) => j.id))) {
          const v = vueSecrete(p, id);
          const role = p.manche!.roles[id];
          if (role === 'ardoise') expect(v.type).toBe('ardoise');
          else expect(v).toEqual({ joueur: id, nom: v.nom, type: 'mot', mot: role === 'taupe' ? p.manche!.motTaupes : p.manche!.motCivils });
          p = marquerVu(p, id);
        }
        p = commencerParole(p);
        verifier(p);

        let actions = 0;
        while (p.phase !== 'fin') {
          if (++actions > 40 * n) throw new Error('La manche ne finit pas');
          if (h.entier(25) === 0) {
            p = restaurer(serialiser(p));
            reprises++;
          }
          switch (p.phase) {
            case 'parole': {
              if (!p.reglages.ardoiseEnPremier) expect(p.manche!.roles[p.manche!.ordre[0]!]).not.toBe('ardoise');
              // Un mot noté au carnet de temps en temps (jamais le sien : refusé ailleurs).
              if (h.pile()) p = noterIndice(p, h.choisir(p.manche!.ordre), `indice ${p.manche!.tour}`);
              // Les tours prévus, ou le vote plus tôt une fois sur six.
              if (toursRestants(p) > 0 && h.entier(6) > 0) {
                p = tourSuivant(p);
                tours++;
              } else p = ouvrirVote(p, h.pile() ? 'secret' : 'main-levee');
              break;
            }
            case 'vote': {
              const v = p.manche!.vote!;
              if (v.tourDeVote === 1 && Object.keys(v.bulletins).length === 0 && h.entier(30) === 0) {
                p = annulerVote(p);
                annulations++;
              } else if (v.mode === 'main-levee') {
                if (h.entier(6) === 0) {
                  const parmi = h.melanger(v.candidats).slice(0, 2 + h.entier(v.candidats.length - 1));
                  p = departagerAuSort(p, parmi);
                } else {
                  p = designer(p, h.choisir(v.candidats));
                }
              } else {
                const votant = votantsRestants(p)[0]!;
                // Des voix concentrées pour avoir des majorités, dispersées pour des égalités.
                const choix = choixPossibles(p, votant);
                const cible = h.entier(3) === 0 ? choix[0]! : h.choisir(choix);
                p = deposerBulletin(p, votant, cible);
                if (p.manche!.journal.at(-1)?.type === 'egalite') egalites++;
              }
              break;
            }
            case 'elimination':
              if (p.manche!.eliminations.at(-1)!.par === 'tirage') parTirage.oui++;
              p = continuer(p);
              break;
            case 'ardoise': {
              const m = p.manche!;
              const r = h.entier(4);
              const mot =
                r === 0 ? `  L'${m.motCivils.toUpperCase()}${/[sx]$/i.test(m.motCivils) ? '' : 'S'} ` : r === 1 ? m.motCivils : r === 2 ? m.motTaupes : 'je ne sais pas';
              p = tenterMot(p, mot);
              const tentative = p.manche!.tentatives.at(-1)!;
              expect(tentative.reussie).toBe(r <= 1);
              p = continuer(p);
              break;
            }
            default:
              throw new Error(`Étape inattendue ${p.phase}`);
          }
          verifier(p);
        }

        // Fin : la révélation est complète et les points s'additionnent.
        const r = revelation(p);
        camps[r.camp]++;
        const gagnes = r.joueurs.reduce((s, j) => s + j.pointsManche, 0);
        expect(p.joueurs.reduce((s, j) => s + j.points, 0)).toBe(totalAvant + gagnes);
        if (r.camp === 'ardoise') expect(r.joueurs.filter((j) => j.gagnant)).toHaveLength(1);
        manches++;
      }
    }

    expect(manches).toBe(MANCHES);
    // Chaque issue doit être survenue, sinon la simulation ne prouve pas grand-chose.
    expect(camps.civils).toBeGreaterThan(100);
    expect(camps.infiltres).toBeGreaterThan(100);
    expect(camps.ardoise).toBeGreaterThan(100);
    expect(egalites).toBeGreaterThan(100);
    expect(parTirage.oui).toBeGreaterThan(100);
    expect(reprises).toBeGreaterThan(100);
    expect(tours).toBeGreaterThan(1000);
    expect(annulations).toBeGreaterThan(100);
  }, 300_000);
});
