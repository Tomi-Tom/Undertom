/**
 * Les salons d'un serveur Node : un registre code → salon, le ménage, et le
 * branchement d'une connexion (créer ou rejoindre). Le Worker fait la même
 * chose avec un Durable Object par salon ; ici, tout tient dans un processus.
 */

import { Garde } from './garde.js';
import { genererCode, normaliserCode, type MessageServeur } from './protocole.js';
import { Salon, type OptionsSalon } from './salon.js';

/** Un salon sans personne de connecté depuis si longtemps est fermé. */
export const SALON_OUBLIE_MS = 2 * 60 * 60 * 1000;
/** Un salon resté vide (aucun membre assis) est fermé plus vite. */
export const SALON_VIDE_MS = 5 * 60 * 1000;
export const SALONS_MAX = 500;

/** Ce que le hub attend d'une connexion. */
export interface Prise {
  envoyer: (texte: string) => void;
  fermer: () => void;
}

export interface Branchement {
  recevoir: (texte: unknown) => void;
  fermer: () => void;
}

export class Hub {
  readonly salons = new Map<string, Salon>();
  private suivant = 1;

  constructor(
    private readonly options: OptionsSalon & { aleatoire?: () => number } = {},
  ) {}

  private maintenant(): number {
    return (this.options.maintenant ?? Date.now)();
  }

  /** Un code libre. */
  private nouveauCode(): string | null {
    for (let i = 0; i < 50; i++) {
      const c = genererCode(this.options.aleatoire);
      if (!this.salons.has(c)) return c;
    }
    return null;
  }

  /**
   * Branche une connexion : `creer` ouvre un salon neuf, sinon `code` désigne
   * le salon à rejoindre. Rend de quoi lui passer ses messages, ou `null` si
   * la connexion a été refusée (et déjà prévenue).
   */
  brancher(prise: Prise, demande: { creer: boolean; code: string | null }): Branchement | null {
    const dire = (m: MessageServeur) => prise.envoyer(JSON.stringify(m));
    let salon: Salon | undefined;
    if (demande.creer) {
      const code = this.salons.size < SALONS_MAX ? this.nouveauCode() : null;
      if (code === null) {
        dire({ t: 'erreur', code: 'salon-plein', message: 'Le bar est complet ce soir. Réessayez dans un moment.' });
        prise.fermer();
        return null;
      }
      salon = new Salon(code, this.options);
      this.salons.set(code, salon);
    } else {
      const code = demande.code ? normaliserCode(demande.code) : null;
      salon = code ? this.salons.get(code) : undefined;
      if (!salon) {
        dire({ t: 'erreur', code: 'salon-inconnu', message: 'Aucun salon ne répond à ce code. Vérifiez-le auprès de qui vous invite.' });
        prise.fermer();
        return null;
      }
    }
    const cx = `c${this.suivant++}`;
    const s = salon;
    if (!s.connecter(cx, dire)) {
      prise.fermer();
      return null;
    }
    const garde = new Garde(this.options.maintenant);
    return {
      recevoir: (texte) => {
        const v = garde.examiner(texte);
        if (!v.ok) {
          if (v.raison === 'debit') dire({ t: 'erreur', code: 'debit', message: 'Doucement : un message à la fois.' });
          else dire({ t: 'erreur', code: 'message', message: 'Message illisible.' });
          if (v.fermer) prise.fermer();
          return;
        }
        s.recevoir(cx, v.message);
      },
      fermer: () => s.deconnecter(cx),
    };
  }

  /** Le temps passe pour tous les salons ; les salons oubliés sont fermés. */
  tic(): void {
    for (const [code, s] of this.salons) {
      s.tic();
      const inactif = s.inactifDepuis();
      if ((s.sieges.length === 0 && s.nombreConnexions === 0 && inactif >= SALON_VIDE_MS) || inactif >= SALON_OUBLIE_MS) {
        s.fermer();
        this.salons.delete(code);
      }
    }
  }
}
