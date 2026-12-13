# Reprise du chantier « bibliothèque et liens » (13/12/2026)

Note de travail pour reprendre seul après une coupure (limite d'usage,
redémarrage). À supprimer quand le chantier est fini.

## Ce que Tom a demandé

1. Une bibliothèque de thèmes précis de culture pop (musique, mangas, jeux…),
   rayons **repliés** et **recherche**, très fournie ; plus de mots dans les
   catégories générales. **Fait** : 381 thèmes en 10 rayons, 12 851 paires de
   thèmes, 2 977 paires générales (commits jusqu'à `f220f74`, tous poussés).
2. Des **liens entre thèmes** cochés ensemble : surtout deux mots de deux
   univers qui ont **quelque chose en commun** (Renne / Chopper, Zeus /
   Barbe Blanche), parfois des homonymes avec précision
   (`Crocodile (animal)` / `Crocodile (One Piece)`). Mécanique **faite**
   (moteur `PAIRES_LIENS`, `liensDisponibles`, carte qui les annonce, tests).
   **Contenu en cours** : cinq agents écrivent un fichier chacun dans
   `packages/engine/src/themes/liens/` (`mangas-jeux.ts`,
   `ecrans-musique.ts`, `sport-pop.ts`, `savoirs.ts`, `generales.ts`), selon
   le brief `D:\Temp\claude\s\099602393504\scratchpad\brief-liens.md` (copie
   ci-dessous si le scratchpad a disparu).
3. **Commit et push réguliers** (le push marche : Tom s'est reconnecté).

## Étapes restantes, dans l'ordre

1. Regarder l'état des cinq fichiers de liens (`git status`, `git diff --stat`).
   Un agent coupé par la limite laisse un fichier partiel : s'il compile et
   passe les tests, le garder ; s'il est vide ou trop maigre (moins de ~45
   liens), relancer un agent sur ce seul fichier avec le brief ci-dessous.
2. Pour chaque fichier fini : `cd packages/engine && npx tsc --noEmit &&
   npx vitest run src/mots.test.ts` ; corriger doublons et erreurs (changer
   la paire fautive dans le fichier de liens, jamais dans un thème) ;
   commit (message en français, à l'indicatif, + `Co-Authored-By: Claude
   Opus 5.5 <noreply@anthropic.com>`) puis `git push origin main`.
3. Quand tout est là : `npm test` et `npm run typecheck` à la racine, `npm
   run build`. Mettre à jour les chiffres dans `README.md` (section État) et
   `docs/BIBLIOTHEQUE.md` (tableau des rayons + nombre de liens). Commit, push.
4. Vérifier à l'écran : `npm run dev -w @undertom/client -- --port 5191`,
   « Un seul téléphone », « La carte des mots », cocher par ex. One Piece
   + Animaux sauvages et voir la ligne des paires-ponts. Arrêter le serveur.
5. Supprimer ce fichier (commit, push) et la tâche planifiée de reprise
   (CronList / CronDelete).
6. Faire le compte rendu à Tom : chiffres finaux, ce qu'il doit faire lui-même
   pour le salon en ligne (`npx wrangler login` puis `npm run worker:deploy`,
   le Worker de prod ne connaît pas encore les thèmes), points douteux
   remontés par les agents (noms VF incertains, quelques personnalités).

## Brief des liens (copie)

Chaque agent n'écrit que son fichier. `entre: [a, b]` = deux ids de catégorie
existants et différents, au moins un thème ; un seul lien par couple ; le
premier mot vient de `a`, le second de `b`. La majorité des paires sont des
rapprochements par points communs (rôle, forme, symbole, pouvoir…), quelques
homonymes avec précision entre parenthèses (24 caractères au plus). Règles
d'écriture de `docs/BIBLIOTHEQUE.md`, tout public, pas de doublon. Viser au
moins 45 liens et 250 paires par fichier. Périmètres :

- `mangas-jeux.ts` : tout lien touchant un thème Mangas ou Jeux vidéo ;
- `ecrans-musique.ts` : touchant Films/séries/BD ou Musique, sans Mangas ni Jeux ;
- `sport-pop.ts` : touchant Sport ou Culture pop, sans les quatre rayons ci-dessus ;
- `savoirs.ts` : entre deux thèmes de Passions, Livres et arts, Histoire et
  géographie, Nature et sciences ;
- `generales.ts` : catégorie générale (en premier) ↔ thème de ces quatre rayons.
