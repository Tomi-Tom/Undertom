/**
 * Les polices du speakeasy, auto-hébergées (aucune requête vers Google) et en
 * sous-ensemble latin ou bornées par `unicode-range`.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const racine = process.cwd();
const lire = (c: string) => readFileSync(resolve(racine, c), 'utf8');
const exiger = createRequire(resolve(racine, 'package.json'));

describe('les polices chargées', () => {
  const main = lire('src/main.tsx');
  const imports = [...main.matchAll(/^import '(@fontsource[^']+)';$/gm)].map((m) => m[1] ?? '');

  it('Limelight, Poiret One, Bodoni Moda italique et Josefin Sans, rien d’autre', () => {
    expect(imports).toEqual([
      '@fontsource/limelight/latin-400.css',
      '@fontsource/poiret-one/latin-400.css',
      '@fontsource-variable/bodoni-moda/opsz-italic.css',
      '@fontsource-variable/josefin-sans/wght.css',
    ]);
  });

  it('chaque face est latine ou bornée', () => {
    for (const chemin of imports) {
      const source = readFileSync(exiger.resolve(chemin), 'utf8');
      const faces = source.split('@font-face').slice(1);
      expect(faces.length, chemin).toBeGreaterThan(0);
      for (const f of faces) expect(f.includes('-latin-') || f.includes('unicode-range'), chemin).toBe(true);
    }
  });

  it('les familles du thème sont celles qu’on charge, et aucune feuille Google', () => {
    const css = lire('src/styles.css');
    expect(css).toContain("--titre: 'Limelight'");
    expect(css).toContain("--plume: 'Bodoni Moda Variable'");
    expect(css).toContain("--texte: 'Josefin Sans Variable'");
    expect(css).toContain("--fin: 'Poiret One'");
    expect(lire('index.html')).not.toMatch(/fonts\.googleapis/);
  });
});
