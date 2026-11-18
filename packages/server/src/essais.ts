/**
 * Outils d'essai : des téléphones factices branchés sur un salon, qui
 * gardent tout ce qu'ils reçoivent (pour vérifier que rien ne fuit), et une
 * horloge qu'on avance à la main.
 */

import type { MessageClient, MessageServeur, VueSalon } from './protocole.js';
import { Salon } from './salon.js';

export class Horloge {
  t = 1_000_000;
  maintenant = (): number => this.t;
  avancer(ms: number): void {
    this.t += ms;
  }
}

export class Telephone {
  recus: MessageServeur[] = [];
  /** Tout ce qui est passé sur le fil, tel quel. */
  fil: string[] = [];
  jeton: string | null = null;
  connecte = false;
  private static suivant = 1;
  cx = '';

  constructor(
    readonly salon: Salon,
    readonly nom: string,
  ) {}

  brancher(): this {
    this.cx = `t${Telephone.suivant++}`;
    this.connecte = true;
    this.salon.connecter(this.cx, (m) => {
      const texte = JSON.stringify(m);
      this.fil.push(texte);
      this.recus.push(JSON.parse(texte) as MessageServeur);
      if (m.t === 'bienvenue') this.jeton = m.jeton;
    });
    return this;
  }

  entrer(): this {
    if (!this.connecte) this.brancher();
    this.envoyer(this.jeton ? { t: 'entrer', jeton: this.jeton } : { t: 'entrer', nom: this.nom });
    return this;
  }

  envoyer(m: MessageClient | Record<string, unknown>): void {
    this.salon.recevoir(this.cx, JSON.parse(JSON.stringify(m)));
  }

  couper(): void {
    this.salon.deconnecter(this.cx);
    this.connecte = false;
  }

  get vue(): VueSalon {
    for (let i = this.recus.length - 1; i >= 0; i--) {
      const m = this.recus[i];
      if (m?.t === 'etat') return m.vue;
    }
    throw new Error(`${this.nom} n'a reçu aucune vue`);
  }

  get moi(): string {
    return this.vue.moi;
  }

  derniereErreur(): string | null {
    for (let i = this.recus.length - 1; i >= 0; i--) {
      const m = this.recus[i];
      if (m?.t === 'erreur') return m.message;
    }
    return null;
  }
}

export function table(noms: string[], graine = 42): { salon: Salon; horloge: Horloge; tels: Telephone[] } {
  const horloge = new Horloge();
  let n = 0;
  const salon = new Salon('KZQB', { maintenant: horloge.maintenant, graine, jeton: () => `jeton-${++n}-secret` });
  const tels = noms.map((nom) => new Telephone(salon, nom).entrer());
  return { salon, horloge, tels };
}
