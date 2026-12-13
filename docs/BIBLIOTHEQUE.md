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

Deux ou trois fichiers par rayon (un par vague) dans `packages/engine/src/themes/` :

| Fichiers | Rayon | Thèmes | Paires |
|---|---|---:|---:|
| `mangas.ts`, `mangas-plus.ts`, `mangas-plus2.ts` | Mangas et animés | 72 | 2 670 |
| `jeux-video.ts`, `jeux-video-plus.ts`, `jeux-video-plus2.ts` | Jeux vidéo | 79 | 2 940 |
| `musique.ts`, `musique-plus.ts`, `musique-plus2.ts` | Musique | 64 | 2 341 |
| `ecrans.ts`, `ecrans-plus.ts`, `ecrans-plus2.ts` | Films, séries et BD | 76 | 2 803 |
| `sport.ts`, `sport-plus.ts`, `sport-plus2.ts` | Sport | 51 | 1 927 |
| `culture-pop.ts`, `culture-pop-plus.ts`, `culture-pop-plus2.ts` | Internet et culture pop | 44 | 1 689 |
| `livres-arts.ts`, `livres-arts-plus.ts` | Livres et arts | 32 | 1 208 |
| `histoire-geo.ts`, `histoire-geo-plus.ts` | Histoire et géographie | 36 | 1 368 |
| `nature-sciences.ts`, `nature-sciences-plus.ts` | Nature et sciences | 38 | 1 431 |
| `passions.ts`, `passions-plus.ts`, `passions-plus2.ts` | Passions et curiosités | 63 | 2 439 |
| | **Total** | **555** | **20 816** |

Plus 1 994 liens entre thèmes (5 954 paires-ponts) dans `liens/`, voir plus bas.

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

## Les liens entre thèmes

Un **lien** relie deux catégories (deux thèmes, ou un thème et une catégorie
générale) par des paires dont le premier mot vient de l'une et le second de
l'autre. Ses paires ne sortent que si **les deux catégories sont cochées** :
cocher One Piece avec « Animaux sauvages » fait entrer
`Crocodile (animal)` / `Crocodile (One Piece)` dans la soirée.

Les liens sont dans `packages/engine/src/themes/liens/` :

```ts
{
  entre: ['animaux', 'one-piece'],   // deux identifiants de catégorie existants
  paires: [
    ['Crocodile (animal)', 'Crocodile (One Piece)', 1],   // homonymes : précision obligatoire
    ['Renne', 'Chopper', 1],                              // un animal / un personnage qui en est un
    ['Requin', 'Arlong', 2],
  ],
},
```

Ce qui fait un bon lien : deux mots de deux univers différents qui se
décrivent pareil au premier tour, parce qu'ils ont **quelque chose en commun** :
un rôle, une forme, une idée, un symbole, une couleur, un pouvoir. Ce ne sont
pas forcément les mêmes mots ; l'homonyme n'est qu'un cas parmi d'autres.

- **Incarnations et échos** d'abord (voir plus bas) : `Renne` / `Chopper`,
  `Zeus` / `Barbe Blanche`, `Chouette` / `Athéna`.
- **Homonymes** : un même nom dans deux univers (`Thor (mythologie)` /
  `Thor (Marvel)`, `Mercure (planète)` / `Sailor Mercure`). Quand les deux mots
  s'écriraient pareil, chacun prend une **précision entre parenthèses**, à la
  fin du mot, courte (le nom du thème ou un mot comme « animal », « planète »).
  L'Ardoise qui tape seulement « Thor » trouve le mot.
- **Incarnations** : un personnage et ce qu'il est (`Renne` / `Chopper`,
  `Hérisson` / `Sonic`, `Plombier` / `Mario`).
- **Échos** : un même motif (`Excalibur` / `Épée de Gryffondor`,
  `Atlantide` / `Fishman Island`, `Zeus` / `Barbe Blanche`).

Règles : les deux identifiants de `entre` existent et diffèrent, et l'un au
moins est un thème de la bibliothèque (deux catégories générales sont
toujours cochées ensemble : leurs paires vont dans `mots.ts`). Le premier mot
de chaque paire appartient à `entre[0]`, le second à `entre[1]`. Toutes les
règles d'écriture ci-dessus s'appliquent (24 caractères au plus, précision
comprise ; pas de doublon dans toute la réserve).
