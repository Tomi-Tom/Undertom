/**
 * Une manche entière, écran par écran, comme à table : la porte, le registre,
 * le judas (sans fuite), le comptoir, le vote, le videur, la carte de la
 * maison. Puis la reprise après rechargement.
 */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { commencerParole, lancerManche, marquerVu, nouvellePartie, ouvrirVote, serialiser, type Partie } from '@undertom/engine';

import { App } from '../App.js';
import { rythme } from '../lib/scene.js';

const lirePartie = (): Partie => (JSON.parse(localStorage.getItem('undertom.partie') ?? '{}') as { partie: Partie }).partie;
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });
/** Ce que la table peut lire : textes, libellés et valeurs (pas les noms de classes du décor). */
function lisible(): string {
  const morceaux: string[] = [document.body.textContent ?? ''];
  for (const el of document.body.querySelectorAll('*')) {
    for (const a of el.attributes) if (!['class', 'id', 'href', 'style', 'd', 'viewBox'].includes(a.name)) morceaux.push(a.value);
  }
  return morceaux.join(' | ');
}
const compter = (mot: string) => (lisible().match(new RegExp(`(^|[^\\p{L}])${mot}(?=[^\\p{L}]|$)`, 'giu')) ?? []).length;
const pageContient = (mot: string) => compter(mot) > 0;

beforeEach(() => {
  rythme.instantane = true;
  localStorage.clear();
});
afterEach(() => cleanup());

describe('une manche à trois', () => {
  it('va de la porte à la carte de la maison, sans jamais laisser traîner un mot', async () => {
    render(<App />);
    fireEvent.click(bouton('Frapper trois coups'));
    const champ = await screen.findByLabelText('Nom du nouveau membre');
    for (const n of ['Tom', 'Léa', 'Malik']) {
      fireEvent.change(champ, { target: { value: n } });
      fireEvent.click(bouton(/^Inscrire$/));
    }
    expect(JSON.parse(localStorage.getItem('undertom.membres') ?? '[]')).toEqual(['Tom', 'Léa', 'Malik']);
    // Un nom en double est refusé avec le message du moteur.
    fireEvent.change(champ, { target: { value: 'lea' } });
    fireEvent.click(bouton(/^Inscrire$/));
    expect(screen.getByRole('alert').textContent).toMatch(/./);

    fireEvent.click(bouton('Distribuer les mots de passe'));
    const p = lirePartie();
    const m = p.manche!;
    expect(bouton('Tout le monde est entré')).toBeDisabled();

    // Un mot de la réserve peut aussi être un mot du décor (« Porte », « Téléphone ») :
    // on vérifie qu'il n'apparaît jamais plus souvent qu'avant l'appui.
    for (const j of p.joueurs) {
      const role = m.roles[j.id];
      const mot = role === 'taupe' ? m.motTaupes : m.motCivils;
      const auVestibule = compter(mot);
      fireEvent.click(bouton(`${j.nom} : venir lire son mot`));
      fireEvent.click(bouton('C’est moi'));
      const judas = screen.getByTestId('judas');
      const avant = [compter(m.motCivils), compter(m.motTaupes)];
      fireEvent.pointerDown(judas, { pointerId: 1 });
      expect(judas.textContent).toContain(role === 'ardoise' ? 'Aucun mot' : mot);
      fireEvent.pointerUp(judas, { pointerId: 1 });
      expect(judas.querySelector('.derriere')?.textContent).toBe('');
      expect([compter(m.motCivils), compter(m.motTaupes)]).toEqual(avant);
      fireEvent.click(bouton(/C’est retenu/));
      expect(compter(mot)).toBe(auVestibule);
    }
    fireEvent.click(bouton('Tout le monde est entré'));

    // Le comptoir : jamais une Ardoise en premier (ici, il n'y en a pas).
    const ordre = lirePartie().manche!.ordre;
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(p.joueurs.find((j) => j.id === ordre[0])?.nom);
    fireEvent.click(bouton(/^Suivant/));
    fireEvent.click(bouton(/^Suivant/));
    fireEvent.click(screen.getAllByRole('button', { name: 'Passer au vote' })[0]!);

    const taupe = Object.keys(m.roles).find((id) => m.roles[id] === 'taupe')!;
    const nomTaupe = p.joueurs.find((j) => j.id === taupe)!.nom;
    fireEvent.click(bouton(`Désigner ${nomTaupe}`));
    fireEvent.click(bouton(/^Raccompagner$/));

    await screen.findByText('C’était la taupe !');
    expect(screen.getByRole('img', { name: /révoquée/ })).toBeInTheDocument();
    fireEvent.click(bouton('Voir la fin de manche'));

    await screen.findByText('Les civils gardent la maison');
    expect(screen.getByText(m.motCivils)).toBeInTheDocument();
    expect(screen.getByText(m.motTaupes)).toBeInTheDocument();
    expect(lirePartie().joueurs.filter((j) => j.points === 2)).toHaveLength(2);

    fireEvent.click(bouton('REJOUER'));
    expect(lirePartie().manche!.numero).toBe(2);
    expect(bouton('Tout le monde est entré')).toBeDisabled();
  });
});

describe('la reprise après rechargement', () => {
  function partieEnCours(): Partie {
    let p = nouvellePartie({ graine: 42, noms: ['Ana', 'Bob', 'Cyd', 'Dan', 'Eve'] });
    p = lancerManche(p);
    return p;
  }

  it('reprend la distribution sur les cartes, jamais sur un mot', () => {
    let p = partieEnCours();
    p = marquerVu(p, p.joueurs[0]!.id);
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: JSON.parse(serialiser(p)), parole: null }));
    render(<App />);
    expect(screen.getByText('À la porte, un par un')).toBeInTheDocument();
    expect(document.querySelectorAll('.carte.poinconnee')).toHaveLength(1);
    expect(screen.queryByTestId('judas')).toBeNull();
    // Graine fixe : ni « Porte » ni « Téléphone », le mot ne peut venir que d'une fuite.
    expect(pageContient(p.manche!.motCivils)).toBe(false);
    expect(pageContient(p.manche!.motTaupes)).toBe(false);
  });

  it('reprend le comptoir au même orateur, puis le vote', () => {
    let p = partieEnCours();
    for (const j of p.joueurs) p = marquerVu(p, j.id);
    p = commencerParole(p);
    const m = p.manche!;
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: p, parole: { manche: m.numero, tour: m.tour, pos: 2 } }));
    render(<App />);
    const attendu = p.joueurs.find((j) => j.id === m.ordre[2])!.nom;
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(attendu);
    cleanup();
    localStorage.setItem('undertom.partie', JSON.stringify({ partie: ouvrirVote(p, 'secret'), parole: null }));
    render(<App />);
    // Vote secret : on reprend sur « c'est toi ? », pas sur un choix en cours.
    expect(bouton('C’est moi')).toBeInTheDocument();
  });

  it('une sauvegarde abîmée ramène simplement à la porte', async () => {
    localStorage.setItem('undertom.partie', '{"partie":{"version":1,"phase":"vote"}}');
    render(<App />);
    expect(bouton('Frapper trois coups')).toBeInTheDocument();
    await waitFor(() => expect(lirePartie().phase).toBe('reglages'));
  });
});
