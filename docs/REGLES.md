# Règles de Undertom — telles que codées

Ce document décrit exactement ce que fait le moteur (`packages/engine`). Quand il y a
un choix de règle, il est signalé par **Choix**.

## Le principe

De 3 à 20 joueurs autour d'un seul appareil qu'on se passe. Chacun reçoit en secret un
mot, sauf l'Ardoise. Tour après tour, chacun dit **un seul mot ou une courte
expression** en lien avec le sien ; puis la table vote pour éliminer quelqu'un.

## Les rôles

| Rôle | Ce qu'il voit | Ce qu'il sait |
|---|---|---|
| **Civil** (la majorité) | le mot des civils (ex. « Café ») | rien de plus : il ne sait pas qu'il est civil |
| **Taupe** (0 ou plus) | le mot voisin (ex. « Thé ») | rien de plus : elle ne sait pas qu'elle est la taupe |
| **Ardoise** (0 ou plus) | « Tu es l'Ardoise » | qu'elle n'a pas de mot |

Les taupes et les Ardoises forment ensemble **les infiltrés**.

La vue secrète d'un joueur (`vueSecrete`) ne contient que son nom et son mot, ou le fait
qu'il est l'Ardoise. Jamais le mot « civil » ni « taupe ».

## Réglages

- **Joueurs** : de 3 à 20 pour lancer une manche. Les noms sont nettoyés (espaces de
  bord ôtés, espaces internes réduits), non vides, 20 caractères au plus, et uniques
  sans tenir compte des majuscules, des accents, des espaces ni des tirets (« Léa » et
  « lea » sont le même nom ; « Jean Paul » et « jean-paul » aussi). L'ordre de la liste
  est l'ordre autour de la table. Un joueur garde son identifiant et ses points quand on
  modifie la liste ou qu'on le renomme.
- **Composition** : nombre de taupes et d'Ardoises. Règle dure, toujours vérifiée :
  au moins un infiltré, **au moins deux civils**, et **strictement plus de civils que
  d'infiltrés**. **Choix** : une Ardoise sans taupe est permise (l'Ardoise seule contre
  les civils), de même que plusieurs Ardoises tant que la règle dure tient.
- **Composition suggérée** (appliquée tant qu'on n'y touche pas, et rétablie si la
  composition choisie ne tient plus après un changement de joueurs) :

  | Joueurs | Taupes | Ardoises | Civils |
  |--------:|-------:|---------:|-------:|
  | 3       | 1      | 0        | 2      |
  | 4       | 1      | 0        | 3      |
  | 5–6     | 1      | 1        | 3–4    |
  | 7–9     | 2      | 1        | 4–6    |
  | 10–12   | 3      | 1        | 6–8    |
  | 13–15   | 3      | 2        | 8–10   |
  | 16–18   | 4      | 2        | 10–12  |
  | 19–20   | 5      | 2        | 12–13  |

- **Catégories** de mots (au moins une) et **difficultés** (1 facile, 2 moyen,
  3 difficile ; au moins une). Les catégories générales sont cochées d'office ;
  les thèmes de la bibliothèque (One Piece, Rap français…) s'y ajoutent à la
  demande, ou se jouent seuls.
- **Mode de vote** par défaut : à main levée ou secret.
- **Minuteur** de parole : une durée conseillée en secondes, ou aucun (le moteur la
  garde pour le client, il ne la décompte pas).
- **Tours de parole avant le vote** : 1, 2 ou 3 (1 par défaut), refaits à l'identique
  après chaque élimination (`definirToursAvantVote`).
- **Minuteur** proposé par l'interface : sans, 30, 45, 60 ou 90 s.
- **Barème** : civil 2, taupe 10, Ardoise 6 par défaut (modifiable, de 0 à 50, `definirBareme`).
- **Variantes de la maison** (`definirVariantes`, aux réglages seulement) :
  - **Dévoilement** : `role` (défaut) — la table apprend le rôle du raccompagné ;
    `camp` (« à l'aveugle ») — elle n'apprend que « civil » ou « infiltré » (taupe
    et Ardoise confondues). Une Ardoise qui tente sa dernière chance se dévoile en
    la tentant ; sans dernière chance, elle reste « infiltrée » jusqu'à la fin de
    manche, où tout se dévoile. Lecture : `roleAnnonce(partie, id)` (vaut aussi
    pour le carnet et pour la partie masquée du salon en ligne).
  - **Dernière chance de l'Ardoise** : oui (défaut) / non — sans elle, une Ardoise
    raccompagnée sort comme n'importe qui (on vérifie la victoire, puis on reprend).
  - **L'Ardoise peut parler en premier** : non (défaut) / oui — oui : le premier
    de chaque tour est tiré parmi tous les survivants.

## Une manche

### 1. Tirage et distribution

- Une paire de mots est tirée au sort parmi les catégories et difficultés choisies.
  **Une paire déjà jouée dans la soirée n'est pas resservie** tant qu'il en reste
  d'autres ; quand la réserve choisie est épuisée, elle est rouverte, en évitant la
  toute dernière paire jouée (sauf s'il n'y en a qu'une).
- Pile ou face décide lequel des deux mots va aux civils.
- Les rôles sont distribués au hasard selon la composition.
- Chacun vient voir son mot (`vueSecrete`), puis le client le marque comme vu
  (`marquerVu`). La parole ne s'ouvre que quand **tout le monde** a vu son mot. On peut
  **revoir son mot** à tout moment de la manche (pas aux réglages, pas à la fin).

### 2. Tour de parole

- Le premier à parler est tiré au sort parmi les survivants **qui ne sont pas des
  Ardoises**. On tourne ensuite dans le sens de la table.
- Le **sens** (horaire : ordre de la liste ; antihoraire : ordre inverse) est tiré une
  fois par manche et gardé à chaque tour. **Choix** : le premier, lui, est retiré à
  chaque tour.
- Seuls les survivants parlent.
- **Plusieurs tours avant le vote** : tant que les tours prévus ne sont pas faits,
  `tourSuivant` relance un tour (mêmes survivants, même sens, premier retiré au sort).
  Après le dernier, seul le vote est possible. **Choix** : la table peut passer au vote
  plus tôt (`ouvrirVote` est permis à tout moment de la parole) — si elle est déjà sûre
  d'elle, la retenir un tour de plus n'apporte rien, et chaque tour en plus donne des
  indices aux infiltrés. Après une élimination, la série recommence : de nouveau
  `toursAvantVote` tours.
- **Le carnet** : chacun peut noter le mot qu'il vient de dire (`noterIndice`), pendant la
  parole et pour le tour en cours seulement. Facultatif : un mot vide efface ce qui était
  noté. 30 caractères au plus, espaces nettoyés. **Choix** : **son propre mot secret est
  refusé** (on ne dit jamais son mot), avec la même comparaison tolérante que pour
  l'Ardoise ; le mot de l'autre camp, lui, n'est **pas** refusé, sinon le refus
  trahirait qu'on est la taupe. `carnet(p)` rend, pour chaque membre dans l'ordre de la
  table, ses mots tour par tour (jusqu'à son élimination), et son rôle seulement s'il est
  éliminé (ou à la fin de la manche). Le carnet repart vide à chaque manche.

### 3. Vote

- **À main levée** (par défaut) : la table désigne un survivant (`designer`). Si elle
  n'arrive pas à se décider, elle peut demander un tirage au sort entre deux joueurs ou
  plus (`departagerAuSort`).
- **Secret** : chaque survivant, dans l'ordre de parole, désigne un autre survivant
  (on ne vote pas contre soi). Au dépouillement :
  - un seul joueur en tête (majorité relative) : il est éliminé ;
  - égalité au premier tour : **revote entre les ex-aequo seulement** ; tous les
    survivants revotent, y compris les ex-aequo (qui ne peuvent voter que pour un autre
    ex-aequo) ;
  - égalité au revote : **tirage au sort** entre les ex-aequo du revote.

- **Retour au comptoir** (`annulerVote`) : tant que personne n'a rien décidé (aucun
  bulletin déposé, pas de revote), la table peut refermer le vote et reprendre la
  parole au même tour, avec le même ordre et le carnet intact. **Choix** : c'est le
  seul retour en arrière du moteur ; une élimination, un bulletin ou la tentative de
  l'Ardoise ne se reprennent jamais.

### 4. Élimination

Le rôle de l'éliminé est révélé à tous.

### 5. La chance de l'Ardoise

Si l'éliminé est une Ardoise, elle propose **une fois** le mot des civils (`tenterMot`).
Une proposition vide vaut abandon. Si elle trouve, **elle gagne seule, tout de suite**,
même si son élimination aurait fait gagner les civils.

La comparaison est tolérante :

- accents, cédilles et ligatures ignorés (« oeuf » = « Œuf ») ;
- majuscules ignorées ;
- espaces, tirets, apostrophes et ponctuation ignorés (« sous marin » = « sousmarin » =
  « Sous-marin ») ;
- un article en tête ignoré : le, la, les, l', un, une, des (**Choix** : « des » ajouté
  à la liste du brief) ;
- pluriel simple : un s ou un x final ignoré, mot par mot (« pains au chocolat »,
  « châteaux »). Pas pour les mots de deux lettres (« Os »).

Rien d'autre : pas de tolérance aux fautes de frappe ; le mot de la taupe ne vaut rien.

### 6. Victoire

Après chaque élimination (et après la tentative ratée d'une Ardoise) :

- **les civils gagnent** s'il ne reste plus aucune taupe ni aucune Ardoise ;
- **les infiltrés gagnent** s'il ne reste plus qu'un seul civil ;
- sinon, nouveau tour de parole avec les survivants.

Les deux conditions ne peuvent pas être vraies en même temps (une seule élimination à la
fois, et la règle dure de composition).

### 7. Fin de manche et points

On dévoile les deux mots, tous les rôles et les points.

| Issue | Qui marque | Points |
|---|---|---|
| Les civils gagnent | **tous** les civils, éliminés compris | +2 chacun |
| Les infiltrés gagnent | **toutes** les taupes et Ardoises, éliminées compris | taupe +10, Ardoise +6 |
| Une Ardoise trouve le mot | **elle seule** | +6 |

**Choix** : on gagne avec son camp même éliminé — y compris une Ardoise qui a raté son
mot, si les infiltrés gagnent ensuite. Les perdants marquent 0.

Les points s'additionnent sur la soirée. « Manche suivante » garde les joueurs, les
réglages et les points, et tire de nouveaux mots et de nouveaux rôles. Revenir aux
réglages pendant une manche l'abandonne sans points.

## Reprise

L'état complet (hasard compris) est du JSON. `serialiser` puis `restaurer` rendent la
même partie, qui continue exactement comme si rien ne s'était passé, carnet et tours
compris. Une sauvegarde incohérente est refusée. Une sauvegarde d'avant les tours
réglables et le carnet est complétée : un tour avant le vote, carnet vide.
