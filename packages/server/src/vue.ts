/**
 * Ce que chaque téléphone a le droit de voir. Le seul filtre du salon.
 *
 * La partie du moteur contient tout : les deux mots, tous les rôles, le
 * hasard. Avant la fin de manche, on n'en envoie qu'une copie masquée :
 *  - les deux mots sont vidés (chacun reçoit le sien à part, dans `secret`) ;
 *    le mot des civils réapparaît seulement si l'Ardoise l'a trouvé ;
 *  - la paire, sa catégorie et sa difficulté sont tues (la catégorie
 *    soufflerait le thème à l'Ardoise) ;
 *  - les rôles non révélés sont tous écrits « civil » ; seuls les éliminés
 *    montrent le leur — et le joueur lui-même voit « ardoise » s'il l'est,
 *    puisqu'il le sait (une taupe, elle, se croit civile : « civil ») ;
 *  - le hasard (`rng`) et les paires déjà jouées sont retirés ;
 *  - en vote secret, aucun bulletin ;
 *  - à l'aveugle (variante `devoilement: 'camp'`), un infiltré raccompagné
 *    n'est écrit que « taupe » — c'est-à-dire « infiltré » — partout (rôles,
 *    éliminations, journal), sauf l'Ardoise une fois sa dernière chance
 *    ouverte, et sauf pour l'Ardoise elle-même, qui sait ce qu'elle est.
 * À la fin de manche, tout est dévoilé, sauf le hasard.
 */

import { roleAnnonce, vueSecrete, type Partie, type Role } from '@undertom/engine';

import type { MembreVue, VueSalon } from './protocole.js';
import type { EtatSalon, Siege } from './salon.js';

const PHASES_SECRETES = new Set(['distribution', 'parole', 'vote', 'elimination', 'ardoise']);

export function partieMasquee(p: Partie, moi: string | null): Partie {
  const q: Partie = structuredClone(p);
  q.rng = 0;
  q.pairesJouees = [];
  const m = q.manche;
  if (m === null || q.phase === 'fin' || q.phase === 'reglages') return q;
  const trouve = m.tentatives.some((t) => t.reussie);
  m.motCivils = trouve ? p.manche?.motCivils ?? '' : '';
  m.motTaupes = '';
  m.paireId = '';
  m.categorie = q.reglages.categories[0] ?? m.categorie;
  m.difficulte = 1;
  const reveles = new Set(m.eliminations.map((e) => e.joueur));
  /** Ce que la table sait d'un raccompagné ; à l'aveugle, « taupe » vaut « infiltré ». */
  const connu = (id: string, role: Role): Role => {
    if (id === moi && role === 'ardoise') return 'ardoise';
    const annonce = roleAnnonce(p, id);
    return annonce === 'infiltre' || annonce === null ? (role === 'civil' ? 'civil' : 'taupe') : annonce;
  };
  const roles: Record<string, Role> = {};
  for (const [id, role] of Object.entries(m.roles)) {
    if (reveles.has(id)) roles[id] = connu(id, role);
    else if (id === moi && role === 'ardoise') roles[id] = 'ardoise';
    else roles[id] = 'civil';
  }
  m.roles = roles;
  for (const e of m.eliminations) e.role = roles[e.joueur] ?? 'civil';
  for (const ev of m.journal) if (ev.type === 'elimination') ev.role = roles[ev.joueur] ?? 'civil';
  m.resultat = null;
  if (m.vote) {
    m.vote.bulletins = {};
    m.vote.decomptes = [];
  }
  return q;
}

export function vuePour(e: EtatSalon, siege: Siege, maintenant: number, absent: (joueur: string) => boolean): VueSalon {
  const p = e.partie;
  const moi = siege.joueur;
  const enManche = moi !== null && p.manche !== null && moi in p.manche.roles;
  const vivant = enManche && !(p.manche?.eliminations.some((x) => x.joueur === moi) ?? true);

  // Les membres : d'abord ceux de la partie (leur place est leur rang au moteur), puis ceux qui attendent.
  const membres: MembreVue[] = [];
  const pris = new Set<string>();
  p.joueurs.forEach((j, place) => {
    const s = e.sieges.find((x) => x.joueur === j.id);
    if (s) pris.add(s.id);
    membres.push({
      id: j.id,
      nom: j.nom,
      place,
      connecte: s?.cx != null,
      absent: s ? absent(j.id) : true,
      hote: s !== undefined && e.hote === s.id,
      enJeu: p.manche !== null && j.id in p.manche.roles && p.phase !== 'reglages',
      parti: s === undefined || s.parti,
      points: j.points,
    });
  });
  for (const s of e.sieges) {
    if (pris.has(s.id) || s.parti) continue;
    membres.push({
      id: s.joueur ?? s.id,
      nom: s.nom,
      place: membres.length,
      connecte: s.cx !== null,
      absent: false,
      hote: e.hote === s.id,
      enJeu: false,
      parti: false,
      points: 0,
    });
  }

  const hoteSiege = e.sieges.find((x) => x.id === e.hote);
  const v = e.vote;
  const secret = vivant && PHASES_SECRETES.has(p.phase) && moi !== null ? vueSecrete(p, moi) : null;

  let finApresElimination = false;
  if (p.phase === 'elimination' && p.manche) {
    // Ce que fera `continuer` : on le dit sans dire pourquoi.
    const m = p.manche;
    const elim = m.eliminations[m.eliminations.length - 1];
    const vivants = Object.entries(m.roles).filter(([id]) => !m.eliminations.some((x) => x.joueur === id));
    const infiltres = vivants.filter(([, r]) => r !== 'civil').length;
    const civils = vivants.filter(([, r]) => r === 'civil').length;
    const chance = elim?.role === 'ardoise' && p.reglages.derniereChance;
    finApresElimination = !chance && (infiltres === 0 || civils <= 1);
    // À l'aveugle, avec la dernière chance, « la manche finit » dirait si l'intrus était l'Ardoise : on se tait.
    if (p.reglages.devoilement === 'camp' && p.reglages.derniereChance && elim?.role !== 'civil') finApresElimination = false;
  } else if (p.phase === 'ardoise' && p.manche) {
    const m = p.manche;
    const vivants = Object.entries(m.roles).filter(([id]) => !m.eliminations.some((x) => x.joueur === id));
    const infiltres = vivants.filter(([, r]) => r !== 'civil').length;
    const civils = vivants.filter(([, r]) => r === 'civil').length;
    finApresElimination = infiltres === 0 || civils <= 1;
  }

  const partie = partieMasquee(p, moi);
  if (v && partie.manche?.vote) {
    partie.manche.vote.mode = v.mode;
    partie.manche.vote.tourDeVote = v.tourDeVote;
    partie.manche.vote.candidats = [...v.candidats];
    partie.manche.vote.votants = [...v.votants];
    if (v.mode === 'main-levee') partie.manche.vote.bulletins = { ...v.bulletins };
  }

  return {
    code: e.code,
    moi: moi ?? siege.id,
    hote: hoteSiege ? (hoteSiege.joueur ?? hoteSiege.id) : '',
    membres,
    partie,
    secret,
    parole: p.phase === 'parole' ? { pos: e.pos, jusqua: e.jusqua, passes: [...e.passes] } : null,
    vote:
      p.phase === 'vote' && v
        ? {
            mode: v.mode,
            tourDeVote: v.tourDeVote,
            candidats: [...v.candidats],
            votants: [...v.votants],
            ontVote: v.votants.filter((id) => id in v.bulletins),
            monBulletin: moi !== null ? (v.bulletins[moi] ?? null) : null,
            bulletins: v.mode === 'main-levee' ? { ...v.bulletins } : null,
          }
        : null,
    scrutin: e.scrutin,
    finApresElimination,
    maintenant,
    rev: e.rev,
  };
}
