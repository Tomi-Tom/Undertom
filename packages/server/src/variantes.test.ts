/**
 * Les variantes de la maison au salon : seul le patron les règle, le salon
 * les applique, et à l'aveugle rien ne dit sur le fil si un raccompagné était
 * taupe ou Ardoise.
 */

import { describe, expect, it } from 'vitest';

import type { Partie, Role } from '@undertom/engine';

import type { VueSalon } from './protocole.js';
import type { Salon } from './salon.js';
import { Telephone, table } from './essais.js';

const NOMS6 = ['Alice', 'Bruno', 'Chloé', 'David', 'Émile', 'Fanny'];

function telDe(tels: Telephone[], id: string): Telephone {
  const t = tels.find((x) => x.connecte && x.moi === id);
  if (!t) throw new Error(`personne pour ${id}`);
  return t;
}

/**
 * Joue la manche jusqu'au bout. Tout le monde vote contre l'Ardoise tant
 * qu'elle est à table (c'est elle dont le secret compte), puis contre le
 * premier candidat qui n'est pas soi.
 */
function jouerManche(salon: Salon, tels: Telephone[], hote: Telephone, cible: (p: Partie, moi: string, candidats: string[]) => string): void {
  for (let garde = 0; garde < 400; garde++) {
    const p = salon.partie;
    if (p.phase === 'fin') return;
    if (p.phase === 'distribution') {
      for (const t of tels) if (t.vue.secret) t.envoyer({ t: 'vu' });
      continue;
    }
    if (p.phase === 'parole') {
      const v = hote.vue;
      const id = v.partie.manche?.ordre[v.parole?.pos ?? 0];
      if (id === undefined) hote.envoyer({ t: 'ouvrir-vote' });
      else telDe(tels, id).envoyer({ t: 'indice', mot: `indice-${garde}` });
      continue;
    }
    if (p.phase === 'vote') {
      for (const t of tels) {
        const v = t.vue.vote;
        if (!v || !v.votants.includes(t.moi) || v.ontVote.includes(t.moi)) continue;
        t.envoyer({ t: 'voter', cible: cible(p, t.moi, v.candidats) });
      }
      continue;
    }
    if (p.phase === 'elimination') {
      hote.envoyer({ t: 'continuer' });
      continue;
    }
    if (p.phase === 'ardoise') {
      const m = p.manche!;
      const elim = m.eliminations[m.eliminations.length - 1]!;
      if (!m.tentatives.some((x) => x.joueur === elim.joueur)) telDe(tels, elim.joueur).envoyer({ t: 'tenter', mot: 'pas-le-bon-mot' });
      else hote.envoyer({ t: 'continuer' });
      continue;
    }
  }
  throw new Error('la manche ne finit pas');
}

const contreLArdoise = (p: Partie, moi: string, candidats: string[]): string => {
  const ardoise = candidats.find((c) => c !== moi && p.manche?.roles[c] === 'ardoise');
  return ardoise ?? (candidats.find((c) => c !== moi) as string);
};

describe('régler les variantes au salon', () => {
  it('le patron règle barème, minuteur et variantes ; un autre ne peut pas ; le moteur garde ses bornes', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David']);
    const [a, b] = tels as [Telephone, Telephone];
    a.envoyer({
      t: 'reglages',
      changement: { minuteurParole: 90, bareme: { civil: 3, taupe: 12, ardoise: 5 }, devoilement: 'camp', derniereChance: false, ardoiseEnPremier: true },
    });
    expect(salon.partie.reglages).toMatchObject({
      minuteurParole: 90,
      bareme: { civil: 3, taupe: 12, ardoise: 5 },
      devoilement: 'camp',
      derniereChance: false,
      ardoiseEnPremier: true,
    });
    // Tout le monde lit les règles de la table.
    expect(b.vue.partie.reglages.devoilement).toBe('camp');
    expect(b.vue.partie.reglages.bareme.taupe).toBe(12);

    b.envoyer({ t: 'reglages', changement: { derniereChance: true } });
    expect(b.derniereErreur()).toMatch(/patron/);
    expect(salon.partie.reglages.derniereChance).toBe(false);

    a.envoyer({ t: 'reglages', changement: { bareme: { civil: -2, taupe: 1, ardoise: 1 } } });
    expect(a.derniereErreur()).toMatch(/points/);
    a.envoyer({ t: 'reglages', changement: { bareme: 'beaucoup' } as unknown as { bareme: undefined } });
    expect(a.derniereErreur()).toMatch(/Barème/);
    a.envoyer({ t: 'reglages', changement: { devoilement: 'rien' } as unknown as { devoilement: 'role' } });
    expect(a.derniereErreur()).toMatch(/Dévoilement/);
    expect(salon.partie.reglages.devoilement).toBe('camp');

    a.envoyer({ t: 'lancer' });
    a.envoyer({ t: 'reglages', changement: { derniereChance: true } });
    expect(a.derniereErreur()).toMatch(/pendant une manche/);
  });
});

describe('la dernière chance de l’Ardoise, au salon', () => {
  it('sans dernière chance, l’Ardoise raccompagnée ne tente rien et ne reprend pas la main', () => {
    const { salon, tels } = table(NOMS6, 1);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'reglages', changement: { derniereChance: false } });
    hote.envoyer({ t: 'lancer' });
    const ardoise = Object.entries(salon.partie.manche!.roles).find(([, r]) => r === 'ardoise')![0];
    for (const t of tels) t.envoyer({ t: 'vu' });
    hote.envoyer({ t: 'ouvrir-vote' });
    for (const t of tels) t.envoyer({ t: 'voter', cible: t.moi === ardoise ? (tels.find((x) => x.moi !== ardoise)!.moi) : ardoise });
    expect(salon.partie.phase).toBe('elimination');
    // Elle n'a pas la main : seul le patron fait suivre.
    const tel = telDe(tels, ardoise);
    tel.envoyer({ t: 'continuer' });
    expect(tel.derniereErreur()).toMatch(/patron/);
    expect(salon.partie.phase).toBe('elimination');
    hote.envoyer({ t: 'continuer' });
    expect(salon.partie.phase).not.toBe('ardoise');
    expect(salon.partie.manche!.tentatives).toEqual([]);
  });

  it('« fin après l’élimination » tient compte de la variante', () => {
    // Quatre joueurs, une Ardoise seule : la raccompagner sans dernière chance finit la manche.
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David'], 3);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'reglages', changement: { composition: { taupes: 0, ardoises: 1 }, derniereChance: false } });
    hote.envoyer({ t: 'lancer' });
    const ardoise = Object.entries(salon.partie.manche!.roles).find(([, r]) => r === 'ardoise')![0];
    for (const t of tels) t.envoyer({ t: 'vu' });
    hote.envoyer({ t: 'ouvrir-vote' });
    for (const t of tels) t.envoyer({ t: 'voter', cible: t.moi === ardoise ? (tels.find((x) => x.moi !== ardoise)!.moi) : ardoise });
    expect(salon.partie.phase).toBe('elimination');
    expect(hote.vue.finApresElimination).toBe(true);
  });
});

describe('à l’aveugle, rien ne fuit', () => {
  for (const graine of [1, 2, 3, 4, 5, 6]) {
    it(`graine ${graine} : un raccompagné n’est que civil ou infiltré sur le fil, jusqu’à la dernière chance ou la fin`, () => {
      const { salon, tels } = table(NOMS6, graine);
      const hote = tels[0] as Telephone;
      const avecChance = graine % 2 === 1;
      hote.envoyer({
        t: 'reglages',
        changement: { composition: { taupes: 1, ardoises: 1 }, devoilement: 'camp', derniereChance: avecChance, modeVote: 'main-levee' },
      });
      const avant = tels.map((t) => t.fil.length);
      hote.envoyer({ t: 'lancer' });
      const roles = { ...salon.partie.manche!.roles } as Record<string, Role>;
      jouerManche(salon, tels, hote, contreLArdoise);
      let ardoiseVue = false;
      for (const [i, t] of tels.entries()) {
        const fil = t.fil.slice(avant[i]);
        const iFin = fil.findIndex((x) => x.includes('"phase":"fin"'));
        for (const brut of iFin < 0 ? fil : fil.slice(0, iFin)) {
          const msg = JSON.parse(brut) as { t: string; vue?: VueSalon };
          const mv = msg.vue?.partie.manche;
          if (msg.t !== 'etat' || !mv) continue;
          const phase = msg.vue!.partie.phase;
          const derniere = mv.eliminations[mv.eliminations.length - 1];
          const ouverte = (id: string) => (phase === 'ardoise' && derniere?.joueur === id) || mv.tentatives.some((x) => x.joueur === id);
          for (const e of mv.eliminations) {
            const vrai = roles[e.joueur]!;
            let attendu: Role = vrai === 'civil' ? 'civil' : 'taupe';
            if (vrai === 'ardoise' && (ouverte(e.joueur) || e.joueur === t.moi)) attendu = 'ardoise';
            if (attendu === 'ardoise') ardoiseVue = true;
            expect(e.role, `${t.nom} voit ${e.joueur} (${vrai}) en ${phase}`).toBe(attendu);
            expect(mv.roles[e.joueur]).toBe(attendu);
            const ev = mv.journal.find((x) => x.type === 'elimination' && x.joueur === e.joueur);
            expect(ev && ev.type === 'elimination' ? ev.role : null).toBe(attendu);
          }
          // « La manche finit après cet intrus » trahirait la taupe (l'Ardoise, elle, a encore sa chance).
          if (phase === 'elimination' && avecChance && derniere && roles[derniere.joueur] !== 'civil') {
            expect(msg.vue!.finApresElimination).toBe(false);
          }
          // Personne n'apprend « ardoise » d'un autre avant qu'elle ouvre sa chance.
          const ardoises = Object.keys(roles).filter((id) => roles[id] === 'ardoise' && id !== t.moi);
          for (const id of ardoises) {
            if (!ouverte(id)) expect(mv.roles[id], `${t.nom} devine l’Ardoise`).not.toBe('ardoise');
          }
        }
      }
      // Témoin : l'Ardoise a bien été raccompagnée (sinon le test ne prouve rien).
      expect(salon.partie.manche!.eliminations.some((e) => e.role === 'ardoise')).toBe(true);
      // Avec la dernière chance, elle s'est dévoilée en la tentant.
      if (avecChance) expect(ardoiseVue).toBe(true);
    });
  }
});
