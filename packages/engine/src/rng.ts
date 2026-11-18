/**
 * Générateur déterministe à graine (mulberry32).
 *
 * Le moteur n'appelle jamais Math.random : une manche doit pouvoir être
 * rejouée à l'identique, sans quoi ni les tests ni la simulation ne prouvent
 * rien. L'état du générateur est **une donnée** — un entier non signé de
 * 32 bits rangé dans `Partie.rng` — que chaque tirage fait avancer. Une partie
 * rechargée après un rafraîchissement reprend donc l'aléa là où il s'était
 * arrêté.
 */

/** Un état de générateur valable : un entier de `[0, 2³²)`. */
export function estEtatRng(valeur: unknown): valeur is number {
  return typeof valeur === 'number' && Number.isInteger(valeur) && valeur >= 0 && valeur <= 0xffff_ffff;
}

/** Un pas de mulberry32 : le tirage dans `[0, borne)` et l'état suivant. */
export function tirer(etat: number, borne: number): { valeur: number; suivant: number } {
  if (!Number.isInteger(borne) || borne <= 0) {
    throw new RangeError(`Borne de tirage invalide : ${borne}`);
  }
  const suivant = (etat + 0x6d2b79f5) >>> 0;
  let t = suivant;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const unite = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { valeur: Math.floor(unite * borne), suivant };
}

/**
 * Un petit générateur mutable, pratique à l'intérieur d'une transition :
 * on le crée depuis `Partie.rng`, on tire, puis on range `etat()` dans la
 * nouvelle partie.
 */
export class Hasard {
  constructor(private courant: number) {
    this.courant = courant >>> 0;
  }

  /** Un entier de `[0, borne)`. */
  entier(borne: number): number {
    const { valeur, suivant } = tirer(this.courant, borne);
    this.courant = suivant;
    return valeur;
  }

  /** Un élément au hasard (le tableau ne doit pas être vide). */
  choisir<T>(liste: readonly T[]): T {
    if (liste.length === 0) throw new RangeError('Rien à choisir dans une liste vide');
    return liste[this.entier(liste.length)] as T;
  }

  /** Une copie mélangée (Fisher-Yates). */
  melanger<T>(liste: readonly T[]): T[] {
    const copie = [...liste];
    for (let i = copie.length - 1; i > 0; i--) {
      const j = this.entier(i + 1);
      const tmp = copie[i] as T;
      copie[i] = copie[j] as T;
      copie[j] = tmp;
    }
    return copie;
  }

  /** Pile ou face. */
  pile(): boolean {
    return this.entier(2) === 0;
  }

  etat(): number {
    return this.courant;
  }
}
