# La bibliothèque de thèmes

À côté de la réserve générale (`packages/engine/src/mots.ts`, 45 catégories
cochées d'office), la bibliothèque range des **thèmes précis de culture
populaire** : One Piece, Pokémon, Rap français, Formule 1, Harry Potter…
Sur la carte des mots, ses **rayons** sont repliés au départ, et un champ de
recherche trouve un thème par son nom, son rayon ou l'un de ses mots
(chercher « Pikachu » trouve Pokémon).

Pour le moteur, un thème est une catégorie comme une autre : on peut jouer
une soirée entière sur un seul thème, ou en mêler plusieurs à la réserve
générale.

## Où sont les mots

Un fichier par rayon dans `packages/engine/src/themes/` :

| Fichier | Rayon | Thèmes | Paires |
|---|---|---:|---:|
| `mangas.ts` | Mangas et animés | 26 | 724 |
| `jeux-video.ts` | Jeux vidéo | 28 | 823 |
| `musique.ts` | Musique | 22 | 632 |
| `ecrans.ts` | Films, séries et BD | 26 | 755 |
| `sport.ts` | Sport | 18 | 527 |
| `culture-pop.ts` | Internet et culture pop | 14 | 448 |
| `passions.ts` | Passions et curiosités | 27 | 854 |
| | **Total** | **161** | **4 763** |

Un thème s'écrit ainsi :

```ts
{
  id: 'one-piece',          // kebab-case, unique dans toute la réserve
  nom: 'One Piece',         // le nom affiché sur la carte
  paires: [
    ['Luffy', 'Ace', 1],
    ['Fruit du démon', 'Haki', 2],
    ['Poneglyphe', 'Road Poneglyphe', 3],
  ],
},
```

## Ce qui fait une bonne paire

Le jeu : les civils ont un mot, la taupe le mot voisin et ne sait pas qu'elle
est la taupe. Une bonne paire réunit **deux mots du même thème assez proches
pour qu'on les décrive avec les mêmes indices au premier tour**, et assez
différents pour qu'un fan finisse par sentir l'écart.

- Bien : `Luffy` / `Ace` (frères, chapeau, feu…), `Pikachu` / `Raichu`,
  `Gryffondor` / `Serdaigle`.
- Mal : deux mots sans rapport (`Luffy` / `Poneglyphe`), ou deux noms d'une
  même chose (`Mugiwara` / `Luffy`) : la taupe ne peut alors rien perdre ni
  rien gagner.

**Difficulté** :

1. facile : ce que connaît quelqu'un qui a vu ou joué un peu ;
2. moyen : un amateur ;
3. difficile : pour les fans, les détails.

Chaque thème a **au moins 20 paires** (viser 25 à 35) et au moins deux
difficultés (idéalement les trois).

## Règles d'écriture (vérifiées par `mots.test.ts`)

- Un mot fait de 2 à 24 caractères, **commence par une majuscule** (ou un
  chiffre), sans espace de bord ni double espace.
- Apostrophe typographique `’` seulement, jamais `'`.
- Un mot peut commencer par un article (`Le Grinch`, `L’Attaque des Titans`) :
  l'Ardoise le reconnaît avec ou sans, et même collé d'un bloc.
- Pas deux fois la même paire dans toute la réserve, même dans l'autre sens,
  à l'accent, à la majuscule, au pluriel ou à l'article près (« Les
  Pokémon » = « Pokémon »).
- Les deux mots d'une paire ne doivent pas se confondre une fois aplatis
  (sans accents, espaces, tirets, article de tête, s ou x final).
- Noms de thèmes uniques, 40 caractères au plus.
- Tout public : noms d'œuvres, de personnages, de marques et de personnes
  publiques (artistes, sportifs, créateurs) admis ; ni alcool, ni drogue, ni
  insulte, ni scène violente décrite. Une arme de fiction emblématique
  (sabre laser, Zanpakutō) peut figurer, une arme réelle non.
- Orthographe française quand elle existe (`L’Attaque des Titans`,
  `Poudlard`), sinon le nom d'usage chez les fans francophones.

## Contrôler

```sh
cd packages/engine
npx vitest run src/mots.test.ts
```
