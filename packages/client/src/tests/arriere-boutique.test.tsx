/**
 * L'arrière-boutique : on l'ouvre de la porte, du registre et en pleine
 * partie, on la referme comme on veut (Échap, clic à côté, croix, bouton),
 * ce qu'on y règle reste en mémoire, et les usages de la table passent par
 * le moteur — verrouillés pendant la manche, et pour qui n'est pas patron.
 */
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { commencerParole, designer, lancerManche, marquerVu, nouvellePartie, ouvrirVote, serialiser, type Partie } from '@undertom/engine';

import { App } from '../App.js';
import { ArriereBoutique, type ReglesTable } from '../composants/ArriereBoutique.js';
import { CLE_PREFERENCES, lirePreferences, oublierPreferences, reglerPreferences } from '../lib/preferences.js';
import { rythme } from '../lib/scene.js';

const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });
const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const prefsRangees = () => JSON.parse(localStorage.getItem(CLE_PREFERENCES) ?? '{}') as Record<string, unknown>;
const panneau = () => screen.getByRole('dialog', { name: 'L’arrière-boutique' });
const tiroir = (nom: string) => fireEvent.click(screen.getByRole('tab', { name: nom }));

beforeEach(() => {
  rythme.instantane = true;
  localStorage.clear();
  oublierPreferences();
  delete document.documentElement.dataset.texte;
  delete document.documentElement.dataset.contraste;
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('depuis la porte', () => {
  it('s’ouvre à côté des règles, se referme à Échap, et garde les réglages', () => {
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    const d = panneau();
    expect(within(d).getByRole('tab', { name: 'Le son', selected: true })).toBeTruthy();
    // Le focus est sur le tiroir ouvert.
    expect(document.activeElement).toBe(within(d).getByRole('tab', { name: 'Le son' }));

    const bruitages = within(d).getByRole('switch', { name: 'Les bruitages' });
    expect(bruitages.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(bruitages);
    expect(bruitages.getAttribute('aria-checked')).toBe('false');
    expect(prefsRangees().effets).toBe(false);

    fireEvent.click(within(d).getByRole('switch', { name: 'L’ambiance du bar' }));
    const volAmb = within(d).getByRole('slider', { name: 'Le volume de l’ambiance' });
    expect(volAmb).not.toBeDisabled();
    fireEvent.change(volAmb, { target: { value: '80' } });
    expect(prefsRangees()).toMatchObject({ ambiance: true, volumeAmbiance: 0.8 });

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();

    // Rechargement : on relit le stockage.
    cleanup();
    oublierPreferences();
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    expect(screen.getByRole('switch', { name: 'Les bruitages' }).getAttribute('aria-checked')).toBe('false');
    expect(screen.getByRole('switch', { name: 'L’ambiance du bar' }).getAttribute('aria-checked')).toBe('true');
  });

  it('se referme d’un clic à côté, par la croix et par « Refermer »', () => {
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    fireEvent.click(panneau().parentElement as HTMLElement);
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(bouton('L’arrière-boutique'));
    fireEvent.click(bouton('Refermer l’arrière-boutique'));
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(bouton('L’arrière-boutique'));
    fireEvent.click(bouton('Refermer'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('le volume de la maison est celui du bouton de son', () => {
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    const vol = screen.getByRole('slider', { name: 'Le volume de la maison' });
    fireEvent.change(vol, { target: { value: '0' } });
    expect(localStorage.getItem('tombp.volume')).toBe('0.000');
    expect(vol.getAttribute('aria-valuetext')).toBe('Coupé');
    fireEvent.click(bouton('Écouter'));
    expect(screen.getByText(/Le son est coupé/)).toBeTruthy();
  });

  it('les tiroirs se parcourent aux flèches', () => {
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    const son = screen.getByRole('tab', { name: 'Le son' });
    fireEvent.keyDown(son, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Le confort' }).getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'Le confort' }));
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: 'End' });
    expect(screen.getByRole('tab', { name: 'Les usages' }).getAttribute('aria-selected')).toBe('true');
  });

  it('le confort : texte grand, contraste et mouvements réduits s’appliquent tout de suite', () => {
    const { container } = render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    tiroir('Le confort');
    fireEvent.click(screen.getByRole('radio', { name: 'Grande' }));
    expect(document.documentElement.dataset.texte).toBe('grand');
    fireEvent.click(screen.getByRole('switch', { name: 'Le contraste renforcé' }));
    expect(document.documentElement.dataset.contraste).toBe('fort');
    expect(container.querySelector('.scene-racine')?.classList.contains('reduit')).toBe(false);
    fireEvent.click(screen.getByRole('radio', { name: 'Toujours' }));
    expect(container.querySelector('.scene-racine')?.classList.contains('reduit')).toBe(true);
    expect(prefsRangees()).toMatchObject({ texte: 'grand', contraste: true, mouvement: 'toujours' });
  });

  it('sans appareil qui vibre, la ligne le dit au lieu d’offrir un bouton mort', () => {
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    tiroir('Le confort');
    expect(screen.queryByRole('switch', { name: 'Les vibrations' })).toBeNull();
    expect(screen.getByText('Cet appareil ne sait pas vibrer.')).toBeTruthy();
  });

  it('un appareil qui vibre : la secousse aux grands moments, coupable', async () => {
    const vibrate = vi.fn(() => true);
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true });
    try {
      const { jouer } = await import('../lib/sons.js');
      jouer('porteClaque');
      expect(vibrate).toHaveBeenCalledTimes(1);
      jouer('toucher');
      expect(vibrate).toHaveBeenCalledTimes(1);
      reglerPreferences({ vibrations: false });
      jouer('cuivresTaupe');
      expect(vibrate).toHaveBeenCalledTimes(1);
    } finally {
      delete (navigator as { vibrate?: unknown }).vibrate;
    }
  });

  it('un stockage interdit n’empêche ni d’ouvrir ni de régler', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('interdit');
    });
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('interdit');
    });
    oublierPreferences();
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique'));
    const s = screen.getByRole('switch', { name: 'Les bruitages' });
    fireEvent.click(s);
    expect(s.getAttribute('aria-checked')).toBe('false');
    expect(lirePreferences().effets).toBe(false);
  });

  it('reprend l’ancien réglage de l’ambiance (avant l’arrière-boutique)', () => {
    localStorage.setItem('undertom.ambiance', 'oui');
    oublierPreferences();
    expect(lirePreferences().ambiance).toBe(true);
  });
});

describe('les usages de la table, à la grande salle', () => {
  function auRegistre() {
    localStorage.setItem('undertom.membres', JSON.stringify(['Tom', 'Léa', 'Malik', 'Inès']));
    render(<App />);
    fireEvent.click(bouton('Frapper trois coups'));
  }

  it('le registre ouvre l’arrière-boutique sur les usages ; les changements passent par le moteur', async () => {
    auRegistre();
    await screen.findByLabelText('Nom du nouveau membre');
    fireEvent.click(bouton('L’arrière-boutique'));
    expect(screen.getByRole('tab', { name: 'Les usages', selected: true })).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: 'Seulement son camp' }));
    fireEvent.click(within(screen.getByRole('radiogroup', { name: 'La dernière chance de l’Ardoise' })).getByRole('radio', { name: 'Non' }));
    fireEvent.click(within(screen.getByRole('radiogroup', { name: 'L’Ardoise peut parler la première' })).getByRole('radio', { name: 'Oui' }));
    fireEvent.click(screen.getByRole('radio', { name: '90 s' }));
    fireEvent.click(bouton('Taupe : un point de plus'));
    fireEvent.click(bouton('Civil : un point de moins'));
    const r = lirePartie().reglages;
    expect(r).toMatchObject({ devoilement: 'camp', derniereChance: false, ardoiseEnPremier: true, minuteurParole: 90, bareme: { civil: 1, taupe: 11, ardoise: 6 } });

    // Les règles disent ce qui a été réglé.
    fireEvent.click(bouton('Revenir aux usages de la maison'));
    expect(lirePartie().reglages).toMatchObject({ devoilement: 'role', derniereChance: true, ardoiseEnPremier: false, minuteurParole: 90, bareme: { civil: 2, taupe: 10, ardoise: 6 } });
    expect(screen.queryByRole('button', { name: 'Revenir aux usages de la maison' })).toBeNull();
  });

  it('en pleine manche, la clé est dans le coin et les usages se lisent sans se toucher', () => {
    let p = nouvellePartie({ graine: 3, noms: ['Tom', 'Léa', 'Malik', 'Inès'] });
    p = lancerManche(p);
    for (const j of p.joueurs) p = marquerVu(p, j.id);
    p = commencerParole(p);
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: JSON.parse(serialiser(p)), parole: null }));
    render(<App />);
    fireEvent.click(bouton('L’arrière-boutique : son, confort et usages'));
    tiroir('Les usages');
    expect(screen.getByText(/Une manche est en cours/)).toBeTruthy();
    for (const r of screen.getAllByRole('radio')) expect(r).toBeDisabled();
    expect(bouton('Taupe : un point de plus')).toBeDisabled();
  });

  it('les règles de la maison suivent les usages réglés', () => {
    let p = nouvellePartie({ graine: 1, noms: ['Tom', 'Léa', 'Malik'], variantes: { devoilement: 'camp', derniereChance: false }, bareme: { civil: 3, taupe: 12, ardoise: 7 } });
    p = { ...p };
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: JSON.parse(serialiser(p)), parole: null }));
    render(<App />);
    fireEvent.click(bouton('Les règles'));
    const d = screen.getByRole('dialog', { name: 'Les règles de la maison' });
    expect(d.textContent).toMatch(/seulement s’il était civil ou intrus/);
    expect(d.textContent).toMatch(/pas de seconde chance/);
    expect(d.textContent).toMatch(/\+3 chacun · Taupe : \+12 · Ardoise : \+7/);
  });
});

describe('à l’aveugle, à la grande salle', () => {
  function elimine(role: 'taupe' | 'ardoise', derniereChance = true): Partie {
    let p = nouvellePartie({ graine: 5, noms: ['Tom', 'Léa', 'Malik', 'Inès', 'Zoé', 'Yann'], composition: { taupes: 1, ardoises: 1 }, variantes: { devoilement: 'camp', derniereChance } });
    p = lancerManche(p);
    for (const j of p.joueurs) p = marquerVu(p, j.id);
    p = commencerParole(p);
    const id = Object.entries(p.manche!.roles).find(([, r]) => r === role)![0];
    return designer(ouvrirVote(p, 'main-levee'), id);
  }

  for (const role of ['taupe', 'ardoise'] as const) {
    it(`une ${role} raccompagnée n’est qu’« un intrus », et le bouton ne dit pas la suite`, () => {
      const p = elimine(role);
      localStorage.setItem('undertom.partie', JSON.stringify({ partie: JSON.parse(serialiser(p)), parole: null }));
      render(<App />);
      expect(screen.getByRole('status').textContent).toBe('Un intrus !');
      expect(screen.queryByText(/C’était la taupe|L’Ardoise !/)).toBeNull();
      expect(bouton('La suite')).toBeTruthy();
      expect(screen.queryByRole('button', { name: 'Tenter le culot' })).toBeNull();
    });
  }

  it('sans dernière chance, l’Ardoise à découvert sort sans tenter', () => {
    let p = nouvellePartie({ graine: 5, noms: ['Tom', 'Léa', 'Malik', 'Inès', 'Zoé', 'Yann'], composition: { taupes: 1, ardoises: 1 }, variantes: { derniereChance: false } });
    p = lancerManche(p);
    for (const j of p.joueurs) p = marquerVu(p, j.id);
    p = commencerParole(p);
    const id = Object.entries(p.manche!.roles).find(([, r]) => r === 'ardoise')![0];
    p = designer(ouvrirVote(p, 'main-levee'), id);
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: JSON.parse(serialiser(p)), parole: null }));
    render(<App />);
    expect(screen.getByRole('status').textContent).toBe('L’Ardoise !');
    expect(screen.getByText(/pas de seconde chance/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Tenter le culot' })).toBeNull();
    expect(bouton('Reprendre le tour')).toBeTruthy();
  });
});

describe('les usages en ligne', () => {
  function table(verrou: string | null, changer = vi.fn(() => null)): ReglesTable {
    return { reglages: nouvellePartie({ graine: 1 }).reglages, verrou, changer };
  }

  it('le patron règle : chaque choix part au salon', () => {
    const changer = vi.fn(() => null);
    render(<ArriereBoutique onglet="usages" table={table(null, changer)} surFermer={() => undefined} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Seulement son camp' }));
    fireEvent.click(bouton('Ardoise : un point de plus'));
    expect(changer).toHaveBeenCalledWith({ devoilement: 'camp' });
    expect(changer).toHaveBeenCalledWith({ bareme: { civil: 2, taupe: 10, ardoise: 7 } });
  });

  it('un membre qui n’est pas patron lit les usages sans pouvoir y toucher', () => {
    const changer = vi.fn(() => null);
    render(<ArriereBoutique onglet="usages" table={table('Le patron règle les usages de la maison ; vous les lisez ici.', changer)} surFermer={() => undefined} />);
    expect(screen.getByText(/Le patron règle/)).toBeTruthy();
    for (const r of screen.getAllByRole('radio')) expect(r).toBeDisabled();
    act(() => {
      fireEvent.click(screen.getByRole('radio', { name: 'Seulement son camp' }));
    });
    expect(changer).not.toHaveBeenCalled();
  });
});
