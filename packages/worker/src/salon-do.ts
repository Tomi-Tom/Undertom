/**
 * Un salon dans un Durable Object. L'objet tient un `Salon` (le même que
 * le serveur local), le garde dans son stockage à chaque changement — un
 * objet évincé le retrouve au réveil, et les téléphones reprennent leur place
 * avec leur jeton — et fait passer le temps chaque seconde tant que quelqu'un
 * est connecté.
 *
 * Sans hibernation (comme Motustom) : tant qu'un téléphone est connecté,
 * l'objet reste éveillé. Le dernier parti, une alarme efface le salon deux
 * heures plus tard s'il n'est pas revenu.
 */

import { Garde, Salon, type EtatSalon, type MessageServeur } from '@undertom/server';

export const OUBLI_MS = 2 * 60 * 60 * 1000;

/** Ce que l'objet attend d'un WebSocket côté serveur. */
export interface SocketSalon {
  send: (data: string) => void;
  close: (code?: number, raison?: string) => void;
  addEventListener: (type: 'message' | 'close' | 'error', f: (e: { data?: unknown }) => void) => void;
}

export interface StockageSalon {
  get: <T>(cle: string) => Promise<T | undefined>;
  put: (cle: string, v: unknown) => Promise<void>;
  deleteAll: () => Promise<void>;
  setAlarm: (t: number) => Promise<void>;
  deleteAlarm: () => Promise<void>;
}

export class CoeurSalon {
  salon: Salon | null = null;
  private suivant = 1;
  private minuterie: ReturnType<typeof setInterval> | null = null;

  constructor(
    private readonly stockage: StockageSalon,
    private readonly maintenant: () => number = Date.now,
  ) {}

  async charger(): Promise<void> {
    const e = await this.stockage.get<EtatSalon>('etat');
    if (e) this.monter(new Salon(e.code, { maintenant: this.maintenant }, e));
  }

  private monter(s: Salon): void {
    this.salon = s;
    s.surChangement = () => {
      void this.stockage.put('etat', s.serialiser());
    };
  }

  /** Créer : faux si ce code est déjà pris. */
  async creer(code: string): Promise<boolean> {
    if (this.salon) return false;
    this.monter(new Salon(code, { maintenant: this.maintenant }));
    await this.stockage.put('etat', this.salon!.serialiser());
    return true;
  }

  brancher(ws: SocketSalon): void {
    const dire = (m: MessageServeur) => {
      try {
        ws.send(JSON.stringify(m));
      } catch {
        /* la fermeture suit */
      }
    };
    const s = this.salon;
    if (!s) {
      dire({ t: 'erreur', code: 'salon-inconnu', message: 'Aucun salon ne répond à ce code. Vérifiez-le auprès de qui vous invite.' });
      ws.close(1000, 'inconnu');
      return;
    }
    const cx = `c${this.suivant++}`;
    if (!s.connecter(cx, dire)) {
      ws.close(1000, 'plein');
      return;
    }
    void this.stockage.deleteAlarm();
    const garde = new Garde(this.maintenant);
    ws.addEventListener('message', (e) => {
      const v = garde.examiner(typeof e.data === 'string' ? e.data : null);
      if (!v.ok) {
        dire({ t: 'erreur', code: v.raison === 'debit' ? 'debit' : 'message', message: v.raison === 'debit' ? 'Doucement : un message à la fois.' : 'Message illisible.' });
        if (v.fermer) ws.close(1008, 'abus');
        return;
      }
      s.recevoir(cx, v.message);
    });
    let parti = false;
    const bye = () => {
      if (parti) return;
      parti = true;
      s.deconnecter(cx);
      if (s.nombreConnexions === 0) {
        this.arreterMinuterie();
        void this.stockage.setAlarm(this.maintenant() + OUBLI_MS);
      }
    };
    ws.addEventListener('close', bye);
    ws.addEventListener('error', bye);
    if (!this.minuterie) this.minuterie = setInterval(() => s.tic(), 1000);
  }

  private arreterMinuterie(): void {
    if (this.minuterie) clearInterval(this.minuterie);
    this.minuterie = null;
  }

  async alarme(): Promise<void> {
    if (this.salon && this.salon.nombreConnexions > 0) return;
    this.arreterMinuterie();
    this.salon = null;
    await this.stockage.deleteAll();
  }
}

export class SalonDO implements DurableObject {
  private readonly coeur: CoeurSalon;

  constructor(ctx: DurableObjectState) {
    this.coeur = new CoeurSalon(ctx.storage as unknown as StockageSalon);
    void ctx.blockConcurrencyWhile(() => this.coeur.charger());
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const code = url.searchParams.get('code') ?? '';
    if (url.searchParams.get('creer') === '1' && !(await this.coeur.creer(code))) {
      return new Response('Code déjà pris', { status: 409 });
    }
    const paire = new WebSocketPair();
    const [client, serveur] = [paire[0], paire[1]];
    serveur.accept();
    this.coeur.brancher(serveur as unknown as SocketSalon);
    return new Response(null, { status: 101, webSocket: client });
  }

  async alarm(): Promise<void> {
    await this.coeur.alarme();
  }
}
