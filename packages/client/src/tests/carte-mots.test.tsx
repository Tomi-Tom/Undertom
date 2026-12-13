/**
 * La carte des mots : on l'ouvre du registre, on coche ligne par ligne ou
 * famille par famille, et la carte ne se vide jamais.
 */
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { CATEGORIES, estTheme, FAMILLES, IDS_GENERALES, liensDisponibles, PAIRES, RAYONS, type Partie } from '@undertom/engine';

import { App } from '../App.js';
import { chercher } from '../composants/CarteDesMots.js';
import { rythme } from '../lib/scene.js';

const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });
const echapper = (texte: string) => texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const debut = (texte: string) => new RegExp(`^${echapper(texte)}`);
const nb = (n: number) => n.toLocaleString('fr-FR').replace(/\s/g, ' ');
/** Le bouton qui plie ou déplie un rayon de la bibliothèque. */
const plieur = (carte: HTMLElement, nom: string) =>
  within(carte).getByRole('button', { name: new RegExp(`^${echapper(nom)} \\d+ thèmes?`) });
const GENERALES = PAIRES.filter((p) => !p.lien && !estTheme(p.categorie)).length;

beforeEach(() => {
  rythme.instantane = true;
  localStorage.clear();
});
afterEach(() => cleanup());

async function ouvrirCarte() {
  render(<App />);
  fireEvent.click(bouton('Frapper trois coups'));
  await screen.findByLabelText('Nom du nouveau membre');
  expect(screen.getByText(`Toute la carte : ${IDS_GENERALES.length} catégories, ${nb(GENERALES)} paires.`, { selector: '.carte-resume' })).toBeInTheDocument();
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
    const desserts = PAIRES.filter((p) => !p.lien && p.categorie === 'desserts').length;
    expect(within(carte).getByRole('button', { name: new RegExp(`^Desserts et douceurs.*${desserts} paires`) })).toHaveAttribute('aria-pressed', 'true');
  });

  it('coche et décoche une ligne, puis une famille entière', async () => {
    const carte = await ouvrirCarte();
    fireEvent.click(within(carte).getByRole('button', { name: /^Oiseaux/ }));
    expect(lirePartie().reglages.categories).not.toContain('oiseaux');
    expect(lirePartie().reglages.categories).toHaveLength(IDS_GENERALES.length - 1);

    // La famille n'est plus pleine : on la recoche d'un coup…
    fireEvent.click(within(carte).getByRole('button', { name: 'Tout cocher : Les bêtes' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_GENERALES]);
    // …puis on la décoche d'un coup.
    fireEvent.click(within(carte).getByRole('button', { name: 'Tout décocher : Les bêtes' }));
    expect(lirePartie().reglages.categories.some((c) => ['animaux', 'ferme', 'marins', 'insectes', 'oiseaux'].includes(c))).toBe(false);

    fireEvent.click(within(carte).getByRole('button', { name: 'Toute la carte' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_GENERALES]);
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


describe('la bibliothèque de thèmes', () => {
  const rayon = RAYONS[0]!;
  const theme = rayon.themes[0]!;

  it('ses rayons sont repliés ; on en ouvre un, on coche un thème, il s’ajoute à la carte', async () => {
    const carte = await ouvrirCarte();
    for (const r of RAYONS) {
      expect(plieur(carte, r.nom)).toHaveAttribute('aria-expanded', 'false');
    }
    expect(within(carte).queryByRole('button', { name: debut(theme.nom) })).toBeNull();

    fireEvent.click(plieur(carte, rayon.nom));
    expect(plieur(carte, rayon.nom)).toHaveAttribute('aria-expanded', 'true');
    const ligne = within(carte).getByRole('button', { name: debut(theme.nom) });
    expect(ligne).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(ligne);
    expect(lirePartie().reglages.categories).toEqual([...IDS_GENERALES, theme.id]);
    expect(plieur(carte, rayon.nom)).toHaveAccessibleName(/1 coché/);
    // Le thème amène ses paires, et ses paires-ponts avec les catégories générales.
    const total = GENERALES + theme.paires.length + liensDisponibles([...IDS_GENERALES, theme.id]).length;
    expect(within(carte).getByText(`Toute la carte + ${theme.nom} : ${nb(total)} paires.`)).toBeInTheDocument();
  });

  it('annonce les paires-ponts quand un thème rejoint des catégories voisines', async () => {
    const carte = await ouvrirCarte();
    expect(within(carte).getByText(/liens en réserve/)).toBeInTheDocument();
    const rayon = RAYONS.find((r) => r.themes.some((t) => t.id === 'one-piece'))!;
    fireEvent.click(plieur(carte, rayon.nom));
    fireEvent.click(within(carte).getByRole('button', { name: debut('One Piece') }));
    const n = liensDisponibles([...IDS_GENERALES, 'one-piece']).length;
    expect(n).toBeGreaterThan(5);
    expect(within(carte).getByText(`${nb(n)} paires-ponts`)).toBeInTheDocument();
  });

  it('la recherche trouve un thème par son nom, ou par l’un de ses mots', async () => {
    const carte = await ouvrirCarte();
    const champ = within(carte).getByRole('searchbox', { name: 'Chercher dans la bibliothèque' });

    fireEvent.change(champ, { target: { value: theme.nom.toUpperCase() } });
    const parNom = within(carte).getByRole('region', { name: 'Résultats de la recherche' });
    expect(within(parNom).getByRole('button', { name: debut(theme.nom) })).toBeInTheDocument();

    // Un mot du thème, tapé sans accents : le thème sort, avec le mot qui l'a trouvé.
    const mot = theme.paires[theme.paires.length - 1]![0];
    const sansAccents = mot.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    fireEvent.change(champ, { target: { value: sansAccents } });
    const parMot = within(carte).getByRole('region', { name: 'Résultats de la recherche' });
    expect(within(parMot).getAllByRole('button').some((b) => b.textContent?.startsWith(theme.nom))).toBe(true);

    fireEvent.change(champ, { target: { value: 'zzqxwv' } });
    expect(within(carte).getByText('Rien dans la bibliothèque pour « zzqxwv ».')).toBeInTheDocument();

    fireEvent.change(champ, { target: { value: '' } });
    expect(within(carte).queryByRole('region', { name: 'Résultats de la recherche' })).toBeNull();
  });

  it('on peut ne jouer que les thèmes, et la carte ne se vide toujours pas', async () => {
    const carte = await ouvrirCarte();
    fireEvent.click(plieur(carte, rayon.nom));
    fireEvent.click(within(carte).getByRole('button', { name: debut(theme.nom) }));
    fireEvent.click(within(carte).getByRole('button', { name: 'Jouer seulement les thèmes' }));
    expect(lirePartie().reglages.categories).toEqual([theme.id]);
    // Le dernier thème coché ne se décoche pas…
    fireEvent.click(within(carte).getByRole('button', { name: debut(theme.nom) }));
    expect(lirePartie().reglages.categories).toEqual([theme.id]);
    // …et « Toute la carte » remet la réserve générale sans retirer le thème.
    fireEvent.click(within(carte).getByRole('button', { name: 'Toute la carte' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_GENERALES, theme.id]);
    fireEvent.click(within(carte).getByRole('button', { name: 'Décocher les thèmes' }));
    expect(lirePartie().reglages.categories).toEqual([...IDS_GENERALES]);
  });
});

describe('chercher dans la bibliothèque', () => {
  it('un mot qui commence par la recherche passe avant un mot qui la contient', () => {
    const t = chercher('pika');
    expect(t.length).toBeGreaterThan(0);
    expect(t[0]!.mot?.toLowerCase().startsWith('pika')).toBe(true);
  });

  it('le nom d’un thème passe avant ses mots, et la casse ou les accents ne comptent pas', () => {
    const rayon = RAYONS[0]!;
    const t = chercher(rayon.themes[0]!.nom.toUpperCase());
    expect(t[0]!.fiche.theme.id).toBe(rayon.themes[0]!.id);
    expect(t[0]!.mot).toBeNull();
    expect(chercher('   ')).toEqual([]);
  });
});
