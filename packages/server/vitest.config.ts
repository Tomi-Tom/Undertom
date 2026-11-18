import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vitest/config';

// Le moteur est lu à la source : pas besoin de le compiler pour tester le salon.
export default defineConfig({
  resolve: {
    alias: {
      '@undertom/engine': fileURLToPath(new URL('../engine/src/index.ts', import.meta.url)),
    },
  },
  test: { globals: true },
});
