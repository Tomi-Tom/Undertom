/**
 * La carte des mots : on l'ouvre du registre, on coche ligne par ligne ou
 * famille par famille, et la carte ne se vide jamais.
 */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { CATEGORIES, FAMILLES, IDS_CATEGORIES, PAIRES, type Partie } from '@undertom/engine';

import { App } from '../App.js';
import { rythme } from '../lib/scene.js';

const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });

beforeEach(() => {
  rythme.instantane = true;
  localStorage.clear();
});
afterEach(() => cleanup());

async function ouvrirCarte() {
  render(<App />);
  fireEvent.click(bouton('Frapper trois coups'));
  await screen.findByLabelText('Nom du nouveau membre');
  expect(screen.getByText(`Toute la carte : ${IDS_CATEGORIES.length} catégories, ${PAIRES.length.toLocaleString('fr-FR').replace(/\s/g, ' ')} paires.`, { selector: '.carte-resume' })).toBeInTheDocument();
  fireEvent.click(bouton('La carte des mots'));
  return screen.getByRole('dialog', { name: 'La carte des mots' });
}

describe('la carte des mots', () => {
  it('range chaque catégorie dans sa famille, avec son nombre de paires', async () => {
    const carte = await ouvrirCarte();
    for (const f of FAMILLES) {
      const section = within(carte).getByRole('region', { name: f.nom });
      expect(within(section).getAllByRole('button', { pressed: true })).toHaveLength(f.categories.length);
    }
    const desserts = PAIRES.filter((p) => p.categorie === 'desserts').length;
    expect(within(carte).getByRole('button', { name: new RegExp(`^Desserts et douceurs.*${desserts} paires`) })).toHaveAttribute('aria-pressed', 'true');
  });

  it('coche et décoche une ligne, puis une famille entière', async () => {
    const carte = await ouvrirCarte();
    fireEvent.click(within(carte).getByRole('button', { name: /^Oiseaux/ }));
    expect(lirePartie().reglages.categories).not.toContain('oiseaux');
    expect(lirePartie().reglages.categories).toHaveLength(IDS_CATEGORIES.length - 1);

    // La famille n'est plus pleine : on la recoche d'un coup…
    fireEvent.click(within(carte).getByRole('button', { name: 'Tout cocher : Les bêtes' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_CATEGORIES]);
    // …puis on la décoche d'un coup.
    fireEvent.click(within(carte).getByRole('button', { name: 'Tout décocher : Les bêtes' }));
    expect(lirePartie().reglages.categories.some((c) => ['animaux', 'ferme', 'marins', 'insectes', 'oiseaux'].includes(c))).toBe(false);

    fireEvent.click(within(carte).getByRole('button', { name: 'Toute la carte' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_CATEGORIES]);
  });

  it('ne se vide jamais : la dernière famille cochée ne se décoche pas', async () => {
    const carte = await ouvrirCarte();
    for (const f of FAMILLES.slice(1)) fireEvent.click(within(carte).getByRole('button', { name: `Tout décocher : ${f.nom}` }));
    expect(lirePartie().reglages.categories).toEqual(FAMILLES[0]!.categories);
    expect(within(carte).getByRole('button', { name: `Tout décocher : ${FAMILLES[0]!.nom}` })).toBeDisabled();
    for (const id of FAMILLES[0]!.categories.slice(1)) {
      fireEvent.click(within(carte).getByRole('button', { name: new RegExp(`^${CATEGORIES.find((c) => c.id === id)!.nom}`) }));
    }
    // Une seule catégorie : la décocher ne fait rien.
    fireEvent.click(within(carte).getByRole('button', { name: /^Plats et cuisine/ }));
    expect(lirePartie().reglages.categories).toEqual(['cuisine']);

    fireEvent.click(bouton('C’est noté'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText(/^Plats et cuisine sur 45/)).toBeInTheDocument();
  });
});

