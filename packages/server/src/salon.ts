/**
 * Un salon privé : une table de Undertom jouée chacun sur son téléphone.
 *
 * Le salon fait autorité. Il tient la `Partie` du moteur (qui ne quitte
 * jamais le serveur telle quelle), les sièges et leurs jetons de reprise,
 * et ce que le moteur ne connaît pas parce qu'il est fait pour un seul
 * appareil : qui parle au comptoir, les jetons du vote glissés depuis chaque
 * téléphone, les absences.
 *
 * Il ignore tout du transport : on lui branche des connexions (un
 * identifiant et une fonction d'envoi), il reçoit des messages et appelle
 * `envoyer`. Le serveur Node local et le Durable Object du Worker
 * l'hébergent tels quels. L'horloge est injectée, `tic()` fait passer le
 * temps : les tests rejouent une soirée entière sans attendre.
 *
 * ## Les absences (choix, documentés dans docs/EN-LIGNE.md)
 *
 * Un téléphone qui se met en veille ou recharge la page revient à sa place
 * avec son jeton. Tant qu'il n'est pas revenu :
 *  - après `DELAI_ABSENCE_MS` (30 s), le joueur est **absent** : son tour de
 *    parole passe (rien n'est noté au carnet), il compte comme ayant vu son
 *    mot, son vote compte comme une **abstention**, une Ardoise absente
 *    renonce à son culot. Il reprend le jeu normalement en revenant ;
 *  - le patron absent plus de `DELAI_PATRON_MS` (20 s) passe la main au
 *    premier membre connecté.
 * Un joueur présent mais distrait ne bloque pas non plus : le patron peut
 * passer son tour, clore le vote, ou ne plus attendre au judas.
 */

import {
  ErreurUndertom,
  ajouterJoueur,
  cleNom,
  commencerParole,
  continuer,
  definirCategories,
  definirBareme,
  definirComposition,
  definirMinuteur,
  definirModeVote,
  departagerAuSort,
  designer,
  JOUEURS_MAX,
  lancerManche,
  marquerVu,
  nouvellePartie,
  noterIndice,
  ouvrirVote,
  restentAVoir,
  retirerJoueur,
  revenirAuxReglages,
  survivants,
  tenterMot,
  tentativeEnCours,
  tourSuivant,
  toursRestants,
  definirToursAvantVote,
  definirVariantes,
  type Partie,
  type ModeVote,
} from '@undertom/engine';

import { validerNom } from './noms.js';
import {
  VERSION_PROTOCOLE,
  type ChangementReglages,
  type CodeErreurSalon,
  type MessageClient,
  type MessageServeur,
  type ScrutinVue,
} from './protocole.js';
import { vuePour } from './vue.js';

/** Déconnecté depuis plus longtemps : absent (tour passé, abstention). */
export const DELAI_ABSENCE_MS = 30_000;
/** Le patron déconnecté depuis plus longtemps passe la main. */
export const DELAI_PATRON_MS = 20_000;
/** Battement accordé après la sonnette du minuteur avant de passer le tour. */
export const GRACE_MINUTEUR_MS = 5_000;
/** Membres au salon, ceux qui attendent la prochaine manche compris. */
export const MEMBRES_MAX = JOUEURS_MAX;
/** Connexions ouvertes sur un même salon (identifiées ou non). */
export const CONNEXIONS_MAX = 40;

export interface Siege {
  /** Identifiant du siège (`s4`), stable. */
  id: string;
  /** Identifiant du joueur au moteur, s'il est inscrit à la partie. */
  joueur: string | null;
  nom: string;
  jeton: string;
  /** La connexion qui tient ce siège, ou `null`. */
  cx: string | null;
  /** Déconnecté depuis (horloge du salon), ou `null` s'il est là. */
  depuis: number | null;
  /** Parti ou expulsé en pleine manche : gardé jusqu'à la fin de la manche, sans connexion possible. */
  parti: boolean;
}

/** Le vote tel que le salon le mène, chacun depuis son téléphone. */
export interface VoteEnLigne {
  mode: ModeVote;
  tourDeVote: 1 | 2;
  candidats: string[];
  votants: string[];
  bulletins: Record<string, string>;
}

export interface EtatSalon {
  version: 1;
  code: string;
  cree: number;
  prochainSiege: number;
  sieges: Siege[];
  hote: string | null;
  partie: Partie;
  pos: number;
  jusqua: number | null;
  passes: string[];
  vote: VoteEnLigne | null;
  scrutin: Omit<ScrutinVue, never> | null;
  numeroScrutin: number;
  rev: number;
  /** Dernière fois qu'un membre était connecté (pour le ménage). */
  vuVivant: number;
}

export interface OptionsSalon {
  maintenant?: () => number;
  /** Graine du hasard du moteur. */
  graine?: number;
  /** Jetons de reprise : 24 caractères aléatoires par défaut. */
  jeton?: () => string;
}

type Envoi = (m: MessageServeur) => void;

function jetonAleatoire(): string {
  const octets = new Uint8Array(18);
  crypto.getRandomValues(octets);
  let s = '';
  for (const o of octets) s += o.toString(16).padStart(2, '0');
  return s;
}

function graineAleatoire(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] as number;
}

class Refus extends Error {
  constructor(
    readonly code: CodeErreurSalon,
    message: string,
  ) {
    super(message);
  }
}

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

export class Salon {
  private etat: EtatSalon;
  private readonly maintenant: () => number;
  private readonly nouveauJeton: () => string;
  /** Connexions ouvertes : identifiant → envoi, et le siège qu'elles tiennent. */
  private readonly connexions = new Map<string, { envoyer: Envoi; siege: string | null }>();
  /** Appelé après chaque changement d'état (persistance). */
  surChangement: (() => void) | null = null;

  constructor(code: string, options: OptionsSalon = {}, reprise?: EtatSalon) {
    this.maintenant = options.maintenant ?? Date.now;
    this.nouveauJeton = options.jeton ?? jetonAleatoire;
    if (reprise) {
      this.etat = structuredClone(reprise);
      // Au réveil, personne n'est encore reconnecté.
      const t = this.maintenant();
      for (const s of this.etat.sieges) {
        s.cx = null;
        if (s.depuis === null) s.depuis = t;
      }
    } else {
      const t = this.maintenant();
      this.etat = {
        version: 1,
        code,
        cree: t,
        prochainSiege: 1,
        sieges: [],
        hote: null,
        partie: nouvellePartie({ graine: options.graine ?? graineAleatoire(), modeVote: 'secret' }),
        pos: 0,
        jusqua: null,
        passes: [],
        vote: null,
        scrutin: null,
        numeroScrutin: 0,
        rev: 0,
        vuVivant: t,
      };
    }
  }

  // -------------------------------------------------------------------------
  // Lectures

  get code(): string {
    return this.etat.code;
  }

  /** L'état complet, pour la persistance (contient les mots et les jetons : ne jamais l'envoyer). */
  serialiser(): EtatSalon {
    return structuredClone(this.etat);
  }

  /** Pour les tests et la santé : la partie réelle. */
  get partie(): Partie {
    return this.etat.partie;
  }

  get sieges(): readonly Siege[] {
    return this.etat.sieges;
  }

  get hote(): string | null {
    return this.etat.hote;
  }

  get nombreConnexions(): number {
    return this.connexions.size;
  }

  get connectes(): number {
    return this.etat.sieges.filter((s) => s.cx !== null).length;
  }

  /** Depuis quand plus personne n'est là (0 si quelqu'un est connecté). */
  inactifDepuis(): number {
    return this.connectes > 0 ? 0 : this.maintenant() - this.etat.vuVivant;
  }

  // -------------------------------------------------------------------------
  // Connexions

  /** Une connexion arrive. Elle doit d'abord envoyer `entrer`. Faux si le salon est saturé. */
  connecter(cx: string, envoyer: Envoi): boolean {
    if (this.connexions.size >= CONNEXIONS_MAX) {
      envoyer({ t: 'erreur', code: 'salon-plein', message: 'Le salon est plein à craquer.' });
      return false;
    }
    this.connexions.set(cx, { envoyer, siege: null });
    return true;
  }

  deconnecter(cx: string): void {
    const c = this.connexions.get(cx);
    if (!c) return;
    this.connexions.delete(cx);
    const s = this.etat.sieges.find((x) => x.cx === cx);
    if (s) {
      s.cx = null;
      s.depuis = this.maintenant();
      this.etat.vuVivant = this.maintenant();
      this.diffuser();
    }
  }

  /** Un message (déjà décodé du JSON) venu d'une connexion. */
  recevoir(cx: string, brut: unknown): void {
    const c = this.connexions.get(cx);
    if (!c) return;
    try {
      if (!estObjet(brut) || typeof brut.t !== 'string') throw new Refus('message', 'Message illisible.');
      const m = brut as MessageClient;
      if (m.t === 'ping') {
        c.envoyer({ t: 'pong' });
        return;
      }
      if (m.t === 'entrer') {
        this.entrer(cx, brut);
        return;
      }
      const siege = c.siege ? this.etat.sieges.find((s) => s.id === c.siege) : undefined;
      if (!siege) throw new Refus('pas-assis', 'Entrez d’abord au salon.');
      this.agir(siege, m, brut);
      this.diffuser();
    } catch (e) {
      if (e instanceof Refus) c.envoyer({ t: 'erreur', code: e.code, message: e.message });
      else if (e instanceof ErreurUndertom) {
        c.envoyer({ t: 'erreur', code: 'moteur', message: e.message });
        // Un refus du moteur ne change rien, mais la vue du téléphone a pu prendre du retard.
        this.envoyerVue(cx);
      } else {
        // Jamais d'exception vers le transport : elle abattrait le serveur Node.
        console.error('Salon', this.etat.code, 'message en échec', e);
        c.envoyer({ t: 'erreur', code: 'message', message: 'Quelque chose a coincé. Réessayez.' });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Entrer, partir

  private entrer(cx: string, m: Record<string, unknown>): void {
    const c = this.connexions.get(cx);
    if (!c) return;
    if (typeof m.v === 'number' && m.v !== VERSION_PROTOCOLE) {
      throw new Refus('version', 'Le bar a changé de serrure : rechargez la page.');
    }
    const t = this.maintenant();
    if (typeof m.jeton === 'string' && m.jeton.length > 0) {
      const s = this.etat.sieges.find((x) => !x.parti && x.jeton === m.jeton);
      if (s) {
        // Un autre onglet tenait la place : il la rend.
        if (s.cx && s.cx !== cx) {
          const ancien = this.connexions.get(s.cx);
          if (ancien) {
            ancien.siege = null;
            ancien.envoyer({ t: 'adieu', raison: 'remplace' });
          }
        }
        if (c.siege && c.siege !== s.id) this.lacher(cx);
        s.cx = cx;
        s.depuis = null;
        c.siege = s.id;
        this.etat.vuVivant = t;
        c.envoyer({ t: 'bienvenue', code: this.etat.code, moi: s.joueur ?? s.id, jeton: s.jeton });
        if (this.etat.hote === null) this.etat.hote = s.id;
        this.diffuser();
        return;
      }
      if (typeof m.nom !== 'string') throw new Refus('jeton-inconnu', 'Votre place n’est plus gardée. Entrez à nouveau.');
    }
    if (c.siege) {
      // Déjà assis : on renvoie simplement sa vue.
      this.envoyerVue(cx);
      return;
    }
    const r = validerNom(m.nom);
    if (!r.ok) throw new Refus('nom', r.message);
    if (this.etat.sieges.length >= MEMBRES_MAX) throw new Refus('salon-plein', `Le salon est complet : ${MEMBRES_MAX} membres au plus.`);
    const cle = cleNom(r.nom);
    if (this.etat.sieges.some((s) => cleNom(s.nom) === cle)) {
      throw new Refus('nom', `Il y a déjà un « ${r.nom} » au salon. Un autre nom ?`);
    }
    const s: Siege = {
      id: `s${this.etat.prochainSiege++}`,
      joueur: null,
      nom: r.nom,
      jeton: this.nouveauJeton(),
      cx,
      depuis: null,
      parti: false,
    };
    this.etat.sieges.push(s);
    c.siege = s.id;
    if (this.etat.partie.phase === 'reglages') this.inscrire(s);
    if (this.etat.hote === null) this.etat.hote = s.id;
    this.etat.vuVivant = t;
    c.envoyer({ t: 'bienvenue', code: this.etat.code, moi: s.joueur ?? s.id, jeton: s.jeton });
    this.diffuser();
  }

  /** Inscrit le siège à la partie du moteur (aux réglages seulement). */
  private inscrire(s: Siege): void {
    const p = ajouterJoueur(this.etat.partie, s.nom);
    const j = p.joueurs[p.joueurs.length - 1];
    this.etat.partie = p;
    s.joueur = j?.id ?? null;
  }

  /** La connexion ne tient plus de siège (sans fermer quoi que ce soit). */
  private lacher(cx: string): void {
    const c = this.connexions.get(cx);
    if (!c?.siege) return;
    const s = this.etat.sieges.find((x) => x.id === c.siege);
    if (s && s.cx === cx) {
      s.cx = null;
      s.depuis = this.maintenant();
    }
    c.siege = null;
  }

  /** Le joueur quitte la table (de lui-même ou expulsé). */
  private retirer(s: Siege, raison: 'parti' | 'expulse'): void {
    if (s.cx) {
      const c = this.connexions.get(s.cx);
      if (c) {
        c.siege = null;
        c.envoyer({ t: 'adieu', raison });
      }
    }
    s.cx = null;
    s.depuis = s.depuis ?? this.maintenant();
    const p = this.etat.partie;
    const enManche = p.phase !== 'reglages' && s.joueur !== null && p.manche !== null && s.joueur in p.manche.roles;
    if (enManche) {
      // On ne retire personne d'une manche en cours : il devient un fantôme, son tour passera.
      s.parti = true;
      s.jeton = '';
    } else {
      this.etat.sieges = this.etat.sieges.filter((x) => x.id !== s.id);
      if (s.joueur && p.phase === 'reglages') this.etat.partie = retirerJoueur(p, s.joueur);
    }
    if (this.etat.hote === s.id) this.etat.hote = this.successeur(s.id);
    this.avancer();
  }

  /** Le prochain patron : le premier membre connecté, sinon le premier membre restant. */
  private successeur(sauf: string): string | null {
    const restants = this.etat.sieges.filter((x) => x.id !== sauf && !x.parti);
    return (restants.find((x) => x.cx !== null) ?? restants[0])?.id ?? null;
  }

  // -------------------------------------------------------------------------
  // Les actions

  private exigerHote(s: Siege): void {
    if (this.etat.hote !== s.id) throw new Refus('pas-hote', 'Seul le patron du salon peut faire ça.');
  }

  private exigerJoueur(s: Siege): string {
    const p = this.etat.partie;
    if (!s.joueur || !p.manche || !(s.joueur in p.manche.roles)) {
      throw new Refus('pas-ton-tour', 'Vous attendez la prochaine manche.');
    }
    return s.joueur;
  }

  private agir(s: Siege, m: MessageClient, brut: Record<string, unknown>): void {
    const p = this.etat.partie;
    switch (m.t) {
      case 'reglages': {
        this.exigerHote(s);
        if (!estObjet(brut.changement)) throw new Refus('message', 'Réglage illisible.');
        this.regler(brut.changement as ChangementReglages);
        return;
      }
      case 'lancer': {
        this.exigerHote(s);
        this.lancer();
        return;
      }
      case 'vu': {
        const id = this.exigerJoueur(s);
        if (p.phase !== 'distribution') return;
        this.etat.partie = marquerVu(p, id);
        this.avancer();
        return;
      }
      case 'ne-plus-attendre': {
        this.exigerHote(s);
        if (p.phase !== 'distribution') return;
        let q = p;
        for (const id of restentAVoir(q)) q = marquerVu(q, id);
        this.etat.partie = q;
        this.avancer();
        return;
      }
      case 'indice': {
        const id = this.exigerJoueur(s);
        if (p.phase !== 'parole' || p.manche?.ordre[this.etat.pos] !== id) {
          throw new Refus('pas-ton-tour', 'Ce n’est pas ton tour de parler.');
        }
        const mot = typeof brut.mot === 'string' ? brut.mot : '';
        if (mot.trim() === '') throw new Refus('message', 'Un mot, ou une courte expression.');
        this.etat.partie = noterIndice(p, id, mot);
        this.etat.pos += 1;
        this.avancer();
        return;
      }
      case 'passer': {
        this.exigerHote(s);
        if (p.phase !== 'parole') return;
        this.passerLeTour();
        return;
      }
      case 'ouvrir-vote': {
        this.exigerHote(s);
        if (p.phase !== 'parole') return;
        this.ouvrirLeVote();
        return;
      }
      case 'voter': {
        const id = this.exigerJoueur(s);
        const v = this.etat.vote;
        if (p.phase !== 'vote' || !v) throw new Refus('pas-ton-tour', 'Aucun vote en cours.');
        if (!v.votants.includes(id)) throw new Refus('pas-ton-tour', 'Tu ne votes pas.');
        if (id in v.bulletins) throw new Refus('pas-ton-tour', 'Ton jeton est déjà dans le seau.');
        const cible = typeof brut.cible === 'string' ? brut.cible : '';
        if (cible === id) throw new Refus('message', 'On ne vote pas contre soi-même.');
        if (!v.candidats.includes(cible)) throw new Refus('message', 'Ce membre ne peut pas être désigné.');
        v.bulletins[id] = cible;
        this.avancer();
        return;
      }
      case 'clore-vote': {
        this.exigerHote(s);
        if (p.phase !== 'vote' || !this.etat.vote) return;
        this.depouiller();
        this.avancer();
        return;
      }
      case 'continuer': {
        if (p.phase !== 'elimination' && p.phase !== 'ardoise') return;
        const elim = p.manche?.eliminations[p.manche.eliminations.length - 1];
        // Le patron reprend la main ; l'Ardoise raccompagnée peut aussi ouvrir son culot.
        const ardoiseQuiOuvre =
          p.phase === 'elimination' && p.reglages.derniereChance && elim?.role === 'ardoise' && elim.joueur === s.joueur;
        if (!ardoiseQuiOuvre) this.exigerHote(s);
        if (p.phase === 'ardoise' && tentativeEnCours(p) === null) throw new Refus('pas-ton-tour', 'L’Ardoise n’a pas encore tenté sa chance.');
        this.etat.partie = continuer(p);
        this.apresTransition();
        return;
      }
      case 'tenter': {
        const id = this.exigerJoueur(s);
        const elim = p.manche?.eliminations[p.manche.eliminations.length - 1];
        if (p.phase !== 'ardoise' || elim?.joueur !== id) throw new Refus('pas-ton-tour', 'Seule l’Ardoise raccompagnée tente le culot.');
        const mot = typeof brut.mot === 'string' ? brut.mot.slice(0, 60) : '';
        this.etat.partie = tenterMot(p, mot);
        return;
      }
      case 'manche-suivante': {
        this.exigerHote(s);
        if (p.phase !== 'fin') return;
        this.lancer();
        return;
      }
      case 'au-salon': {
        this.exigerHote(s);
        if (p.phase === 'reglages') return;
        this.etat.partie = revenirAuxReglages(p);
        this.reinitialiserManche();
        this.synchroniserSieges();
        return;
      }
      case 'expulser': {
        this.exigerHote(s);
        const cible = this.siegeDe(typeof brut.joueur === 'string' ? brut.joueur : '');
        if (!cible || cible.parti) throw new Refus('message', 'Ce membre n’est plus là.');
        if (cible.id === s.id) throw new Refus('message', 'Le patron ne se met pas lui-même à la porte.');
        this.retirer(cible, 'expulse');
        return;
      }
      case 'ceder': {
        this.exigerHote(s);
        const cible = this.siegeDe(typeof brut.joueur === 'string' ? brut.joueur : '');
        if (!cible || cible.parti) throw new Refus('message', 'Ce membre n’est plus là.');
        this.etat.hote = cible.id;
        return;
      }
      case 'partir': {
        this.retirer(s, 'parti');
        return;
      }
      default:
        throw new Refus('message', 'Demande inconnue.');
    }
  }

  /** Le siège d'après l'identifiant montré aux téléphones (joueur du moteur ou siège). */
  private siegeDe(id: string): Siege | undefined {
    return this.etat.sieges.find((s) => s.joueur === id || s.id === id);
  }

  private regler(c: ChangementReglages): void {
    let p = this.etat.partie;
    if (p.phase !== 'reglages') throw new Refus('message', 'On ne touche pas aux réglages pendant une manche.');
    if ('composition' in c) {
      const v = c.composition;
      if (v !== null && !(estObjet(v) && Number.isInteger(v.taupes) && Number.isInteger(v.ardoises))) {
        throw new Refus('message', 'Composition illisible.');
      }
      p = definirComposition(p, v === null ? null : { taupes: v.taupes, ardoises: v.ardoises });
    }
    if (c.categories !== undefined || c.difficultes !== undefined) {
      const cats = Array.isArray(c.categories) ? c.categories : p.reglages.categories;
      const diffs = Array.isArray(c.difficultes) ? c.difficultes : p.reglages.difficultes;
      p = definirCategories(p, cats, diffs);
    }
    if (c.modeVote !== undefined) p = definirModeVote(p, c.modeVote);
    if ('minuteurParole' in c) {
      const v = c.minuteurParole;
      if (v !== null && (typeof v !== 'number' || v > 300)) throw new Refus('message', 'Minuteur illisible.');
      p = definirMinuteur(p, v ?? null);
    }
    if (c.toursAvantVote !== undefined) {
      if (typeof c.toursAvantVote !== 'number') throw new Refus('message', 'Nombre de tours illisible.');
      p = definirToursAvantVote(p, c.toursAvantVote);
    }
    if (c.bareme !== undefined) {
      const b = c.bareme as unknown;
      if (!estObjet(b) || ![b.civil, b.taupe, b.ardoise].every((v) => typeof v === 'number')) {
        throw new Refus('message', 'Barème illisible.');
      }
      p = definirBareme(p, { civil: b.civil as number, taupe: b.taupe as number, ardoise: b.ardoise as number });
    }
    if (c.devoilement !== undefined || c.derniereChance !== undefined || c.ardoiseEnPremier !== undefined) {
      // Le moteur refuse ce qui n'a pas la bonne forme ; on ne lui passe que les trois clés.
      p = definirVariantes(p, {
        ...(c.devoilement !== undefined ? { devoilement: c.devoilement } : {}),
        ...(c.derniereChance !== undefined ? { derniereChance: c.derniereChance } : {}),
        ...(c.ardoiseEnPremier !== undefined ? { ardoiseEnPremier: c.ardoiseEnPremier } : {}),
      });
    }
    this.etat.partie = p;
  }

  /**
   * Remet la partie du moteur d'accord avec les sièges (aux réglages) :
   * les fantômes partis sortent, ceux qui attendaient la prochaine manche
   * s'inscrivent. Les points suivent les noms.
   */
  private synchroniserSieges(): void {
    if (this.etat.partie.phase !== 'reglages') return;
    for (const s of this.etat.sieges.filter((x) => x.parti)) {
      if (s.joueur && this.etat.partie.joueurs.some((j) => j.id === s.joueur)) {
        this.etat.partie = retirerJoueur(this.etat.partie, s.joueur);
      }
    }
    this.etat.sieges = this.etat.sieges.filter((x) => !x.parti);
    for (const s of this.etat.sieges) if (s.joueur === null) this.inscrire(s);
    if (this.etat.hote === null || !this.etat.sieges.some((s) => s.id === this.etat.hote)) {
      this.etat.hote = this.successeur('');
    }
  }

  private reinitialiserManche(): void {
    this.etat.pos = 0;
    this.etat.jusqua = null;
    this.etat.passes = [];
    this.etat.vote = null;
  }

  private lancer(): void {
    let p = this.etat.partie;
    if (p.phase === 'fin') {
      p = revenirAuxReglages(p);
      this.etat.partie = p;
    }
    this.synchroniserSieges();
    this.reinitialiserManche();
    this.etat.scrutin = null;
    this.etat.partie = lancerManche(this.etat.partie);
    this.avancer();
  }

  // -------------------------------------------------------------------------
  // Faire avancer la table

  /** Le joueur ne répondra pas : parti, ou déconnecté depuis trop longtemps. */
  private absent(joueur: string): boolean {
    const s = this.etat.sieges.find((x) => x.joueur === joueur);
    if (!s) return true;
    if (s.parti) return true;
    return s.cx === null && s.depuis !== null && this.maintenant() - s.depuis >= DELAI_ABSENCE_MS;
  }

  /** Après `continuer` : un nouveau tour de parole commence peut-être. */
  private apresTransition(): void {
    if (this.etat.partie.phase === 'parole') this.debutDeTour();
    if (this.etat.partie.phase === 'fin') this.reinitialiserManche();
    this.avancer();
  }

  private debutDeTour(): void {
    this.etat.pos = 0;
    this.etat.passes = [];
    this.etat.vote = null;
    this.armerMinuteur();
  }

  private armerMinuteur(): void {
    const s = this.etat.partie.reglages.minuteurParole;
    this.etat.jusqua = s === null ? null : this.maintenant() + s * 1000;
  }

  private passerLeTour(): void {
    const ordre = this.etat.partie.manche?.ordre ?? [];
    const id = ordre[this.etat.pos];
    if (id === undefined) return;
    this.etat.passes.push(id);
    this.etat.pos += 1;
    this.armerMinuteur();
    this.avancer();
  }

  private ouvrirLeVote(): void {
    const p = ouvrirVote(this.etat.partie, 'main-levee');
    const m = p.manche;
    if (!m) return;
    this.etat.partie = p;
    this.etat.jusqua = null;
    this.etat.vote = {
      mode: this.etat.partie.reglages.modeVote,
      tourDeVote: 1,
      candidats: [...m.ordre],
      votants: [...m.ordre],
      bulletins: {},
    };
  }

  /**
   * Fait avancer tout ce qui n'attend plus personne : distribution complète,
   * tour de parole d'un absent, vote dont tous les présents ont voté, Ardoise
   * absente. Appelé après chaque action et à chaque `tic`.
   */
  private avancer(): void {
    for (let garde = 0; garde < 200; garde++) {
      const p = this.etat.partie;
      if (p.phase === 'distribution') {
        const reste = restentAVoir(p);
        const attendus = reste.filter((id) => !this.absent(id));
        if (attendus.length > 0) return;
        let q = p;
        for (const id of reste) q = marquerVu(q, id);
        this.etat.partie = commencerParole(q);
        this.debutDeTour();
        continue;
      }
      if (p.phase === 'parole') {
        const ordre = p.manche?.ordre ?? [];
        const id = ordre[this.etat.pos];
        if (id !== undefined) {
          if (this.absent(id)) {
            this.etat.passes.push(id);
            this.etat.pos += 1;
            this.armerMinuteur();
            continue;
          }
          if (this.etat.jusqua !== null && this.maintenant() >= this.etat.jusqua + GRACE_MINUTEUR_MS) {
            this.passerLeTour();
            return;
          }
          return;
        }
        // Tout le monde a parlé.
        if (toursRestants(p) > 0) {
          this.etat.partie = tourSuivant(p);
          this.debutDeTour();
          continue;
        }
        this.etat.jusqua = null;
        // Place au débat : le patron ouvre le vote. Si tous les vivants sont absents, on n'attend pas.
        if (survivants(p).every((x) => this.absent(x))) {
          this.ouvrirLeVote();
          continue;
        }
        return;
      }
      if (p.phase === 'vote') {
        const v = this.etat.vote;
        if (!v) {
          this.ouvrirLeVote();
          continue;
        }
        const manquent = v.votants.filter((id) => !(id in v.bulletins) && !this.absent(id));
        if (manquent.length > 0) return;
        this.depouiller();
        continue;
      }
      if (p.phase === 'ardoise') {
        const elim = p.manche?.eliminations[p.manche.eliminations.length - 1];
        if (elim && tentativeEnCours(p) === null && this.absent(elim.joueur)) {
          this.etat.partie = tenterMot(p, '');
        }
        return;
      }
      return;
    }
  }

  /** Les jetons ressortent du seau : élimination, revote ou tirage. Les absents s'abstiennent. */
  private depouiller(): void {
    const v = this.etat.vote;
    const p = this.etat.partie;
    if (!v || p.phase !== 'vote') return;
    const voix: Record<string, number> = {};
    for (const c of v.candidats) voix[c] = 0;
    for (const c of Object.values(v.bulletins)) if (c in voix) voix[c] = (voix[c] ?? 0) + 1;
    const max = Math.max(...Object.values(voix));
    const enTete = v.candidats.filter((c) => voix[c] === max);
    const abstentions = v.votants.filter((id) => !(id in v.bulletins)).length;
    this.etat.numeroScrutin += 1;
    const base = { n: this.etat.numeroScrutin, voix, enTete, tourDeVote: v.tourDeVote, abstentions };
    if (enTete.length === 1) {
      const id = enTete[0] as string;
      this.etat.partie = this.marquerPar(designer(p, id), v.mode);
      this.etat.scrutin = { ...base, suite: 'elimine', designe: id };
      this.etat.vote = null;
    } else if (v.tourDeVote === 1) {
      this.etat.scrutin = { ...base, suite: 'revote', designe: null };
      v.tourDeVote = 2;
      v.candidats = enTete;
      v.bulletins = {};
    } else {
      const q = departagerAuSort(p, enTete);
      const elim = q.manche?.eliminations[q.manche.eliminations.length - 1];
      this.etat.partie = q;
      this.etat.scrutin = { ...base, suite: 'tirage', designe: elim?.joueur ?? null };
      this.etat.vote = null;
    }
  }

  /** Le moteur note « main levée » : en ligne, c'est un vote, secret ou à découvert. */
  private marquerPar(p: Partie, mode: ModeVote): Partie {
    if (mode !== 'secret' || !p.manche) return p;
    const q = structuredClone(p);
    const m = q.manche;
    if (!m) return q;
    const e = m.eliminations[m.eliminations.length - 1];
    if (e) e.par = 'secret';
    const j = m.journal[m.journal.length - 1];
    if (j?.type === 'elimination') j.par = 'secret';
    return q;
  }

  /** Le temps passe : absences, minuteur, patron parti. À appeler chaque seconde environ. */
  tic(): void {
    const avant = JSON.stringify([this.etat.partie.phase, this.etat.pos, this.etat.hote, this.etat.vote, this.etat.partie.manche?.vus.length, this.etat.partie.manche?.tentatives.length]);
    const absentsAvant = this.etat.sieges.filter((s) => s.joueur && this.absent(s.joueur)).length;
    const t = this.maintenant();
    const hote = this.etat.sieges.find((s) => s.id === this.etat.hote);
    if (hote && hote.cx === null && hote.depuis !== null && t - hote.depuis >= DELAI_PATRON_MS) {
      const suivant = this.etat.sieges.find((s) => s.id !== hote.id && !s.parti && s.cx !== null);
      if (suivant) this.etat.hote = suivant.id;
    }
    if (this.connectes > 0) this.etat.vuVivant = t;
    this.avancer();
    const apres = JSON.stringify([this.etat.partie.phase, this.etat.pos, this.etat.hote, this.etat.vote, this.etat.partie.manche?.vus.length, this.etat.partie.manche?.tentatives.length]);
    const absentsApres = this.etat.sieges.filter((s) => s.joueur && this.absent(s.joueur)).length;
    if (avant !== apres || absentsAvant !== absentsApres) this.diffuser();
  }

  // -------------------------------------------------------------------------
  // Envoyer

  /** Chaque membre connecté reçoit sa propre vue. C'est le seul endroit où l'on filtre. */
  private diffuser(): void {
    this.etat.rev += 1;
    for (const [cx, c] of this.connexions) if (c.siege) this.envoyerVue(cx);
    this.surChangement?.();
  }

  private envoyerVue(cx: string): void {
    const c = this.connexions.get(cx);
    const s = c?.siege ? this.etat.sieges.find((x) => x.id === c.siege) : undefined;
    if (!c || !s) return;
    c.envoyer({ t: 'etat', vue: vuePour(this.etat, s, this.maintenant(), (j) => this.absent(j)) });
  }

  /** Ferme le salon : chacun est prévenu. */
  fermer(): void {
    for (const c of this.connexions.values()) c.envoyer({ t: 'adieu', raison: 'ferme' });
    this.connexions.clear();
  }
}
