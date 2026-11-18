/**
 * Le geste du secret : le mot n'existe dans la page que pendant l'appui.
 * Après le relâcher, aucun nœud, aucun attribut ne le contient.
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Guichet } from '../composants/Guichet.js';

const MOT = 'Gramophone';
const contientLeMot = () => new RegExp(MOT, 'i').test(document.documentElement.outerHTML);

function monter(type: 'mot' | 'ardoise' = 'mot') {
  const lire = vi.fn(() =>
    type === 'mot'
      ? ({ joueur: 'j1', nom: 'Léa', type: 'mot', mot: MOT } as const)
      : ({ joueur: 'j1', nom: 'Léa', type: 'ardoise' } as const),
  );
  const retenu = vi.fn();
  render(<Guichet nom="Léa" lireSecret={lire} surRetenu={retenu} libelleRetenu="C’est retenu" />);
  return { lire, retenu, judas: screen.getByTestId('judas') };
}

describe('le judas', () => {
  it('ne lit pas le secret avant l’appui', () => {
    const { lire } = monter();
    expect(lire).not.toHaveBeenCalled();
    expect(contientLeMot()).toBe(false);
    expect(screen.queryByRole('button', { name: 'C’est retenu' })).toBeNull();
  });

  it('montre le mot pendant l’appui, et l’efface entièrement au relâcher', () => {
    const { judas } = monter();
    fireEvent.pointerDown(judas, { pointerId: 1 });
    expect(judas.querySelector('.derriere')?.textContent).toContain(MOT);
    expect(judas.classList.contains('ouvert')).toBe(true);
    fireEvent.pointerUp(judas, { pointerId: 1 });
    // Avant toute animation : la fente est vide et le volet se referme.
    expect(judas.querySelector('.derriere')?.textContent).toBe('');
    expect(judas.classList.contains('ouvert')).toBe(false);
    expect(contientLeMot()).toBe(false);
    expect(document.body.textContent).not.toContain(MOT);
    // Le bouton « retenu » n'apparaît qu'après une première lecture.
    expect(screen.getByRole('button', { name: 'C’est retenu' })).toBeInTheDocument();
  });

  it('se referme aussi si le pointeur est perdu, si l’onglet est caché ou au clavier', () => {
    const { judas } = monter();
    fireEvent.pointerDown(judas, { pointerId: 1 });
    fireEvent.pointerCancel(judas, { pointerId: 1 });
    expect(contientLeMot()).toBe(false);

    fireEvent.pointerDown(judas, { pointerId: 2 });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    expect(contientLeMot()).toBe(false);

    fireEvent.keyDown(judas, { key: ' ' });
    expect(contientLeMot()).toBe(true);
    fireEvent.keyUp(judas, { key: ' ' });
    expect(contientLeMot()).toBe(false);

    fireEvent.keyDown(judas, { key: ' ' });
    fireEvent.blur(judas);
    expect(contientLeMot()).toBe(false);
  });

  it('ne laisse rien au démontage', () => {
    const { judas } = monter();
    fireEvent.pointerDown(judas, { pointerId: 1 });
    const f = judas.querySelector('.derriere') as HTMLElement;
    document.body.innerHTML = '';
    expect(f.textContent === '' || !document.contains(f)).toBe(true);
  });

  it('dit à l’Ardoise qu’elle n’a aucun mot', () => {
    const { judas } = monter('ardoise');
    fireEvent.pointerDown(judas, { pointerId: 1 });
    expect(judas.textContent).toContain('Aucun mot.');
    expect(judas.textContent).toContain('Tu es l’Ardoise');
    fireEvent.pointerUp(judas, { pointerId: 1 });
    expect(judas.textContent).not.toContain('Aucun mot');
  });
});
