/** Démarrage du salon local : `PORT` (3013 par défaut, TBP-013). */

import { creerServeur } from './noeud.js';

const PORT = Number(process.env.PORT ?? 3013);
const HOTE = process.env.HOST ?? '0.0.0.0';

const { http } = creerServeur();
http.listen(PORT, HOTE, () => {
  console.log(`Le salon de Undertom écoute sur ws://localhost:${String(PORT)}/ws`);
});
