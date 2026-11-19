# Le salon privé — Undertom en ligne

Chacun joue sur son propre téléphone, où qu'il soit (un appel vidéo à côté).
La grande salle (un seul téléphone qu'on se passe) reste telle quelle ;
l'accueil propose les deux : « Frapper trois coups » et « La petite porte du
salon privé ».

## Architecture (la même que Motustom, Garoutom, Puzzlotom)

```
packages/server   @undertom/server  le salon : autorité, vues filtrées, serveur Node local
packages/worker   @undertom/worker  Cloudflare Worker « undertom-salon », un Durable Object par salon
packages/client   src/en-ligne/     les écrans du salon privé, le fil WebSocket
```

- **Le salon fait autorité** (`server/src/salon.ts`). Il fait tourner le moteur
  (`@undertom/engine`) et tient ce que le moteur, fait pour un seul appareil,
  ne connaît pas : qui parle au comptoir, les jetons du vote venus de chaque
  téléphone, les absences, le patron.
- **Chacun ne reçoit que sa vue** (`server/src/vue.ts`, le seul filtre) : son
  mot à lui seul ; jamais le mot de la taupe à un autre, jamais le mot des
  civils à l'Ardoise (sauf si elle l'a trouvé) ; les rôles non révélés sont
  tous écrits « civil » (la taupe se croit civile) ; pas de hasard (`rng`), ni
  de paire, ni de catégorie de la paire (elle soufflerait le thème à
  l'Ardoise) ; en vote secret, aucun bulletin. À la fin de manche, tout est
  dévoilé. Testé par `salon.test.ts` (« rien ne fuit », 8 parties complètes,
  chaque message de chaque joueur inspecté). À l'aveugle (variante
  `devoilement: 'camp'`), un infiltré raccompagné n'est écrit que « taupe »
  (= « infiltré ») dans les rôles, les éliminations et le journal, l'Ardoise
  ne se dévoile qu'en ouvrant sa dernière chance, et `finApresElimination` se
  tait quand il trahirait la taupe : testé par `variantes.test.ts`.
- **Transport** : WebSocket natif, messages JSON (`server/src/protocole.ts`).
  `/ws?creer=1` ouvre un salon ; `/ws?code=KZQB` le rejoint. Premier message :
  `entrer` (un nom, ou le jeton de reprise).
- **Le Worker** (`worker/src/porte.ts`, `salon-do.ts`) : un Durable Object par
  salon, `idFromName(code)`. Pour créer, la porte tire un code et demande à
  l'objet s'il est libre (409 sinon, elle retire). L'état du salon est écrit
  dans le stockage de l'objet à chaque changement : un objet évincé le
  retrouve, et chacun reprend sa place avec son jeton. Le dernier téléphone
  parti, une alarme efface le salon au bout de deux heures.

## Codes, lien, reprise

- **Code** : 4 lettres sans I ni O (comme Motustom), lisibles à voix haute.
  Saisie tolérante (minuscules, espaces, tirets).
- **Lien** : `https://…/?salon=KZQB` ; bouton « Inviter » (feuille de partage
  du téléphone, sinon copie du lien).
- **Reprise** : le jeton de la place est gardé dans le navigateur
  (`undertom.salon`) ; rechargement, veille, coupure → le fil se rouvre seul
  (500 ms à 8 s, et tout de suite au retour au premier plan) et reprend la
  place. Un second onglet sur la même place la prend, le premier est prévenu.
  Le mot n'est jamais gardé dans le navigateur.

## Les choix (faits à la place de Tom, à valider)

- **Le patron** : le premier entré. Il règle la soirée (composition,
  catégories, difficultés, tours avant vote, minuteur, vote secret ou à
  découvert, et à l'arrière-boutique : barème et variantes de la maison —
  les autres les y lisent), lance, ouvre le vote, reprend la main après le videur, sert la
  manche suivante ou ramène tout le monde au salon. Il peut raccompagner un
  membre (expulsion) ou céder sa place. S'il part, ou si sa ligne est coupée
  plus de **20 s**, la main passe au premier membre connecté.
- **Absences** : déconnecté plus de **30 s**, un joueur est *absent* : il
  compte comme ayant lu son mot, son tour de parole passe (rien au carnet),
  son vote compte comme une **abstention**, une Ardoise absente renonce à son
  culot. Il reprend normalement en revenant. Un joueur présent mais distrait :
  le patron peut **passer son tour**, **clore le vote** (les autres
  s'abstiennent), **ne plus attendre** au judas.
- **Minuteur** : en ligne, il fait foi — à la sonnette (+5 s de grâce), le
  tour passe.
- **Tours de parole** : après le dernier mot d'un tour, le tour suivant
  s'enchaîne seul tant que le registre en prévoit ; après le dernier, débat,
  puis le patron ouvre le vote (il peut aussi l'ouvrir plus tôt).
- **Vote** : chacun sur son téléphone, **secret par défaut en ligne** (on voit
  qui a voté, jamais pour qui) ; « à découvert » montre les jetons sous les
  cartes. Égalités comme à la grande salle : revote entre ex æquo, puis le
  sort. Dépouillement mis en scène sur chaque téléphone, avec le nombre
  d'abstentions.
- **Qui arrive en pleine manche** attend la suivante (il voit la table, pas de
  mot). **Qui part en pleine manche** reste un fantôme jusqu'à la fin (son
  tour passe), puis disparaît.
- **Indices** : le mot tapé est noté au carnet du moteur (30 caractères, son
  propre mot secret refusé).
- **Insigne** : il suit la place au salon (ordre d'arrivée), comme à la
  grande salle — pas de choix d'insigne (la carte en dépend partout).
- **Protections** : 2 Ko par message, 10 messages d'un coup puis 5 par
  seconde (au-delà : refusé ; 30 refus d'affilée : connexion fermée), 20
  membres et 40 connexions par salon, noms nettoyés (invisibles retirés,
  20 caractères, uniques sans accents ni majuscules, « patron »,
  « videur »… réservés), origines admises au Worker (`ORIGINES`).

## Lancer

```sh
npm install
npm run dev:en-ligne   # salon local (port 3013) + client (5191, /ws relayé)
npm run worker:dev     # le Worker en local (wrangler dev, port 8787)
```

Essai de bout en bout (Playwright, 4 ou 5 navigateurs) :
`scripts/essai-en-ligne.mjs` (voir son en-tête).

## Déployer (Tom)

1. `npx wrangler login` (une fois), puis à la racine : `npm run worker:deploy`.
   Adresse attendue, comme les autres salons de la collection :
   `https://undertom-salon.yamstom-worker.workers.dev` ; `…/health` répond
   `{"ok":true,"salon":"undertom"}`.
2. Dans `vercel.json`, ajouter l'adresse au build du client (comme
   Puzzlotom), puis pousser :
   `"buildCommand": "npm run build -w @undertom/engine && VITE_CHANNEL_URL=wss://undertom-salon.yamstom-worker.workers.dev/ws npm run build -w @undertom/client"`.
   Tant que ce n'est pas fait, la petite porte affiche « Bientôt ».
3. Si le site change d'adresse, mettre à jour `ORIGINES` dans
   `packages/worker/wrangler.jsonc` et redéployer le Worker.
