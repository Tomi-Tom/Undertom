/**
 * Le fil entre le téléphone et le salon : un WebSocket qui se rouvre tout
 * seul (coupure, veille, rechargement) et reprend la place avec le jeton.
 *
 * Le téléphone ne décide de rien : il envoie des intentions, le salon
 * répond par une vue complète. Si la ligne est coupée, on ne garde pas les
 * demandes en attente : l'écran grise ses boutons jusqu'au retour.
 */

import { VERSION_PROTOCOLE, type CodeErreurSalon, type MessageClient, type MessageServeur, type VueSalon } from '@undertom/server/protocole';

import { ecrirePlace } from './memoire.js';

export type Demande = { creer: true; nom: string } | { creer: false; code: string; nom?: string; jeton?: string };

export type Liaison = 'connexion' | 'ouverte' | 'coupee' | 'fermee';

export interface EtatCanal {
  liaison: Liaison;
  vue: VueSalon | null;
  /** La dernière erreur, numérotée pour qu'un même message puisse revenir. */
  erreur: { message: string; code: CodeErreurSalon | null; n: number } | null;
  /** Fin de la ligne : pourquoi (expulsé, parti, salon inconnu…). */
  fin: { raison: 'expulse' | 'parti' | 'remplace' | 'ferme' | 'refuse'; message: string } | null;
  /** Écart entre l'horloge du salon et la nôtre (ms). */
  decalage: number;
}

const ATTENTE_MIN = 500;
const ATTENTE_MAX = 8000;
const PING_MS = 25_000;

/** Erreurs qui mettent fin à la tentative d'entrer (inutile de réessayer). */
const FATALES: CodeErreurSalon[] = ['salon-inconnu', 'jeton-inconnu', 'nom', 'salon-plein', 'version'];

export class CanalSalon {
  private ws: WebSocket | null = null;
  private attente = ATTENTE_MIN;
  private relance: number | null = null;
  private ping: number | null = null;
  private arrete = false;
  private demande: Demande;
  private nErreur = 0;
  /** Assis au moins une fois : une erreur « nom » ne peut plus arriver. */
  private assis = false;
  etat: EtatCanal = { liaison: 'connexion', vue: null, erreur: null, fin: null, decalage: 0 };

  constructor(
    private readonly adresse: string,
    demande: Demande,
    private readonly surEtat: (e: EtatCanal) => void,
    private readonly fabrique: (url: string) => WebSocket = (url) => new WebSocket(url),
  ) {
    this.demande = demande;
    this.ouvrir();
    document.addEventListener('visibilitychange', this.surVisibilite);
    window.addEventListener('online', this.surVisibilite);
  }

  private maj(p: Partial<EtatCanal>): void {
    this.etat = { ...this.etat, ...p };
    this.surEtat(this.etat);
  }

  private url(): string {
    const d = this.demande;
    return d.creer ? `${this.adresse}?creer=1` : `${this.adresse}?code=${encodeURIComponent(d.code)}`;
  }

  private ouvrir(): void {
    if (this.arrete) return;
    this.maj({ liaison: this.etat.vue ? 'coupee' : 'connexion' });
    let ws: WebSocket;
    try {
      ws = this.fabrique(this.url());
    } catch {
      this.programmer();
      return;
    }
    this.ws = ws;
    ws.onopen = () => {
      const d = this.demande;
      const m: MessageClient = d.creer
        ? { t: 'entrer', nom: d.nom, v: VERSION_PROTOCOLE }
        : { t: 'entrer', v: VERSION_PROTOCOLE, ...(d.jeton ? { jeton: d.jeton } : {}), ...(d.nom ? { nom: d.nom } : {}) };
      ws.send(JSON.stringify(m));
      this.ping = window.setInterval(() => this.envoyer({ t: 'ping' }), PING_MS);
    };
    ws.onmessage = (e) => {
      let m: MessageServeur;
      try {
        m = JSON.parse(String(e.data)) as MessageServeur;
      } catch {
        return;
      }
      this.recevoir(m);
    };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.ws = null;
      if (this.ping !== null) window.clearInterval(this.ping);
      this.ping = null;
      if (this.arrete) return;
      this.maj({ liaison: this.etat.vue ? 'coupee' : 'connexion' });
      this.programmer();
    };
    ws.onerror = () => undefined;
  }

  private programmer(): void {
    if (this.arrete || this.relance !== null) return;
    this.relance = window.setTimeout(() => {
      this.relance = null;
      this.ouvrir();
    }, this.attente);
    this.attente = Math.min(ATTENTE_MAX, this.attente * 2);
  }

  /** Retour au premier plan : on n'attend pas la prochaine tentative. */
  private surVisibilite = (): void => {
    if (document.hidden || this.arrete || this.ws) return;
    if (this.relance !== null) window.clearTimeout(this.relance);
    this.relance = null;
    this.attente = ATTENTE_MIN;
    this.ouvrir();
  };

  private recevoir(m: MessageServeur): void {
    switch (m.t) {
      case 'bienvenue':
        this.assis = true;
        this.attente = ATTENTE_MIN;
        // Désormais, on revient toujours avec le jeton.
        this.demande = { creer: false, code: m.code, jeton: m.jeton };
        ecrirePlace({ code: m.code, jeton: m.jeton });
        return;
      case 'etat':
        this.maj({ liaison: 'ouverte', vue: m.vue, decalage: m.vue.maintenant - Date.now() });
        return;
      case 'erreur': {
        this.nErreur += 1;
        const erreur = { message: m.message, code: m.code ?? null, n: this.nErreur };
        if (m.code && FATALES.includes(m.code) && !(this.assis && m.code === 'nom')) {
          if (m.code === 'salon-inconnu' || m.code === 'jeton-inconnu') ecrirePlace(null);
          this.arreter();
          this.maj({ erreur, fin: { raison: 'refuse', message: m.message }, liaison: 'fermee' });
          return;
        }
        this.maj({ erreur });
        return;
      }
      case 'adieu': {
        if (m.raison !== 'remplace') ecrirePlace(null);
        const messages = {
          expulse: 'Le patron vous a raccompagné à la porte du salon.',
          parti: 'Vous avez quitté le salon.',
          remplace: 'Ce salon est ouvert sur un autre onglet ou un autre téléphone.',
          ferme: 'Le salon a fermé ses portes.',
        } as const;
        this.arreter();
        this.maj({ fin: { raison: m.raison, message: messages[m.raison] }, liaison: 'fermee' });
        return;
      }
      case 'pong':
        return;
    }
  }

  envoyer(m: MessageClient): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify(m));
    return true;
  }

  arreter(): void {
    this.arrete = true;
    if (this.relance !== null) window.clearTimeout(this.relance);
    if (this.ping !== null) window.clearInterval(this.ping);
    this.relance = null;
    this.ping = null;
    document.removeEventListener('visibilitychange', this.surVisibilite);
    window.removeEventListener('online', this.surVisibilite);
    const ws = this.ws;
    this.ws = null;
    try {
      ws?.close();
    } catch {
      // Déjà fermé.
    }
  }
}
