/**
 * Le salon privé côté téléphone : le fil qui se rouvre avec le jeton, les
 * refus qui arrêtent d'insister, et la porte « bientôt » quand aucun salon
 * n'est joignable.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { MessageServeur } from '@undertom/server/protocole';

import { CanalSalon, type EtatCanal } from '../en-ligne/canal.js';
import { lirePlace } from '../en-ligne/memoire.js';
import { Seuil } from '../en-ligne/Seuil.js';

class FauxWS {
  static tous: FauxWS[] = [];
  readyState = 0;
  envoyes: unknown[] = [];
  onopen: (() => void) | null = null;
  onclose: (() => void) | null = null;
  onmessage: ((e: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(readonly url: string) {
    FauxWS.tous.push(this);
  }
  send(d: string) {
    this.envoyes.push(JSON.parse(d));
  }
  close() {
    this.readyState = 3;
    this.onclose?.();
  }
  ouvrir() {
    this.readyState = 1;
    this.onopen?.();
  }
  recevoir(m: MessageServeur) {
    this.onmessage?.({ data: JSON.stringify(m) });
  }
}

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  FauxWS.tous = [];
  vi.stubGlobal('WebSocket', Object.assign(FauxWS, { OPEN: 1 }));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const fabrique = (url: string) => new FauxWS(url) as unknown as WebSocket;

describe('le fil du salon', () => {
  it('crée, garde la place, et revient avec le jeton après une coupure', () => {
    const etats: EtatCanal[] = [];
    const c = new CanalSalon('ws://salon/ws', { creer: true, nom: 'Alice' }, (e) => etats.push(e), fabrique);
    const ws = FauxWS.tous[0] as FauxWS;
    expect(ws.url).toBe('ws://salon/ws?creer=1');
    ws.ouvrir();
    expect(ws.envoyes[0]).toMatchObject({ t: 'entrer', nom: 'Alice' });
    ws.recevoir({ t: 'bienvenue', code: 'KZQB', moi: 'j1', jeton: 'j-secret' });
    expect(lirePlace()).toEqual({ code: 'KZQB', jeton: 'j-secret' });
    ws.close();
    vi.advanceTimersByTime(600);
    const ws2 = FauxWS.tous[1] as FauxWS;
    expect(ws2.url).toBe('ws://salon/ws?code=KZQB');
    ws2.ouvrir();
    expect(ws2.envoyes[0]).toMatchObject({ t: 'entrer', jeton: 'j-secret' });
    c.arreter();
  });

  it('un salon inconnu arrête les tentatives et oublie la place', () => {
    localStorage.setItem('undertom.salon', JSON.stringify({ code: 'ZZZZ', jeton: 'x' }));
    let dernier: EtatCanal | null = null;
    new CanalSalon('ws://salon/ws', { creer: false, code: 'ZZZZ', jeton: 'x' }, (e) => (dernier = e), fabrique);
    const ws = FauxWS.tous[0] as FauxWS;
    ws.ouvrir();
    ws.recevoir({ t: 'erreur', code: 'salon-inconnu', message: 'Aucun salon.' });
    vi.advanceTimersByTime(20_000);
    expect(FauxWS.tous).toHaveLength(1);
    expect((dernier as EtatCanal | null)?.fin?.message).toBe('Aucun salon.');
    expect(lirePlace()).toBeNull();
  });

  it('expulsé : la ligne se ferme pour de bon', () => {
    let dernier: EtatCanal | null = null;
    new CanalSalon('ws://salon/ws', { creer: false, code: 'KZQB', nom: 'Bob' }, (e) => (dernier = e), fabrique);
    const ws = FauxWS.tous[0] as FauxWS;
    ws.ouvrir();
    ws.recevoir({ t: 'adieu', raison: 'expulse' });
    vi.advanceTimersByTime(20_000);
    expect(FauxWS.tous).toHaveLength(1);
    expect((dernier as EtatCanal | null)?.liaison).toBe('fermee');
  });
});

describe('la petite porte', () => {
  it('sans salon joignable, elle dit « bientôt » et ne propose rien d’autre que la grande salle', () => {
    const retour = vi.fn();
    render(<Seuil disponible={false} codeInitial="" nomInitial="" occupe={false} message={null} surCreer={vi.fn()} surRejoindre={vi.fn()} surRetour={retour} />);
    expect(screen.getByText('Bientôt')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Réserver un salon' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Revenir à la grande salle' }));
    expect(retour).toHaveBeenCalled();
  });

  it('refuse un code malformé et met le code en majuscules', () => {
    const rejoindre = vi.fn();
    render(<Seuil disponible codeInitial="" nomInitial="Léa" occupe={false} message={null} surCreer={vi.fn()} surRejoindre={rejoindre} surRetour={vi.fn()} />);
    const code = screen.getByLabelText('Le code du salon');
    fireEvent.change(code, { target: { value: 'k1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Entrer au salon' }));
    expect(rejoindre).not.toHaveBeenCalled();
    fireEvent.change(code, { target: { value: 'kz qb' } });
    fireEvent.click(screen.getByRole('button', { name: 'Entrer au salon' }));
    expect(rejoindre).toHaveBeenCalledWith('KZQB', 'Léa');
  });
});
