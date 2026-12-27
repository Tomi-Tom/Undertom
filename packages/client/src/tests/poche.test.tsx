/**
 * Les écrans de la main (téléphone et tablette) : le volet qu'on retient, le
 * passage de main en main, le registre, le vote, et l'agrandissement.
 */
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { commencerParole, lancerManche, marquerVu, nouvellePartie, ouvrirVote, vueSecrete, type Partie } from '@undertom/engine';

import { App } from '../App.js';
import { rythme } from '../lib/scene.js';
import { GuichetPoche } from '../poche/Judas.js';
import { REQUETE_POCHE, agrandissement } from '../poche/telephone.js';

const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const ranger = (p: Partie) =>
  localStorage.setItem('undertom.partie', JSON.stringify({ partie: p, parole: p.manche ? { manche: p.manche.numero, tour: p.manche.tour, pos: 0 } : null }));
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });

/** Un doigt : jsdom ne porte pas toujours `clientX` sur ses évènements de pointeur. */
function doigt(el: Element, type: 'pointerdown' | 'pointermove' | 'pointerup' | 'pointercancel', x: number) {
  const e = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x });
  Object.defineProperty(e, 'pointerId', { value: 1 });
  act(() => {
    el.dispatchEvent(e);
  });
}

const avant = { media: window.matchMedia, largeur: window.innerWidth, hauteur: window.innerHeight };
const tailler = (largeur: number, hauteur: number) => {
  Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: largeur });
  Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: hauteur });
};

beforeEach(() => {
  localStorage.clear();
  rythme.instantane = true;
  window.matchMedia = ((q: string) => ({
    matches: q === REQUETE_POCHE,
    media: q,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
  tailler(390, 664);
});
afterEach(() => {
  rythme.instantane = false;
  window.matchMedia = avant.media;
  tailler(avant.largeur, avant.hauteur);
});

const NOMS = ['Ana', 'Bob', 'Cyd', 'Dan'];
const enDistribution = () => lancerManche(nouvellePartie({ graine: 3, noms: NOMS }));
function auVote(mode: 'main-levee' | 'secret') {
  let p = enDistribution();
  for (const j of p.joueurs) p = marquerVu(p, j.id);
  return ouvrirVote(commencerParole(p), mode);
}

describe('le volet du judas, au doigt', () => {
  const MOT = 'Gramophone';
  const contientLeMot = () => document.documentElement.outerHTML.includes(MOT);
  function monter() {
    const lire = vi.fn(() => ({ joueur: 'j1', nom: 'Léa', type: 'mot', mot: MOT }) as const);
    const retenu = vi.fn();
    render(<GuichetPoche place={0} nom="Léa" surtitre="Passe le téléphone à" lireSecret={lire} surRetenu={retenu} libelleRetenu="C’est retenu" />);
    return { lire, judas: screen.getByTestId('judas') };
  }

  it('toucher ne suffit pas : il faut glisser', () => {
    const { lire, judas } = monter();
    doigt(judas, 'pointerdown', 100);
    doigt(judas, 'pointermove', 106);
    expect(lire).not.toHaveBeenCalled();
    expect(contientLeMot()).toBe(false);
    doigt(judas, 'pointermove', 190);
    expect(judas.querySelector('.derriere')?.textContent).toContain(MOT);
    doigt(judas, 'pointerup', 190);
    expect(contientLeMot()).toBe(false);
    expect(bouton('C’est retenu')).toBeInTheDocument();
  });

  it.each([
    ['le téléphone tourne', () => window.dispatchEvent(new Event('orientationchange'))],
    ['la page change de taille', () => window.dispatchEvent(new Event('resize'))],
    ['on change d’application', () => window.dispatchEvent(new Event('blur'))],
    ['la page s’en va', () => window.dispatchEvent(new Event('pagehide'))],
  ])('le mot disparaît quand %s, et ne revient pas tout seul', (_, evenement) => {
    const { judas } = monter();
    doigt(judas, 'pointerdown', 100);
    doigt(judas, 'pointermove', 200);
    expect(contientLeMot()).toBe(true);
    act(() => {
      evenement();
    });
    expect(contientLeMot()).toBe(false);
    // Le doigt encore posé qui bouge ne rouvre rien.
    doigt(judas, 'pointermove', 220);
    expect(contientLeMot()).toBe(false);
  });

  it('sans glisser : le bouton maintenu ouvre, le relâcher referme', () => {
    monter();
    const b = bouton('Ou maintiens ici pour lire');
    doigt(b, 'pointerdown', 10);
    expect(contientLeMot()).toBe(true);
    doigt(b, 'pointerup', 10);
    expect(contientLeMot()).toBe(false);
  });
});

describe('le passage de main en main', () => {
  it('dit à qui donner le téléphone, sans jamais écrire un mot dans la page', () => {
    const p = enDistribution();
    ranger(p);
    render(<App />);
    expect(screen.getByText('Donne le téléphone à')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ana' })).toBeInTheDocument();
    for (const j of p.joueurs) {
      const s = vueSecrete(p, j.id);
      if (s.type === 'mot') expect(document.body.textContent).not.toContain(s.mot);
    }
  });

  it('sur une tablette, on se passe la tablette', () => {
    tailler(820, 1180);
    ranger(enDistribution());
    render(<App />);
    expect(screen.getByText('Donne la tablette à')).toBeInTheDocument();
  });
});

describe('le registre', () => {
  it('inscrit toute une tablée d’un coup, et raye en deux touchers', async () => {
    ranger(nouvellePartie({ graine: 1, noms: [] }));
    render(<App />);
    fireEvent.click(bouton('Frapper trois coups'));
    const champ = await screen.findByLabelText('Nom du nouveau membre');
    fireEvent.change(champ, { target: { value: 'Léa, Tom, Zoé' } });
    fireEvent.click(bouton('Inscrire'));
    expect(lirePartie().joueurs.map((j) => j.nom)).toEqual(['Léa', 'Tom', 'Zoé']);
    fireEvent.click(bouton('Tom : toucher pour rayer'));
    expect(lirePartie().joueurs).toHaveLength(3);
    fireEvent.click(bouton('Rayer Tom pour de bon'));
    expect(lirePartie().joueurs.map((j) => j.nom)).toEqual(['Léa', 'Zoé']);
  });
});

describe('le vote', () => {
  it('à main levée : une plaque touchée se confirme avant de raccompagner', () => {
    ranger(auVote('main-levee'));
    render(<App />);
    fireEvent.click(bouton('Désigner Bob'));
    expect(lirePartie().phase).toBe('vote');
    fireEvent.click(bouton('Annuler'));
    expect(bouton('Compter jusqu’à trois')).toBeInTheDocument();
    fireEvent.click(bouton('Désigner Bob'));
    fireEvent.click(bouton('Raccompagner'));
    expect(lirePartie().phase).toBe('elimination');
  });

  it('secret : la plaque touchée s’oublie si le téléphone tourne', () => {
    ranger(auVote('secret'));
    render(<App />);
    fireEvent.click(bouton(/^Je suis /));
    const plaques = within(screen.getByRole('list', { name: 'Qui désigner' })).getAllByRole('button');
    fireEvent.click(plaques[0]!);
    expect(bouton('Glisser le jeton')).toBeInTheDocument();
    act(() => {
      window.dispatchEvent(new Event('orientationchange'));
    });
    expect(screen.queryByRole('button', { name: 'Glisser le jeton' })).toBeNull();
    expect(bouton(/^Je suis /)).toBeInTheDocument();
  });
});

describe('l’agrandissement', () => {
  it('un téléphone reste en vraie grandeur, une tablette agrandit', () => {
    expect(agrandissement(390, 664, false)).toBe(1);
    expect(agrandissement(430, 932, false)).toBe(1);
    expect(agrandissement(844, 390, true)).toBe(1);
    expect(agrandissement(820, 1180, false)).toBeGreaterThan(1.5);
    expect(agrandissement(1180, 820, true)).toBeGreaterThan(1.3);
  });
});
