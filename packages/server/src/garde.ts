/**
 * La garde à l'entrée de chaque connexion : taille des messages et débit.
 * Partagée par le serveur Node et le Worker.
 *
 * Un téléphone honnête envoie quelques messages par minute ; on tolère des
 * rafales (dix d'un coup, puis cinq par seconde). Au-delà, les messages sont
 * ignorés avec un avertissement ; une connexion qui insiste est fermée.
 */

import { TAILLE_MESSAGE_MAX } from './protocole.js';

export const RAFALE_MAX = 10;
export const DEBIT_PAR_SECONDE = 5;
/** Messages refusés d'affilée avant de fermer la connexion. */
export const REFUS_AVANT_FERMETURE = 30;

export type VerdictGarde = { ok: true; message: unknown } | { ok: false; fermer: boolean; raison: 'taille' | 'debit' | 'json' };

export class Garde {
  private jetons = RAFALE_MAX;
  private dernier: number;
  private refus = 0;

  constructor(private readonly maintenant: () => number = Date.now) {
    this.dernier = maintenant();
  }

  examiner(brut: unknown): VerdictGarde {
    const t = this.maintenant();
    this.jetons = Math.min(RAFALE_MAX, this.jetons + ((t - this.dernier) / 1000) * DEBIT_PAR_SECONDE);
    this.dernier = t;
    const texte = typeof brut === 'string' ? brut : null;
    if (texte === null || texte.length > TAILLE_MESSAGE_MAX) return this.refuser('taille');
    if (this.jetons < 1) return this.refuser('debit');
    this.jetons -= 1;
    try {
      const message: unknown = JSON.parse(texte);
      this.refus = 0;
      return { ok: true, message };
    } catch {
      return this.refuser('json');
    }
  }

  private refuser(raison: 'taille' | 'debit' | 'json'): VerdictGarde {
    this.refus += 1;
    return { ok: false, fermer: this.refus >= REFUS_AVANT_FERMETURE, raison };
  }
}
