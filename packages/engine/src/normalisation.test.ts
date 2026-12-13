import { describe, expect, it } from 'vitest';
import { cleNom, formeCanonique, memeMot, nettoyerNom } from './normalisation.js';

describe('comparaison tolérante du mot de l’Ardoise', () => {
  const egaux: [string, string][] = [
    // accents, majuscules
    ['Café', 'cafe'],
    ['café', 'CAFÉ'],
    ['Éclair', 'eclair'],
    ['Crêpe', 'crepe'],
    ['Pâtissier', 'patissier'],
    ['Noël', 'noel'],
    ['Garçon', 'garcon'],
    ['Âne', 'ANE'],
    ['Piñata', 'pinata'],
    // ligatures
    ['Œuf au plat', 'oeuf au plat'],
    ['Cœur', 'coeur'],
    ['Œil', 'OEIL'],
    // espaces
    ['  Café  ', 'Café'],
    ['Pain au chocolat', 'pain  au   chocolat'],
    ['Pain au chocolat', 'painauchocolat'],
    ['Thé', '\tthé\n'],
    // tirets
    ['Lave-linge', 'lave linge'],
    ['Lave-linge', 'lavelinge'],
    ['Sous-marin', 'sousmarin'],
    ['Sous-marin', 'les sous-marins'],
    ['Pommes de terre', 'pomme de terre'],
    ['Arc-en-ciel', 'arc en ciel'],
    ['Cache-cache', 'cache–cache'],
    // apostrophes (droite, typographique, accent grave)
    ['Presqu’île', "presqu'ile"],
    ['Presqu’île', 'presqu ile'],
    ['Feu d’artifice', "feu d'artifice"],
    ['Feu d’artifice', 'feu d`artifice'],
    // articles en tête
    ['Café', 'le café'],
    ['Plage', 'la plage'],
    ['Lunettes', 'les lunettes'],
    ['Éclair', "l'éclair"],
    ['Éclair', 'l’Éclair'],
    ['Avion', "L'AVION"],
    ['Chat', 'un chat'],
    ['Plage', 'une plage'],
    ['Billes', 'des billes'],
    // pluriel simple
    ['Chat', 'chats'],
    ['Lunettes', 'lunette'],
    ['Château', 'châteaux'],
    ['Bateau', 'les bateaux'],
    ['Cheveux', 'cheveu'],
    ['Pain au chocolat', 'pains au chocolat'],
    ['Mots croisés', 'mot croisé'],
    // tout à la fois
    ['Feu d’artifice', "  les FEUX d'ARTIFICES "],
    ['Œuf de Pâques', "l'oeuf-de-paques"],
    // ponctuation parasite
    ['Café', 'café !'],
    ['Café', 'café.'],
  ];
  it.each(egaux)('« %s » vaut « %s »', (a, b) => {
    expect(memeMot(b, a)).toBe(true);
    expect(memeMot(a, b)).toBe(true);
  });

  const differents: [string, string][] = [
    ['Café', 'Thé'],
    ['Thé', 'Té'],
    ['Café', 'cafés au lait'],
    ['Pomme', 'Poire'],
    ['Chat', 'Chaton'],
    ['Lion', 'Lionne'],
    ['Crapaud', 'Grenouille'],
    ['Pain au chocolat', 'Pain'],
    ['Pain au chocolat', 'chocolat'],
    ['Riz', 'Ris'], // le z n'est pas un pluriel
    ['Cil', 'Ciel'],
    ['Ballon', 'Balle'],
    ['Lunettes', 'Lune'],
    ['Éclair', 'clair'], // pas d'article caché
  ];
  it.each(differents)('« %s » ne vaut pas « %s »', (a, b) => {
    expect(memeMot(b, a)).toBe(false);
    expect(memeMot(a, b)).toBe(false);
  });

  it('une proposition vide ou faite de ponctuation ne gagne jamais', () => {
    expect(memeMot('', 'Café')).toBe(false);
    expect(memeMot('   ', 'Café')).toBe(false);
    expect(memeMot("'-", 'Café')).toBe(false);
    expect(memeMot('le', 'Café')).toBe(false);
  });

  it('un article seul reste un mot (le mot « La » n’est pas vidé)', () => {
    expect(formeCanonique('La')).toBe('la');
    expect(memeMot('la', 'La')).toBe(true);
    expect(memeMot('les', 'La')).toBe(false);
  });

  it('l’article n’est ôté qu’en tête et comme mot entier', () => {
    expect(formeCanonique('Lapin')).toBe('lapin');
    expect(formeCanonique('Lune')).toBe('lune');
    expect(formeCanonique('Pain de la veille')).toBe('paindelaveille');
    expect(formeCanonique('Unicorne')).toBe('unicorne');
  });

  it('un titre qui commence par un article se reconnaît avec ou sans, même précédé d’un autre', () => {
    expect(memeMot('le Le Grinch', 'Le Grinch')).toBe(true);
    expect(memeMot('grinch', 'Le Grinch')).toBe(true);
    expect(memeMot('l’attaque des titans', 'L’Attaque des Titans')).toBe(true);
    expect(memeMot('les Les Misérables', 'Les Misérables')).toBe(true);
    expect(memeMot('LesDeuxTours', 'Les Deux Tours')).toBe(true);
    expect(memeMot('deux tours', 'Les Deux Tours')).toBe(true);
    expect(formeCanonique('La La')).toBe('la');
  });

  it('la précision entre parenthèses d’un homonyme se tape ou non, mais ne confond pas les deux sens', () => {
    expect(memeMot('crocodile', 'Crocodile (One Piece)')).toBe(true);
    expect(memeMot('Crocodile (One Piece)', 'Crocodile (One Piece)')).toBe(true);
    expect(memeMot('crocodile one piece', 'Crocodile (One Piece)')).toBe(true);
    expect(memeMot('Crocodile (One Piece)', 'Crocodile (animal)')).toBe(false);
    expect(formeCanonique('Crocodile (One Piece)')).not.toBe(formeCanonique('Crocodile (animal)'));
    expect(memeMot('alligator', 'Crocodile (animal)')).toBe(false);
  });

  it('le pluriel ne raccourcit pas les mots de deux lettres', () => {
    expect(formeCanonique('Os')).toBe('os');
    expect(memeMot('o', 'Os')).toBe(false);
  });

  it('les deux mots de chaque paire bien formée restent distincts', () => {
    expect(formeCanonique('Saut en longueur')).not.toBe(formeCanonique('Saut en hauteur'));
  });
});

describe('noms des joueurs', () => {
  it('nettoie les espaces', () => {
    expect(nettoyerNom('  Jean   Paul ')).toBe('Jean Paul');
    expect(nettoyerNom('\tLéa\n')).toBe('Léa');
  });
  it('la clé ignore majuscules, accents et espaces', () => {
    expect(cleNom('Léa')).toBe(cleNom('lea'));
    expect(cleNom('Jean Paul')).toBe(cleNom('jean-paul'));
    expect(cleNom('Tom')).not.toBe(cleNom('Tim'));
  });
  it('un nom sans lettre latine garde une clé à lui', () => {
    expect(cleNom('🦊')).not.toBe(cleNom('🐻'));
    expect(cleNom('🦊')).toBe(cleNom('🦊'));
  });
});
