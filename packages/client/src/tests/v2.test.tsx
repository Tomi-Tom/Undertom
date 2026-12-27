/**
 * La v2 : fermer le registre, revenir en arrière, plusieurs tours avant le
 * vote, le carnet des mots dits, et les règles à la porte.
 */
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  commencerParole,
  continuer,
  designer,
  lancerManche,
  marquerVu,
  nouvellePartie,
  noterIndice,
  ouvrirVote,
  type Partie,
} from '@undertom/engine';

import { App } from '../App.js';
import { rythme } from '../lib/scene.js';

const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });
const echap = () => fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });
const ranger = (p: Partie, pos = 0) =>
  localStorage.setItem('undertom.partie', JSON.stringify({ partie: p, parole: p.manche ? { manche: p.manche.numero, tour: p.manche.tour, pos } : null }));

function auComptoir(tours = 1, noms = ['Ana', 'Bob', 'Cyd', 'Dan', 'Eve', 'Fil']): Partie {
  let p = nouvellePartie({ graine: 42, noms, toursAvantVote: tours });
  p = lancerManche(p);
  for (const j of p.joueurs) p = marquerVu(p, j.id);
  return commencerParole(p);
}
const nomDe = (p: Partie, id: string) => p.joueurs.find((j) => j.id === id)!.nom;

beforeEach(() => {
  rythme.instantane = true;
  localStorage.clear();
});
afterEach(() => cleanup());

describe('les règles à la porte', () => {
  it('un vrai bouton ouvre une fenêtre accessible, fermée par Échap ou « Compris »', () => {
    render(<App />);
    const ouvrir = bouton('Les règles');
    ouvrir.focus();
    fireEvent.click(ouvrir);
    const d = screen.getByRole('dialog', { name: 'Les règles de la maison' });
    expect(d).toHaveAttribute('aria-modal', 'true');
    expect(d.textContent).toMatch(/civils/i);
    expect(d.textContent).toMatch(/taupe/i);
    expect(d.textContent).toMatch(/Ardoise/);
    expect(d.textContent).toMatch(/\+10/);
    expect(d.contains(document.activeElement)).toBe(true);
    echap();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(bouton('Les règles'));
    fireEvent.click(bouton('Les règles'));
    fireEvent.click(bouton('Compris'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('la porte mène d’abord en ligne ; le téléphone qu’on se passe reste une option', async () => {
    const enLigne = vi.fn();
    const { unmount } = render(<App surEnLigne={enLigne} />);
    expect(screen.getByText(/en ligne, chacun son téléphone, ou un seul qu’on se passe/)).toBeInTheDocument();
    const frapper = bouton('Frapper trois coups');
    expect(frapper).toHaveAccessibleDescription('En ligne, chacun son téléphone');
    // L'ordre au clavier suit la hiérarchie : frapper (en ligne), un seul téléphone, puis les règles.
    const ordre = screen.getAllByRole('button').map((b) => b.getAttribute('aria-label') ?? b.textContent);
    const i = (re: RegExp) => ordre.findIndex((t) => re.test(t ?? ''));
    expect(i(/^Frapper/)).toBeLessThan(i(/Un seul téléphone/));
    expect(i(/Un seul téléphone/)).toBeLessThan(i(/Les règles/));
    // Frapper ouvre le salon privé, pas le registre.
    fireEvent.click(frapper);
    await waitFor(() => expect(enLigne).toHaveBeenCalledTimes(1), { timeout: 4000 });
    unmount();
    // Sans salon joignable, frapper mène à la table et la porte ne promet pas le jeu en ligne.
    render(<App surEnLigne={() => undefined} enLigneBientot />);
    expect(screen.queryByText(/chacun son téléphone, ou/)).toBeNull();
    expect(screen.getByText(/Undercover · 3 à 20 joueurs · un téléphone qu’on se passe$/)).toBeInTheDocument();
    expect(bouton('Frapper trois coups')).toHaveAccessibleDescription('Une table, un téléphone qu’on se passe');
  });

  it('le focus reste piégé dans la fenêtre', () => {
    render(<App />);
    fireEvent.click(bouton('Les règles'));
    const d = screen.getByRole('dialog');
    const boutons = within(d).getAllByRole('button');
    boutons[boutons.length - 1]!.focus();
    fireEvent.keyDown(document.activeElement!, { key: 'Tab' });
    expect(document.activeElement).toBe(boutons[0]);
    fireEvent.keyDown(document.activeElement!, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(boutons[boutons.length - 1]);
  });
});

describe('fermer le registre', () => {
  it('par le bouton, puis par Échap : retour à la porte, réglages gardés', async () => {
    render(<App />);
    fireEvent.click(bouton('Frapper trois coups'));
    await screen.findByLabelText('Nom du nouveau membre');
    fireEvent.click(bouton('3 tours'));
    expect(lirePartie().reglages.toursAvantVote).toBe(3);
    fireEvent.click(bouton('Fermer le registre et revenir à la porte'));
    expect(bouton('Frapper trois coups')).toBeInTheDocument();
    expect(screen.queryByLabelText('Nom du nouveau membre')).toBeNull();
    fireEvent.click(bouton('Frapper trois coups'));
    await screen.findByLabelText('Nom du nouveau membre');
    expect(bouton('3 tours')).toHaveAttribute('aria-pressed', 'true');
    echap();
    expect(bouton('Frapper trois coups')).toBeInTheDocument();
  });

  it('pendant la distribution, « Le registre » ramène au registre après confirmation', () => {
    let p = nouvellePartie({ graine: 1, noms: ['Ana', 'Bob', 'Cyd'] });
    p = lancerManche(p);
    ranger(p);
    render(<App />);
    fireEvent.click(bouton('Le registre'));
    const d = screen.getByRole('dialog', { name: 'Quitter la manche' });
    echap();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(d).not.toBeInTheDocument();
    fireEvent.click(bouton('Le registre'));
    fireEvent.click(bouton('Retourner au registre'));
    expect(lirePartie().phase).toBe('reglages');
  });
});

describe('plusieurs tours avant le vote', () => {
  it('le dernier orateur propose le tour suivant, puis le vote ; on peut voter plus tôt', () => {
    const p = auComptoir(2);
    ranger(p, p.manche!.ordre.length - 1);
    render(<App />);
    expect(screen.getByText(/Tour 1 sur 2/)).toBeInTheDocument();
    expect(bouton('Voter tout de suite')).toBeInTheDocument();
    fireEvent.click(bouton('Tour suivant (2 sur 2)'));
    let q = lirePartie();
    expect([q.phase, q.manche!.tour, q.manche!.tourEntreVotes]).toEqual(['parole', 2, 2]);
    expect(screen.getByText(/Tour 2 sur 2 · parole 1 sur 6/)).toBeInTheDocument();
    // « Précédent » et Échap reviennent d'un orateur.
    fireEvent.click(bouton(/^Suivant/));
    fireEvent.click(bouton(/^Suivant/));
    expect(screen.getByText(/parole 3 sur 6/)).toBeInTheDocument();
    fireEvent.click(bouton(/^Revenir à /));
    expect(screen.getByText(/parole 2 sur 6/)).toBeInTheDocument();
    echap();
    expect(screen.getByText(/parole 1 sur 6/)).toBeInTheDocument();
    fireEvent.click(bouton('Passer au vote'));
    q = lirePartie();
    expect(q.phase).toBe('vote');
    // Retour au comptoir, tant que personne n'a voté.
    fireEvent.click(bouton('Retour au comptoir'));
    expect(lirePartie().phase).toBe('parole');
  });
});

describe('le vote secret', () => {
  it('« ce n’est pas moi » rend le téléphone, et l’on revient au comptoir tant que le seau est vide', () => {
    const p = ouvrirVote(auComptoir(1), 'secret');
    ranger(p);
    render(<App />);
    fireEvent.click(bouton('C’est moi'));
    fireEvent.click(bouton('Ce n’est pas moi'));
    expect(bouton('C’est moi')).toBeInTheDocument();
    fireEvent.click(bouton('C’est moi'));
    echap();
    expect(bouton('C’est moi')).toBeInTheDocument();
    fireEvent.click(bouton('Retour au comptoir'));
    expect(lirePartie().phase).toBe('parole');
  });
});

describe('le carnet', () => {
  it('note le mot de chacun, refuse son propre mot, et le carnet le montre sans mot secret', () => {
    const p = auComptoir(2);
    ranger(p);
    render(<App />);
    const m = p.manche!;
    const premier = m.ordre[0]!;
    const champ = screen.getByLabelText('Pour le carnet');
    expect(champ).toHaveAttribute('maxLength', '30');
    expect(champ).toHaveAttribute('enterKeyHint', 'next');
    // Son propre mot : refusé, on reste sur lui.
    const sien = m.roles[premier] === 'taupe' ? m.motTaupes : m.motCivils;
    fireEvent.change(champ, { target: { value: sien } });
    fireEvent.submit(champ.closest('form')!);
    expect(screen.getByRole('alert').textContent).toMatch(/propre mot/);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(nomDe(p, premier));
    // Un vrai indice, puis le suivant ne note rien.
    fireEvent.change(champ, { target: { value: 'comptoir' } });
    fireEvent.submit(champ.closest('form')!);
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(nomDe(p, m.ordre[1]!));
    expect((screen.getByLabelText('Pour le carnet') as HTMLInputElement).value).toBe('');
    fireEvent.click(bouton(/^Suivant/));
    expect(lirePartie().manche!.indices).toEqual([{ joueur: premier, tour: 1, mot: 'comptoir' }]);

    fireEvent.click(bouton('Le carnet'));
    const d = screen.getByRole('dialog', { name: 'Le carnet du barman' });
    expect(within(d).getByText('comptoir')).toBeInTheDocument();
    expect(within(d).getAllByRole('row')).toHaveLength(1 + 6);
    expect(d.textContent).not.toContain(m.motCivils);
    expect(d.textContent).not.toContain(m.motTaupes);
    echap();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('se consulte au vote, à l’élimination et au culot : éliminé barré, rôle dévoilé', async () => {
    let p = auComptoir(1);
    const m = p.manche!;
    for (const id of m.ordre) p = noterIndice(p, id, `mot de ${nomDe(p, id)}`);
    const ardoise = Object.keys(m.roles).find((id) => m.roles[id] === 'ardoise')!;
    p = ouvrirVote(p, 'main-levee');
    ranger(p);
    render(<App />);
    fireEvent.click(bouton('Le carnet'));
    expect(screen.getByRole('dialog').textContent).toContain(`mot de ${nomDe(p, ardoise)}`);
    fireEvent.click(bouton('Refermer le carnet'));
    cleanup();

    p = designer(p, ardoise);
    ranger(p);
    render(<App />); // repris : le verdict est montré d'un coup
    fireEvent.click(bouton('Le carnet'));
    const ligne = screen.getByRole('row', { name: new RegExp(nomDe(p, ardoise)) });
    expect(ligne).toHaveClass('sorti');
    expect(ligne.textContent).toMatch(/Ardoise/);
    fireEvent.click(bouton('Fermer le carnet'));
    cleanup();

    p = continuer(p);
    expect(p.phase).toBe('ardoise');
    ranger(p);
    render(<App />);
    fireEvent.click(bouton('Le carnet'));
    expect(screen.getByRole('dialog').textContent).toContain(`mot de ${nomDe(p, ardoise)}`);
    expect(screen.getByRole('dialog').textContent).not.toContain(p.manche!.motCivils);
  });

  it('n’apparaît ni au registre ni pendant la distribution', () => {
    let p = nouvellePartie({ graine: 1, noms: ['Ana', 'Bob', 'Cyd'] });
    p = lancerManche(p);
    ranger(p);
    render(<App />);
    expect(screen.queryByRole('button', { name: 'Le carnet' })).toBeNull();
  });
});
