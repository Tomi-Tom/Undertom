import { describe, expect, it } from 'vitest';

import type { Role } from '@undertom/engine';

import { genererCode, normaliserCode, type VueSalon } from './protocole.js';
import { DELAI_ABSENCE_MS, DELAI_PATRON_MS, Salon } from './salon.js';
import { Telephone, table } from './essais.js';

const NOMS6 = ['Alice', 'Bruno', 'Chloé', 'David', 'Émile', 'Fanny'];

/** Le téléphone de tel joueur du moteur. */
function telDe(tels: Telephone[], id: string): Telephone {
  const t = tels.find((x) => x.connecte && x.moi === id);
  if (!t) throw new Error(`personne pour ${id}`);
  return t;
}

/** Fait jouer la table jusqu'à la fin de manche ; chacun vote pour le premier candidat qui n'est pas lui. */
function jouerManche(salon: Salon, tels: Telephone[], hote: Telephone, opts: { cible?: (v: VueSalon) => string } = {}): void {
  for (let garde = 0; garde < 400; garde++) {
    const p = salon.partie;
    const presents = tels.filter((t) => t.connecte);
    if (p.phase === 'fin') return;
    if (p.phase === 'distribution') {
      for (const t of presents) if (t.vue.secret) t.envoyer({ t: 'vu' });
      continue;
    }
    if (p.phase === 'parole') {
      const v = hote.vue;
      const id = v.partie.manche?.ordre[v.parole?.pos ?? 0];
      if (id === undefined) {
        hote.envoyer({ t: 'ouvrir-vote' });
        continue;
      }
      telDe(presents, id).envoyer({ t: 'indice', mot: `indice-${garde}` });
      continue;
    }
    if (p.phase === 'vote') {
      for (const t of presents) {
        const v = t.vue.vote;
        if (!v || !v.votants.includes(t.moi) || v.ontVote.includes(t.moi)) continue;
        const cible = opts.cible ? opts.cible(t.vue) : (v.candidats.find((c) => c !== t.moi) as string);
        t.envoyer({ t: 'voter', cible });
      }
      continue;
    }
    if (p.phase === 'elimination') {
      hote.envoyer({ t: 'continuer' });
      continue;
    }
    if (p.phase === 'ardoise') {
      const m = p.manche;
      const elim = m?.eliminations[m.eliminations.length - 1];
      if (m && elim && !m.tentatives.some((x) => x.joueur === elim.joueur)) {
        const t = presents.find((x) => x.moi === elim.joueur);
        if (t) t.envoyer({ t: 'tenter', mot: 'pas-le-bon-mot' });
        else salon.tic();
      } else hote.envoyer({ t: 'continuer' });
      continue;
    }
    throw new Error(`phase inattendue ${p.phase}`);
  }
  throw new Error('la manche ne finit pas');
}

describe('les codes', () => {
  it('quatre lettres sans I ni O, relus sans casse ni espaces', () => {
    for (let i = 0; i < 200; i++) {
      const c = genererCode();
      expect(c).toMatch(/^[A-HJ-NP-Z]{4}$/);
      expect(normaliserCode(c.toLowerCase().split('').join(' '))).toBe(c);
    }
    expect(normaliserCode('kz-qb')).toBe('KZQB');
    expect(normaliserCode('KZO1')).toBeNull();
    expect(normaliserCode('ABCDE')).toBeNull();
    expect(normaliserCode('')).toBeNull();
  });
});

describe('entrer au salon', () => {
  it('le premier arrivé est le patron ; chacun reçoit un jeton et sa vue', () => {
    const { tels } = table(['Alice', 'Bruno', 'Chloé']);
    const [a, b] = tels as [Telephone, Telephone];
    expect(a.jeton).toBeTruthy();
    expect(a.vue.hote).toBe(a.moi);
    expect(b.vue.hote).toBe(a.moi);
    expect(b.vue.membres.map((m) => m.nom)).toEqual(['Alice', 'Bruno', 'Chloé']);
    expect(b.vue.partie.joueurs).toHaveLength(3);
    // Le jeton de l'un n'est jamais envoyé à un autre.
    expect(b.fil.join('')).not.toContain(a.jeton as string);
  });

  it('refuse un nom vide, réservé, trop long ou déjà pris (sans accents ni majuscules)', () => {
    const { salon } = table(['Chloé']);
    for (const nom of ['', '   ', 'Le Patron', 'x'.repeat(21), 'chloe', '​']) {
      const t = new Telephone(salon, nom).entrer();
      expect(t.derniereErreur()).toBeTruthy();
      expect(t.jeton).toBeNull();
    }
    const ok = new Telephone(salon, '  Zoé​  la   rousse ').entrer();
    expect(ok.vue.membres.at(-1)?.nom).toBe('Zoé la rousse');
  });

  it('pas plus de vingt membres', () => {
    const { salon } = table(Array.from({ length: 20 }, (_, i) => `M${i}`));
    const t = new Telephone(salon, 'Vingt-et-un').entrer();
    expect(t.derniereErreur()).toMatch(/complet/);
  });

  it('un message avant d’entrer, ou illisible, est refusé sans casser le salon', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé']);
    const t = new Telephone(salon, 'Intrus').brancher();
    t.envoyer({ t: 'lancer' });
    expect(t.derniereErreur()).toMatch(/Entrez/);
    salon.recevoir(t.cx, 'pas un objet');
    salon.recevoir(t.cx, { t: 42 });
    tels[0]?.envoyer({ t: 'inconnu' });
    expect(tels[0]?.derniereErreur()).toMatch(/inconnue/);
    expect(salon.partie.phase).toBe('reglages');
  });
});

describe('le patron', () => {
  it('seul le patron règle et lance ; les réglages passent par le moteur', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David']);
    const [a, b] = tels as [Telephone, Telephone];
    b.envoyer({ t: 'lancer' });
    expect(b.derniereErreur()).toMatch(/patron/);
    a.envoyer({ t: 'reglages', changement: { toursAvantVote: 2, minuteurParole: 45, modeVote: 'main-levee' } });
    expect(salon.partie.reglages.toursAvantVote).toBe(2);
    expect(b.vue.partie.reglages.minuteurParole).toBe(45);
    a.envoyer({ t: 'reglages', changement: { composition: { taupes: 3, ardoises: 0 } } });
    expect(a.derniereErreur()).toBeTruthy();
    a.envoyer({ t: 'reglages', changement: { toursAvantVote: 9 } });
    expect(a.derniereErreur()).toMatch(/tours/);
    a.envoyer({ t: 'lancer' });
    expect(salon.partie.phase).toBe('distribution');
  });

  it('le patron qui part passe la main ; le patron déconnecté aussi, après un délai', () => {
    const { salon, horloge, tels } = table(['Alice', 'Bruno', 'Chloé']);
    const [a, b, c] = tels as [Telephone, Telephone, Telephone];
    a.envoyer({ t: 'partir' });
    expect(c.vue.hote).toBe(b.moi);
    expect(c.vue.membres).toHaveLength(2);
    b.couper();
    horloge.avancer(DELAI_PATRON_MS - 1000);
    salon.tic();
    expect(c.vue.hote).toBe(b.moi);
    horloge.avancer(2000);
    salon.tic();
    expect(c.vue.hote).toBe(c.moi);
  });

  it('expulse un membre : il est prévenu, son jeton ne vaut plus rien', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David']);
    const [a, , , d] = tels as [Telephone, Telephone, Telephone, Telephone];
    a.envoyer({ t: 'expulser', joueur: d.moi });
    expect(d.recus.at(-1)).toEqual({ t: 'adieu', raison: 'expulse' });
    expect(a.vue.membres.map((m) => m.nom)).toEqual(['Alice', 'Bruno', 'Chloé']);
    const retour = new Telephone(salon, 'David');
    retour.jeton = d.jeton;
    retour.brancher();
    retour.envoyer({ t: 'entrer', jeton: d.jeton as string });
    expect(retour.derniereErreur()).toMatch(/plus gardée/);
  });

  it('cède sa place de patron', () => {
    const { tels } = table(['Alice', 'Bruno', 'Chloé']);
    const [a, b] = tels as [Telephone, Telephone];
    a.envoyer({ t: 'ceder', joueur: b.moi });
    expect(a.vue.hote).toBe(b.moi);
    a.envoyer({ t: 'lancer' });
    expect(a.derniereErreur()).toMatch(/patron/);
  });
});

describe('une manche en ligne', () => {
  it('se joue de bout en bout : judas, indices au carnet, vote, élimination, fin, manche suivante', () => {
    const { salon, tels } = table(NOMS6, 7);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'reglages', changement: { toursAvantVote: 2 } });
    hote.envoyer({ t: 'lancer' });
    expect(salon.partie.phase).toBe('distribution');
    // Chacun ne voit que son secret.
    for (const t of tels) expect(t.vue.secret?.joueur).toBe(t.moi);
    jouerManche(salon, tels, hote);
    const p = salon.partie;
    expect(p.phase).toBe('fin');
    expect(p.manche?.indices.length).toBeGreaterThan(0);
    // À la fin, tout est dévoilé à tous.
    for (const t of tels) {
      expect(t.vue.partie.manche?.motCivils).toBe(p.manche?.motCivils);
      expect(t.vue.partie.manche?.roles).toEqual(p.manche?.roles);
      expect(t.vue.secret).toBeNull();
    }
    hote.envoyer({ t: 'manche-suivante' });
    expect(salon.partie.phase).toBe('distribution');
    expect(salon.partie.manche?.numero).toBe(2);
  });

  it('seul celui dont c’est le tour peut noter son mot ; son propre mot secret est refusé', () => {
    const { salon, tels } = table(NOMS6, 3);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    expect(salon.partie.phase).toBe('parole');
    const ordre = salon.partie.manche?.ordre ?? [];
    const premier = telDe(tels, ordre[0] as string);
    const second = telDe(tels, ordre[1] as string);
    second.envoyer({ t: 'indice', mot: 'trop tôt' });
    expect(second.derniereErreur()).toMatch(/pas ton tour/);
    const sien = premier.vue.secret;
    if (sien?.type === 'mot') {
      premier.envoyer({ t: 'indice', mot: sien.mot.toUpperCase() });
      expect(premier.derniereErreur()).toMatch(/propre mot/);
    }
    premier.envoyer({ t: 'indice', mot: '  un   souvenir ' });
    expect(second.vue.partie.manche?.indices).toEqual([{ joueur: premier.moi, tour: 1, mot: 'un souvenir' }]);
    expect(second.vue.parole?.pos).toBe(1);
  });

  it('égalité au premier tour : on revote entre les ex æquo ; encore égalité : le sort', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David'], 11);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    hote.envoyer({ t: 'ouvrir-vote' });
    const ids = tels.map((t) => t.moi);
    const [a, b, c, d] = ids as [string, string, string, string];
    // a↔b, c↔d : 2-2.
    const votes: Record<string, string> = { [a]: b, [b]: a, [c]: a, [d]: b };
    for (const t of tels) t.envoyer({ t: 'voter', cible: votes[t.moi] as string });
    expect(hote.vue.scrutin?.suite).toBe('revote');
    expect(hote.vue.vote?.tourDeVote).toBe(2);
    expect([...(hote.vue.vote?.candidats ?? [])].sort()).toEqual([a, b].sort());
    // Revote : a et b ne votent pas pour eux-mêmes.
    const revote: Record<string, string> = { [a]: b, [b]: a, [c]: a, [d]: b };
    for (const t of tels) t.envoyer({ t: 'voter', cible: revote[t.moi] as string });
    expect(hote.vue.scrutin?.suite).toBe('tirage');
    expect([a, b]).toContain(hote.vue.scrutin?.designe);
    expect(salon.partie.phase).toBe('elimination');
  });

  it('vote secret : personne ne sait qui a voté contre qui ; à découvert : tout le monde', () => {
    const { tels } = table(['Alice', 'Bruno', 'Chloé', 'David'], 5);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    hote.envoyer({ t: 'ouvrir-vote' });
    const [a, b] = tels as [Telephone, Telephone];
    a.envoyer({ t: 'voter', cible: b.moi });
    expect(b.vue.vote?.ontVote).toEqual([a.moi]);
    expect(b.vue.vote?.bulletins).toBeNull();
    expect(b.vue.vote?.monBulletin).toBeNull();
    expect(a.vue.vote?.monBulletin).toBe(b.moi);
    expect(b.vue.partie.manche?.vote?.bulletins).toEqual({});
    a.envoyer({ t: 'voter', cible: tels[2]?.moi as string });
    expect(a.derniereErreur()).toMatch(/déjà/);
  });

  it('l’Ardoise raccompagnée tente le culot, elle seule', () => {
    // On cherche une graine où l'Ardoise existe, puis on la fait éliminer.
    const { salon, tels } = table(NOMS6, 1);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    const ardoise = Object.entries(salon.partie.manche?.roles ?? {}).find(([, r]) => r === 'ardoise')?.[0] as string;
    expect(ardoise).toBeTruthy();
    for (const t of tels) t.envoyer({ t: 'vu' });
    hote.envoyer({ t: 'ouvrir-vote' });
    for (const t of tels) {
      const cible = t.moi === ardoise ? (tels.find((x) => x.moi !== ardoise)?.moi as string) : ardoise;
      t.envoyer({ t: 'voter', cible });
    }
    expect(salon.partie.phase).toBe('elimination');
    expect(hote.vue.partie.manche?.roles[ardoise]).toBe('ardoise');
    // L'Ardoise peut ouvrir son culot elle-même.
    telDe(tels, ardoise).envoyer({ t: 'continuer' });
    expect(salon.partie.phase).toBe('ardoise');
    const autre = tels.find((x) => x.moi !== ardoise) as Telephone;
    autre.envoyer({ t: 'tenter', mot: 'triche' });
    expect(autre.derniereErreur()).toMatch(/Seule/);
    const mot = salon.partie.manche?.motCivils as string;
    // Avant sa tentative, l'Ardoise ne connaît pas le mot.
    expect(telDe(tels, ardoise).fil.join('')).not.toContain(`"${mot}"`);
    telDe(tels, ardoise).envoyer({ t: 'tenter', mot });
    expect(salon.partie.manche?.tentatives[0]?.reussie).toBe(true);
    expect(autre.vue.partie.manche?.motCivils).toBe(mot);
    hote.envoyer({ t: 'continuer' });
    expect(salon.partie.phase).toBe('fin');
    expect(salon.partie.manche?.resultat?.camp).toBe('ardoise');
  });

  it('le patron peut ramener tout le monde au salon en pleine manche', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé']);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    hote.envoyer({ t: 'au-salon' });
    expect(salon.partie.phase).toBe('reglages');
    expect(tels[1]?.vue.secret).toBeNull();
  });
});

describe('rien ne fuit', () => {
  for (const graine of [1, 2, 3, 4, 5, 6, 7, 8]) {
    it(`graine ${graine} : aucun mot ni rôle étranger ne passe sur le fil avant la fin`, () => {
      const noms = graine % 2 ? NOMS6 : [...NOMS6, 'Gaston', 'Hélène', 'Inès'];
      const { salon, tels } = table(noms, graine);
      const hote = tels[0] as Telephone;
      hote.envoyer({ t: 'reglages', changement: { toursAvantVote: 2, modeVote: graine % 3 ? 'secret' : 'main-levee' } });
      const avant = tels.map((t) => t.fil.length);
      hote.envoyer({ t: 'lancer' });
      const m0 = salon.partie.manche;
      if (!m0) throw new Error('pas de manche');
      const roles = { ...m0.roles };
      const { motCivils, motTaupes } = m0;
      // Jouer jusqu'à la fin, en notant où commence la fin sur chaque fil.
      jouerManche(salon, tels, hote);
      for (const [i, t] of tels.entries()) {
        const moi = t.moi;
        const role = roles[moi] as Role;
        const fil = t.fil.slice(avant[i]);
        // Les messages d'avant la fin : jusqu'au premier état en phase « fin ».
        const iFin = fil.findIndex((x) => x.includes('"phase":"fin"'));
        const avantFin = (iFin < 0 ? fil : fil.slice(0, iFin)).join('\n');
        const trouve = salon.partie.manche?.tentatives.some((x) => x.reussie) ?? false;
        if (role !== 'civil' && !trouve) expect(avantFin, `${t.nom} (${role}) voit le mot des civils`).not.toContain(`"${motCivils}"`);
        // Témoin : chacun reçoit bien son propre mot (le contrôle n'est pas aveugle).
        if (role === 'civil') expect(avantFin).toContain(`"${motCivils}"`);
        if (role === 'taupe') expect(avantFin).toContain(`"${motTaupes}"`);
        if (role !== 'taupe') expect(avantFin, `${t.nom} (${role}) voit le mot de la taupe`).not.toContain(`"${motTaupes}"`);
        expect(avantFin).not.toMatch(/"rng":[1-9]/);
        expect(avantFin).not.toMatch(/"pairesJouees":\["/);
        // Les rôles : jamais celui d'un autre tant qu'il n'est pas raccompagné.
        for (const brut of iFin < 0 ? fil : fil.slice(0, iFin)) {
          const msg = JSON.parse(brut) as { t: string; vue?: VueSalon };
          if (msg.t !== 'etat' || !msg.vue?.partie.manche) continue;
          const mv = msg.vue.partie.manche;
          const sortis = new Set(mv.eliminations.map((e) => e.joueur));
          for (const [id, r] of Object.entries(mv.roles)) {
            if (sortis.has(id)) expect(r).toBe(roles[id]);
            else if (id === moi) expect(r).toBe(role === 'ardoise' ? 'ardoise' : 'civil');
            else expect(r, `${t.nom} voit le rôle de ${id}`).toBe('civil');
          }
          if (msg.vue.secret) expect(msg.vue.secret.joueur).toBe(moi);
          if (msg.vue.vote?.mode === 'secret') expect(msg.vue.vote.bulletins).toBeNull();
          expect(msg.vue.partie.manche.motTaupes).toBe('');
          expect(msg.vue.partie.manche.paireId).toBe('');
        }
        // Un autre que soi n'a jamais de jeton de reprise sur notre fil.
        for (const autre of tels) if (autre !== t) expect(t.fil.join('')).not.toContain(autre.jeton as string);
      }
    });
  }
});

describe('les absences et la reprise', () => {
  it('un rechargement reprend la place avec le jeton, au même point de la partie', () => {
    const { salon, tels } = table(NOMS6, 9);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    const b = tels[1] as Telephone;
    const mot = b.vue.secret;
    b.couper();
    const nouveau = new Telephone(salon, 'Bruno');
    nouveau.jeton = b.jeton;
    nouveau.entrer();
    expect(nouveau.vue.moi).toBe(b.moi);
    expect(nouveau.vue.secret).toEqual(mot);
    expect(salon.sieges).toHaveLength(6);
  });

  it('un second onglet prend la place, le premier est prévenu', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé']);
    const b = tels[1] as Telephone;
    const autre = new Telephone(salon, 'Bruno');
    autre.jeton = b.jeton;
    autre.entrer();
    expect(b.recus.at(-1)).toEqual({ t: 'adieu', raison: 'remplace' });
    expect(autre.vue.membres.find((m) => m.nom === 'Bruno')?.connecte).toBe(true);
  });

  it('un joueur déconnecté ne bloque pas : judas, tour de parole, vote passent après le délai', () => {
    const { salon, horloge, tels } = table(NOMS6, 4);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    const parti = tels[3] as Telephone;
    const idParti = parti.moi;
    parti.couper();
    for (const t of tels) if (t !== parti) t.envoyer({ t: 'vu' });
    expect(salon.partie.phase).toBe('distribution');
    horloge.avancer(DELAI_ABSENCE_MS);
    salon.tic();
    expect(salon.partie.phase).toBe('parole');
    expect(hote.vue.membres.find((m) => m.id === idParti)?.absent).toBe(true);
    // Son tour passe tout seul.
    const vivants = tels.filter((t) => t !== parti);
    for (let k = 0; k < 10 && hote.vue.parole && hote.vue.parole.pos < (hote.vue.partie.manche?.ordre.length ?? 0); k++) {
      const id = hote.vue.partie.manche?.ordre[hote.vue.parole.pos] as string;
      telDe(vivants, id).envoyer({ t: 'indice', mot: `mot${k}` });
    }
    expect(hote.vue.parole?.passes).toContain(idParti);
    hote.envoyer({ t: 'ouvrir-vote' });
    // Tous les présents votent : le dépouillement n'attend pas l'absent (abstention).
    for (const t of vivants) {
      const cible = (hote.vue.vote?.candidats ?? []).find((c) => c !== t.moi && c !== idParti) as string;
      t.envoyer({ t: 'voter', cible: t === hote ? (tels[1]?.moi as string) : (tels[1] === t ? hote.moi : cible) });
    }
    expect(hote.vue.scrutin?.abstentions).toBe(1);
  });

  it('le patron passe le tour d’un distrait et clôt le vote', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David'], 8);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    const premier = salon.partie.manche?.ordre[0];
    hote.envoyer({ t: 'passer' });
    expect(hote.vue.parole?.passes).toEqual([premier]);
    hote.envoyer({ t: 'ouvrir-vote' });
    const [a, b] = tels as [Telephone, Telephone];
    a.envoyer({ t: 'voter', cible: b.moi });
    hote.envoyer({ t: 'clore-vote' });
    expect(hote.vue.scrutin?.abstentions).toBe(3);
    expect(salon.partie.phase).toBe('elimination');
  });

  it('le minuteur fait passer le tour', () => {
    const { salon, horloge, tels } = table(['Alice', 'Bruno', 'Chloé'], 2);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'reglages', changement: { minuteurParole: 30 } });
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    expect(hote.vue.parole?.jusqua).toBe(horloge.t + 30_000);
    horloge.avancer(36_000);
    salon.tic();
    expect(hote.vue.parole?.pos).toBe(1);
  });

  it('qui part en pleine manche devient un fantôme jusqu’à la fin, puis disparaît', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé', 'David'], 6);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    const d = tels[3] as Telephone;
    d.envoyer({ t: 'partir' });
    expect(d.recus.at(-1)).toEqual({ t: 'adieu', raison: 'parti' });
    d.connecte = false;
    expect(hote.vue.membres.find((m) => m.nom === 'David')?.parti).toBe(true);
    jouerManche(salon, tels, hote);
    hote.envoyer({ t: 'manche-suivante' });
    expect(salon.partie.joueurs.map((j) => j.nom)).toEqual(['Alice', 'Bruno', 'Chloé']);
  });

  it('qui arrive en pleine manche attend la suivante, puis s’assoit', () => {
    const { salon, tels } = table(['Alice', 'Bruno', 'Chloé'], 12);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    const z = new Telephone(salon, 'Zoé').entrer();
    tels.push(z);
    expect(z.vue.secret).toBeNull();
    expect(z.vue.membres.find((m) => m.nom === 'Zoé')?.enJeu).toBe(false);
    z.envoyer({ t: 'vu' });
    expect(z.derniereErreur()).toMatch(/prochaine manche/);
    jouerManche(salon, tels, hote);
    hote.envoyer({ t: 'manche-suivante' });
    expect(salon.partie.joueurs.map((j) => j.nom)).toContain('Zoé');
    expect(z.vue.secret?.joueur).toBe(z.moi);
  });

  it('l’état se sérialise et un salon repris le continue', () => {
    const { salon, tels } = table(NOMS6, 13);
    const hote = tels[0] as Telephone;
    hote.envoyer({ t: 'lancer' });
    for (const t of tels) t.envoyer({ t: 'vu' });
    const e = JSON.parse(JSON.stringify(salon.serialiser()));
    const repris = new Salon('KZQB', {}, e);
    const t = new Telephone(repris, 'Alice');
    t.jeton = hote.jeton;
    t.entrer();
    expect(t.vue.partie.phase).toBe('parole');
    expect(t.vue.hote).toBe(t.moi);
  });
});
