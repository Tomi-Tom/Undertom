/**
 * Liens entre Mangas et Jeux vidéo, avec tout le reste.
 * Voir `docs/BIBLIOTHEQUE.md`, section « Les liens entre thèmes ».
 *
 * Surtout des rapprochements par points communs (un personnage et ce qu’il
 * est, un même rôle, un même symbole), et quelques homonymes bien choisis.
 */

import type { Lien } from '../types.js';

export const LIENS_MANGAS_JEUX: readonly Lien[] = [
  // ——— One Piece ———
  {
    entre: ['animaux', 'one-piece'],
    paires: [
      ['Crocodile (animal)', 'Crocodile (One Piece)', 1],
      ['Renne', 'Chopper', 1],
      ['Girafe', 'Kaku', 2],
      ['Léopard', 'Lucci', 2],
      ['Loup', 'Jabura', 3],
      ['Lion', 'Thousand Sunny', 2],
      ['Singe', 'Kizaru', 3],
      ['Éléphant', 'Zunesha', 3],
      ['Tigre', 'Fisher Tiger', 2],
    ],
  },
  {
    entre: ['marins', 'one-piece'],
    paires: [
      ['Requin', 'Arlong', 1],
      ['Baleine', 'Laboon', 1],
      ['Requin-baleine', 'Jinbei', 2],
      ['Pieuvre', 'Hatchan', 2],
      ['Calmar géant', 'Surume', 3],
    ],
  },
  {
    entre: ['oiseaux', 'one-piece'],
    paires: [
      ['Faisan', 'Aokiji', 3],
      ['Pigeon', 'Hattori', 2],
      ['Mouette', 'News Coo', 3],
      ['Canard', 'Karoo', 2],
      ['Faucon', 'Pell', 2],
    ],
  },
  {
    entre: ['ferme', 'one-piece'],
    paires: [
      ['Mouton', 'Vogue Merry', 1],
      ['Lapin', 'Carrot', 2],
      ['Chien', 'Akainu', 2],
    ],
  },
  {
    entre: ['volcans-geologie', 'one-piece'],
    paires: [
      ['Lave', 'Akainu', 1],
      ['Séisme', 'Barbe Blanche', 1],
      ['Fumerolle', 'Smoker', 2],
    ],
  },
  {
    entre: ['meteo', 'one-piece'],
    paires: [
      ['Foudre', 'Enel', 1],
      ['Gel', 'Aokiji', 1],
      ['Tempête de sable', 'Crocodile', 2],
      ['Neige', 'Monet', 3],
    ],
  },
  {
    entre: ['metiers', 'one-piece'],
    paires: [
      ['Cuisinier', 'Sanji', 1],
      ['Médecin', 'Chopper', 1],
      ['Navigatrice', 'Nami', 1],
      ['Charpentier', 'Franky', 1],
      ['Archéologue', 'Robin', 1],
      ['Musicien', 'Brook', 1],
      ['Tireur d’élite', 'Usopp', 2],
      ['Timonier', 'Jinbei', 2],
      ['Bretteur', 'Zoro', 1],
    ],
  },
  {
    entre: ['pirates', 'one-piece'],
    paires: [
      ['Barbe Noire (pirate)', 'Barbe Noire (One Piece)', 1],
      ['Capitaine Kidd', 'Eustass Kid', 2],
      ['Anne Bonny', 'Jewelry Bonney', 2],
      ['Francis Drake', 'X Drake', 3],
      ['Barberousse', 'Shanks', 2],
      ['Corsaire', 'Grand Corsaire', 2],
      ['Trésor', 'One Piece', 1],
      ['Mousse', 'Coby', 2],
      ['Jean Bart (corsaire)', 'Jean Bart (One Piece)', 3],
      ['Bartholomew Roberts', 'Bartholomew Kuma', 3],
    ],
  },
  {
    entre: ['annees-folles', 'one-piece'],
    paires: [['Al Capone', 'Capone Bege', 2]],
  },
  {
    entre: ['contes', 'one-piece'],
    paires: [
      ['Pinocchio', 'Usopp', 1],
      ['Sirène', 'Shirahoshi', 1],
      ['Barbe Bleue', 'Barbe Blanche', 2],
      ['Robin des Bois', 'Nico Robin', 2],
      ['Ogresse', 'Big Mom', 2],
    ],
  },
  {
    entre: ['mythologie', 'one-piece'],
    paires: [
      ['Phénix', 'Marco', 1],
      ['Méduse', 'Boa Hancock', 1],
      ['Hydre', 'Magellan', 2],
      ['Atlantide', 'Île des hommes-poissons', 2],
      ['Minotaure', 'Minotaurus', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'one-piece'],
    paires: [
      ['Zeus', 'Barbe Blanche', 1],
      ['Poséidon', 'Shirahoshi', 2],
      ['Prométhée', 'Prometheus', 3],
      ['Hadès', 'Gecko Moria', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'one-piece'],
    paires: [
      ['Loki (dieu)', 'Loki (One Piece)', 2],
      ['Asgard', 'Elbaf', 2],
      ['Yggdrasil', 'Arbre Adam', 3],
      ['Thor', 'Enel', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'one-piece'],
    paires: [
      ['Kappa', 'Kawamatsu', 2],
      ['Oni', 'Kaido', 2],
      ['Yamata no Orochi', 'Kurozumi Orochi', 2],
      ['Momotarō', 'Momonosuke', 2],
      ['Yuki-onna', 'Monet', 3],
    ],
  },
  {
    entre: ['cuisine', 'one-piece'],
    paires: [['Viande', 'Luffy', 1]],
  },
  {
    entre: ['cuisine-japonaise', 'one-piece'],
    paires: [
      ['Oden (plat)', 'Kozuki Oden', 1],
      ['Takoyaki', 'Hatchan', 2],
      ['Kibi dango', 'O-Tama', 3],
      ['Onigiri', 'Rika', 3],
    ],
  },
  {
    entre: ['desserts', 'one-piece'],
    paires: [
      ['Pudding (dessert)', 'Pudding (One Piece)', 2],
      ['Donut', 'Katakuri', 2],
      ['Gâteau', 'Big Mom', 1],
      ['Biscuit', 'Cracker', 2],
    ],
  },
  {
    entre: ['boissons', 'one-piece'],
    paires: [
      ['Cola', 'Franky', 1],
      ['Lait', 'Brook', 2],
      ['Smoothie (boisson)', 'Smoothie (One Piece)', 3],
    ],
  },
  {
    entre: ['fruits-legumes', 'one-piece'],
    paires: [
      ['Mandarine', 'Nami', 2],
      ['Pomme', 'Fruit du démon', 2],
    ],
  },
  {
    entre: ['vetements', 'one-piece'],
    paires: [
      ['Chapeau de paille', 'Luffy', 1],
      ['Chapeau de cow-boy', 'Ace', 2],
      ['Chapka', 'Trafalgar Law', 2],
      ['Bicorne', 'Napoleon', 3],
    ],
  },
  {
    entre: ['objets', 'one-piece'],
    paires: [
      ['Téléphone', 'Den Den Mushi', 1],
      ['Boussole', 'Log Pose', 1],
    ],
  },
  {
    entre: ['pays-villes', 'one-piece'],
    paires: [
      ['Égypte', 'Alabasta', 1],
      ['Venise', 'Water Seven', 1],
      ['Japon', 'Wano', 1],
      ['Espagne', 'Dressrosa', 1],
      ['Norvège', 'Elbaf', 2],
    ],
  },
  {
    entre: ['italie-espagne', 'one-piece'],
    paires: [
      ['Gondole', 'Yagara', 3],
      ['Flamenco', 'Viola', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'one-piece'],
    paires: [
      ['Néfertiti', 'Vivi', 2],
      ['Pharaon', 'Cobra', 3],
    ],
  },
  {
    entre: ['grandes-explorations', 'one-piece'],
    paires: [
      ['Magellan (navigateur)', 'Magellan (One Piece)', 2],
      ['Marco Polo', 'Marco', 2],
      ['Christophe Colomb', 'Gold Roger', 3],
      ['Nouveau Monde (Amérique)', 'Nouveau Monde (manga)', 1],
    ],
  },
  {
    entre: ['classiques-etrangers', 'one-piece'],
    paires: [
      ['Moby Dick (roman)', 'Moby Dick (navire)', 2],
      ['Don Quichotte', 'Doflamingo', 2],
      ['L’Île au trésor', 'Laugh Tale', 2],
    ],
  },
  {
    entre: ['fleuves-mers-oceans', 'one-piece'],
    paires: [
      ['Amazone', 'Amazon Lily', 1],
      ['Mer Rouge', 'Red Line', 2],
    ],
  },
  {
    entre: ['fonds-marins', 'one-piece'],
    paires: [['Fosse des Mariannes', 'Île des hommes-poissons', 2]],
  },
  {
    entre: ['arbres-forets', 'one-piece'],
    paires: [['Mangrove', 'Sabaody', 2]],
  },
  {
    entre: ['rome-antique', 'one-piece'],
    paires: [
      ['Jules César', 'Caesar Clown', 2],
      ['Gladiateur', 'Rebecca', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'one-piece'],
    paires: [
      ['Squelette', 'Brook', 1],
      ['Fantôme', 'Perona', 2],
      ['Frankenstein', 'Franky', 1],
      ['Zombie', 'Gecko Moria', 2],
    ],
  },
  {
    entre: ['transports', 'one-piece'],
    paires: [
      ['Sous-marin', 'Polar Tang', 2],
      ['Train', 'Puffing Tom', 2],
    ],
  },
  {
    entre: ['lieux', 'one-piece'],
    paires: [
      ['Prison', 'Impel Down', 1],
      ['Tribunal', 'Enies Lobby', 2],
      ['Caserne', 'Marineford', 2],
    ],
  },
  {
    entre: ['instruments', 'one-piece'],
    paires: [['Violon', 'Brook', 1]],
  },
  {
    entre: ['pirates-des-caraibes', 'one-piece'],
    paires: [
      ['Black Pearl', 'Thousand Sunny', 1],
      ['Jack Sparrow', 'Buggy', 2],
      ['Davy Jones', 'Vander Decken', 3],
    ],
  },
  {
    entre: ['indiana-jones', 'one-piece'],
    paires: [['Indiana Jones', 'Robin', 2]],
  },
  {
    entre: ['one-piece', 'pokemon'],
    paires: [
      ['Roi des pirates', 'Maître Pokémon', 1],
      ['Luffy', 'Sacha', 2],
      ['Chopper', 'Pikachu', 2],
    ],
  },

  // ——— Naruto ———
  {
    entre: ['mythologie-japonaise', 'naruto'],
    paires: [
      ['Susanoo (dieu)', 'Susanoo (Naruto)', 2],
      ['Amaterasu (déesse)', 'Amaterasu (Naruto)', 2],
      ['Tsukuyomi (dieu)', 'Tsukuyomi (Naruto)', 3],
      ['Kitsune', 'Kurama', 1],
      ['Yamata no Orochi', 'Orochimaru', 2],
      ['Tanuki', 'Shukaku', 2],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'naruto'],
    paires: [
      ['Serpent', 'Orochimaru', 1],
      ['Crapaud', 'Jiraiya', 1],
      ['Salamandre', 'Hanzô', 3],
    ],
  },
  {
    entre: ['insectes', 'naruto'],
    paires: [
      ['Limace', 'Tsunade', 2],
      ['Scarabée', 'Shino', 2],
    ],
  },
  {
    entre: ['cuisine-japonaise', 'naruto'],
    paires: [
      ['Narutomaki', 'Naruto', 2],
      ['Ramen', 'Ichiraku', 1],
    ],
  },
  {
    entre: ['races-de-chiens', 'naruto'],
    paires: [['Carlin', 'Pakkun', 2]],
  },
  {
    entre: ['arts-martiaux', 'naruto'],
    paires: [
      ['Bruce Lee', 'Rock Lee', 1],
      ['Kung-fu', 'Gaï', 2],
    ],
  },
  {
    entre: ['oiseaux', 'naruto'],
    paires: [
      ['Corbeau', 'Itachi', 2],
      ['Faucon', 'Sasuke', 3],
    ],
  },
  {
    entre: ['vetements', 'naruto'],
    paires: [['Masque', 'Kakashi', 1]],
  },
  {
    entre: ['biologie-genetique', 'naruto'],
    paires: [['Clone', 'Multiclonage', 1]],
  },
  {
    entre: ['mangakas-auteurs-bd', 'naruto'],
    paires: [['Masashi Kishimoto', 'Jiraiya', 3]],
  },

  // ——— Dragon Ball ———
  {
    entre: ['fruits-legumes', 'dragon-ball'],
    paires: [
      ['Carotte', 'Kakarot', 2],
      ['Brocoli', 'Broly', 2],
      ['Radis', 'Raditz', 2],
      ['Chou chinois', 'Nappa', 3],
      ['Asperge', 'Paragus', 3],
    ],
  },
  {
    entre: ['vetements', 'dragon-ball'],
    paires: [
      ['Caleçon', 'Trunks', 2],
      ['Culotte bouffante', 'Bulma', 3],
      ['Turban', 'Piccolo', 2],
    ],
  },
  {
    entre: ['maison', 'dragon-ball'],
    paires: [
      ['Congélateur', 'Freezer', 1],
      ['Glacière', 'Cooler', 2],
      ['Frigo', 'King Cold', 3],
    ],
  },
  {
    entre: ['instruments', 'dragon-ball'],
    paires: [
      ['Piccolo (flûte)', 'Piccolo (Dragon Ball)', 1],
      ['Tambourin', 'Tambourine', 3],
      ['Cymbale', 'Cymbal', 3],
    ],
  },
  {
    entre: ['desserts', 'dragon-ball'],
    paires: [['Chocolat', 'Majin Boo', 2]],
  },
  {
    entre: ['chine', 'dragon-ball'],
    paires: [['Sun Wukong', 'Son Goku', 1]],
  },
  {
    entre: ['dc-comics', 'dragon-ball'],
    paires: [
      ['Superman', 'Son Goku', 1],
      ['Krypton', 'Planète Vegeta', 2],
      ['Clark Kent', 'Great Saiyaman', 2],
    ],
  },
  {
    entre: ['kung-fu-panda', 'dragon-ball'],
    paires: [
      ['Maître Oogway', 'Tortue Géniale', 1],
      ['Po', 'Son Goku', 2],
    ],
  },
  {
    entre: ['asterix', 'dragon-ball'],
    paires: [
      ['Potion magique', 'Haricot magique', 1],
      ['Panoramix', 'Tortue Géniale', 2],
      ['Obélix', 'Son Goku', 3],
    ],
  },
  {
    entre: ['dragon-ball', 'street-fighter'],
    paires: [
      ['Kamehameha', 'Hadoken', 1],
      ['Son Goku', 'Ryu', 2],
      ['Tortue Géniale', 'Gouken', 3],
    ],
  },
  {
    entre: ['robots-machines', 'dragon-ball'],
    paires: [
      ['Androïde', 'C-18', 1],
      ['Cyborg', 'C-17', 2],
    ],
  },
  {
    entre: ['retour-vers-le-futur', 'dragon-ball'],
    paires: [['Marty McFly', 'Trunks', 2]],
  },
  {
    entre: ['insectes', 'dragon-ball'],
    paires: [['Cigale', 'Cell', 2]],
  },

  // ——— Les Chevaliers du Zodiaque ———
  {
    entre: ['astrologie-zodiaque', 'chevaliers-du-zodiaque'],
    paires: [
      ['Bélier', 'Mû', 1],
      ['Taureau', 'Aldébaran', 1],
      ['Gémeaux', 'Saga', 2],
      ['Cancer', 'Masque de Mort', 2],
      ['Lion', 'Aiolia', 2],
      ['Vierge', 'Shaka', 2],
      ['Balance', 'Dohko', 2],
      ['Scorpion', 'Milo', 2],
      ['Sagittaire', 'Aioros', 2],
      ['Capricorne', 'Shura', 3],
      ['Verseau', 'Camus', 2],
      ['Poissons', 'Aphrodite', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'chevaliers-du-zodiaque'],
    paires: [
      ['Athéna', 'Saori Kido', 1],
      ['Poséidon', 'Julian Solo', 2],
      ['Arès', 'Saga', 3],
      ['Hadès', 'Pandora', 3],
    ],
  },
  {
    entre: ['astronomie', 'chevaliers-du-zodiaque'],
    paires: [
      ['Andromède', 'Shun', 1],
      ['Grande Ourse', 'Asgard', 3],
      ['Étoile polaire', 'Hilda', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'chevaliers-du-zodiaque'],
    paires: [
      ['Odin', 'Hilda', 2],
      ['Fenrir (loup)', 'Fenrir (Saint Seiya)', 3],
      ['Sigurd', 'Siegfried', 3],
    ],
  },
  {
    entre: ['mythologie', 'chevaliers-du-zodiaque'],
    paires: [
      ['Licorne', 'Jabu', 2],
      ['Sirène', 'Sorrento', 3],
      ['Kraken', 'Isaak', 3],
    ],
  },

  // ——— Sailor Moon, Fairy Tail ———
  {
    entre: ['astronomie', 'sailor-moon'],
    paires: [
      ['Lune', 'Sailor Moon', 1],
      ['Mercure', 'Sailor Mercure', 1],
      ['Mars', 'Sailor Mars', 1],
      ['Jupiter', 'Sailor Jupiter', 1],
      ['Vénus', 'Sailor Vénus', 1],
      ['Saturne', 'Sailor Saturne', 2],
      ['Uranus', 'Sailor Uranus', 2],
      ['Neptune', 'Sailor Neptune', 2],
      ['Pluton', 'Sailor Pluton', 2],
    ],
  },
  {
    entre: ['miraculous', 'sailor-moon'],
    paires: [
      ['Ladybug', 'Sailor Moon', 1],
      ['Chat Noir', 'Tuxedo Mask', 1],
      ['Tikki', 'Luna', 2],
    ],
  },
  {
    entre: ['astrologie-zodiaque', 'fairy-tail'],
    paires: [
      ['Verseau', 'Aquarius', 2],
      ['Vierge', 'Virgo', 2],
    ],
  },

  // ——— Death Note, Détective Conan, Club Dorothée ———
  {
    entre: ['ecole-bureau', 'death-note'],
    paires: [['Cahier', 'Death Note', 1]],
  },
  {
    entre: ['fruits-legumes', 'death-note'],
    paires: [['Pomme', 'Ryuk', 1]],
  },
  {
    entre: ['halloween-monstres', 'death-note'],
    paires: [['Faucheuse', 'Ryuk', 1]],
  },
  {
    entre: ['detectives', 'death-note'],
    paires: [
      ['Sherlock Holmes', 'Ryuzaki', 1],
      ['Moriarty', 'Light', 2],
    ],
  },
  {
    entre: ['detectives', 'detective-conan'],
    paires: [
      ['Sherlock Holmes', 'Conan', 1],
      ['Arsène Lupin', 'Kaito Kid', 2],
      ['Hercule Poirot', 'Kogoro', 2],
    ],
  },
  {
    entre: ['romans-policiers', 'club-dorothee'],
    paires: [['Arsène Lupin', 'Edgar de la Cambriole', 3]],
  },
  {
    entre: ['football', 'club-dorothee'],
    paires: [
      ['Attaquant', 'Olivier Atton', 1],
      ['Gardien de but', 'Thomas Price', 2],
    ],
  },

  // ——— L’Attaque des Titans, My Hero Academia, One Punch Man ———
  {
    entre: ['game-of-thrones', 'attaque-des-titans'],
    paires: [
      ['Le Mur', 'Mur Maria', 1],
      ['Marcheurs blancs', 'Titan pur', 2],
      ['Garde de Nuit', 'Bataillon d’exploration', 2],
    ],
  },
  {
    entre: ['mythologie', 'attaque-des-titans'],
    paires: [
      ['Titan (mythologie)', 'Titan Colossal', 1],
      ['Cronos', 'Titan pur', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'attaque-des-titans'],
    paires: [
      ['Ymir (géant)', 'Ymir Fritz', 2],
      ['Yggdrasil', 'Chemins', 3],
    ],
  },
  {
    entre: ['x-men', 'my-hero-academia'],
    paires: [
      ['École Xavier', 'Yuei', 1],
      ['Mutation', 'Alter', 1],
      ['Professeur X', 'Aizawa', 2],
      ['Magneto', 'All For One', 2],
      ['Cyclope', 'Aoyama', 3],
    ],
  },
  {
    entre: ['marvel', 'my-hero-academia'],
    paires: [['Captain America', 'All Might', 1]],
  },
  {
    entre: ['dc-comics', 'one-punch-man'],
    paires: [
      ['Superman', 'Saitama', 1],
      ['Ligue des justiciers', 'Association des héros', 2],
      ['Flash', 'Flashy Flash', 2],
    ],
  },
  {
    entre: ['robots-machines', 'one-punch-man'],
    paires: [
      ['Cyborg', 'Genos', 1],
      ['Robot géant', 'Metal Knight', 2],
    ],
  },

  // ——— Spy × Family, mangas de sport ———
  {
    entre: ['films-d-espions', 'spy-x-family'],
    paires: [['James Bond', 'Loid', 1]],
  },
  {
    entre: ['races-de-chiens', 'spy-x-family'],
    paires: [['Montagne des Pyrénées', 'Bond', 2]],
  },
  {
    entre: ['volley-ball', 'haikyu'],
    paires: [
      ['Libéro', 'Nishinoya', 1],
      ['Passeur', 'Kageyama', 1],
      ['Earvin Ngapeth', 'Oikawa', 3],
    ],
  },
  {
    entre: ['oiseaux', 'haikyu'],
    paires: [
      ['Corbeau', 'Karasuno', 1],
      ['Hibou', 'Fukurodani', 2],
      ['Cygne', 'Shiratorizawa', 3],
    ],
  },
  {
    entre: ['ferme', 'haikyu'],
    paires: [['Chat', 'Nekoma', 2]],
  },
  {
    entre: ['basket-nba', 'slam-dunk'],
    paires: [
      ['Dennis Rodman', 'Hanamichi', 2],
      ['Michael Jordan', 'Rukawa', 2],
      ['Pivot', 'Akagi', 2],
      ['Meneur', 'Miyagi', 2],
    ],
  },
  {
    entre: ['basket-nba', 'kurokos-basket'],
    paires: [
      ['Stephen Curry', 'Midorima', 2],
      ['Magic Johnson', 'Kuroko', 3],
    ],
  },

  // ——— Hunter × Hunter, Demon Slayer ———
  {
    entre: ['echecs', 'hunter-x-hunter'],
    paires: [['Grand maître', 'Komugi', 2]],
  },
  {
    entre: ['insectes', 'hunter-x-hunter'],
    paires: [
      ['Fourmi', 'Meruem', 1],
      ['Araignée', 'Brigade fantôme', 1],
      ['Papillon', 'Shaiapouf', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'demon-slayer'],
    paires: [
      ['Oni', 'Muzan', 1],
      ['Tengu', 'Urokodaki', 2],
      ['Kitsune', 'Masque de renard', 2],
    ],
  },
  {
    entre: ['animaux-foret', 'demon-slayer'],
    paires: [['Sanglier', 'Inosuke', 1]],
  },
  {
    entre: ['insectes', 'demon-slayer'],
    paires: [
      ['Papillon', 'Shinobu', 1],
      ['Araignée', 'Rui', 2],
    ],
  },

  // ——— Studio Ghibli ———
  {
    entre: ['mythologie-japonaise', 'studio-ghibli'],
    paires: [
      ['Tanuki', 'Pompoko', 1],
      ['Kodama (mythe)', 'Kodama (Mononoké)', 2],
      ['Ryūjin', 'Haku', 2],
      ['Kami', 'Dieu-Cerf', 2],
    ],
  },
  {
    entre: ['contes', 'studio-ghibli'],
    paires: [
      ['Sorcière', 'Kiki', 1],
      ['Baba Yaga', 'Yubaba', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'studio-ghibli'],
    paires: [['La Petite Sirène', 'Ponyo', 1]],
  },
  {
    entre: ['ferme', 'studio-ghibli'],
    paires: [
      ['Cochon', 'Porco Rosso', 1],
      ['Chat noir', 'Jiji', 1],
    ],
  },
  {
    entre: ['transports', 'studio-ghibli'],
    paires: [
      ['Bus', 'Chatbus', 1],
    ],
  },
  {
    entre: ['objets', 'studio-ghibli'],
    paires: [
      ['Balai', 'Kiki', 1],
      ['Parapluie', 'Totoro', 2],
    ],
  },
  {
    entre: ['animaux-foret', 'studio-ghibli'],
    paires: [
      ['Loup', 'Moro', 1],
      ['Sanglier', 'Okkoto', 2],
    ],
  },
  {
    entre: ['classiques-etrangers', 'studio-ghibli'],
    paires: [['Les Voyages de Gulliver', 'Laputa', 3]],
  },

  // ——— JoJo’s Bizarre Adventure ———
  {
    entre: ['legendes-du-rock', 'jojo'],
    paires: [
      ['Queen', 'Killer Queen', 1],
      ['Pink Floyd', 'Crazy Diamond', 2],
      ['Rolling Stones', 'Sticky Fingers', 2],
      ['Jimi Hendrix', 'Purple Haze', 2],
      ['Led Zeppelin', 'Zeppeli', 2],
      ['King Crimson (groupe)', 'King Crimson (Stand)', 2],
    ],
  },
  {
    entre: ['chanson-francaise', 'jojo'],
    paires: [['Michel Polnareff', 'Polnareff', 1]],
  },
  {
    entre: ['hip-hop-annees-90', 'jojo'],
    paires: [['Vanilla Ice (rappeur)', 'Vanilla Ice (JoJo)', 2]],
  },
  {
    entre: ['metal', 'jojo'],
    paires: [['Ronnie James Dio', 'Dio', 3]],
  },
  {
    entre: ['cuisine-italienne', 'jojo'],
    paires: [
      ['Panna cotta', 'Fugo', 2],
      ['Risotto', 'Risotto Nero', 2],
      ['Jambon de Parme', 'Prosciutto', 3],
    ],
  },
  {
    entre: ['races-de-chiens', 'jojo'],
    paires: [['Boston terrier', 'Iggy', 2]],
  },
  {
    entre: ['egypte-ancienne', 'jojo'],
    paires: [['Anubis (dieu)', 'Anubis (Stand)', 2]],
  },
  {
    entre: ['halloween-monstres', 'jojo'],
    paires: [['Vampire', 'Dio', 1]],
  },
  {
    entre: ['mangakas-auteurs-bd', 'jojo'],
    paires: [['Hirohiko Araki', 'Rohan', 2]],
  },

  // ——— Autres mangas ———
  {
    entre: ['seigneur-des-anneaux', 'frieren'],
    paires: [
      ['Legolas', 'Frieren', 2],
      ['Gimli', 'Eisen', 1],
      ['Sauron', 'Roi Démon', 1],
      ['Gandalf', 'Flamme', 3],
      ['Communauté de l’Anneau', 'Groupe du héros', 2],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'fullmetal-alchemist'],
    paires: [
      ['Nicolas Flamel', 'Hohenheim', 2],
      ['Cercle magique', 'Cercle de transmutation', 1],
      ['Golem', 'Alphonse', 2],
    ],
  },
  {
    entre: ['mythologie', 'fullmetal-alchemist'],
    paires: [
      ['Chimère (mythologie)', 'Chimère (FMA)', 2],
      ['Ouroboros', 'Homonculus', 2],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'black-clover'],
    paires: [['Grimoire', 'Trèfle à quatre feuilles', 1]],
  },
  {
    entre: ['shakespeare', 're-zero'],
    paires: [['Puck (Shakespeare)', 'Puck (Re:Zero)', 2]],
  },
  {
    entre: ['mythologie', 're-zero'],
    paires: [
      ['Échidna (mythe)', 'Echidna (Re:Zero)', 3],
      ['Pandore', 'Pandora', 3],
      ['Typhon (mythe)', 'Typhon (Re:Zero)', 3],
    ],
  },
  {
    entre: ['mythologie-japonaise', 're-zero'],
    paires: [['Oni', 'Rem', 2]],
  },
  {
    entre: ['vocabulaire-gamer', 're-zero'],
    paires: [['Respawn', 'Subaru', 1]],
  },
  {
    entre: ['bricolage', 'chainsaw-man'],
    paires: [['Tronçonneuse', 'Pochita', 1]],
  },
  {
    entre: ['ecole-bureau', 'assassination-classroom'],
    paires: [
      ['Professeur', 'Koro-sensei', 1],
      ['Salle de classe', 'Classe 3-E', 1],
    ],
  },
  {
    entre: ['jazz-blues', 'cowboy-bebop'],
    paires: [['Bebop (jazz)', 'Bebop (vaisseau)', 1]],
  },
  {
    entre: ['far-west', 'cowboy-bebop'],
    paires: [
      ['Cow-boy', 'Spike', 1],
      ['Shérif', 'Jet', 2],
    ],
  },
  {
    entre: ['instruments', 'bocchi-the-rock'],
    paires: [
      ['Guitare', 'Bocchi', 1],
      ['Batterie', 'Nijika', 1],
      ['Basse', 'Ryo', 1],
      ['Microphone', 'Kita', 2],
    ],
  },
  {
    entre: ['informatique', 'sword-art-online'],
    paires: [['Casque VR', 'NerveGear', 1]],
  },
  {
    entre: ['matrix', 'sword-art-online'],
    paires: [
      ['Neo', 'Kirito', 2],
      ['La Matrice', 'Aincrad', 2],
    ],
  },
  {
    entre: ['robots-machines', 'evangelion'],
    paires: [['Robot géant', 'EVA-01', 1]],
  },
  {
    entre: ['egypte-ancienne', 'yu-gi-oh'],
    paires: [
      ['Pharaon', 'Atem', 1],
      ['Œil d’Horus', 'Œil du millénaire', 1],
      ['Râ (dieu)', 'Ra (Yu-Gi-Oh!)', 2],
      ['Obélisque', 'Obelisk', 2],
    ],
  },
  {
    entre: ['jouets', 'digimon'],
    paires: [['Tamagotchi', 'Digivice', 1]],
  },
  {
    entre: ['pokemon', 'digimon'],
    paires: [
      ['Pikachu', 'Agumon', 1],
      ['Sacha', 'Tai', 1],
      ['Pokédex', 'Digivice', 1],
      ['Dracaufeu', 'Greymon', 2],
    ],
  },
  {
    entre: ['chine', 'beyblade'],
    paires: [
      ['Dragon azur', 'Dragoon', 2],
      ['Tigre blanc', 'Driger', 2],
      ['Tortue noire', 'Draciel', 3],
      ['Phénix vermillon', 'Dranzer', 3],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'inuyasha'],
    paires: [
      ['Kitsune', 'Shippo', 1],
      ['Miko', 'Kikyō', 2],
    ],
  },
  {
    entre: ['meteo', 'makoto-shinkai'],
    paires: [['Éclaircie', 'Hina', 2]],
  },
  {
    entre: ['astronomie', 'makoto-shinkai'],
    paires: [['Météorite', 'Itomori', 2]],
  },
  {
    entre: ['japon-feodal', 'gintama'],
    paires: [['Samouraï', 'Gintoki', 1]],
  },
  {
    entre: ['moyen-age', 'vinland-saga'],
    paires: [['Viking', 'Thorfinn', 1]],
  },
  {
    entre: ['mythologie-nordique', 'vinland-saga'],
    paires: [
      ['Loki', 'Askeladd', 3],
      ['Berserker', 'Thorkell', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'mob-psycho-100'],
    paires: [['Exorciste', 'Reigen', 2]],
  },
  {
    entre: ['halloween-monstres', 'bleach'],
    paires: [
      ['Fantôme', 'Hollow', 1],
      ['Faucheuse', 'Ichigo', 2],
    ],
  },
  {
    entre: ['inventions-inventeurs', 'dr-stone'],
    paires: [['Thomas Edison', 'Senku', 2]],
  },

  // ——— Pokémon ———
  {
    entre: ['animaux', 'pokemon'],
    paires: [
      ['Souris', 'Pikachu', 1],
      ['Panda', 'Pandarbare', 2],
      ['Chauve-souris', 'Nosferapti', 1],
      ['Paresseux', 'Parecool', 2],
      ['Mouffette', 'Moufouette', 2],
      ['Taupe', 'Taupiqueur', 1],
      ['Singe', 'Ouisticram', 2],
      ['Castor', 'Keunotor', 2],
      ['Kangourou', 'Kangourex', 1],
    ],
  },
  {
    entre: ['animaux-foret', 'pokemon'],
    paires: [
      ['Renard', 'Goupix', 1],
      ['Cerf', 'Cerfrousse', 2],
      ['Écureuil', 'Pachirisu', 2],
      ['Sanglier', 'Cochignon', 2],
      ['Ours brun', 'Ursaring', 2],
      ['Hérisson', 'Héricendre', 2],
    ],
  },
  {
    entre: ['animaux-savane', 'pokemon'],
    paires: [
      ['Zèbre', 'Zéblitz', 1],
      ['Hippopotame', 'Hippodocus', 2],
      ['Éléphant', 'Donphan', 2],
      ['Lion', 'Némélios', 2],
      ['Girafe', 'Girafarig', 1],
      ['Rhinocéros', 'Rhinocorne', 2],
      ['Hyène', 'Medhyèna', 2],
    ],
  },
  {
    entre: ['animaux-polaires', 'pokemon'],
    paires: [
      ['Ours polaire', 'Polagriffe', 2],
      ['Morse', 'Kaimorse', 2],
      ['Manchot empereur', 'Pingoléon', 2],
      ['Phoque', 'Otaria', 2],
      ['Mammouth', 'Mammochon', 2],
    ],
  },
  {
    entre: ['ferme', 'pokemon'],
    paires: [
      ['Mouton', 'Wattouat', 2],
      ['Vache', 'Écrémeuh', 2],
      ['Cochon', 'Gruikui', 2],
      ['Chat', 'Miaouss', 1],
      ['Canard', 'Psykokwak', 1],
      ['Poussin', 'Poussifeu', 2],
      ['Cheval', 'Ponyta', 1],
      ['Taureau', 'Tauros', 1],
      ['Chèvre', 'Chevroum', 2],
    ],
  },
  {
    entre: ['marins', 'pokemon'],
    paires: [
      ['Méduse', 'Tentacool', 1],
      ['Étoile de mer', 'Stari', 1],
      ['Crabe', 'Krabby', 1],
      ['Carpe', 'Magicarpe', 1],
      ['Baleine', 'Wailord', 2],
      ['Hippocampe', 'Hypotrempe', 2],
      ['Pieuvre', 'Octillery', 3],
      ['Requin', 'Sharpedo', 2],
      ['Dauphin', 'Dofin', 3],
      ['Lamantin', 'Lamantine', 2],
    ],
  },
  {
    entre: ['fonds-marins', 'pokemon'],
    paires: [
      ['Cœlacanthe', 'Relicanth', 2],
      ['Baudroie', 'Lanturn', 2],
      ['Corail', 'Corayon', 1],
    ],
  },
  {
    entre: ['oiseaux', 'pokemon'],
    paires: [
      ['Pigeon', 'Roucool', 1],
      ['Hibou', 'Hoothoot', 2],
      ['Manchot', 'Tiplouf', 1],
      ['Corbeau', 'Cornèbre', 2],
      ['Perroquet', 'Pijako', 2],
      ['Autruche', 'Doduo', 2],
      ['Moineau', 'Piafabec', 2],
      ['Cygne', 'Lakmécygne', 2],
      ['Pélican', 'Bekipan', 2],
    ],
  },
  {
    entre: ['rapaces-oiseaux-monde', 'pokemon'],
    paires: [
      ['Pygargue', 'Gueriaigle', 3],
      ['Vautour', 'Vaututrice', 2],
      ['Toucan', 'Bazoucan', 2],
      ['Faucon pèlerin', 'Flambusard', 3],
    ],
  },
  {
    entre: ['insectes', 'pokemon'],
    paires: [
      ['Chenille', 'Chenipan', 1],
      ['Abeille', 'Dardargnan', 1],
      ['Coccinelle', 'Coxy', 2],
      ['Mante religieuse', 'Insécateur', 2],
      ['Araignée', 'Mimigal', 2],
      ['Fourmi', 'Fermite', 3],
      ['Luciole', 'Lumivole', 3],
      ['Libellule', 'Yanma', 2],
    ],
  },
  {
    entre: ['papillons-coleopteres', 'pokemon'],
    paires: [
      ['Papillon', 'Papilusion', 1],
      ['Scarabée rhinocéros', 'Scarhino', 1],
      ['Lucane cerf-volant', 'Scarabrute', 2],
      ['Papillon de nuit', 'Aéromite', 2],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'pokemon'],
    paires: [
      ['Grenouille', 'Grenousse', 1],
      ['Tortue', 'Carapuce', 1],
      ['Crocodile', 'Kaiminus', 1],
      ['Caméléon', 'Kecleon', 2],
      ['Gecko', 'Arcko', 2],
      ['Salamandre', 'Salamèche', 1],
      ['Axolotl', 'Axoloto', 2],
      ['Cobra', 'Arbok', 2],
      ['Serpent', 'Abo', 1],
    ],
  },
  {
    entre: ['dinosaures', 'pokemon'],
    paires: [
      ['Ptérodactyle', 'Ptéra', 1],
      ['Ammonite', 'Amonita', 2],
      ['Tyrannosaure', 'Rexillius', 2],
      ['Archéoptéryx', 'Aéroptéryx', 2],
      ['Trilobite', 'Kabuto', 2],
      ['Tricératops', 'Dinoclier', 3],
    ],
  },
  {
    entre: ['races-de-chiens', 'pokemon'],
    paires: [
      ['Bouledogue', 'Snubbull', 2],
      ['Corgi', 'Voltoutou', 2],
      ['Caniche', 'Couafarel', 3],
      ['Yorkshire', 'Ponchiot', 3],
    ],
  },
  {
    entre: ['races-de-chats', 'pokemon'],
    paires: [['Persan', 'Persian', 1]],
  },
  {
    entre: ['jardin', 'pokemon'],
    paires: [
      ['Tournesol', 'Héliatronc', 2],
      ['Rose', 'Roserade', 2],
      ['Cactus', 'Cacnea', 2],
      ['Nénuphar', 'Nénupiot', 2],
      ['Plante carnivore', 'Empiflor', 2],
      ['Bulbe', 'Bulbizarre', 1],
    ],
  },
  {
    entre: ['champignons', 'pokemon'],
    paires: [
      ['Cordyceps', 'Parasect', 3],
      ['Amanite tue-mouches', 'Trompignon', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'pokemon'],
    paires: [
      ['Noix de coco', 'Noadkoko', 1],
      ['Poireau', 'Canarticho', 2],
      ['Cerise', 'Ceribou', 2],
      ['Pomme', 'Verpom', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'pokemon'],
    paires: [
      ['Kitsune', 'Feunard', 1],
      ['Tengu', 'Tengalice', 2],
      ['Raijin', 'Fulguris', 2],
      ['Fūjin', 'Boréas', 2],
      ['Oni', 'Ogerpon', 3],
      ['Kappa', 'Lombre', 3],
    ],
  },
  {
    entre: ['meteo', 'pokemon'],
    paires: [
      ['Orage', 'Électhor', 1],
      ['Neige', 'Artikodin', 1],
      ['Canicule', 'Sulfura', 2],
      ['Arc-en-ciel', 'Ho-Oh', 2],
      ['Pluie', 'Kyogre', 2],
      ['Sécheresse', 'Groudon', 2],
      ['Nuage', 'Altaria', 2],
    ],
  },
  {
    entre: ['pierres-mineraux', 'pokemon'],
    paires: [
      ['Onyx', 'Onix', 1],
      ['Pierre de lune', 'Mélofée', 2],
      ['Diamant', 'Dialga', 3],
      ['Perle', 'Palkia', 3],
    ],
  },
  {
    entre: ['astronomie', 'pokemon'],
    paires: [
      ['Soleil', 'Solgaleo', 2],
      ['Lune', 'Lunala', 2],
      ['Météorite', 'Météno', 2],
      ['Étoile filante', 'Jirachi', 2],
    ],
  },
  {
    entre: ['lieux', 'pokemon'],
    paires: [
      ['Hôpital', 'Centre Pokémon', 1],
      ['Supérette', 'Boutique Pokémon', 1],
      ['Salle de sport', 'Arène', 1],
      ['Cimetière', 'Tour Pokémon', 2],
    ],
  },
  {
    entre: ['metiers', 'pokemon'],
    paires: [
      ['Infirmière', 'Infirmière Joëlle', 1],
      ['Policière', 'Agent Jenny', 1],
      ['Professeur', 'Professeur Chen', 1],
      ['Éleveur', 'Pierre', 2],
    ],
  },
  {
    entre: ['japon-aujourd-hui', 'pokemon'],
    paires: [
      ['Kanto (Japon)', 'Kanto (Pokémon)', 1],
      ['Hokkaidō', 'Sinnoh', 2],
      ['Kyūshū', 'Hoenn', 2],
      ['Kansai', 'Johto', 2],
    ],
  },
  {
    entre: ['pays-villes', 'pokemon'],
    paires: [
      ['France', 'Kalos', 1],
      ['Royaume-Uni', 'Galar', 1],
      ['Espagne', 'Paldea', 1],
      ['Hawaï', 'Alola', 1],
      ['New York', 'Unys', 2],
      ['Paris', 'Illumis', 2],
    ],
  },
  {
    entre: ['paris', 'pokemon'],
    paires: [['Tour Eiffel', 'Tour Prismatique', 2]],
  },
  {
    entre: ['halloween-monstres', 'pokemon'],
    paires: [
      ['Fantôme', 'Ectoplasma', 1],
      ['Citrouille', 'Pitrouille', 2],
      ['Bougie', 'Funécire', 2],
      ['Squelette', 'Ossatueur', 2],
      ['Sorcière', 'Magirêve', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'pokemon'],
    paires: [
      ['Sarcophage', 'Tutankafer', 2],
      ['Momie', 'Tutafeh', 2],
    ],
  },
  {
    entre: ['biologie-genetique', 'pokemon'],
    paires: [
      ['Clone', 'Mewtwo', 1],
      ['ADN', 'Deoxys', 2],
    ],
  },
  {
    entre: ['ours-celebres', 'pokemon'],
    paires: [['Winnie l’ourson', 'Teddiursa', 1]],
  },
  {
    entre: ['age-de-glace', 'pokemon'],
    paires: [
      ['Manny', 'Mammochon', 2],
      ['Sid', 'Parecool', 2],
    ],
  },
  {
    entre: ['cuisine-japonaise', 'pokemon'],
    paires: [['Sushi', 'Nigirigon', 2]],
  },

  // ——— Super Mario et Nintendo ———
  {
    entre: ['metiers', 'super-mario'],
    paires: [
      ['Plombier', 'Mario', 1],
      ['Princesse', 'Peach', 1],
    ],
  },
  {
    entre: ['champignons', 'super-mario'],
    paires: [
      ['Amanite tue-mouches', 'Champignon', 1],
      ['Champignon de Paris', 'Toad', 2],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'super-mario'],
    paires: [
      ['Tortue', 'Koopa', 1],
      ['Grenouille', 'Costume de grenouille', 2],
    ],
  },
  {
    entre: ['dinosaures', 'super-mario'],
    paires: [
      ['Œuf de dinosaure', 'Œuf de Yoshi', 1],
      ['Diplodocus', 'Yoshi', 2],
    ],
  },
  {
    entre: ['contes', 'super-mario'],
    paires: [
      ['Dragon', 'Bowser', 2],
      ['Château', 'Château de Peach', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'super-mario'],
    paires: [
      ['Fantôme', 'Boo', 1],
      ['Squelette', 'Skelerex', 2],
      ['Maison hantée', 'Luigi’s Mansion', 1],
    ],
  },
  {
    entre: ['bricolage', 'super-mario'],
    paires: [
      ['Tuyau', 'Tuyau vert', 1],
      ['Marteau', 'Frère Marteau', 2],
    ],
  },
  {
    entre: ['cuisine-italienne', 'super-mario'],
    paires: [
      ['Spaghetti', 'Mario', 1],
      ['Pizza', 'Luigi', 2],
    ],
  },
  {
    entre: ['vetements', 'super-mario'],
    paires: [
      ['Salopette', 'Mario', 1],
      ['Haut-de-forme', 'Cappy', 2],
    ],
  },
  {
    entre: ['marins', 'super-mario'],
    paires: [['Calmar', 'Bloups', 1]],
  },
  {
    entre: ['jardin', 'super-mario'],
    paires: [['Plante carnivore', 'Plante Piranha', 1]],
  },
  {
    entre: ['mythologie-japonaise', 'super-mario'],
    paires: [['Tanuki', 'Costume de tanuki', 2]],
  },
  {
    entre: ['chevaliers-chateaux', 'zelda'],
    paires: [
      ['Excalibur', 'Épée de légende', 1],
      ['Château fort', 'Château d’Hyrule', 2],
    ],
  },
  {
    entre: ['ferme', 'zelda'],
    paires: [
      ['Cheval', 'Épona', 1],
      ['Poule', 'Cocotte', 1],
    ],
  },
  {
    entre: ['boissons', 'zelda'],
    paires: [['Lait', 'Lait Lon Lon', 1]],
  },
  {
    entre: ['instruments', 'zelda'],
    paires: [
      ['Flûte', 'Ocarina', 1],
      ['Harpe', 'Sheik', 2],
      ['Baguette de chef', 'Baguette du vent', 2],
    ],
  },
  {
    entre: ['pierres-mineraux', 'zelda'],
    paires: [
      ['Rubis', 'Rubis vert', 1],
      ['Émeraude', 'Émeraude Kokiri', 3],
    ],
  },
  {
    entre: ['arbres-forets', 'zelda'],
    paires: [['Chêne', 'Arbre Mojo', 1]],
  },
  {
    entre: ['oiseaux', 'zelda'],
    paires: [['Hibou', 'Kaepora Gaebora', 2]],
  },
  {
    entre: ['primates', 'donkey-kong'],
    paires: [
      ['Gorille', 'Donkey Kong', 1],
      ['Chimpanzé', 'Diddy Kong', 1],
      ['Orang-outan', 'Cranky Kong', 2],
    ],
  },
  {
    entre: ['marins', 'splatoon'],
    paires: [
      ['Calmar', 'Inkling', 1],
      ['Pieuvre', 'Octaling', 1],
    ],
  },
  {
    entre: ['fruits-legumes', 'pikmin'],
    paires: [
      ['Radis', 'Pikmin rouge', 1],
      ['Oignon (légume)', 'Oignon (Pikmin)', 2],
    ],
  },
  {
    entre: ['oiseaux', 'kirby'],
    paires: [['Manchot', 'Roi DaDiDou', 2]],
  },
  {
    entre: ['ustensiles', 'super-smash-bros'],
    paires: [['Poêle', 'Peach', 2]],
  },
  {
    entre: ['jeux-de-societe', 'mario-party'],
    paires: [
      ['Jeu de l’oie', 'Plateau', 1],
      ['Dés', 'Bloc dé', 1],
    ],
  },
  {
    entre: ['metiers', 'animal-crossing'],
    paires: [
      ['Agent immobilier', 'Tom Nook', 1],
      ['Conservateur de musée', 'Thibou', 1],
      ['Secrétaire', 'Marie', 1],
      ['Couturière', 'Méli', 2],
      ['Musicien', 'Kéké Laglisse', 1],
    ],
  },
  {
    entre: ['animaux-foret', 'animal-crossing'],
    paires: [
      ['Raton laveur', 'Tom Nook', 1],
      ['Hibou', 'Thibou', 1],
      ['Renard', 'Rounard', 1],
    ],
  },
  {
    entre: ['races-de-chiens', 'animal-crossing'],
    paires: [['Shih Tzu', 'Marie', 2]],
  },

  // ——— Sonic, Crash, Undertale, Hollow Knight ———
  {
    entre: ['animaux', 'sonic'],
    paires: [
      ['Hérisson', 'Sonic', 1],
      ['Renard', 'Tails', 1],
      ['Échidné', 'Knuckles', 2],
      ['Chauve-souris', 'Rouge', 2],
      ['Crocodile', 'Vector', 2],
      ['Caméléon', 'Espio', 2],
      ['Lapin', 'Cream', 2],
      ['Abeille', 'Charmy', 2],
    ],
  },
  {
    entre: ['looney-tunes', 'sonic'],
    paires: [
      ['Bip Bip', 'Sonic', 1],
      ['Vil Coyote', 'Eggman', 2],
    ],
  },
  {
    entre: ['athletisme', 'sonic'],
    paires: [['Usain Bolt', 'Sonic', 1]],
  },
  {
    entre: ['pierres-mineraux', 'sonic'],
    paires: [['Émeraude', 'Émeraude du Chaos', 1]],
  },
  {
    entre: ['looney-tunes', 'crash-spyro'],
    paires: [['Taz', 'Crash', 2]],
  },
  {
    entre: ['animaux-australie', 'crash-spyro'],
    paires: [
      ['Bandicoot', 'Crash', 1],
      ['Tigre de Tasmanie', 'Tiny Tigre', 2],
      ['Koala', 'Koala Kong', 2],
      ['Kangourou', 'Ripper Roo', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'undertale'],
    paires: [
      ['Squelette', 'Sans', 1],
      ['Fantôme', 'Napstablook', 1],
      ['Araignée', 'Muffet', 2],
    ],
  },
  {
    entre: ['desserts', 'undertale'],
    paires: [
      ['Tarte', 'Toriel', 1],
      ['Glace', 'Nice Cream', 2],
    ],
  },
  {
    entre: ['cuisine-italienne', 'undertale'],
    paires: [['Spaghetti', 'Papyrus', 1]],
  },
  {
    entre: ['fast-food', 'undertale'],
    paires: [
      ['Hot-dog', 'Sans', 2],
      ['Burger', 'Burgerpants', 2],
    ],
  },
  {
    entre: ['ferme', 'undertale'],
    paires: [
      ['Bouc', 'Asgore', 2],
      ['Chèvre', 'Toriel', 1],
      ['Chien', 'Annoying Dog', 2],
    ],
  },
  {
    entre: ['robots-machines', 'undertale'],
    paires: [['Robot', 'Mettaton', 1]],
  },
  {
    entre: ['insectes', 'hollow-knight'],
    paires: [
      ['Frelon', 'Hornet', 1],
      ['Mante religieuse', 'Seigneurs Mantes', 1],
      ['Cloporte', 'Quirrel', 3],
      ['Araignée', 'Herrah', 3],
      ['Lucane', 'Cerf', 2],
    ],
  },

  // ——— Jeux de combat ———
  {
    entre: ['arts-martiaux', 'street-fighter'],
    paires: [
      ['Sumo', 'E. Honda', 1],
      ['Kung-fu', 'Chun-Li', 2],
      ['Karaté', 'Ryu', 1],
      ['Muay-thaï', 'Sagat', 2],
      ['Lutte', 'Zangief', 1],
    ],
  },
  {
    entre: ['boxe', 'street-fighter'],
    paires: [['Mike Tyson', 'Balrog', 1]],
  },
  {
    entre: ['inde', 'street-fighter'],
    paires: [['Yoga', 'Dhalsim', 1]],
  },
  {
    entre: ['arts-martiaux', 'tekken'],
    paires: [
      ['Bruce Lee', 'Marshall Law', 1],
      ['Capoeira', 'Eddy', 1],
      ['Taekwondo', 'Hwoarang', 1],
      ['Lucha libre', 'King', 2],
      ['Kung-fu', 'Lei', 2],
    ],
  },
  {
    entre: ['ours-celebres', 'tekken'],
    paires: [['Baloo', 'Kuma', 2]],
  },

  // ——— Fantasy, aventure ———
  {
    entre: ['oiseaux', 'final-fantasy'],
    paires: [['Autruche', 'Chocobo', 1]],
  },
  {
    entre: ['mythologie', 'final-fantasy'],
    paires: [
      ['Phénix', 'Queue de phénix', 1],
      ['Djinn', 'Ifrit', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'final-fantasy'],
    paires: [
      ['Odin (dieu)', 'Odin (Final Fantasy)', 2],
      ['Fenrir (loup)', 'Fenrir (moto)', 3],
    ],
  },
  {
    entre: ['inde', 'final-fantasy'],
    paires: [['Shiva (dieu)', 'Shiva (Final Fantasy)', 2]],
  },
  {
    entre: ['star-wars', 'kingdom-hearts'],
    paires: [
      ['Sabre laser', 'Keyblade', 1],
      ['Yoda', 'Yen Sid', 2],
      ['Côté obscur', 'Sans-cœur', 2],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'the-witcher'],
    paires: [['Sorcière', 'Yennefer', 1]],
  },
  {
    entre: ['halloween-monstres', 'the-witcher'],
    paires: [
      ['Loup-garou', 'Geralt', 3],
      ['Vampire', 'Regis', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'persona'],
    paires: [['Arsène Lupin', 'Arsène', 2]],
  },
  {
    entre: ['peintres-celebres', 'clair-obscur'],
    paires: [
      ['Renoir (peintre)', 'Renoir (Expédition 33)', 2],
      ['Gustave Courbet', 'Gustave', 3],
    ],
  },
  {
    entre: ['astronomie', 'elden-ring-souls'],
    paires: [
      ['Soleil', 'Solaire', 2],
      ['Pleine lune', 'Rennala', 3],
      ['Étoile filante', 'Radahn', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'hades'],
    paires: [
      ['Perséphone', 'Mélinoé', 2],
      ['Cronos', 'Chronos', 2],
    ],
  },
  {
    entre: ['percy-jackson', 'hades'],
    paires: [['Percy Jackson', 'Zagreus', 2]],
  },
  {
    entre: ['grece-antique', 'halo'],
    paires: [['Spartiate', 'Master Chief', 1]],
  },

  // ——— Assassin’s Creed et l’Histoire ———
  {
    entre: ['egypte-ancienne', 'assassins-creed'],
    paires: [['Medjaï', 'Bayek', 2]],
  },
  {
    entre: ['moyen-age', 'assassins-creed'],
    paires: [
      ['Croisade', 'Altaïr', 2],
      ['Viking', 'Eivor', 1],
    ],
  },
  {
    entre: ['revolution-empire', 'assassins-creed'],
    paires: [['Sans-culotte', 'Arno', 2]],
  },
  {
    entre: ['grece-antique', 'assassins-creed'],
    paires: [['Léonidas', 'Kassandra', 2]],
  },
  {
    entre: ['japon-feodal', 'assassins-creed'],
    paires: [
      ['Shinobi', 'Naoe', 2],
      ['Samouraï', 'Yasuke', 2],
    ],
  },
  {
    entre: ['pirates', 'assassins-creed'],
    paires: [['Pavillon noir', 'Edward', 2]],
  },
  {
    entre: ['egypte-ancienne', 'league-of-legends'],
    paires: [
      ['Momie', 'Amumu', 1],
      ['Anubis', 'Nasus', 2],
      ['Sobek', 'Renekton', 3],
    ],
  },

  // ——— Jeux en ligne et autres ———
  {
    entre: ['pays-villes', 'valorant'],
    paires: [
      ['France', 'Chamber', 2],
      ['Brésil', 'Raze', 3],
      ['Japon', 'Yoru', 3],
      ['Corée du Sud', 'Jett', 3],
      ['Mexique', 'Reyna', 3],
      ['Allemagne', 'Killjoy', 3],
      ['Maroc', 'Cypher', 3],
    ],
  },
  {
    entre: ['pays-villes', 'genshin-impact'],
    paires: [
      ['Chine', 'Liyue', 1],
      ['Japon', 'Inazuma', 1],
      ['France', 'Fontaine', 1],
      ['Allemagne', 'Mondstadt', 2],
      ['Inde', 'Sumeru', 2],
      ['Russie', 'Snezhnaya', 2],
    ],
  },
  {
    entre: ['far-west', 'overwatch'],
    paires: [
      ['Cow-boy', 'Cassidy', 1],
      ['Hors-la-loi', 'Ashe', 2],
    ],
  },
  {
    entre: ['primates', 'overwatch'],
    paires: [['Gorille', 'Winston', 1]],
  },
  {
    entre: ['animaux-compagnie', 'overwatch'],
    paires: [['Hamster', 'Bouldozer', 2]],
  },
  {
    entre: ['robots-machines', 'overwatch'],
    paires: [
      ['Robot', 'Bastion', 1],
      ['Cyborg', 'Genji', 2],
    ],
  },
  {
    entre: ['espace', 'among-us'],
    paires: [
      ['Astronaute', 'Équipier', 1],
      ['Extraterrestre', 'Imposteur', 2],
      ['Vaisseau spatial', 'Skeld', 2],
    ],
  },
  {
    entre: ['jeux-de-societe', 'among-us'],
    paires: [
      ['Loup-garou', 'Imposteur', 1],
      ['Cluedo', 'Réunion d’urgence', 2],
    ],
  },
  {
    entre: ['telerealite-francaise', 'among-us'],
    paires: [['Les Traîtres', 'Imposteur', 1]],
  },
  {
    entre: ['espace', 'metroid'],
    paires: [
      ['Astronaute', 'Samus', 1],
      ['Extraterrestre', 'Metroid', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'minecraft'],
    paires: [
      ['Fantôme', 'Ghast', 2],
      ['Citrouille', 'Golem de neige', 2],
    ],
  },
  {
    entre: ['ferme', 'minecraft'],
    paires: [
      ['Vache', 'Champimeuh', 2],
      ['Cochon', 'Piglin', 2],
    ],
  },
  {
    entre: ['pierres-mineraux', 'minecraft'],
    paires: [
      ['Rubis', 'Redstone', 2],
      ['Quartz', 'Quartz du Nether', 2],
    ],
  },
  {
    entre: ['bricolage', 'minecraft'],
    paires: [
      ['Établi', 'Table de craft', 1],
      ['Dynamite', 'TNT', 1],
    ],
  },
  {
    entre: ['fruits-legumes', 'fortnite'],
    paires: [['Banane', 'Peely', 1]],
  },
  {
    entre: ['physique', 'portal'],
    paires: [['Trou de ver', 'Portail', 1]],
  },
  {
    entre: ['ia-tech', 'portal'],
    paires: [['ChatGPT', 'GLaDOS', 2]],
  },
  {
    entre: ['escalade-alpinisme', 'celeste'],
    paires: [
      ['Alpiniste', 'Madeline', 1],
      ['Everest', 'Mont Celeste', 1],
    ],
  },
  {
    entre: ['fetes', 'dofus-wakfu'],
    paires: [['Œuf de Pâques', 'Dofus', 1]],
  },
  {
    entre: ['langues-ecritures', 'les-sims'],
    paires: [['Espéranto', 'Simlish', 2]],
  },
  {
    entre: ['enseignes-magasins', 'stardew-valley'],
    paires: [['Carrefour', 'JojaMart', 2]],
  },
  {
    entre: ['formule-1', 'mario-kart'],
    paires: [['Directeur de course', 'Lakitu', 2]],
  },
  {
    entre: ['informatique', 'consoles-retro'],
    paires: [
      ['Disquette', 'Cartouche', 1],
      ['Souris', 'Manette', 1],
    ],
  },
  {
    entre: ['instruments', 'jeux-de-rythme'],
    paires: [
      ['Guitare électrique', 'Guitar Hero', 1],
      ['Tambour japonais', 'Taiko no Tatsujin', 2],
    ],
  },
];
