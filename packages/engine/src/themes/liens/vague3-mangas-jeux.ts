/**
 * Liens de la troisième vague : ceux qui touchent les nouveaux thèmes
 * des rayons Mangas et Jeux vidéo (Tokyo Revengers, Code Geass, mechas,
 * GTA, Skyrim, World of Warcraft, Baldur’s Gate…).
 * Voir `docs/BIBLIOTHEQUE.md`, « Les liens entre thèmes ».
 *
 * Surtout des points communs (même rôle, même forme, même symbole, même
 * destin), et quelques homonymes avec leur précision entre parenthèses.
 */

import type { Lien } from '../types.js';

export const LIENS_V3_MANGAS_JEUX: readonly Lien[] = [
  // ——— Tokyo Revengers ———
  {
    entre: ['tokyo-revengers', 'retour-vers-le-futur'],
    paires: [
      ['Takemichi', 'Marty McFly', 1],
      ['Kisaki', 'Biff', 2],
      ['Hinata', 'Jennifer', 3],
      ['Naoto', 'Doc Brown', 2],
    ],
  },
  {
    entre: ['tokyo-revengers', 'steins-gate'],
    paires: [
      ['Takemichi', 'Okabe', 1],
      ['Hinata', 'Mayuri', 2],
      ['Poignée de main', 'D-mail', 2],
    ],
  },
  {
    entre: ['tokyo-revengers', 're-zero'],
    paires: [
      ['Takemichi', 'Subaru', 1],
      ['Hinata', 'Emilia', 2],
      ['Poignée de main', 'Retour par la mort', 2],
    ],
  },
  {
    entre: ['tokyo-revengers', 'mythologie-nordique'],
    paires: [
      ['Valhalla (gang)', 'Valhalla (mythe)', 1],
      ['Black Dragon', 'Nidhögg', 3],
    ],
  },

  // ——— Blue Exorcist ———
  {
    entre: ['blue-exorcist', 'd-gray-man'],
    paires: [
      ['Rin', 'Allen', 1],
      ['Shiro Fujimoto', 'Mana Walker', 2],
      ['Mephisto', 'Comte Millénaire', 2],
      ['Ordre de la Croix-Vraie', 'Ordre Noir', 2],
      ['Kurikara', 'Innocence', 3],
    ],
  },
  {
    entre: ['blue-exorcist', 'diablo'],
    paires: [
      ['Satan', 'Diablo', 1],
      ['Mephisto (Blue Exorcist)', 'Méphisto (Diablo)', 2],
      ['Gehenna', 'Enfers brûlants', 2],
      ['Paladin (Blue Exorcist)', 'Croisé', 3],
    ],
  },
  {
    entre: ['metiers', 'blue-exorcist'],
    paires: [
      ['Prêtre', 'Shiro Fujimoto', 1],
      ['Professeur', 'Yukio', 1],
      ['Cuisinier', 'Rin', 2],
      ['Jardinier', 'Shiemi', 2],
      ['Directeur d’école', 'Mephisto', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'blue-exorcist'],
    paires: [
      ['Nekomata', 'Kuro', 2],
      ['Kitsune', 'Izumo', 2],
      ['Fudō Myōō', 'Kurikara', 3],
    ],
  },

  // ——— Fire Force ———
  {
    entre: ['metiers', 'fire-force'],
    paires: [
      ['Pompier', 'Shinra', 1],
      ['Religieuse', 'Iris', 1],
      ['Mécanicien', 'Vulcan', 2],
      ['Scientifique', 'Licht', 2],
    ],
  },
  {
    entre: ['fire-force', 'soul-eater'],
    paires: [
      ['Shinra', 'Soul', 2],
      ['Arthur', 'Black Star', 2],
      ['Excalibur (Fire Force)', 'Excalibur (Soul Eater)', 2],
      ['Joker', 'Stein', 3],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'fire-force'],
    paires: [
      ['Arthur (légende)', 'Arthur (Fire Force)', 1],
      ['Excalibur (légende)', 'Excalibur (Fire Force)', 2],
      ['Pendragon', 'Dragon (Fire Force)', 3],
    ],
  },
  {
    entre: ['mythologie', 'fire-force'],
    paires: [
      ['Vulcain', 'Vulcan', 2],
      ['Charon (mythe)', 'Charon (Fire Force)', 3],
      ['Nezha', 'Nataku', 3],
    ],
  },

  // ——— Tokyo Ghoul ———
  {
    entre: ['halloween-monstres', 'tokyo-ghoul'],
    paires: [
      ['Goule (monstre)', 'Goule (Tokyo Ghoul)', 1],
      ['Frankenstein', 'Kanou', 2],
      ['Vampire', 'Tsukiyama', 2],
      ['Faucheuse', 'Arima', 2],
    ],
  },
  {
    entre: ['animaux', 'tokyo-ghoul'],
    paires: [
      ['Lapin', 'Touka', 2],
      ['Mille-pattes', 'Kaneki', 2],
      ['Hibou', 'Eto', 2],
      ['Colombe (oiseau)', 'Colombe (Tokyo Ghoul)', 2],
    ],
  },
  {
    entre: ['cafe-the', 'tokyo-ghoul'],
    paires: [
      ['Barista', 'Yoshimura', 2],
      ['Salon de thé', 'Anteiku', 2],
      ['Café noir', 'Kaneki', 2],
    ],
  },

  // ——— Fruits Basket ———
  {
    entre: ['astrologie-zodiaque', 'fruits-basket'],
    paires: [
      ['Rat', 'Yuki', 1],
      ['Bœuf', 'Haru', 2],
      ['Tigre', 'Kisa', 2],
      ['Dragon', 'Hatori', 3],
      ['Serpent', 'Ayame', 2],
      ['Cheval', 'Rin', 3],
      ['Chèvre', 'Hiro', 3],
      ['Singe', 'Ritsu', 3],
      ['Coq', 'Kureno', 3],
    ],
  },
  {
    entre: ['animaux', 'fruits-basket'],
    paires: [
      ['Chat', 'Kyo', 1],
      ['Lapin', 'Momiji', 1],
      ['Chien', 'Shigure', 2],
      ['Sanglier', 'Kagura', 2],
      ['Hippocampe', 'Hatori', 3],
    ],
  },
  {
    entre: ['fruits-legumes', 'fruits-basket'],
    paires: [
      ['Fraise', 'Yuki', 3],
      ['Poireau', 'Kyo', 3],
      ['Prune', 'Tohru', 3],
    ],
  },

  // ——— Card Captor Sakura ———
  {
    entre: ['card-captor-sakura', 'sailor-moon'],
    paires: [
      ['Sakura', 'Bunny', 1],
      ['Kero', 'Luna', 1],
      ['Syaoran', 'Tuxedo Mask', 2],
      ['Sceptre de l’étoile', 'Sceptre lunaire', 2],
      ['Yue', 'Artémis', 3],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'card-captor-sakura'],
    paires: [
      ['Magicien', 'Clow Reed', 1],
      ['Grimoire', 'Livre de Clow', 2],
      ['Baguette magique', 'Bâton du sceau', 2],
      ['Familier', 'Kero', 2],
    ],
  },
  {
    entre: ['mythologie', 'card-captor-sakura'],
    paires: [
      ['Cerbère', 'Kerberos', 2],
      ['Séléné', 'Yue', 3],
      ['Lion ailé', 'Kero', 3],
    ],
  },

  // ——— Code Geass ———
  {
    entre: ['echecs', 'code-geass'],
    paires: [
      ['Roi (échecs)', 'Lelouch', 1],
      ['Cavalier', 'Suzaku', 2],
      ['Échec et mat', 'Zero Requiem', 3],
      ['Dame (échecs)', 'Cornelia', 3],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'code-geass'],
    paires: [
      ['Lancelot (légende)', 'Lancelot (Code Geass)', 1],
      ['Gauvain', 'Gawain', 2],
      ['Mordred (légende)', 'Mordred (Code Geass)', 2],
      ['Tristan (légende)', 'Tristan (Code Geass)', 2],
      ['Galaad', 'Galahad', 3],
    ],
  },
  {
    entre: ['royaume-uni', 'code-geass'],
    paires: [
      ['Empire britannique', 'Britannia', 1],
      ['Charles III', 'Charles zi Britannia', 2],
      ['Prince Harry', 'Lelouch', 3],
    ],
  },
  {
    entre: ['fast-food', 'code-geass'],
    paires: [
      ['Pizza Hut', 'C.C.', 2],
    ],
  },
  {
    entre: ['code-geass', 'death-note'],
    paires: [
      ['Lelouch', 'Light', 1],
      ['Geass', 'Death Note', 1],
      ['Zero', 'Kira', 1],
      ['C.C.', 'Ryuk', 2],
      ['Suzaku', 'Ryuzaki', 2],
    ],
  },

  // ——— Seven Deadly Sins ———
  {
    entre: ['legendes-arthuriennes', 'seven-deadly-sins'],
    paires: [
      ['Roi Arthur', 'Arthur Pendragon', 1],
      ['Merlin l’Enchanteur', 'Merlin (7 Deadly Sins)', 1],
      ['Camelot (légende)', 'Camelot (7 Deadly Sins)', 2],
      ['Perceval', 'Percival', 2],
      ['Tristan et Iseut', 'Tristan (7 Deadly Sins)', 3],
    ],
  },
  {
    entre: ['animaux', 'seven-deadly-sins'],
    paires: [
      ['Cochon', 'Hawk', 1],
      ['Serpent', 'Diane', 2],
      ['Renard', 'Ban', 2],
      ['Grizzly', 'King', 2],
      ['Lion', 'Escanor', 2],
      ['Bouc', 'Gowther', 3],
      ['Sanglier', 'Merlin (7 Deadly Sins)', 3],
    ],
  },
  {
    entre: ['seven-deadly-sins', 'fullmetal-alchemist'],
    paires: [
      ['Escanor', 'Pride', 2],
      ['Meliodas', 'Wrath', 2],
      ['Diane', 'Envy', 2],
      ['Ban', 'Greed', 2],
      ['King', 'Sloth', 3],
      ['Gowther', 'Lust', 3],
      ['Merlin', 'Gluttony', 3],
    ],
  },

  // ——— Konosuba ———
  {
    entre: ['jeux-de-role', 'konosuba'],
    paires: [
      ['Clerc', 'Aqua', 1],
      ['Mage', 'Megumin', 1],
      ['Paladin', 'Darkness', 2],
      ['Voleur', 'Kazuma', 2],
      ['Liche', 'Wiz', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'konosuba'],
    paires: [
      ['Poséidon', 'Aqua', 2],
      ['Éris (mythologie)', 'Eris (Konosuba)', 2],
      ['Hermès', 'Chris', 3],
    ],
  },
  {
    entre: ['konosuba', 're-zero'],
    paires: [
      ['Kazuma', 'Subaru', 1],
      ['Aqua', 'Emilia', 2],
      ['Megumin', 'Béatrice', 2],
    ],
  },
  {
    entre: ['konosuba', 'mushoku-tensei'],
    paires: [
      ['Eris (Konosuba)', 'Eris (Mushoku Tensei)', 2],
      ['Camion', 'Rudeus', 2],
      ['Megumin', 'Roxy', 2],
    ],
  },

  // ——— Moi, quand je me réincarne en Slime ———
  {
    entre: ['slime', 'overlord'],
    paires: [
      ['Rimuru', 'Ainz', 1],
      ['Tempest', 'Nazarick', 2],
      ['Shion', 'Albedo', 2],
      ['Diablo', 'Demiurge', 2],
      ['Milim', 'Shalltear', 3],
    ],
  },
  {
    entre: ['slime', 'dragon-quest-jrpg'],
    paires: [
      ['Slime', 'Gluant', 1],
      ['Rimuru', 'Roi Gluant', 2],
      ['Gobta', 'Yangus', 3],
    ],
  },
  {
    entre: ['slime', 'mushoku-tensei'],
    paires: [
      ['Rimuru', 'Rudeus', 1],
      ['Shizu', 'Roxy', 2],
      ['Veldora', 'Orsted', 2],
      ['Grand Sage', 'Hitogami', 3],
    ],
  },
  {
    entre: ['slime', 'diablo'],
    paires: [
      ['Diablo (Slime)', 'Diablo (jeu)', 2],
      ['Seigneur démon', 'Seigneur de la Terreur', 2],
      ['Belzébuth', 'Baal', 3],
    ],
  },

  // ——— Overlord ———
  {
    entre: ['halloween-monstres', 'overlord'],
    paires: [
      ['Squelette', 'Ainz', 1],
      ['Vampire', 'Shalltear', 1],
      ['Démon', 'Demiurge', 2],
      ['Doppelgänger', 'Pandora’s Actor', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'overlord'],
    paires: [
      ['Yggdrasil (mythe)', 'Yggdrasil (Overlord)', 2],
      ['Helheim', 'Nazarick', 3],
      ['Fenrir (mythe)', 'Fenrir (Overlord)', 3],
    ],
  },
  // ——— Soul Eater ———
  {
    entre: ['halloween-monstres', 'soul-eater'],
    paires: [
      ['Grande Faucheuse', 'Shinigami (Soul Eater)', 1],
      ['Sorcière', 'Medusa', 1],
      ['Docteur Frankenstein', 'Stein', 1],
      ['Citrouille', 'Blair', 2],
      ['Loup-garou', 'Free', 3],
    ],
  },
  {
    entre: ['mythologie', 'soul-eater'],
    paires: [
      ['Méduse', 'Medusa', 1],
      ['Arachné', 'Arachne Gorgon', 2],
      ['Asura (mythe)', 'Asura (Soul Eater)', 3],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'soul-eater'],
    paires: [
      ['Excalibur (légende)', 'Excalibur (Soul Eater)', 1],
    ],
  },

  // ——— Black Butler ———
  {
    entre: ['metiers', 'black-butler'],
    paires: [
      ['Majordome', 'Sebastian', 1],
      ['Pompes funèbres', 'Undertaker', 1],
      ['Jardinier', 'Finnian', 2],
      ['Cuisinier', 'Bardroy', 2],
      ['Femme de chambre', 'Mey-Rin', 2],
    ],
  },
  {
    entre: ['royaume-uni', 'black-butler'],
    paires: [
      ['Earl Grey', 'Charles Grey', 2],
      ['Sherlock Holmes', 'Ciel', 2],
    ],
  },
  {
    entre: ['cirque', 'black-butler'],
    paires: [
      ['Monsieur Loyal', 'Joker', 2],
      ['Dompteur', 'Beast', 2],
      ['Charmeur de serpents', 'Snake', 2],
      ['Lanceur de couteaux', 'Dagger', 2],
      ['Funambule', 'Doll', 3],
    ],
  },

  // ——— D.Gray-man ———
  {
    entre: ['cirque', 'd-gray-man'],
    paires: [
      ['Clown', 'Crown Clown', 1],
      ['Monsieur Loyal', 'Comte Millénaire', 2],
      ['Saltimbanque', 'Mana', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'd-gray-man'],
    paires: [
      ['Vampire', 'Krory', 1],
      ['Démon', 'Akuma', 1],
      ['Citrouille', 'Lero', 2],
    ],
  },

  // ——— Mechas et robots géants ———
  {
    entre: ['transformers', 'mechas-robots-geants'],
    paires: [
      ['Optimus Prime', 'Goldorak', 1],
      ['Devastator', 'Voltron', 2],
      ['Megatron', 'Grand Stratéguerre', 2],
      ['Cybertron', 'Euphor', 3],
    ],
  },
  {
    entre: ['mechas-robots-geants', 'star-wars'],
    paires: [
      ['Amuro', 'Luke Skywalker', 1],
      ['Char', 'Dark Vador', 1],
      ['Zaku', 'Stormtrooper', 2],
      ['Mobile suit', 'Quadripode AT-AT', 3],
    ],
  },
  {
    entre: ['astronomie', 'mechas-robots-geants'],
    paires: [
      ['Véga (étoile)', 'Véga (Goldorak)', 2],
      ['Rigel (étoile)', 'Rigel (Goldorak)', 3],
      ['Mizar (étoile)', 'Mizar (Goldorak)', 3],
    ],
  },
  {
    entre: ['power-rangers', 'mechas-robots-geants'],
    paires: [
      ['Megazord', 'Gurren Lagann', 2],
      ['Zordon', 'Professeur Procyon', 3],
      ['Ranger rouge', 'Actarus', 2],
    ],
  },

  // ——— Initial D ———
  {
    entre: ['voitures', 'initial-d'],
    paires: [
      ['Toyota Corolla', 'AE86', 1],
      ['Subaru', 'Impreza', 2],
      ['Mitsubishi', 'Lancer Evolution', 2],
      ['Mazda', 'RX-7', 2],
    ],
  },
  {
    entre: ['metiers', 'initial-d'],
    paires: [
      ['Livreur', 'Takumi', 1],
      ['Pompiste', 'Itsuki', 2],
    ],
  },

  // ——— Boruto ———
  {
    entre: ['naruto', 'boruto'],
    paires: [
      ['Sasuke', 'Sarada', 1],
      ['Orochimaru', 'Mitsuki', 1],
      ['Shikamaru', 'Shikadai', 2],
      ['Ino', 'Inojin', 2],
      ['Chōji', 'Chōchō', 2],
      ['Hinata', 'Himawari', 2],
      ['Kakashi', 'Konohamaru', 2],
      ['Kaguya', 'Momoshiki', 3],
    ],
  },

  // ——— Kaguya-sama ———
  {
    entre: ['kaguya-sama', 'death-note'],
    paires: [
      ['Kaguya', 'Light', 2],
      ['Shirogane', 'Ryuzaki', 2],
      ['Chika', 'Misa', 2],
      ['Hayasaka', 'Watari', 3],
    ],
  },
  {
    entre: ['ecole-bureau', 'kaguya-sama'],
    paires: [
      ['Délégué de classe', 'Shirogane', 1],
      ['Kermesse', 'Festival culturel', 2],
      ['Surveillant', 'Iino', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'kaguya-sama'],
    paires: [
      ['Kaguya-hime', 'Kaguya Shinomiya', 2],
    ],
  },

  // ——— Steins;Gate ———
  {
    entre: ['steins-gate', 'retour-vers-le-futur'],
    paires: [
      ['Okabe', 'Doc Brown', 1],
      ['PhoneWave', 'DeLorean', 2],
      ['D-mail', 'Almanach des sports', 3],
      ['Divergencemètre', 'Convecteur temporel', 3],
    ],
  },
  {
    entre: ['legendes-urbaines-mysteres', 'steins-gate'],
    paires: [
      ['John Titor', 'Suzuha', 2],
      ['Illuminati', 'SERN', 2],
      ['Effet Mandela', 'Reading Steiner', 3],
    ],
  },

  // ——— Shaman King ———
  {
    entre: ['japon-feodal', 'shaman-king'],
    paires: [
      ['Samouraï', 'Amidamaru', 1],
      ['Katana', 'Harusame', 2],
      ['Onmyōji', 'Hao', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'shaman-king'],
    paires: [
      ['Fantôme', 'Amidamaru', 1],
      ['Frankenstein', 'Faust', 2],
      ['Squelette', 'Eliza', 3],
    ],
  },
  {
    entre: ['grandes-femmes-histoire', 'shaman-king'],
    paires: [
      ['Jeanne d’Arc', 'Jeanne', 2],
    ],
  },

  // ——— Made in Abyss ———
  {
    entre: ['grottes-speleologie', 'made-in-abyss'],
    paires: [
      ['Spéléologue', 'Riko', 1],
      ['Gouffre', 'Abysse', 1],
      ['Stalactite', 'Forêt inversée', 3],
    ],
  },
  {
    entre: ['plongee-sous-marine', 'made-in-abyss'],
    paires: [
      ['Palier de décompression', 'Malédiction de l’Abysse', 2],
      ['Scaphandrier', 'Bondrewd', 3],
    ],
  },
  {
    entre: ['robots-machines', 'made-in-abyss'],
    paires: [
      ['Astro Boy', 'Reg', 2],
    ],
  },
  // ——— Grand Theft Auto ———
  {
    entre: ['etats-unis', 'grand-theft-auto'],
    paires: [
      ['Los Angeles', 'Los Santos', 1],
      ['New York', 'Liberty City', 1],
      ['Miami', 'Vice City', 1],
      ['San Francisco', 'San Fierro', 2],
      ['Las Vegas', 'Las Venturas', 2],
      ['Hollywood', 'Vinewood', 2],
    ],
  },
  {
    entre: ['monuments-du-monde', 'grand-theft-auto'],
    paires: [
      ['Statue de la Liberté', 'Statue du Bonheur', 2],
      ['Golden Gate', 'Gant Bridge', 3],
      ['Empire State Building', 'Rotterdam Tower', 3],
    ],
  },
  {
    entre: ['fast-food', 'grand-theft-auto'],
    paires: [
      ['KFC', 'Cluckin’ Bell', 1],
      ['Burger King', 'Burger Shot', 1],
      ['Pizza Hut', 'Well Stacked Pizza', 3],
    ],
  },
  {
    entre: ['reseaux-sociaux', 'grand-theft-auto'],
    paires: [
      ['Facebook', 'Lifeinvader', 2],
      ['Twitter', 'Bleeter', 2],
    ],
  },

  // ——— Red Dead Redemption ———
  {
    entre: ['far-west', 'red-dead-redemption'],
    paires: [
      ['Hors-la-loi', 'Arthur Morgan', 1],
      ['Cow-boy', 'John Marston', 1],
      ['Saloon', 'Valentine', 2],
      ['Diligence', 'Attaque de train', 2],
    ],
  },
  {
    entre: ['lucky-luke', 'red-dead-redemption'],
    paires: [
      ['Lucky Luke', 'Arthur Morgan', 1],
      ['Les Dalton', 'Van der Linde', 1],
      ['Joe Dalton', 'Dutch', 2],
      ['Rantanplan', 'Rufus', 3],
    ],
  },
  {
    entre: ['bd-franco-belge', 'red-dead-redemption'],
    paires: [
      ['Jesse James', 'Dutch', 2],
      ['Calamity Jane', 'Sadie Adler', 2],
      ['Blueberry', 'John Marston', 2],
    ],
  },

  // ——— The Last of Us ———
  {
    entre: ['the-last-of-us', 'uncharted'],
    paires: [
      ['Joel', 'Sully', 2],
      ['Tommy', 'Sam Drake', 2],
      ['Abby', 'Nadine Ross', 2],
    ],
  },
  {
    entre: ['champignons', 'the-last-of-us'],
    paires: [
      ['Cordyceps (réel)', 'Cordyceps (jeu)', 1],
      ['Mycélium', 'Clicker', 2],
      ['Spore', 'Masque à gaz', 2],
    ],
  },

  // ——— Uncharted ———
  {
    entre: ['indiana-jones', 'uncharted'],
    paires: [
      ['Indiana Jones', 'Nathan Drake', 1],
      ['Marion', 'Elena Fisher', 2],
      ['Arche d’alliance', 'Eldorado', 2],
      ['Sallah', 'Sully', 3],
      ['Fouet', 'Grappin', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'uncharted'],
    paires: [
      ['Francis Drake', 'Nathan Drake', 1],
      ['Conquistadors', 'Eldorado', 2],
      ['Marco Polo', 'Shambhala', 3],
    ],
  },
  {
    entre: ['pirates', 'uncharted'],
    paires: [
      ['Barbe Noire', 'Henry Avery', 2],
      ['Île de la Tortue', 'Libertalia', 2],
      ['Carte au trésor', 'Journal de Drake', 2],
    ],
  },

  // ——— God of War ———
  {
    entre: ['dieux-grecs', 'god-of-war'],
    paires: [
      ['Hercule', 'Kratos', 1],
      ['Héra', 'Freya', 2],
      ['Héphaïstos', 'Brok', 2],
      ['Hermès', 'Ratatoskr', 3],
      ['Achille', 'Baldur', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'god-of-war'],
    paires: [
      ['Loki', 'Atreus', 1],
      ['Mjöllnir', 'Hache Léviathan', 2],
      ['Baldr', 'L’Étranger', 2],
      ['Ragnarök (mythe)', 'God of War Ragnarök', 1],
    ],
  },
  {
    entre: ['grece-antique', 'god-of-war'],
    paires: [
      ['Léonidas', 'Kratos', 1],
      ['Spartiate', 'Fantôme de Sparte', 2],
      ['Toison d’or (mythe)', 'Toison d’or (God of War)', 3],
    ],
  },

  // ——— Resident Evil ———
  {
    entre: ['halloween-monstres', 'resident-evil'],
    paires: [
      ['Dracula', 'Lady Dimitrescu', 1],
      ['Loup-garou', 'Lycan', 1],
      ['Baba Yaga', 'Mère Miranda', 2],
      ['Créature du lac noir', 'Moreau', 3],
    ],
  },
  {
    entre: ['microbes-virus', 'resident-evil'],
    paires: [
      ['Parasite', 'Las Plagas', 2],
      ['Moisissure', 'Mégamycète', 3],
    ],
  },
  {
    entre: ['metiers', 'resident-evil'],
    paires: [
      ['Policier', 'Leon Kennedy', 1],
      ['Marchand ambulant', 'Le Marchand', 1],
      ['Médecin', 'Rebecca Chambers', 2],
    ],
  },
  {
    entre: ['resident-evil', 'initial-d'],
    paires: [
      ['Tofu (Resident Evil)', 'Tofu (Initial D)', 3],
    ],
  },

  // ——— Five Nights at Freddy’s ———
  {
    entre: ['animaux', 'five-nights-at-freddys'],
    paires: [
      ['Ours', 'Freddy', 1],
      ['Lapin', 'Bonnie', 1],
      ['Poule', 'Chica', 1],
      ['Renard', 'Foxy', 1],
      ['Alligator', 'Montgomery Gator', 2],
      ['Loup', 'Roxanne Wolf', 2],
    ],
  },
  {
    entre: ['ours-celebres', 'five-nights-at-freddys'],
    paires: [
      ['Winnie l’ourson', 'Freddy', 1],
      ['Nounours', 'Golden Freddy', 2],
    ],
  },
  {
    entre: ['parcs-attractions', 'five-nights-at-freddys'],
    paires: [
      ['Train fantôme', 'Fazbear’s Fright', 2],
      ['Mascotte', 'Animatronique', 2],
    ],
  },

  // ——— Metal Gear ———
  {
    entre: ['animaux', 'metal-gear'],
    paires: [
      ['Serpent', 'Solid Snake', 1],
      ['Ocelot', 'Revolver Ocelot', 1],
      ['Loup', 'Sniper Wolf', 2],
      ['Corbeau', 'Vulcan Raven', 2],
      ['Mante religieuse', 'Psycho Mantis', 2],
      ['Renard', 'Gray Fox', 2],
      ['Pieuvre', 'Decoy Octopus', 3],
    ],
  },
  {
    entre: ['objets', 'metal-gear'],
    paires: [
      ['Carton', 'Solid Snake', 1],
      ['Talkie-walkie', 'Codec', 2],
    ],
  },
  {
    entre: ['films-d-espions', 'metal-gear'],
    paires: [
      ['James Bond', 'Naked Snake', 2],
      ['Ethan Hunt', 'Solid Snake', 2],
      ['Moneypenny', 'Mei Ling', 3],
    ],
  },
  // ——— Mass Effect ———
  {
    entre: ['star-wars', 'mass-effect'],
    paires: [
      ['Faucon Millenium', 'Normandy', 1],
      ['Han Solo', 'Joker', 2],
      ['La Force', 'Biotique', 2],
      ['Étoile de la Mort', 'Moissonneurs', 2],
    ],
  },
  {
    entre: ['espace', 'mass-effect'],
    paires: [
      ['Station spatiale', 'Citadelle', 2],
      ['Trou de ver', 'Relais cosmique', 2],
      ['Andromède', 'Andromeda', 2],
    ],
  },

  // ——— The Elder Scrolls ———
  {
    entre: ['mythologie-nordique', 'elder-scrolls'],
    paires: [
      ['Valhalla', 'Sovngarde', 1],
      ['Nidhögg', 'Alduin', 2],
      ['Draugr (mythe)', 'Draugr (Skyrim)', 2],
      ['Jötunn', 'Géant', 3],
    ],
  },
  {
    entre: ['dragons-dreamworks', 'elder-scrolls'],
    paires: [
      ['Harold', 'Dragonborn', 2],
      ['Krokmou', 'Paarthurnax', 2],
      ['Furie Nocturne', 'Alduin', 2],
      ['Beurk', 'Skyrim', 3],
      ['Stoïck', 'Ulfric Sombrage', 3],
    ],
  },
  {
    entre: ['animaux', 'elder-scrolls'],
    paires: [
      ['Chat', 'Khajiit', 1],
      ['Lézard', 'Argonien', 1],
      ['Chien', 'Barbas', 3],
    ],
  },

  // ——— Fallout ———
  {
    entre: ['sodas-boissons', 'fallout'],
    paires: [
      ['Coca-Cola', 'Nuka-Cola', 1],
      ['Root beer', 'Sunset Sarsaparilla', 2],
      ['Pepsi Blue', 'Nuka-Cola Quantum', 3],
    ],
  },
  {
    entre: ['animaux', 'fallout'],
    paires: [
      ['Cafard', 'Radcafard', 1],
      ['Scorpion', 'Radscorpion', 1],
      ['Ours', 'Yao guai', 2],
      ['Vache', 'Brahmine', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'fallout'],
    paires: [
      ['Berger allemand', 'Canigou', 1],
    ],
  },
  {
    entre: ['robots-machines', 'fallout'],
    paires: [
      ['Robot majordome', 'Codsworth', 2],
      ['Robot géant', 'Liberty Prime', 2],
    ],
  },

  // ——— World of Warcraft ———
  {
    entre: ['seigneur-des-anneaux', 'world-of-warcraft'],
    paires: [
      ['Gandalf', 'Khadgar', 2],
      ['Legolas', 'Sylvanas', 2],
      ['Gimli', 'Muradin', 2],
      ['Moria', 'Forgefer', 2],
      ['Anneau unique', 'Deuillegivre', 2],
    ],
  },
  {
    entre: ['animaux', 'world-of-warcraft'],
    paires: [
      ['Panda', 'Pandaren', 1],
      ['Taureau', 'Taurens', 1],
      ['Loup', 'Worgen', 2],
      ['Grenouille', 'Murloc', 2],
    ],
  },
  {
    entre: ['kung-fu-panda', 'world-of-warcraft'],
    paires: [
      ['Po', 'Chen Brune d’Orage', 2],
      ['Vallée de la Paix', 'Pandarie', 2],
    ],
  },

  // ——— Diablo ———
  {
    entre: ['mythologie', 'diablo'],
    paires: [
      ['Lucifer', 'Diablo', 1],
      ['Asmodée', 'Azmodan', 2],
      ['Lilith (mythe)', 'Lilith (Diablo)', 2],
      ['Archange Gabriel', 'Tyraël', 2],
      ['Méphistophélès', 'Méphisto', 2],
    ],
  },

  // ——— Jeux de stratégie ———
  {
    entre: ['echecs', 'jeux-de-strategie'],
    paires: [
      ['Pion', 'Villageois', 1],
      ['Tour (échecs)', 'Château', 2],
      ['Cavalier (échecs)', 'Éclaireur', 2],
    ],
  },
  {
    entre: ['insectes', 'jeux-de-strategie'],
    paires: [
      ['Fourmi', 'Zergling', 2],
      ['Reine des fourmis', 'Kerrigan', 2],
    ],
  },

  // ——— Pac-Man et l’arcade ———
  {
    entre: ['fruits-legumes', 'pac-man-arcade'],
    paires: [
      ['Cerise (fruit)', 'Cerise (Pac-Man)', 1],
      ['Petit pois', 'Pac-gomme', 2],
    ],
  },
  {
    entre: ['cuisine-italienne', 'pac-man-arcade'],
    paires: [
      ['Pizza', 'Pac-Man', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'pac-man-arcade'],
    paires: [
      ['Fantôme', 'Blinky', 1],
      ['Casper', 'Clyde', 2],
    ],
  },
  {
    entre: ['sos-fantomes', 'pac-man-arcade'],
    paires: [
      ['Bouffe-tout', 'Pac-Man', 2],
      ['Pack de protons', 'Super pac-gomme', 3],
    ],
  },

  // ——— Mega Man ———
  {
    entre: ['sonic', 'mega-man'],
    paires: [
      ['Sonic', 'Mega Man', 1],
      ['Eggman', 'Dr. Wily', 1],
      ['Knuckles', 'Proto Man', 2],
      ['Metal Sonic', 'Bass', 2],
      ['Tails', 'Rush', 3],
    ],
  },
  {
    entre: ['objets', 'mega-man'],
    paires: [
      ['Ciseaux', 'Cut Man', 1],
      ['Aimant', 'Magnet Man', 2],
      ['Toupie', 'Top Man', 2],
      ['Ampoule', 'Bright Man', 3],
    ],
  },
  {
    entre: ['animaux', 'mega-man'],
    paires: [
      ['Chien', 'Rush', 1],
      ['Manchot', 'Chill Penguin', 1],
      ['Aigle', 'Storm Eagle', 1],
      ['Caméléon', 'Sting Chameleon', 2],
      ['Singe', 'Spark Mandrill', 2],
    ],
  },
  {
    entre: ['robots-machines', 'mega-man'],
    paires: [
      ['Astro Boy', 'Mega Man', 1],
    ],
  },

  // ——— Castlevania ———
  {
    entre: ['halloween-monstres', 'castlevania'],
    paires: [
      ['Chauve-souris', 'Alucard', 2],
      ['Momie', 'Akmodan', 3],
      ['Grande Faucheuse', 'La Mort', 1],
    ],
  },
  {
    entre: ['metroid', 'castlevania'],
    paires: [
      ['Samus', 'Alucard', 2],
      ['Ridley', 'Dracula', 2],
      ['Zèbes', 'Château de Dracula', 2],
      ['Boule Morphing', 'Forme de chauve-souris', 3],
    ],
  },
  {
    entre: ['classiques-etrangers', 'castlevania'],
    paires: [
      ['Van Helsing', 'Simon Belmont', 1],
      ['Dracula (Stoker)', 'Dracula (Castlevania)', 1],
      ['Carmilla (Le Fanu)', 'Carmilla (Castlevania)', 3],
    ],
  },

  // ——— Professeur Layton et Ace Attorney ———
  {
    entre: ['detectives', 'layton-ace-attorney'],
    paires: [
      ['Sherlock Holmes', 'Herlock Sholmes', 2],
      ['Moriarty', 'Descole', 2],
      ['Columbo', 'Gumshoe', 2],
      ['Inspecteur Lestrade', 'Inspecteur Chelmey', 3],
    ],
  },
  {
    entre: ['metiers', 'layton-ace-attorney'],
    paires: [
      ['Avocat', 'Phoenix Wright', 1],
      ['Procureur', 'Miles Edgeworth', 1],
      ['Archéologue', 'Layton', 2],
      ['Voyante', 'Maya Fey', 2],
      ['Magicien', 'Trucy Wright', 2],
    ],
  },
  {
    entre: ['agatha-christie', 'layton-ace-attorney'],
    paires: [
      ['Hercule Poirot', 'Layton', 1],
      ['Capitaine Hastings', 'Luke', 2],
    ],
  },

  // ——— Dragon Quest et JRPG ———
  {
    entre: ['final-fantasy', 'dragon-quest-jrpg'],
    paires: [
      ['Mog', 'Gluant', 1],
      ['Nobuo Uematsu', 'Koichi Sugiyama', 2],
      ['Yoshitaka Amano', 'Akira Toriyama', 2],
    ],
  },
  {
    entre: ['dragon-ball', 'dragon-quest-jrpg'],
    paires: [
      ['Son Goku', 'Crono', 2],
      ['Bulma', 'Lucca', 2],
      ['Piccolo', 'Magus', 3],
    ],
  },

  // ——— Baldur’s Gate ———
  {
    entre: ['twilight', 'baldurs-gate'],
    paires: [
      ['Edward Cullen', 'Astarion', 1],
      ['Jacob Black', 'Halsin', 2],
      ['Aro', 'Cazador', 3],
    ],
  },
  {
    entre: ['animaux-compagnie', 'baldurs-gate'],
    paires: [
      ['Hamster', 'Bouh', 1],
      ['Chien', 'Scratch', 1],
      ['Chat', 'Tara', 3],
    ],
  },
  {
    entre: ['animaux', 'baldurs-gate'],
    paires: [
      ['Pieuvre', 'Flagelleur mental', 2],
      ['Chouette', 'Ours-hibou', 2],
      ['Ours', 'Halsin', 3],
    ],
  },
  {
    entre: ['jeux-de-role', 'baldurs-gate'],
    paires: [
      ['Magicien', 'Gale', 1],
      ['Tieffelin', 'Karlach', 2],
      ['Rôdeur', 'Minsc', 2],
      ['Demi-elfe', 'Shadowheart', 3],
    ],
  },

  // ——— Cyberpunk 2077 ———
  {
    entre: ['matrix', 'cyberpunk-2077'],
    paires: [
      ['Neo', 'Johnny Silverhand', 1],
      ['Trinity', 'Alt Cunningham', 2],
      ['Agent Smith', 'Adam Smasher', 2],
    ],
  },
  {
    entre: ['ia-tech', 'cyberpunk-2077'],
    paires: [
      ['Neuralink', 'Relic', 2],
      ['Réalité virtuelle', 'Braindance', 2],
    ],
  },
  {
    entre: ['metiers', 'cyberpunk-2077'],
    paires: [
      ['Chirurgien', 'Charcudoc', 1],
      ['Chauffeur de taxi', 'Delamain', 2],
      ['Rockeur', 'Kerry Eurodyne', 2],
    ],
  },

  // ——— Cuphead ———
  {
    entre: ['ustensiles', 'cuphead'],
    paires: [
      ['Tasse', 'Cuphead', 1],
      ['Mug', 'Mugman', 1],
      ['Calice', 'Ms. Chalice', 2],
      ['Bouilloire', 'Elder Kettle', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'cuphead'],
    paires: [
      ['Pomme de terre', 'Sal Spudder', 2],
      ['Oignon', 'Ollie Bulb', 2],
      ['Carotte', 'Chauncey Chantenay', 3],
    ],
  },
  {
    entre: ['jeux', 'cuphead'],
    paires: [
      ['Dé', 'King Dice', 1],
      ['Domino', 'Pip and Dot', 2],
      ['Jetons', 'Chips Bettigan', 2],
    ],
  },
  {
    entre: ['mille-et-une-nuits', 'cuphead'],
    paires: [
      ['Génie de la lampe', 'Djimmi the Great', 2],
    ],
  },

  // ——— Rainbow Six Siege ———
  {
    entre: ['valorant', 'rainbow-six-siege'],
    paires: [
      ['Sage', 'Doc', 1],
      ['Cypher', 'Valkyrie', 2],
      ['Sova', 'Glaz', 2],
      ['Breach', 'Thermite', 2],
      ['Spike', 'Désamorceur', 2],
    ],
  },
  {
    entre: ['animaux', 'rainbow-six-siege'],
    paires: [
      ['Chacal', 'Jackal', 1],
      ['Lion (animal)', 'Lion (Rainbow Six)', 1],
      ['Moustique', 'Mozzie', 2],
      ['Abeille', 'Grim', 3],
    ],
  },

  // ——— Apex Legends ———
  {
    entre: ['overwatch', 'apex-legends'],
    paires: [
      ['Ange', 'Lifeline', 1],
      ['Reinhardt', 'Gibraltar', 2],
      ['Sombra', 'Crypto', 2],
      ['Bastion', 'Pathfinder', 2],
      ['Chacal', 'Fuse', 2],
      ['Tracer', 'Octane', 2],
      ['Faucheur', 'Wraith', 2],
    ],
  },
  {
    entre: ['fortnite', 'apex-legends'],
    paires: [
      ['Bus de combat', 'Vaisseau de largage', 1],
      ['Tempête', 'Anneau', 2],
      ['Victoire royale', 'Champion', 2],
    ],
  },
  // ——— Liens entre nouveaux thèmes ———
  {
    entre: ['valorant', 'apex-legends'],
    paires: [
      ['Sova', 'Bloodhound', 1],
      ['Viper', 'Caustic', 1],
      ['Killjoy', 'Wattson', 1],
      ['Sage', 'Lifeline', 2],
      ['Omen', 'Wraith', 2],
      ['Cypher', 'Crypto', 2],
    ],
  },
  {
    entre: ['resident-evil', 'the-last-of-us'],
    paires: [
      ['Ashley Graham', 'Ellie', 1],
      ['Virus T', 'Cordyceps', 1],
      ['Licker', 'Clicker', 1],
    ],
  },
  {
    entre: ['jeux-de-strategie', 'world-of-warcraft'],
    paires: [
      ['Kerrigan', 'Sylvanas', 2],
      ['Zeratul', 'Illidan', 2],
      ['Protoss', 'Draeneï', 3],
    ],
  },
];
