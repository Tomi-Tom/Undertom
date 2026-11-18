/**
 * La configuration des tests du moteur. Le pool « threads » tient mieux la
 * charge de la simulation de 10 000 manches que les « forks » par défaut.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    pool: 'threads',
  },
});
