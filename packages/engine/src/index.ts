/**
 * @taupetom/engine — le moteur de règles de Taupetom.
 *
 * Pur, déterministe (hasard à graine rangé dans l'état), sans dépendance.
 */

export * from './mots.js';
export * from './normalisation.js';
export { Hasard, tirer, estEtatRng } from './rng.js';
