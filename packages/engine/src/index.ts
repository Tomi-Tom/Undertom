/**
 * @taupetom/engine — le moteur de règles de Taupetom.
 *
 * Pur, déterministe (hasard à graine rangé dans l'état), sans dépendance.
 * Le client affiche `partie.phase` et appelle les transitions ; voir
 * `docs/REGLES.md` pour les règles telles que codées.
 */

export * from './types.js';
export * from './erreurs.js';
export * from './composition.js';
export * from './mots.js';
export * from './normalisation.js';
export * from './partie.js';
export * from './sauvegarde.js';
export { Hasard, tirer, estEtatRng } from './rng.js';
