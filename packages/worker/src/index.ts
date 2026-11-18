/**
 * Le Worker du salon privé de Undertom (`undertom-salon`). Le runtime
 * n'admet ici que le gestionnaire par défaut et la classe de l'objet.
 */

import { porte, type Env } from './porte.js';

export { SalonDO } from './salon-do.js';

export default {
  fetch(req: Request, env: Env): Promise<Response> {
    return porte(req, env);
  },
};
