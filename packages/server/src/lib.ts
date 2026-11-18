/**
 * Ce que le paquet offre au Worker : le salon et ses pièces, sans rien de
 * Node (ni `http`, ni `ws`). Le serveur local, lui, part de `index.ts`.
 */

export * from './protocole.js';
export { Salon, type EtatSalon, type OptionsSalon, type Siege, DELAI_ABSENCE_MS, DELAI_PATRON_MS } from './salon.js';
export { Garde } from './garde.js';
export { partieMasquee, vuePour } from './vue.js';
export { validerNom } from './noms.js';
