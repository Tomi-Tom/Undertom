/**
 * Les erreurs du moteur. Le client les attrape et affiche `message`, déjà
 * rédigé pour la table ; `code` sert à réagir sans lire le texte.
 */

export type CodeErreur =
  | 'nombre-joueurs'
  | 'nom-vide'
  | 'nom-trop-long'
  | 'nom-en-double'
  | 'composition'
  | 'categories'
  | 'phase'
  | 'joueur-inconnu'
  | 'joueur-elimine'
  | 'distribution-incomplete'
  | 'vote'
  | 'sauvegarde';

export class ErreurTaupetom extends Error {
  constructor(
    readonly code: CodeErreur,
    message: string,
  ) {
    super(message);
    this.name = 'ErreurTaupetom';
  }
}
