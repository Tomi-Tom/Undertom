# Reprise — troisième vague de la bibliothèque (13/12/2026)

Note de travail pour reprendre seul après une coupure. À supprimer à la fin.

Tom a demandé « encore plus de thèmes, de mots, de liens ». En cours (agents,
brief commun `D:\Temp\claude\s\099602393504\scratchpad\brief-vague3.md`) :

- nouveaux thèmes dans les fichiers déjà branchés : `mangas-plus2.ts`,
  `jeux-video-plus2.ts`, `ecrans-plus2.ts`, `musique-plus2.ts`,
  `sport-plus2.ts`, `culture-pop-plus2.ts`, `passions-plus2.ts`,
  `livres-arts-plus.ts`, `histoire-geo-plus.ts`, `nature-sciences-plus.ts` ;
- thèmes de la vague 2 portés à 40 paires : `mangas-plus.ts`,
  `jeux-video-plus.ts`, `ecrans-plus.ts`, `musique-plus.ts`, `sport-plus.ts`,
  `culture-pop-plus.ts`, `passions-plus.ts`, `livres-arts.ts`,
  `histoire-geo.ts`, `nature-sciences.ts` ;
- liens existants étoffés + nouveaux liens dans `themes/liens/*.ts`.

## Étapes

1. Pour chaque fichier fini : `cd packages/engine && npx tsc --noEmit &&
   npx vitest run src/mots.test.ts`, corriger, commit (français, +
   `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`), push.
   Un agent coupé : lui renvoyer un message (SendMessage) pour qu'il reprenne,
   sinon garder son fichier s'il passe les tests.
2. Quand les nouveaux thèmes sont là : une vague de liens pour eux (nouveaux
   fichiers `liens/vague3-*.ts` à ajouter dans `liens/index.ts`, brief
   `brief-liens.md` : surtout des points communs, peu d'homonymes).
3. `npm test`, `npm run typecheck`, `npm run build` ; chiffres dans
   `README.md` et `docs/BIBLIOTHEQUE.md` ; commit, push ; supprimer ce fichier.
4. Compte rendu à Tom (rappel : `npx wrangler login` puis
   `npm run worker:deploy` pour le salon en ligne).
