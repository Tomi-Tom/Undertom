# Undertom

**TBP-013** · L'infiltré par les mots, de 3 à 20 joueurs, autour d'un seul téléphone ou chacun sur le sien.
Les civils ont un mot, la taupe un mot voisin sans savoir qu'elle est la taupe, l'Ardoise n'en a aucun.

- En ligne : https://undertom.tombp.fr
- Statut : jouable, affiché dans l'arcade (https://arcade.tombp.fr)
- Dépôt : https://github.com/Tomi-Tom/Undertom

Chacun dit un mot à son tour, puis la table vote pour éliminer quelqu'un. Les civils gagnent en
éliminant tous les infiltrés, les infiltrés quand il ne reste qu'un civil ; une Ardoise éliminée qui
devine le mot des civils gagne seule.

## Reprendre en 2 minutes

Prendre **Node 24**. `package.json` annonce « 20 ou plus », mais Vitest et Wrangler, dans les versions
verrouillées, demandent au moins 22.19.

```bash
npm install
npm run dev            # la page seule, http://localhost:5191 : suffit pour jouer sur un seul téléphone
npm run dev:en-ligne   # la page + le salon local sur le port 3013 : pour jouer chacun sur le sien
```

`npm run dev:salon` lance le salon seul.

Avant de livrer :

```bash
npm run typecheck      # les quatre paquets
npm test               # moteur, serveur, worker, page (environ une minute)
npm run build          # la page de production
```

`scripts/essai-en-ligne.mjs` fait jouer une manche à plusieurs navigateurs. Son en-tête explique
comment le lancer : Playwright n'est pas installé par ce dépôt.

## Où est quoi

```
packages/
  engine/   les règles et les mots, en TypeScript pur, hasard rejouable
  server/   le salon en ligne : qui parle, votes, absences. Partagé avec le worker
  worker/   le salon en production (Cloudflare Worker + Durable Object)
  client/   la page (React, Vite)
scripts/    essai à plusieurs navigateurs
docs/       règles, jeu en ligne, bibliothèque de mots
vendor/     copie figée du paquet commun @tombp/arcade
```

À ouvrir en premier :

- **Règles** : `packages/engine/src/partie.ts` (toutes les actions), `types.ts` (l'état), `composition.ts`
- **Mots** : `packages/engine/src/mots.ts`, `packages/engine/src/themes/index.ts`
- **Page** : `packages/client/src/main.tsx`, puis `Racine.tsx`, qui choisit entre les deux modes
- **Un seul téléphone** : `packages/client/src/App.tsx`, `ecrans/`, `lib/memoire.ts`
- **En ligne, côté page** : `packages/client/src/en-ligne/AppEnLigne.tsx`, `canal.ts`
- **En ligne, côté serveur** : `packages/server/src/salon.ts`, `vue.ts` (ce que chacun voit), `protocole.ts` (messages)
- **Production** : `packages/worker/src/porte.ts` (entrée), `salon-do.ts` (un objet par salon)
- **Styles** : `packages/client/src/styles.css`, `en-ligne/en-ligne.css`

## Comment ça marche

**Le moteur** est le même dans les deux modes. Chaque fonction prend une partie et en rend une nouvelle,
ou lève une `ErreurUndertom` avec un message prêt à afficher. La page affiche selon `partie.phase`.
Enchaînement type : `nouvellePartie`, `lancerManche`, `marquerVu`, `commencerParole`, `noterIndice`,
`ouvrirVote`, `designer` ou `deposerBulletin`, `continuer`, `mancheSuivante`. `serialiser` et `restaurer`
(`packages/engine/src/sauvegarde.ts`) servent à garder la partie.

**Un seul téléphone.** Aucun serveur. La partie est rangée dans le navigateur (`undertom.partie`) après
chaque action et reprend après un rechargement, jamais sur un écran qui montre un mot.

**En ligne.** On ouvre un salon avec un code de quatre lettres, ou un lien `?salon=CODE`.

1. Le téléphone envoie un message (indice, vote…) par WebSocket, une connexion qui reste ouverte.
2. **Le salon décide**, avec le moteur, et enregistre son état.
3. Chacun reçoit sa propre vue : jamais le mot d'un autre avant la fin de la manche.

Chaque salon a son propre Durable Object (un petit serveur chez Cloudflare), avec stockage : il
**survit à un redéploiement**, et s'efface deux heures après le dernier départ. Un jeton
(`undertom.salon`) rend la place au retour. Un absent de plus de 30 s est sauté et s'abstient ; si le
patron est coupé plus de 20 s, un autre joueur prend la main. Il n'y a pas de robots.

**Les mots.** 2 977 paires en 45 catégories, plus une bibliothèque de 555 thèmes et 20 816 paires en 10
rayons. Des paires-ponts relient deux univers cochés ensemble.

## L'univers et le téléphone

« Le Mot de passe » : un bar clandestin de 1927, avec sa porte, son judas, son comptoir et son videur.
Polices Bodoni Moda, Josefin Sans, Limelight et Poiret One, livrées avec le jeu.

`packages/client/src/lib/scene.tsx` met à l'échelle deux plateaux : 1920 × 1080 sur grand écran, 390 ×
844 sur téléphone. Pour les essais : `?palier=eco|equi|splen` règle l'éclairage, `?mouvement=reduit`
coupe les animations.

Le téléphone et la tablette ont leurs propres écrans, dans `packages/client/src/poche/`. Tout ce qui sert à
jouer s'écrit en Josefin Sans (`styles-lecture.css`), jamais sous 14 px ; Limelight reste pour l'enseigne et
les grands titres. Le mot secret n'est dans la page que pendant le geste qui ouvre le judas.

## Vérifications

Chaque envoi sur `mobile` lance `.github/workflows/verifier.yml` : règles, types, construction, puis une
machine par ligne de `verifs/plan.txt`, qui joue au jeu dans un navigateur muet et garde ses captures.
Après une publication, `en-ligne.yml` ouvre la vraie adresse sur un téléphone et un ordinateur.

## Mise en ligne

- **La page part toute seule** : chaque push sur `main` est reconstruit par Vercel (`vercel.json`).
- **Le serveur se déploie à la main**, après `npx wrangler login` une fois : `npm run worker:deploy`

Pour l'essayer sur ce PC : `npm run worker:dev` (port 8787).
Santé du serveur : https://undertom-salon.yamstom-worker.workers.dev/health

Variables (noms seulement) : `VITE_CHANNEL_URL` (adresse du serveur, posée dans `vercel.json`),
`ORIGINES` (sites admis, dans `packages/worker/wrangler.jsonc`), `PORT` et `HOST` (salon local).

## Pièges connus

- Si l'adresse du site change, mettre à jour `ORIGINES` et redéployer le worker, sinon le salon refuse
  la page. `https://undertom.tombp.fr` y figure déjà.
- **Tout ce qui part vers un joueur doit passer par `packages/server/src/vue.ts`** : c'est le seul filtre. Même la catégorie
  des mots est cachée, elle aiderait l'Ardoise.
- Un son manquant donne un silence, jamais un son fabriqué : c'est voulu.
- Changer une fiche au hub ne change rien ici tant que l'archive de `vendor/` n'est pas remplacée.

## Documentation, crédits

- [docs/REGLES.md](docs/REGLES.md) : les règles telles que codées, avec la composition conseillée de 3 à 20 joueurs
- [docs/EN-LIGNE.md](docs/EN-LIGNE.md) : le salon privé, ses choix et son déploiement
- [docs/BIBLIOTHEQUE.md](docs/BIBLIOTHEQUE.md) : ajouter un thème ou des liens entre thèmes
- [Licences des sons](packages/client/public/sons/LICENCES.md) : tout est en CC0 (domaine public),
  contributeurs Freesound nommés fichier par fichier
