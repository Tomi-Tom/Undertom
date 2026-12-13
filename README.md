# Undertom

Le jeu d'ambiance de l'arcade TOMBP (TBP-013) : l'infiltré par les mots,
de **3 à 20 joueurs autour d'un seul appareil** qu'on se passe. Pas de serveur.

Les **civils** reçoivent tous le même mot (« Café »). La **taupe** reçoit un mot voisin
(« Thé ») et ne sait pas qu'elle est la taupe. L'**Ardoise** n'a pas de mot, et le sait.
Chacun dit un mot à son tour, puis la table vote pour éliminer quelqu'un. Les civils
gagnent s'ils éliminent tous les infiltrés ; les infiltrés gagnent s'il ne reste qu'un
civil ; une Ardoise éliminée qui devine le mot des civils gagne seule.

Règles complètes, telles que codées : [`docs/REGLES.md`](docs/REGLES.md).

## État

- **Moteur** (`packages/engine`, `@undertom/engine`) : fait. TypeScript strict, ESM,
  zéro dépendance d'exécution, pur et déterministe (hasard à graine rangé dans l'état),
  état sérialisable en JSON pour reprendre après un rechargement.
- **Réserve de mots** (`packages/engine/src/mots.ts`) : 2 977 paires originales en
  45 catégories précises (Desserts, Oiseaux, Pirates, Années folles…) rangées en
  7 familles, difficulté 1 à 3. Au registre, « La carte des mots » se coche
  catégorie par catégorie ou famille par famille.
- **Bibliothèque de thèmes** (`packages/engine/src/themes/`) : 381 thèmes de culture
  populaire et 12 851 paires en 10 rayons (Mangas et animés, Jeux vidéo, Musique,
  Films, séries et BD, Sport, Internet et culture pop, Livres et arts, Histoire et
  géographie, Nature et sciences, Passions et curiosités).
  Sous les familles de la carte, les rayons sont repliés ; un champ cherche un
  thème par son nom, son rayon ou l'un de ses mots (« Pikachu » trouve Pokémon).
  Un thème s'ajoute à la carte, ou se joue seul. Voir [`docs/BIBLIOTHEQUE.md`](docs/BIBLIOTHEQUE.md).
  **Paires-ponts** : 1 129 liens (3 401 paires) relient deux univers quand on les
  coche ensemble — le renne et Chopper pour Animaux + One Piece, la fourchette et
  le trident pour Ustensiles + Dieux grecs.
- **Client** (`packages/client`, React + Vite) : fait, direction « Le Mot de passe »
  (speakeasy 1927). La porte, le registre, le judas, le comptoir, la banquette et le
  seau à glace, le videur et la carte révoquée au poinçon, le culot de l'Ardoise, la
  carte de la maison. À la porte, un bouton « Les règles » (lisibles en trente
  secondes) ; le registre se referme (bouton ou Échap) et règle 1, 2 ou 3 tours de
  parole avant le vote ; au comptoir, chacun peut noter le mot qu'il vient de dire, et
  « Le carnet » montre à tout moment les mots de chacun, tour par tour. Deux plateaux mis à l'échelle (1920 × 1080 et 390 × 844), trois
  éclairages (`?palier=eco|equi|splen`, ou dans le registre), mouvement réduit respecté
  (`?mouvement=reduit` pour l'imposer). La partie reprend après un rechargement,
  jamais sur un écran qui montre un mot. Vrais sons choisis par Tom (Kenney.nl et
  contributeurs Freesound, tout en CC0 : `public/sons/LICENCES.md`), Opus avec repli AAC,
  rien avant le premier geste, **aucun son fabriqué** (un fichier qui manque, c'est un
  silence) ; un nom par événement dans `src/lib/sons.ts`. L'**arrière-boutique** (à la
  porte, au registre, dans le coin de la salle, au menu du salon) règle le son (volume
  de l'arcade, bruitages, ambiance du bar et son volume, « écouter »), le confort
  (vibrations, mouvements réduits, texte grand, contraste) et les usages de la table
  (minuteur, rôle dévoilé ou seulement le camp, dernière chance de l'Ardoise, l'Ardoise
  qui parle la première, barème).
- Publié sur GitHub (Tomi-Tom/Undertom) ; le site se déploie sur Vercel à chaque push.

## En ligne : le salon privé

Chacun sur son téléphone, avec un code de quatre lettres ou un lien :
`packages/server` (le salon, qui fait autorité et n'envoie à chacun que ce
qu'il a le droit de voir), `packages/worker` (le Worker Cloudflare
`undertom-salon`, un Durable Object par salon) et `packages/client/src/en-ligne`.
Tout est expliqué dans [`docs/EN-LIGNE.md`](docs/EN-LIGNE.md), avec les choix
faits (absences, patron, vote) et la marche à suivre pour déployer.

```sh
npm run dev:en-ligne   # salon local (3013) + client (5191)
npm run worker:deploy  # après `npx wrangler login`
```

## Lancer les contrôles

Node 20 ou plus.

```sh
npm install
npm run typecheck   # TypeScript strict
npm test            # vitest : règles, votes, victoires, mots, reprise, 10 000 manches simulées (~1 min)
npm run build       # compile le moteur et le client (packages/client/dist)
npm run dev         # le jeu sur http://localhost:5191
```

## Composition suggérée

Environ un infiltré pour trois joueurs. L'Ardoise n'arrive qu'à cinq joueurs : à trois ou
quatre, un seul faux pas laisserait un civil seul et la manche serait jouée avant d'avoir
commencé. Une seconde Ardoise à partir de treize, où la table est assez grande pour que
deux joueurs sans mot ne se marchent pas dessus. Règle dure, toujours vérifiée : au moins
deux civils et strictement plus de civils que d'infiltrés.

| Joueurs | Taupes | Ardoises | Civils | Infiltrés / joueurs |
|--------:|-------:|---------:|-------:|--------------------:|
| 3       | 1      | 0        | 2      | 33 %                |
| 4       | 1      | 0        | 3      | 25 %                |
| 5       | 1      | 1        | 3      | 40 %                |
| 6       | 1      | 1        | 4      | 33 %                |
| 7       | 2      | 1        | 4      | 43 %                |
| 8       | 2      | 1        | 5      | 38 %                |
| 9       | 2      | 1        | 6      | 33 %                |
| 10      | 3      | 1        | 6      | 40 %                |
| 11      | 3      | 1        | 7      | 36 %                |
| 12      | 3      | 1        | 8      | 33 %                |
| 13      | 3      | 2        | 8      | 38 %                |
| 14      | 3      | 2        | 9      | 36 %                |
| 15      | 3      | 2        | 10     | 33 %                |
| 16      | 4      | 2        | 10     | 38 %                |
| 17      | 4      | 2        | 11     | 35 %                |
| 18      | 4      | 2        | 12     | 33 %                |
| 19      | 5      | 2        | 12     | 37 %                |
| 20      | 5      | 2        | 13     | 35 %                |

La table la modifie à volonté dans ces limites (`definirComposition`).

## Pour le client : l'API en bref

Chaque fonction prend une `Partie` et en rend une nouvelle (jamais de mutation), ou lève
une `ErreurUndertom` (`code` + `message` déjà rédigé pour la table). Le client affiche
`partie.phase` et range `serialiser(partie)` dans le navigateur après chaque action.

```ts
import * as T from '@undertom/engine';

let p = T.nouvellePartie({ graine: Date.now(), noms: ['Alice', 'Bruno', 'Chloé', 'David'] });
// reglages : definirJoueurs, ajouterJoueur, retirerJoueur, renommerJoueur, deplacerJoueur,
//            definirComposition (null = suggestion), definirCategories, definirModeVote,
//            definirMinuteur, definirToursAvantVote(p, 1|2|3), definirBareme,
//            compositionSuggeree(n), problemeComposition(n, c)
p = T.lancerManche(p);                    // → distribution
T.vueSecrete(p, id);                      // { type: 'mot', mot } | { type: 'ardoise' } — aussi « revoir mon mot »
p = T.marquerVu(p, id);  T.restentAVoir(p);
p = T.commencerParole(p);                 // → parole ; T.ordreDeParole(p), p.manche.sens
p = T.noterIndice(p, id, 'serré');        // le mot qu'il vient de dire ('' efface) ; T.indiceDuTour(p, id)
T.toursRestants(p);                       // > 0 : p = T.tourSuivant(p) (nouveau tour, même sens)
T.carnet(p);                              // { tours, lignes: [{ id, nom, place, elimine, role|null, mots: [{ tour, mot|null }] }] }
p = T.ouvrirVote(p /*, 'secret' */);      // → vote (permis aussi avant la fin des tours prévus)
p = T.annulerVote(p);                    // ← parole, même tour, tant qu'aucun bulletin n'est déposé
p = T.designer(p, id);                    // main levée → elimination   (ou T.departagerAuSort(p, ids))
p = T.deposerBulletin(p, votant, cible);  // secret : T.votantsRestants(p), T.choixPossibles(p, votant)
T.derniereElimination(p);                 // { joueur, role, par } : la révélation
p = T.continuer(p);                       // → ardoise | parole | fin
p = T.tenterMot(p, 'café'); T.tentativeEnCours(p); p = T.continuer(p);
T.revelation(p); T.classement(p);         // fin : mots, rôles, points ; puis T.mancheSuivante(p)
p = T.restaurer(localStorage.getItem('undertom'));
```

`partie.manche.journal` liste les événements typés (tour de parole, vote ouvert,
égalité, tirage, élimination, tentative, victoire) pour animer sans rien deviner.

## Organisation

```
packages/engine/src/
  types.ts          l'état (Partie, Manche, Vote…) et les étapes
  composition.ts    composition suggérée et règle dure
  mots.ts           la réserve de paires et les catégories
  themes/           la bibliothèque : un fichier par rayon (voir docs/BIBLIOTHEQUE.md)
  normalisation.ts  comparaison tolérante du mot de l'Ardoise, noms des joueurs
  partie.ts         les transitions
  sauvegarde.ts     serialiser / restaurer / problemesPartie
  rng.ts            hasard à graine (mulberry32)
  *.test.ts         les tests (vitest)
```
