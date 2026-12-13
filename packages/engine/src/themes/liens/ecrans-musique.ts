/**
 * Liens entre Films, séries, BD et Musique, avec tout le reste.
 * Voir `docs/BIBLIOTHEQUE.md`, section « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_ECRANS_MUSIQUE: readonly Lien[] = [
  // ——— Disney ———
  {
    entre: ['dieux-grecs', 'disney-classiques'],
    paires: [
      ['Héraclès', 'Hercule', 1],
      ['Hadès', 'Scar', 2],
      ['Pégase', 'Dumbo', 2],
      ['Philoctète (mythe)', 'Philoctète (Disney)', 3],
      ['Méduse', 'Ursula', 2],
      ['Poséidon', 'Roi Triton', 1],
      ['Muses', 'Les Trois Bonnes Fées', 3],
      ['Aphrodite', 'Ariel', 2],
    ],
  },
  {
    entre: ['animaux', 'disney-classiques'],
    paires: [
      ['Éléphant', 'Dumbo', 1],
      ['Faon', 'Bambi', 1],
      ['Ours', 'Baloo', 1],
      ['Panthère', 'Bagheera', 1],
      ['Lapin', 'Panpan', 1],
      ['Moufette', 'Fleur', 2],
      ['Lama', 'Kuzco', 2],
      ['Renard', 'Robin des Bois', 1],
      ['Souris', 'Mickey', 1],
      ['Canard', 'Donald', 1],
      ['Chien', 'Pluto', 1],
      ['Écureuil', 'Tic', 2],
      ['Serpent', 'Sir Hiss', 2],
      ['Perroquet', 'Iago', 2],
    ],
  },
  {
    entre: ['animaux-savane', 'disney-classiques'],
    paires: [
      ['Lion', 'Simba', 1],
      ['Lionne', 'Nala', 1],
      ['Phacochère', 'Pumbaa', 1],
      ['Suricate', 'Timon', 1],
      ['Calao', 'Zazu', 2],
      ['Mandrill', 'Rafiki', 2],
      ['Hyène', 'Shenzi', 2],
    ],
  },
  {
    entre: ['primates', 'disney-classiques'],
    paires: [
      ['Orang-outan', 'Roi Louie', 1],
      ['Capucin', 'Abu', 2],
      ['Gorille', 'Kerchak', 2],
      ['Babouin', 'Rafiki', 2],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'disney-classiques'],
    paires: [
      ['Caméléon', 'Pascal', 1],
      ['Python', 'Kaa', 1],
      ['Crocodile', 'Tic-Tac', 1],
      ['Alligator', 'Louis', 3],
      ['Grenouille', 'Tiana', 2],
    ],
  },
  {
    entre: ['marins', 'disney-classiques'],
    paires: [
      ['Crabe', 'Sébastien', 1],
      ['Poisson tropical', 'Polochon', 1],
      ['Pieuvre', 'Ursula', 1],
      ['Murène', 'Flotsam', 3],
      ['Baleine', 'Monstro', 2],
      ['Mouette', 'Eurêka', 2],
    ],
  },
  {
    entre: ['insectes', 'disney-classiques'],
    paires: [
      ['Grillon', 'Jiminy Cricket', 1],
      ['Luciole', 'Fée Clochette', 2],
      ['Criquet', 'Cri-Kee', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'disney-classiques'],
    paires: [
      ['Dalmatien', 'Pongo', 1],
      ['Cocker', 'Lady', 2],
      ['Saint-bernard', 'Nana', 2],
      ['Basset', 'Rouky', 2],
      ['Bobtail', 'Max', 3],
      ['Bâtard', 'Clochard', 2],
    ],
  },
  {
    entre: ['races-de-chats', 'disney-classiques'],
    paires: [
      ['Angora', 'Duchesse', 2],
      ['Siamois', 'Si et Am', 2],
      ['Européen', 'O’Malley', 2],
    ],
  },
  {
    entre: ['objets', 'disney-classiques'],
    paires: [
      ['Bougeoir', 'Lumière', 1],
      ['Pendule', 'Big Ben', 2],
      ['Plumeau', 'Plumette', 2],
      ['Fourchette', 'Zirgouflex', 3],
      ['Lampe à huile', 'Génie', 1],
      ['Tapis', 'Tapis volant', 1],
      ['Miroir', 'Reine de Blanche-Neige', 2],
      ['Pantoufle', 'Cendrillon', 1],
      ['Fuseau', 'Aurore', 2],
    ],
  },
  {
    entre: ['cafe-the', 'disney-classiques'],
    paires: [
      ['Théière', 'Madame Samovar', 1],
      ['Tasse de thé', 'Zip', 1],
      ['Goûter', 'Chapelier fou', 2],
    ],
  },
  {
    entre: ['musique-classique', 'disney-classiques'],
    paires: [
      ['Paul Dukas', 'Mickey sorcier', 2],
      ['Tchaïkovski', 'Aurore', 2],
      ['Moussorgski', 'Chernabog', 3],
      ['Le Sacre du printemps', 'Fantasia', 2],
      ['Prokofiev', 'Pierre et le Loup', 2],
      ['Casse-Noisette', 'Fée Dragée', 3],
    ],
  },
  {
    entre: ['chansons-disney', 'disney-classiques'],
    paires: [
      ['Libérée, délivrée', 'Elsa', 1],
      ['Sous l’océan', 'Sébastien', 1],
      ['Ce rêve bleu', 'Tapis volant', 1],
      ['Hakuna Matata', 'Timon', 1],
      ['Histoire éternelle', 'Madame Samovar', 2],
      ['L’Air du vent', 'Pocahontas', 2],
      ['Bibbidi-Bobbidi-Boo', 'Fée marraine', 2],
      ['Siffler en travaillant', 'Simplet', 2],
      ['Il en faut peu', 'Baloo', 1],
      ['Bella Notte', 'Clochard', 2],
      ['Prince Ali', 'Aladdin', 1],
    ],
  },
  {
    entre: ['comedies-musicales', 'disney-classiques'],
    paires: [
      ['Notre-Dame de Paris', 'Le Bossu de Notre-Dame', 1],
      ['Belle (chanson)', 'Belle (Disney)', 2],
      ['Cats', 'Les Aristochats', 2],
      ['Le Fantôme de l’Opéra', 'La Bête', 2],
      ['Mary Poppins', 'Fée marraine', 2],
      ['Le Roi lion (spectacle)', 'Le Roi lion (film)', 1],
    ],
  },
  {
    entre: ['andersen-grimm', 'disney-classiques'],
    paires: [
      ['La Petite Sirène', 'Ariel', 1],
      ['La Reine des neiges', 'Elsa', 1],
      ['Raiponce (conte)', 'Raiponce (Disney)', 1],
      ['Le Roi grenouille', 'Tiana', 2],
      ['Blanche-Neige (conte)', 'Blanche-Neige (Disney)', 1],
      ['Le Vilain Petit Canard', 'Dumbo', 2],
    ],
  },
  {
    entre: ['shakespeare', 'disney-classiques'],
    paires: [
      ['Hamlet', 'Simba', 2],
      ['Claudius', 'Scar', 2],
      ['Spectre du roi', 'Mufasa', 3],
      ['Rosencrantz', 'Timon', 3],
      ['Roméo et Juliette', 'Lady et Clochard', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'disney-classiques'],
    paires: [
      ['Victor Hugo', 'Victor et Hugo', 2],
      ['Quasimodo (roman)', 'Quasimodo (Disney)', 1],
      ['Esmeralda (roman)', 'Esmeralda (Disney)', 1],
      ['Frollo (roman)', 'Frollo (Disney)', 2],
      ['Cyrano de Bergerac', 'La Bête', 2],
    ],
  },
  {
    entre: ['classiques-etrangers', 'disney-classiques'],
    paires: [
      ['Rudyard Kipling', 'Mowgli', 1],
      ['J. M. Barrie', 'Peter Pan', 1],
      ['Lewis Carroll', 'Alice', 1],
      ['Edgar Rice Burroughs', 'Tarzan', 2],
      ['Carlo Collodi', 'Pinocchio', 2],
    ],
  },
  {
    entre: ['paris', 'disney-classiques'],
    paires: [
      ['Gargouille', 'Laverne', 2],
      ['Notre-Dame', 'Quasimodo', 1],
      ['Tour Eiffel', 'Les Aristochats', 2],
      ['Cour des Miracles', 'Clopin', 3],
    ],
  },
  {
    entre: ['monuments-du-monde', 'disney-classiques'],
    paires: [
      ['Neuschwanstein', 'Château de Cendrillon', 2],
      ['Big Ben (Londres)', 'Big Ben (Disney)', 2],
      ['Taj Mahal', 'Palais d’Agrabah', 2],
      ['Mont-Saint-Michel', 'Château de Raiponce', 3],
      ['Grande Muraille', 'Mulan', 1],
    ],
  },
  {
    entre: ['chine', 'disney-classiques'],
    paires: [
      ['Hua Mulan', 'Mulan', 1],
      ['Dragon chinois', 'Mushu', 1],
      ['Grillon porte-bonheur', 'Cri-Kee', 3],
    ],
  },
  {
    entre: ['inde', 'disney-classiques'],
    paires: [
      ['Tigre du Bengale', 'Shere Khan', 1],
      ['Éléphant d’Asie', 'Colonel Hathi', 2],
      ['Cobra royal', 'Kaa', 2],
      ['Jungle', 'Mowgli', 1],
    ],
  },
  {
    entre: ['afrique', 'disney-classiques'],
    paires: [
      ['Kilimandjaro', 'Rocher des Lions', 2],
      ['Swahili', 'Hakuna Matata', 2],
      ['Kenya', 'Terre des Lions', 2],
      ['Savane', 'Simba', 1],
    ],
  },
  {
    entre: ['grandes-explorations', 'disney-classiques'],
    paires: [
      ['John Smith (réel)', 'John Smith (Disney)', 2],
      ['Conquistador', 'Gouverneur Ratcliffe', 2],
      ['Nouveau Monde', 'Pocahontas', 1],
    ],
  },
  {
    entre: ['emotions', 'disney-classiques'],
    paires: [
      ['Joie', 'Joyeux', 1],
      ['Colère', 'Grincheux', 1],
      ['Timidité', 'Timide', 1],
      ['Fatigue', 'Dormeur', 1],
      ['Naïveté', 'Simplet', 2],
    ],
  },
  {
    entre: ['pirates', 'disney-classiques'],
    paires: [
      ['Crochet de pirate', 'Capitaine Crochet', 1],
      ['Second du capitaine', 'Monsieur Mouche', 2],
      ['Île au trésor', 'Pays imaginaire', 2],
    ],
  },
  {
    entre: ['arbres-forets', 'disney-classiques'],
    paires: [
      ['Saule', 'Grand-mère Feuillage', 1],
      ['Forêt enchantée', 'Blanche-Neige', 2],
      ['Forêt de Sherwood', 'Robin des Bois', 1],
    ],
  },
  {
    entre: ['fleurs-plantes', 'disney-classiques'],
    paires: [
      ['Rose', 'Rose enchantée', 1],
      ['Fleur dorée', 'Raiponce', 2],
    ],
  },
  {
    entre: ['cuisine-italienne', 'disney-classiques'],
    paires: [['Spaghettis boulettes', 'Lady et Clochard', 1]],
  },
  {
    entre: ['disney-classiques', 'avatar-cameron'],
    paires: [
      ['Pocahontas', 'Neytiri', 1],
      ['Gouverneur Ratcliffe', 'Colonel Quaritch', 2],
      ['Grand-mère Feuillage', 'Arbre des Âmes', 2],
    ],
  },
  // ——— Pixar, DreamWorks et autres animations ———
  {
    entre: ['emotions', 'pixar'],
    paires: [
      ['Joie (émotion)', 'Joie (Vice-Versa)', 1],
      ['Tristesse (émotion)', 'Tristesse (Vice-Versa)', 1],
      ['Colère (émotion)', 'Colère (Vice-Versa)', 1],
      ['Peur (émotion)', 'Peur (Vice-Versa)', 1],
      ['Dégoût (émotion)', 'Dégoût (Vice-Versa)', 1],
      ['Anxiété (émotion)', 'Anxiété (Vice-Versa)', 2],
      ['Ennui (émotion)', 'Ennui (Vice-Versa)', 2],
      ['Jalousie', 'Envie (Vice-Versa)', 2],
      ['Honte', 'Embarras (Vice-Versa)', 2],
    ],
  },
  {
    entre: ['marins', 'pixar'],
    paires: [
      ['Poisson-clown', 'Nemo', 1],
      ['Poisson chirurgien', 'Dory', 1],
      ['Requin', 'Bruce', 2],
      ['Tortue de mer', 'Crush', 1],
      ['Poulpe', 'Hank', 2],
      ['Pélican', 'Nigel', 3],
    ],
  },
  {
    entre: ['insectes', 'pixar'],
    paires: [
      ['Fourmi', 'Tilt', 1],
      ['Chenille', 'Heimlich', 2],
      ['Sauterelle', 'Le Borgne', 2],
      ['Coccinelle', 'Francis', 3],
      ['Phasme', 'Slim', 3],
    ],
  },
  {
    entre: ['animaux', 'pixar'],
    paires: [
      ['Rat', 'Rémy', 1],
      ['Autruche', 'Kevin', 2],
      ['Panda roux', 'Mei Lee', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'pixar'],
    paires: [
      ['Golden retriever', 'Dug', 2],
      ['Teckel', 'Zigzag', 1],
      ['Doberman', 'Alpha', 3],
      ['Xoloitzcuintle', 'Dante', 2],
    ],
  },
  {
    entre: ['transports', 'pixar'],
    paires: [
      ['Voiture de course', 'Flash McQueen', 1],
      ['Dépanneuse', 'Martin', 1],
      ['Montgolfière', 'Maison de Carl', 2],
      ['Chariot élévateur', 'Guido', 2],
      ['Camion', 'Mack', 2],
      ['Fusée', 'Buzz l’Éclair', 2],
    ],
  },
  {
    entre: ['voitures', 'pixar'],
    paires: [
      ['Porsche 911', 'Sally', 2],
      ['Fiat 500', 'Luigi', 2],
      ['Hudson Hornet', 'Doc Hudson', 2],
      ['Combi Volkswagen', 'Fillmore', 2],
      ['Jeep', 'Sergent', 3],
    ],
  },
  {
    entre: ['metiers', 'pixar'],
    paires: [
      ['Cuisinier', 'Rémy', 1],
      ['Styliste', 'Edna Mode', 2],
      ['Critique gastronomique', 'Anton Ego', 2],
      ['Explorateur', 'Charles Muntz', 2],
      ['Pianiste de jazz', 'Joe Gardner', 2],
    ],
  },
  {
    entre: ['jouets', 'pixar'],
    paires: [
      ['Tirelire', 'Bayonne', 1],
      ['Ours en peluche', 'Lotso', 1],
      ['Figurine de dinosaure', 'Rex', 1],
      ['Poupée', 'Gabby Gabby', 2],
      ['Soldats en plastique', 'Sergent', 2],
      ['Barbie', 'Bergère', 2],
      ['Cascadeur à moto', 'Duke Caboom', 2],
    ],
  },
  {
    entre: ['conquete-spatiale', 'pixar'],
    paires: [
      ['Buzz Aldrin', 'Buzz l’Éclair', 1],
      ['Rover martien', 'WALL-E', 2],
      ['Station spatiale', 'Axiom', 3],
      ['Sonde spatiale', 'EVE', 2],
    ],
  },
  {
    entre: ['cuisine', 'pixar'],
    paires: [
      ['Ratatouille (plat)', 'Ratatouille (film)', 1],
      ['Soupe', 'Linguini', 2],
      ['Omelette', 'Rémy', 2],
    ],
  },
  {
    entre: ['cuisine-italienne', 'pixar'],
    paires: [
      ['Pizza', 'Pizza Planet', 1],
      ['Pâtes au pesto', 'Luca', 3],
    ],
  },
  {
    entre: ['mythologie', 'pixar'],
    paires: [
      ['Cyclope', 'Bob', 1],
      ['Méduse', 'Celia', 2],
      ['Yéti', 'Sulli', 2],
      ['Triton', 'Luca', 2],
      ['Esprit du feu', 'Ember', 2],
      ['Royaume des morts', 'Coco', 2],
    ],
  },
  {
    entre: ['amerique-latine', 'pixar'],
    paires: [
      ['Fête des morts', 'Coco', 1],
      ['Mariachi', 'Miguel', 1],
      ['Alebrije', 'Pepita', 3],
      ['Salto Ángel', 'Chutes du Paradis', 3],
    ],
  },
  {
    entre: ['italie-espagne', 'pixar'],
    paires: [
      ['Cinque Terre', 'Portorosso', 2],
      ['Vespa', 'Alberto', 3],
    ],
  },
  {
    entre: ['far-west', 'pixar'],
    paires: [
      ['Cow-girl', 'Jessie', 1],
      ['Cheval', 'Pile-Poil', 2],
      ['Chercheur d’or', 'Papy Pépite', 2],
      ['Shérif', 'Woody', 1],
    ],
  },
  {
    entre: ['instruments', 'pixar'],
    paires: [
      ['Guitare', 'Miguel', 2],
      ['Piano', 'Joe Gardner', 2],
      ['Ukulélé', 'Lava', 3],
    ],
  },
  {
    entre: ['dinosaures', 'pixar'],
    paires: [
      ['Tyrannosaure', 'Rex', 1],
      ['Tricératops', 'Trixie', 2],
      ['Apatosaure', 'Arlo', 2],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'pixar'],
    paires: [
      ['La Cigale et la Fourmi', '1001 pattes', 2],
      ['Le Rat des villes', 'Rémy', 3],
    ],
  },
  {
    entre: ['ecologie-energies', 'pixar'],
    paires: [
      ['Recyclage', 'WALL-E', 1],
      ['Éléments', 'Élémentaire', 2],
      ['Énergie', 'Monstres et Cie', 2],
    ],
  },
  {
    entre: ['contes', 'shrek-dreamworks'],
    paires: [
      ['Le Chat botté', 'Chat Potté', 1],
      ['Bonhomme pain d’épice', 'Ti-Biscuit', 1],
      ['Ogre', 'Shrek', 1],
      ['Fée marraine (conte)', 'Fée marraine (Shrek)', 2],
      ['Princesse', 'Fiona', 1],
      ['Petit Chaperon rouge', 'Grand Méchant Loup', 1],
      ['Dragon', 'Dragonne', 2],
      ['Rumpelstiltskin', 'Tracassin', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'shrek-dreamworks'],
    paires: [
      ['Fafnir', 'Krokmou', 2],
      ['Odin', 'Stoïck', 2],
      ['Valkyrie', 'Astrid', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'shrek-dreamworks'],
    paires: [
      ['Ramsès II', 'Ramsès', 1],
      ['Moïse', 'Le Prince d’Égypte', 1],
      ['Pharaon', 'Séthi', 2],
    ],
  },
  {
    entre: ['animaux', 'shrek-dreamworks'],
    paires: [
      ['Âne (animal)', 'Âne (Shrek)', 1],
      ['Chat roux', 'Chat Potté', 1],
      ['Loup', 'M. Loup', 2],
      ['Cheval sauvage', 'Spirit', 1],
    ],
  },
  {
    entre: ['animaux', 'kung-fu-panda'],
    paires: [
      ['Panda', 'Po', 1],
      ['Tortue', 'Maître Oogway', 1],
      ['Panda roux', 'Maître Shifu', 1],
      ['Léopard des neiges', 'Tai Lung', 2],
      ['Paon', 'Seigneur Shen', 2],
      ['Tigre', 'Tigresse', 1],
      ['Singe (animal)', 'Singe (Kung Fu Panda)', 2],
      ['Vipère (animal)', 'Vipère (Kung Fu Panda)', 2],
      ['Oie', 'M. Ping', 2],
    ],
  },
  {
    entre: ['kung-fu-panda', 'star-wars'],
    paires: [
      ['Maître Oogway', 'Yoda', 1],
      ['Maître Shifu', 'Obi-Wan Kenobi', 2],
      ['Tai Lung', 'Anakin Skywalker', 2],
      ['Po', 'Luke Skywalker', 2],
      ['Les Cinq Cyclones', 'Conseil Jedi', 3],
    ],
  },
  {
    entre: ['animaux', 'madagascar'],
    paires: [
      ['Lion', 'Alex', 1],
      ['Zèbre', 'Marty', 1],
      ['Girafe', 'Melman', 1],
      ['Hippopotame', 'Gloria', 1],
      ['Lémurien', 'Roi Julian', 1],
      ['Manchot', 'Skipper', 1],
      ['Chimpanzé', 'Mason', 3],
    ],
  },
  {
    entre: ['afrique', 'madagascar'],
    paires: [
      ['Madagascar (île)', 'Madagascar (film)', 1],
      ['Kenya', 'Madagascar 2', 2],
    ],
  },
  {
    entre: ['prehistoire', 'age-de-glace'],
    paires: [
      ['Mammouth', 'Manny', 1],
      ['Tigre à dents de sabre', 'Diego', 1],
      ['Paresseux géant', 'Sid', 1],
      ['Glaciation', 'Ère de glace', 2],
      ['Homme de Cro-Magnon', 'Roshan', 3],
    ],
  },
  {
    entre: ['dinosaures', 'age-de-glace'],
    paires: [
      ['Baryonyx', 'Rudy', 3],
      ['Œuf de dinosaure', 'Sid', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'moi-moche-et-mechant'],
    paires: [['Banane', 'Minion', 1]],
  },
  {
    entre: ['espace', 'moi-moche-et-mechant'],
    paires: [
      ['Lune', 'Gru', 1],
    ],
  },
  {
    entre: ['animaux', 'looney-tunes'],
    paires: [
      ['Lapin', 'Bugs Bunny', 1],
      ['Canard', 'Daffy Duck', 1],
      ['Coyote', 'Vil Coyote', 1],
      ['Moufette', 'Pépé le Putois', 1],
      ['Cochon', 'Porky Pig', 1],
      ['Souris', 'Speedy Gonzales', 1],
      ['Chat', 'Grosminet', 1],
      ['Canari', 'Titi', 1],
      ['Diable de Tasmanie', 'Taz', 1],
      ['Coq', 'Charlie le Coq', 2],
      ['Géocoucou', 'Bip Bip', 2],
    ],
  },
  {
    entre: ['basket-nba', 'looney-tunes'],
    paires: [
      ['Michael Jordan', 'Bugs Bunny', 2],
      ['Chicago Bulls', 'Tune Squad', 2],
      ['LeBron James', 'Space Jam', 2],
    ],
  },
  {
    entre: ['opera', 'looney-tunes'],
    paires: [
      ['Le Barbier de Séville', 'Bugs Bunny', 2],
      ['Wagner', 'Elmer Fudd', 3],
    ],
  },
  {
    entre: ['marins', 'bob-l-eponge'],
    paires: [
      ['Éponge', 'Bob l’éponge', 1],
      ['Étoile de mer', 'Patrick', 1],
      ['Crabe', 'M. Krabs', 1],
      ['Poulpe', 'Carlo', 1],
      ['Plancton', 'Plankton', 2],
      ['Baleine', 'Pearl', 2],
      ['Escargot de mer', 'Gary', 2],
      ['Poisson-globe', 'Mme Puff', 2],
    ],
  },
  {
    entre: ['fast-food', 'bob-l-eponge'],
    paires: [
      ['Hamburger', 'Pâté de crabe', 1],
      ['McDonald’s', 'Crabe Croustillant', 1],
      ['Équipier', 'Bob l’éponge', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'scooby-doo'],
    paires: [
      ['Dogue allemand', 'Scooby-Doo', 1],
      ['Chiot', 'Scrappy-Doo', 2],
    ],
  },
  {
    entre: ['voitures', 'scooby-doo'],
    paires: [['Combi Volkswagen', 'Mystery Machine', 1]],
  },
  {
    entre: ['insectes', 'miraculous'],
    paires: [
      ['Coccinelle', 'Ladybug', 1],
      ['Abeille', 'Queen Bee', 1],
      ['Papillon de nuit', 'Papillon (Miraculous)', 2],
    ],
  },
  {
    entre: ['animaux', 'miraculous'],
    paires: [
      ['Chat noir (animal)', 'Chat Noir (Miraculous)', 1],
      ['Renard', 'Rena Rouge', 1],
      ['Tortue', 'Carapace', 1],
      ['Serpent', 'Viperion', 2],
      ['Paon', 'Mayura', 3],
    ],
  },
  {
    entre: ['animaux', 'avatar-dernier-maitre-de-l-air'],
    paires: [
      ['Bison', 'Appa', 1],
      ['Lémurien', 'Momo', 1],
      ['Blaireau', 'Toph', 3],
    ],
  },
  {
    entre: ['arts-martiaux', 'avatar-dernier-maitre-de-l-air'],
    paires: [
      ['Tai-chi', 'Maîtrise de l’eau', 2],
      ['Kung-fu', 'Maîtrise du feu', 2],
      ['Hung Gar', 'Maîtrise de la terre', 3],
    ],
  },
  {
    entre: ['ferme', 'pate-a-modeler'],
    paires: [
      ['Mouton', 'Shaun', 1],
      ['Poule', 'Ginger', 1],
      ['Coq', 'Rocky', 2],
      ['Chien de berger', 'Bitzer', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'pate-a-modeler'],
    paires: [['Beagle', 'Gromit', 2]],
  },
  {
    entre: ['fromages-du-monde', 'pate-a-modeler'],
    paires: [['Wensleydale', 'Wallace', 2]],
  },
  {
    entre: ['dinosaures', 'power-rangers'],
    paires: [
      ['Tyrannosaure', 'Tyrannozord', 1],
      ['Tricératops', 'Tricératozord', 2],
      ['Ptérodactyle', 'Ptérozord', 2],
    ],
  },
  // ——— Super-héros ———
  {
    entre: ['mythologie-nordique', 'marvel'],
    paires: [
      ['Thor (mythologie)', 'Thor (Marvel)', 1],
      ['Loki (mythologie)', 'Loki (Marvel)', 1],
      ['Odin (mythologie)', 'Odin (Marvel)', 2],
      ['Hel', 'Hela', 2],
      ['Mjöllnir', 'Stormbreaker', 2],
      ['Heimdall (mythologie)', 'Heimdall (Marvel)', 2],
      ['Surt', 'Surtur', 3],
      ['Ragnarök', 'Snap de Thanos', 2],
      ['Yggdrasil', 'Groot', 3],
    ],
  },
  {
    entre: ['animaux', 'marvel'],
    paires: [
      ['Panthère noire', 'Black Panther', 1],
      ['Fourmi', 'Ant-Man', 1],
      ['Guêpe (insecte)', 'La Guêpe (Marvel)', 1],
      ['Raton laveur', 'Rocket', 1],
      ['Faucon', 'Falcon', 1],
      ['Chat', 'Goose', 3],
      ['Écureuil', 'Squirrel Girl', 3],
    ],
  },
  {
    entre: ['elements-chimiques', 'marvel'],
    paires: [
      ['Fer', 'Iron Man', 1],
      ['Argent', 'Surfer d’Argent', 1],
      ['Titane', 'Vibranium', 2],
      ['Mercure', 'Vif-Argent', 2],
      ['Palladium', 'Réacteur Arc', 3],
    ],
  },
  {
    entre: ['sciences', 'marvel'],
    paires: [
      ['Rayons gamma', 'Hulk', 1],
      ['Physique quantique', 'Royaume quantique', 2],
      ['Atome', 'Ant-Man', 2],
      ['Expérience ratée', 'Bruce Banner', 2],
    ],
  },
  {
    entre: ['robots-machines', 'marvel'],
    paires: [
      ['Exosquelette', 'Iron Man', 1],
      ['Assistant vocal', 'Jarvis', 1],
      ['Androïde', 'Vision', 2],
      ['IA rebelle', 'Ultron', 2],
    ],
  },
  {
    entre: ['pierres-mineraux', 'marvel'],
    paires: [
      ['Rubis', 'Pierre de réalité', 2],
      ['Saphir', 'Tesseract', 2],
      ['Émeraude', 'Pierre du temps', 2],
      ['Améthyste', 'Pierre du pouvoir', 3],
      ['Topaze', 'Pierre de l’âme', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'marvel'],
    paires: [
      ['Khonsou', 'Moon Knight', 3],
    ],
  },
  {
    entre: ['marvel', 'dc-comics'],
    paires: [
      ['Iron Man', 'Batman', 1],
      ['Vif-Argent', 'Flash', 1],
      ['Thanos', 'Darkseid', 2],
      ['Hawkeye', 'Green Arrow', 1],
      ['Avengers', 'Justice League', 1],
      ['Namor', 'Aquaman', 2],
      ['Deadpool', 'Deathstroke', 2],
      ['Docteur Strange', 'Docteur Fate', 3],
      ['Captain America', 'Superman', 2],
      ['Black Widow', 'Catwoman', 2],
    ],
  },
  {
    entre: ['animaux', 'dc-comics'],
    paires: [
      ['Chauve-souris', 'Batman', 1],
      ['Chat', 'Catwoman', 1],
      ['Manchot royal', 'Le Pingouin', 1],
      ['Rouge-gorge', 'Robin', 1],
      ['Guépard', 'Cheetah', 2],
      ['Faucon pèlerin', 'Hawkman', 2],
      ['Corbeau', 'Raven', 2],
      ['Poisson', 'Aquaman', 1],
    ],
  },
  {
    entre: ['dieux-grecs', 'dc-comics'],
    paires: [
      ['Amazone', 'Wonder Woman', 1],
      ['Arès (mythe)', 'Arès (DC)', 2],
      ['Poséidon', 'Aquaman', 1],
      ['Hermès', 'Flash', 2],
      ['Circé (mythe)', 'Circé (DC)', 3],
      ['Zeus', 'Superman', 2],
    ],
  },
  {
    entre: ['elements-chimiques', 'dc-comics'],
    paires: [
      ['Krypton (gaz)', 'Krypton (planète)', 1],
      ['Plomb', 'Superman', 3],
    ],
  },
  {
    entre: ['etats-unis', 'dc-comics'],
    paires: [
      ['New York', 'Gotham City', 1],
      ['Kansas', 'Smallville', 2],
    ],
  },
  {
    entre: ['athletisme', 'dc-comics'],
    paires: [['Usain Bolt', 'Flash', 1]],
  },
  {
    entre: ['natation', 'dc-comics'],
    paires: [
      ['Michael Phelps', 'Aquaman', 1],
      ['Plongée', 'Atlantide', 2],
    ],
  },
  {
    entre: ['animaux', 'spider-man'],
    paires: [
      ['Araignée', 'Spider-Man', 1],
      ['Rhinocéros', 'Rhino', 1],
      ['Lézard (animal)', 'Le Lézard (Spider-Man)', 2],
      ['Scorpion (animal)', 'Scorpion (Spider-Man)', 2],
      ['Vautour (animal)', 'Vautour (Spider-Man)', 2],
      ['Pieuvre', 'Docteur Octopus', 1],
    ],
  },
  {
    entre: ['metiers', 'spider-man'],
    paires: [
      ['Photographe', 'Peter Parker', 1],
      ['Rédacteur en chef', 'J. Jonah Jameson', 2],
      ['Savant fou', 'Bouffon vert', 2],
    ],
  },
  {
    entre: ['animaux', 'x-men'],
    paires: [
      ['Glouton', 'Wolverine', 2],
      ['Crapaud (animal)', 'Crapaud (X-Men)', 2],
      ['Ours', 'Le Fauve', 2],
    ],
  },
  {
    entre: ['meteo', 'x-men'],
    paires: [
      ['Tornade (météo)', 'Tornade (X-Men)', 1],
      ['Gel', 'Iceberg', 2],
      ['Éclair', 'Tornade', 2],
    ],
  },
  {
    entre: ['mythologie', 'x-men'],
    paires: [
      ['Phénix (mythe)', 'Phénix (X-Men)', 1],
      ['Diable', 'Diablo', 2],
      ['Banshee (légende)', 'Banshee (X-Men)', 3],
      ['Ange', 'Archangel', 2],
    ],
  },
  {
    entre: ['sciences', 'x-men'],
    paires: [
      ['Mutation', 'Mutant', 1],
      ['Magnétisme', 'Magneto', 1],
      ['Télépathie', 'Professeur X', 2],
    ],
  },
  // ——— Sagas ———
  {
    entre: ['espace', 'star-wars'],
    paires: [
      ['Station spatiale', 'Étoile de la Mort', 1],
      ['Fusée', 'Faucon Millenium', 1],
      ['Lune', 'Endor', 2],
      ['Navette spatiale', 'X-Wing', 2],
      ['Extraterrestre', 'Jawa', 2],
      ['Satellite', 'Droïde sonde', 3],
      ['Planète désertique', 'Tatooine', 1],
    ],
  },
  {
    entre: ['japon-feodal', 'star-wars'],
    paires: [
      ['Samouraï', 'Jedi', 1],
      ['Katana', 'Sabre laser', 1],
      ['Kabuto', 'Dark Vador', 3],
      ['Rōnin', 'Mandalorien', 2],
      ['Daimyo', 'Jabba', 3],
    ],
  },
  {
    entre: ['animaux', 'star-wars'],
    paires: [
      ['Ours', 'Ewok', 1],
      ['Limace', 'Jabba', 1],
      ['Chien', 'Chewbacca', 2],
      ['Éléphant', 'Bantha', 3],
      ['Macareux', 'Porg', 2],
      ['Calamar', 'Amiral Ackbar', 2],
    ],
  },
  {
    entre: ['metiers', 'star-wars'],
    paires: [
      ['Chasseur de primes', 'Boba Fett', 1],
      ['Contrebandier', 'Han Solo', 1],
      ['Interprète', 'C-3PO', 1],
      ['Ferrailleur', 'Rey', 2],
      ['Fermier', 'Luke Skywalker', 2],
      ['Pilote de chasse', 'Poe Dameron', 2],
    ],
  },
  {
    entre: ['robots-machines', 'star-wars'],
    paires: [
      ['Robot aspirateur', 'BB-8', 1],
      ['Robot humanoïde', 'C-3PO', 1],
      ['Drone', 'R2-D2', 2],
    ],
  },
  {
    entre: ['pays-villes', 'star-wars'],
    paires: [
      ['Tataouine', 'Tatooine', 1],
      ['Norvège', 'Hoth', 2],
      ['Lac de Côme', 'Naboo', 3],
      ['Skellig Michael', 'Ahch-To', 3],
      ['Tikal', 'Yavin 4', 3],
    ],
  },
  {
    entre: ['volcans-geologie', 'star-wars'],
    paires: [['Volcan en éruption', 'Mustafar', 1]],
  },
  {
    entre: ['star-wars', 'dune'],
    paires: [
      ['Tatooine', 'Arrakis', 1],
      ['Sarlacc', 'Ver des sables', 2],
      ['Jedi', 'Bene Gesserit', 2],
      ['Luke Skywalker', 'Paul Atréides', 1],
      ['Palpatine', 'Shaddam IV', 3],
    ],
  },
  {
    entre: ['animaux', 'dune'],
    paires: [
      ['Ver de terre', 'Shai-Hulud', 2],
      ['Gerboise', 'Muad’Dib', 3],
    ],
  },
  {
    entre: ['montagnes-deserts', 'dune'],
    paires: [
      ['Sahara', 'Arrakis', 1],
      ['Oasis', 'Sietch', 2],
      ['Touareg', 'Fremen', 2],
    ],
  },
  {
    entre: ['epices-aromates', 'dune'],
    paires: [
      ['Cannelle', 'Épice de Dune', 2],
      ['Safran', 'Mélange', 2],
    ],
  },
  {
    entre: ['harry-potter', 'star-wars'],
    paires: [
      ['Voldemort', 'Dark Vador', 1],
      ['Baguette magique', 'Sabre laser', 1],
      ['Poudlard', 'Temple Jedi', 2],
      ['Mangemort', 'Stormtrooper', 2],
      ['Quidditch', 'Course de modules', 2],
    ],
  },
  {
    entre: ['star-wars', 'seigneur-des-anneaux'],
    paires: [
      ['Obi-Wan Kenobi', 'Gandalf', 1],
      ['Dark Vador', 'Sauron', 1],
      ['Palpatine', 'Saroumane', 2],
      ['Han Solo', 'Aragorn', 2],
      ['R2-D2 et C-3PO', 'Merry et Pippin', 3],
      ['Étoile de la Mort', 'Barad-dûr', 3],
    ],
  },
  {
    entre: ['harry-potter', 'seigneur-des-anneaux'],
    paires: [
      ['Dumbledore', 'Gandalf', 1],
      ['Voldemort', 'Sauron', 1],
      ['Horcruxe', 'Anneau unique', 2],
      ['Ron', 'Sam', 2],
      ['Dobby', 'Gollum', 2],
      ['Détraqueur', 'Nazgûl', 2],
      ['Aragog', 'Arachne', 1],
    ],
  },
  {
    entre: ['harry-potter', 'twilight'],
    paires: [
      ['Cedric Diggory', 'Edward Cullen', 2],
      ['Remus Lupin', 'Jacob Black', 2],
    ],
  },
  {
    entre: ['animaux', 'harry-potter'],
    paires: [
      ['Rat', 'Croûtard', 1],
      ['Chat', 'Pattenrond', 2],
      ['Crapaud', 'Trevor', 2],
      ['Serpent', 'Nagini', 1],
      ['Araignée', 'Aragog', 1],
      ['Cerf', 'Cornedrue', 3],
      ['Chien noir', 'Patmol', 2],
      ['Loup', 'Remus Lupin', 2],
    ],
  },
  {
    entre: ['oiseaux', 'harry-potter'],
    paires: [
      ['Chouette', 'Hedwige', 1],
      ['Hibou', 'Errol', 2],
      ['Aigle', 'Serdaigle', 2],
    ],
  },
  {
    entre: ['mythologie', 'harry-potter'],
    paires: [
      ['Phénix', 'Fumseck', 1],
      ['Cerbère', 'Touffu', 1],
      ['Centaure', 'Firenze', 2],
      ['Hippogriffe', 'Buck', 1],
      ['Basilic', 'Chambre des secrets', 2],
      ['Sphinx', 'Labyrinthe de la Coupe', 3],
    ],
  },
  {
    entre: ['objets', 'harry-potter'],
    paires: [
      ['Balai', 'Nimbus 2000', 1],
      ['Cape', 'Cape d’invisibilité', 1],
      ['Chapeau', 'Choixpeau', 1],
      ['Carte', 'Carte du Maraudeur', 1],
      ['Miroir', 'Miroir du Riséd', 2],
      ['Journal intime', 'Journal de Jedusor', 2],
      ['Sablier', 'Retourneur de temps', 2],
      ['Lunettes rondes', 'Harry Potter', 1],
    ],
  },
  {
    entre: ['transports', 'harry-potter'],
    paires: [
      ['Train à vapeur', 'Poudlard Express', 1],
      ['Bus à impériale', 'Magicobus', 2],
      ['Voiture', 'Ford Anglia', 2],
      ['Side-car', 'Hagrid', 3],
    ],
  },
  {
    entre: ['desserts', 'harry-potter'],
    paires: [
      ['Bonbon', 'Dragée surprise', 1],
      ['Chocolat', 'Chocogrenouille', 1],
      ['Gâteau d’anniversaire', 'Hagrid', 2],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'harry-potter'],
    paires: [
      ['Merlin', 'Dumbledore', 1],
      ['Alchimiste', 'Nicolas Flamel', 2],
      ['Boule de cristal', 'Sibylle Trelawney', 2],
      ['Sorcière', 'Hermione', 1],
      ['Potion', 'Polynectar', 2],
      ['Mandragore (légende)', 'Mandragore (Poudlard)', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'harry-potter'],
    paires: [
      ['Fantôme', 'Nick Quasi-Sans-Tête', 1],
      ['Troll', 'Troll des montagnes', 2],
      ['Spectre', 'Détraqueur', 1],
      ['Géant', 'Hagrid', 2],
      ['Gobelin', 'Gripsec', 2],
      ['Loup-garou', 'Fenrir Greyback', 3],
    ],
  },
  {
    entre: ['ecole-bureau', 'harry-potter'],
    paires: [
      ['Cantine', 'Grande Salle', 1],
      ['Internat', 'Poudlard', 1],
      ['Surveillant', 'Rusard', 2],
      ['Brevet', 'BUSE', 3],
      ['Baccalauréat', 'ASPIC', 3],
      ['Délégué de classe', 'Préfet', 2],
      ['Directeur d’école', 'Dumbledore', 1],
    ],
  },
  {
    entre: ['royaume-uni', 'harry-potter'],
    paires: [
      ['King’s Cross', 'Voie 9¾', 1],
      ['Écosse', 'Poudlard', 2],
      ['Banque d’Angleterre', 'Gringotts', 2],
      ['Westminster', 'Ministère de la Magie', 2],
      ['Oxford', 'Grande Salle', 3],
    ],
  },
  {
    entre: ['langues-ecritures', 'harry-potter'],
    paires: [['Latin', 'Formules magiques', 1]],
  },
  {
    entre: ['mythologie-nordique', 'seigneur-des-anneaux'],
    paires: [
      ['Sleipnir', 'Gripoil', 2],
      ['Andvari', 'Gollum', 3],
      ['Gungnir', 'Glamdring', 3],
      ['Draupnir', 'Anneau unique', 3],
      ['Nains (mythologie)', 'Nains (Tolkien)', 2],
      ['Elfes (mythologie)', 'Elfes (Tolkien)', 2],
      ['Yggdrasil', 'Arbre blanc', 3],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'seigneur-des-anneaux'],
    paires: [
      ['Magicien', 'Gandalf', 1],
      ['Anneau magique', 'Anneau unique', 1],
      ['Boule de cristal', 'Palantír', 2],
      ['Sorcier maléfique', 'Saroumane', 2],
    ],
  },
  {
    entre: ['animaux', 'seigneur-des-anneaux'],
    paires: [
      ['Araignée géante', 'Arachne', 1],
      ['Éléphant', 'Oliphant', 1],
      ['Loup', 'Warg', 1],
      ['Aigle', 'Gwaihir', 3],
      ['Cheval blanc', 'Gripoil', 2],
    ],
  },
  {
    entre: ['montagne', 'seigneur-des-anneaux'],
    paires: [
      ['Volcan', 'Montagne du Destin', 1],
      ['Mine', 'Moria', 2],
      ['Sommet enneigé', 'Caradhras', 3],
    ],
  },
  {
    entre: ['arbres-forets', 'seigneur-des-anneaux'],
    paires: [
      ['Chêne', 'Sylvebarbe', 2],
      ['Saule pleureur', 'Vieil Homme Saule', 2],
      ['Forêt primaire', 'Fangorn', 2],
    ],
  },
  {
    entre: ['langues-ecritures', 'seigneur-des-anneaux'],
    paires: [
      ['Gallois', 'Sindarin', 3],
      ['Finnois', 'Quenya', 3],
      ['Runes', 'Tengwar', 3],
    ],
  },
  {
    entre: ['pierres-mineraux', 'seigneur-des-anneaux'],
    paires: [
      ['Platine', 'Mithril', 2],
      ['Diamant', 'Arkenstone', 3],
      ['Or', 'Anneau unique', 1],
    ],
  },
  {
    entre: ['royaume-uni', 'game-of-thrones'],
    paires: [
      ['York', 'Stark', 2],
      ['Lancaster', 'Lannister', 2],
      ['Mur d’Hadrien', 'Le Mur', 1],
      ['Guerre des Deux-Roses', 'Guerre des Cinq Rois', 3],
      ['Écosse', 'Le Nord', 2],
    ],
  },
  {
    entre: ['pays-villes', 'game-of-thrones'],
    paires: [
      ['Dubrovnik', 'Port-Réal', 2],
      ['Islande', 'Au-delà du Mur', 2],
      ['Séville', 'Dorne', 3],
      ['Essaouira', 'Astapor', 3],
    ],
  },
  {
    entre: ['mythologie', 'game-of-thrones'],
    paires: [
      ['Dragon', 'Drogon', 1],
      ['Géant', 'Wun Wun', 3],
      ['Mort-vivant', 'Marcheur blanc', 2],
    ],
  },
  {
    entre: ['moyen-age', 'kaamelott'],
    paires: [
      ['Arthur (légende)', 'Arthur (Kaamelott)', 1],
      ['Lancelot (légende)', 'Lancelot (Kaamelott)', 1],
      ['Perceval (légende)', 'Perceval (Kaamelott)', 1],
      ['Merlin (légende)', 'Merlin (Kaamelott)', 1],
      ['Excalibur (légende)', 'Excalibur (Kaamelott)', 2],
      ['Graal (légende)', 'Graal (Kaamelott)', 2],
      ['Table ronde (légende)', 'Table ronde (Kaamelott)', 2],
    ],
  },
  // ——— Films, séries et BD : le reste ———
  {
    entre: ['dinosaures', 'jurassic-park'],
    paires: [
      ['Tyrannosaure', 'Rexy', 1],
      ['Vélociraptor', 'Blue', 2],
      ['Paléontologue', 'Alan Grant', 1],
      ['Ambre', 'Moustique dans l’ambre', 2],
      ['Spinosaure', 'Indominus rex', 2],
      ['Mosasaure', 'Bassin du lagon', 3],
    ],
  },
  {
    entre: ['sciences', 'jurassic-park'],
    paires: [
      ['ADN', 'Mr. ADN', 1],
      ['Clonage', 'Isla Nublar', 2],
      ['Théorie du chaos', 'Ian Malcolm', 2],
    ],
  },
  {
    entre: ['metiers', 'jurassic-park'],
    paires: [
      ['Mathématicien', 'Ian Malcolm', 2],
      ['Botaniste', 'Ellie Sattler', 2],
      ['Dresseur', 'Owen Grady', 2],
      ['Garde-chasse', 'Robert Muldoon', 3],
      ['Informaticien', 'Dennis Nedry', 3],
    ],
  },
  {
    entre: ['transports', 'retour-vers-le-futur'],
    paires: [
      ['Voiture', 'DeLorean', 1],
      ['Locomotive', 'Train du temps', 3],
    ],
  },
  {
    entre: ['sciences', 'retour-vers-le-futur'],
    paires: [
      ['Condensateur', 'Convecteur temporel', 2],
      ['Plutonium', 'Mr. Fusion', 3],
      ['Foudre', 'Tour de l’horloge', 2],
      ['Gigawatt', '1,21 gigowatt', 2],
    ],
  },
  {
    entre: ['grands-scientifiques', 'retour-vers-le-futur'],
    paires: [
      ['Albert Einstein', 'Einstein (chien de Doc)', 1],
      ['Nikola Tesla', 'Doc Brown', 2],
      ['Benjamin Franklin', 'Tour de l’horloge', 3],
    ],
  },
  {
    entre: ['doctor-who', 'retour-vers-le-futur'],
    paires: [
      ['Le Docteur', 'Doc Brown', 1],
      ['Tournevis sonique', 'Convecteur temporel', 2],
      ['Rose Tyler', 'Marty McFly', 3],
    ],
  },
  {
    entre: ['royaume-uni', 'doctor-who'],
    paires: [
      ['Cabine de police', 'TARDIS', 1],
      ['Stonehenge', 'Pandorica', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'indiana-jones'],
    paires: [
      ['Tanis (Égypte)', 'Tanis (Indiana Jones)', 3],
      ['Tombeau', 'Puits des âmes', 2],
      ['Cobra', 'Fosse aux serpents', 2],
    ],
  },
  {
    entre: ['ustensiles', 'indiana-jones'],
    paires: [['Fouet (cuisine)', 'Fouet (Indiana Jones)', 1]],
  },
  {
    entre: ['metiers', 'indiana-jones'],
    paires: [
      ['Archéologue', 'Indiana Jones', 1],
      ['Professeur d’université', 'Henry Jones senior', 2],
    ],
  },
  {
    entre: ['pirates', 'pirates-des-caraibes'],
    paires: [
      ['Barbe Noire (histoire)', 'Barbe Noire (film)', 2],
      ['Hollandais volant', 'Davy Jones', 2],
      ['Tortuga (histoire)', 'Tortuga (film)', 2],
      ['Capitaine pirate', 'Jack Sparrow', 1],
      ['Pavillon noir', 'Black Pearl', 2],
      ['Jambe de bois', 'Barbossa', 3],
      ['Coffre au trésor', 'Coffre de Davy Jones', 2],
    ],
  },
  {
    entre: ['mythologie', 'pirates-des-caraibes'],
    paires: [
      ['Kraken (légende)', 'Kraken (film)', 1],
      ['Calypso (mythe)', 'Calypso (film)', 2],
      ['Sirène', 'Syrena', 2],
    ],
  },
  {
    entre: ['metiers', 'asterix'],
    paires: [
      ['Barde', 'Assurancetourix', 1],
      ['Forgeron', 'Cétautomatix', 1],
      ['Poissonnier', 'Ordralfabétix', 1],
      ['Chef de village', 'Abraracourcix', 1],
      ['Livreur de menhirs', 'Obélix', 1],
      ['Druide', 'Panoramix', 1],
    ],
  },
  {
    entre: ['rome-antique', 'asterix'],
    paires: [
      ['Jules César (histoire)', 'César (Astérix)', 1],
      ['Centurion', 'Caius Bonus', 3],
      ['Camp romain', 'Babaorum', 2],
      ['Lutèce (histoire)', 'Lutèce (Astérix)', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'asterix'],
    paires: [
      ['Cléopâtre (histoire)', 'Cléopâtre (Astérix)', 1],
      ['Imhotep', 'Numérobis', 2],
      ['Sphinx', 'Nez d’Obélix', 3],
    ],
  },
  {
    entre: ['regions-de-france', 'asterix'],
    paires: [
      ['Bretagne', 'Village gaulois', 1],
      ['Corse', 'Astérix en Corse', 1],
      ['Auvergne', 'Le Bouclier arverne', 2],
      ['Normandie', 'Astérix et les Normands', 2],
    ],
  },
  {
    entre: ['pirates', 'asterix'],
    paires: [
      ['Barberousse', 'Barbe-Rouge', 2],
      ['Jambe de bois', 'Triple-Patte', 3],
      ['Vigie', 'Baba', 2],
    ],
  },
  {
    entre: ['cyclisme', 'asterix'],
    paires: [['Tour de France', 'Le Tour de Gaule', 2]],
  },
  {
    entre: ['asterix', 'tintin'],
    paires: [
      ['Panoramix', 'Professeur Tournesol', 1],
      ['Assurancetourix', 'Bianca Castafiore', 1],
      ['Obélix', 'Capitaine Haddock', 2],
    ],
  },
  {
    entre: ['metiers', 'tintin'],
    paires: [
      ['Journaliste', 'Tintin', 1],
      ['Capitaine de navire', 'Haddock', 1],
      ['Professeur', 'Tournesol', 1],
      ['Policier', 'Dupond et Dupont', 1],
      ['Chanteuse d’opéra', 'Castafiore', 1],
      ['Majordome', 'Nestor', 2],
      ['Assureur', 'Séraphin Lampion', 3],
    ],
  },
  {
    entre: ['pirates', 'tintin'],
    paires: [
      ['Calico Jack', 'Rackham le Rouge', 2],
      ['Coffre de pirate', 'Trésor de Rackham', 2],
      ['Galion', 'La Licorne', 2],
    ],
  },
  {
    entre: ['conquete-spatiale', 'tintin'],
    paires: [
      ['Neil Armstrong', 'Tintin', 2],
      ['Saturn V', 'Fusée à damier', 2],
      ['Apollo 11', 'Objectif Lune', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'tintin'],
    paires: [['Fox-terrier', 'Milou', 1]],
  },
  {
    entre: ['opera', 'tintin'],
    paires: [['Faust', 'Castafiore', 2]],
  },
  {
    entre: ['far-west', 'bd-franco-belge'],
    paires: [
      ['Dalton (hors-la-loi)', 'Dalton (Lucky Luke)', 1],
      ['Billy the Kid (réel)', 'Billy the Kid (BD)', 2],
      ['Calamity Jane (réelle)', 'Calamity Jane (BD)', 2],
      ['Jesse James (réel)', 'Jesse James (BD)', 3],
      ['Cow-boy', 'Lucky Luke', 1],
      ['Cheval', 'Jolly Jumper', 1],
    ],
  },
  {
    entre: ['races-de-chiens', 'bd-franco-belge'],
    paires: [
      ['Cocker', 'Bill', 2],
      ['Chien de garde', 'Rantanplan', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'bd-franco-belge'],
    paires: [['Achille', 'Achille Talon', 1]],
  },
  {
    entre: ['champignons', 'bd-franco-belge'],
    paires: [['Amanite tue-mouches', 'Maison de Schtroumpf', 2]],
  },
  {
    entre: ['emotions', 'bd-franco-belge'],
    paires: [
      ['Colère', 'Schtroumpf grognon', 1],
      ['Fierté', 'Schtroumpf coquet', 2],
      ['Maladresse', 'Gaston Lagaffe', 1],
    ],
  },
  {
    entre: ['metiers', 'simpson'],
    paires: [
      ['Clown', 'Krusty', 1],
      ['Policier', 'Chef Wiggum', 1],
      ['Épicier', 'Apu', 1],
      ['Directeur d’école', 'Principal Skinner', 2],
      ['Institutrice', 'Edna Krapabelle', 2],
      ['Chauffeur de bus', 'Otto', 2],
      ['Jardinier', 'Willie', 2],
      ['Médecin', 'Docteur Hibbert', 2],
      ['Pasteur', 'Révérend Lovejoy', 3],
    ],
  },
  {
    entre: ['instruments', 'simpson'],
    paires: [['Saxophone', 'Lisa Simpson', 1]],
  },
  {
    entre: ['fast-food', 'simpson'],
    paires: [
      ['Hamburger', 'Krusty Burger', 1],
      ['Donut', 'Homer Simpson', 1],
    ],
  },
  {
    entre: ['metiers', 'friends'],
    paires: [
      ['Paléontologue', 'Ross', 1],
      ['Cheffe cuisinière', 'Monica', 1],
      ['Acteur', 'Joey', 1],
      ['Masseuse', 'Phoebe', 1],
      ['Serveuse', 'Rachel', 2],
      ['Publicitaire', 'Chandler', 3],
    ],
  },
  {
    entre: ['cafe-the', 'friends'],
    paires: [
      ['Coffee shop', 'Central Perk', 1],
      ['Barista', 'Gunther', 1],
    ],
  },
  {
    entre: ['sciences', 'sitcoms-americaines'],
    paires: [
      ['Big Bang', 'The Big Bang Theory', 1],
      ['Physicien', 'Sheldon Cooper', 1],
      ['Ingénieur', 'Howard Wolowitz', 2],
    ],
  },
  {
    entre: ['philosophes', 'lost'],
    paires: [
      ['John Locke (philosophe)', 'John Locke (Lost)', 2],
      ['David Hume', 'Desmond Hume', 3],
      ['Jean-Jacques Rousseau', 'Danielle Rousseau', 3],
    ],
  },
  {
    entre: ['philosophes', 'matrix'],
    paires: [
      ['Mythe de la caverne', 'La Matrice', 2],
      ['Platon', 'Morpheus', 3],
      ['Descartes', 'Neo', 3],
    ],
  },
  {
    entre: ['informatique', 'matrix'],
    paires: [
      ['Hacker', 'Neo', 1],
      ['Virus', 'Agent Smith', 2],
      ['Bug', 'Déjà-vu', 3],
      ['Réalité virtuelle', 'La Matrice', 1],
      ['Code source', 'Pluie de code vert', 2],
      ['Antivirus', 'Sentinelles', 3],
    ],
  },
  {
    entre: ['classiques-etrangers', 'matrix'],
    paires: [
      ['Lapin blanc (Alice)', 'Lapin blanc (Matrix)', 2],
      ['Alice', 'Neo', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'twilight'],
    paires: [
      ['Vampire', 'Edward Cullen', 1],
      ['Loup-garou', 'Jacob Black', 1],
      ['Dracula', 'Aro', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'stranger-things'],
    paires: [
      ['Monstre', 'Démogorgon', 1],
      ['Démon', 'Vecna', 2],
      ['Maison hantée', 'Maison des Creel', 3],
    ],
  },
  {
    entre: ['series-medicales', 'detectives'],
    paires: [
      ['Dr House', 'Sherlock Holmes', 2],
      ['Dr Wilson', 'Dr Watson', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'detectives'],
    paires: [['Héraclès', 'Hercule Poirot', 1]],
  },
  {
    entre: ['royaume-uni', 'detectives'],
    paires: [
      ['Londres', 'Sherlock Holmes', 1],
      ['Scotland Yard', 'Inspecteur Lestrade', 2],
    ],
  },
  {
    entre: ['pays-villes', 'series-netflix'],
    paires: [
      ['Tokyo (ville)', 'Tokyo (Casa de Papel)', 1],
      ['Berlin (ville)', 'Berlin (Casa de Papel)', 1],
      ['Nairobi (ville)', 'Nairobi (Casa de Papel)', 2],
      ['Rio (ville)', 'Rio (Casa de Papel)', 2],
      ['Denver (ville)', 'Denver (Casa de Papel)', 2],
      ['Helsinki (ville)', 'Helsinki (Casa de Papel)', 3],
      ['Lisbonne (ville)', 'Lisbonne (Casa de Papel)', 3],
      ['Palerme (ville)', 'Palerme (Casa de Papel)', 3],
    ],
  },
  {
    entre: ['echecs', 'series-netflix'],
    paires: [
      ['Gambit dame', 'Le Jeu de la dame', 1],
      ['Magnus Carlsen', 'Beth Harmon', 2],
    ],
  },
  {
    entre: ['paris', 'series-netflix'],
    paires: [
      ['Le Louvre', 'Assane Diop', 2],
      ['Tour Eiffel', 'Emily in Paris', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'series-netflix'],
    paires: [
      ['Loup-garou', 'Enid', 2],
      ['Main coupée', 'La Chose', 2],
    ],
  },
  {
    entre: ['paris', 'films-cultes-francais'],
    paires: [
      ['Montmartre', 'Amélie Poulain', 1],
      ['Métro', 'Subway', 3],
    ],
  },
  {
    entre: ['villes-de-france', 'films-cultes-francais'],
    paires: [
      ['Marseille', 'Taxi', 1],
      ['Bergues', 'Antoine Bailleul', 2],
      ['Saint-Tropez', 'Ludovic Cruchot', 1],
      ['Nice', 'Brice de Nice', 1],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'films-cultes-francais'],
    paires: [['Louis VI le Gros', 'Godefroy', 2]],
  },
  {
    entre: ['films-d-espions', 'films-cultes-francais'],
    paires: [
      ['James Bond', 'OSS 117', 1],
      ['Ethan Hunt', 'Le Transporteur', 2],
    ],
  },
  {
    entre: ['voitures', 'films-cultes-francais'],
    paires: [
      ['Peugeot 406', 'Taxi', 1],
      ['2 CV', 'Le Corniaud', 2],
      ['Citroën DS', 'Fantômas', 2],
    ],
  },
  {
    entre: ['voitures', 'films-d-espions'],
    paires: [
      ['Aston Martin', 'James Bond', 1],
      ['Lotus Esprit', 'Sous-marin', 3],
    ],
  },
  {
    entre: ['sports-d-hiver', 'films-cultes-francais'],
    paires: [
      ['Ski alpin', 'Les Bronzés font du ski', 1],
      ['Tire-fesses', 'Jean-Claude Dusse', 2],
    ],
  },
  {
    entre: ['camping-randonnee', 'films-cultes-francais'],
    paires: [
      ['Mobil-home', 'Patrick Chirac', 1],
      ['Tente', 'Les Bronzés', 2],
    ],
  },
  {
    entre: ['danses', 'films-cultes-francais'],
    paires: [
      ['Carioca', 'La Cité de la peur', 1],
      ['Danse hassidique', 'Rabbi Jacob', 2],
    ],
  },
  {
    entre: ['marins', 'films-cultes-francais'],
    paires: [['Dauphin', 'Le Grand Bleu', 1]],
  },
  {
    entre: ['villes-de-france', 'series-francaises'],
    paires: [
      ['Marseille', 'Plus belle la vie', 1],
      ['Sète', 'Demain nous appartient', 2],
    ],
  },
  {
    entre: ['etats-unis', 'stranger-things'],
    paires: [
      ['Indiana', 'Hawkins', 2],
      ['Californie', 'Lenora Hills', 3],
    ],
  },
  {
    entre: ['etats-unis', 'simpson'],
    paires: [['Springfield (Illinois)', 'Springfield (Simpson)', 2]],
  },
  {
    entre: ['nature', 'avatar-cameron'],
    paires: [
      ['Arbre géant', 'Arbre-Maison', 1],
      ['Montagne', 'Montagnes Alléluia', 2],
    ],
  },
  {
    entre: ['marins', 'avatar-cameron'],
    paires: [['Baleine', 'Tulkun', 2]],
  },
  {
    entre: ['iles-archipels', 'jurassic-park'],
    paires: [['Hawaï', 'Isla Nublar', 2]],
  },
  {
    entre: ['ferme', 'dessins-animes-enfance'],
    paires: [
      ['Cochon', 'Peppa Pig', 1],
      ['Âne', 'Trotro', 1],
    ],
  },
  {
    entre: ['animaux', 'dessins-animes-enfance'],
    paires: [
      ['Chat', 'Tom', 1],
      ['Souris', 'Jerry', 1],
      ['Ornithorynque', 'Perry', 1],
      ['Ours', 'Petit Ours Brun', 1],
      ['Tortue', 'Franklin', 1],
      ['Hyène', 'Zig', 2],
      ['Requin', 'Sharko', 2],
      ['Cafard', 'Joey', 2],
      ['Manchot', 'T’choupi', 1],
    ],
  },
  {
    entre: ['races-de-chiens', 'dessins-animes-enfance'],
    paires: [['Bouvier australien', 'Bluey', 2]],
  },
  {
    entre: ['prehistoire', 'dessins-animes-enfance'],
    paires: [['Homme des cavernes', 'Les Pierrafeu', 1]],
  },
  // ——— Musique ———
  {
    entre: ['mythologie-nordique', 'opera'],
    paires: [
      ['Valkyrie', 'La Walkyrie', 1],
      ['Ragnarök', 'Le Crépuscule des dieux', 2],
      ['Odin', 'Wotan', 2],
      ['Brynhild', 'Brünnhilde', 2],
      ['Gram', 'Nothung', 3],
      ['Andvari', 'Alberich', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'opera'],
    paires: [
      ['Orphée', 'Orphée aux Enfers', 2],
      ['Ariane', 'Ariane à Naxos', 3],
      ['Médée', 'Norma', 3],
      ['Hadès', 'Méphistophélès', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'opera'],
    paires: [
      ['Pharaon', 'Aïda', 2],
      ['Isis', 'La Flûte enchantée', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'comedies-musicales'],
    paires: [
      ['Ramsès II', 'Les Dix Commandements', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'comedies-musicales'],
    paires: [
      ['Louis XIV', 'Le Roi Soleil', 1],
    ],
  },
  {
    entre: ['revolution-empire', 'eurovision'],
    paires: [['Waterloo (bataille)', 'Waterloo (ABBA)', 1]],
  },
  {
    entre: ['halloween-monstres', 'eurovision'],
    paires: [['Monstre', 'Lordi', 2]],
  },
  {
    entre: ['shakespeare', 'comedies-musicales'],
    paires: [
      ['Roméo', 'Tony', 2],
      ['Juliette', 'Maria', 2],
      ['Mercutio', 'Riff', 3],
      ['Montaigu et Capulet', 'Jets et Sharks', 2],
      ['Roméo et Juliette', 'West Side Story', 1],
    ],
  },
  {
    entre: ['litterature-francaise', 'comedies-musicales'],
    paires: [
      ['Victor Hugo', 'Richard Cocciante', 2],
      ['Jean Valjean (roman)', 'Jean Valjean (musical)', 1],
      ['Gaston Leroux', 'Andrew Lloyd Webber', 3],
    ],
  },
  {
    entre: ['paris', 'comedies-musicales'],
    paires: [
      ['Cathédrale Notre-Dame', 'Notre-Dame de Paris', 1],
      ['Opéra Garnier', 'Le Fantôme de l’Opéra', 1],
      ['Moulin-Rouge (cabaret)', 'Moulin Rouge (film)', 2],
    ],
  },
  {
    entre: ['meteo', 'comedies-musicales'],
    paires: [
      ['Pluie', 'Chantons sous la pluie', 1],
      ['Arc-en-ciel', 'Over the Rainbow', 2],
      ['Tornade', 'Le Magicien d’Oz', 2],
    ],
  },
  {
    entre: ['musique-classique', 'comedies-musicales'],
    paires: [['Mozart', 'Mozart, l’opéra rock', 1]],
  },
  {
    entre: ['cinema', 'musiques-films-jeux'],
    paires: [
      ['Titanic', 'My Heart Will Go On', 1],
      ['Rocky', 'Eye of the Tiger', 1],
      ['Star Wars', 'Marche impériale', 1],
      ['Les Dents de la mer', 'John Williams', 2],
    ],
  },
  {
    entre: ['musiques-films-jeux', 'star-wars'],
    paires: [
      ['Marche impériale', 'Dark Vador', 1],
      ['John Williams', 'George Lucas', 2],
    ],
  },
  {
    entre: ['musiques-films-jeux', 'harry-potter'],
    paires: [['Thème d’Hedwige', 'Hedwige', 1]],
  },
  {
    entre: ['musiques-films-jeux', 'films-cultes-francais'],
    paires: [
      ['Yann Tiersen', 'Amélie Poulain', 2],
      ['Éric Serra', 'Le Grand Bleu', 2],
      ['Vladimir Cosma', 'La Boum', 3],
    ],
  },
  {
    entre: ['legendes-du-rock', 'retour-vers-le-futur'],
    paires: [
      ['Chuck Berry', 'Marty McFly', 2],
    ],
  },
  {
    entre: ['espace', 'legendes-du-rock'],
    paires: [
      ['Mercure (planète)', 'Freddie Mercury', 1],
      ['Astronaute', 'Space Oddity', 2],
      ['Étoile', 'Ziggy Stardust', 2],
      ['Face cachée de la Lune', 'Pink Floyd', 2],
      ['Lune', 'Keith Moon', 3],
    ],
  },
  {
    entre: ['espace', 'pop-internationale'],
    paires: [
      ['Mars (planète)', 'Bruno Mars', 1],
      ['Lune', 'Moonwalk', 1],
      ['Fusée', 'Rocket Man', 2],
    ],
  },
  {
    entre: ['transports', 'legendes-du-rock'],
    paires: [
      ['Sous-marin', 'Yellow Submarine', 1],
      ['Dirigeable', 'Led Zeppelin', 2],
    ],
  },
  {
    entre: ['animaux', 'legendes-du-rock'],
    paires: [
      ['Scarabée', 'Beatles', 1],
      ['Aigle royal', 'Eagles', 2],
    ],
  },
  {
    entre: ['sciences', 'legendes-du-rock'],
    paires: [['Courant électrique', 'AC/DC', 2]],
  },
  {
    entre: ['rois-reines-de-france', 'legendes-du-rock'],
    paires: [
      ['Reine de France', 'Queen', 2],
      ['Roi', 'Elvis Presley', 2],
    ],
  },
  {
    entre: ['animaux', 'rock'],
    paires: [
      ['Singe', 'Arctic Monkeys', 2],
      ['Gorille', 'Gorillaz', 1],
      ['Scorpion (animal)', 'Scorpions (groupe)', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'rock'],
    paires: [
      ['Piment', 'Red Hot Chili Peppers', 1],
      ['Canneberge', 'The Cranberries', 2],
      ['Citrouille', 'Smashing Pumpkins', 2],
    ],
  },
  {
    entre: ['corps-sante', 'rock'],
    paires: [
      ['Médicament', 'Placebo', 2],
      ['Guérison', 'The Cure', 2],
      ['Radiographie', 'Radiohead', 2],
    ],
  },
  {
    entre: ['mythologie', 'rock'],
    paires: [
      ['Dragon', 'Imagine Dragons', 1],
      ['Muse (mythologie)', 'Muse (groupe)', 2],
      ['Phénix', 'Phoenix', 2],
      ['Nirvana (paradis)', 'Nirvana (groupe)', 2],
    ],
  },
  {
    entre: ['metiers', 'rock'],
    paires: [['Policier', 'The Police', 1]],
  },
  {
    entre: ['pays-villes', 'rock'],
    paires: [
      ['Indochine (région)', 'Indochine (groupe)', 1],
      ['Californie', 'Californication', 2],
      ['Oasis (désert)', 'Oasis (groupe)', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'pop-internationale'],
    paires: [
      ['Petit pois', 'Black Eyed Peas', 2],
      ['Pastèque', 'Watermelon Sugar', 2],
      ['Citron', 'Lemonade', 2],
    ],
  },
  {
    entre: ['marins', 'pop-internationale'],
    paires: [['Phoque', 'Seal', 2]],
  },
  {
    entre: ['halloween-monstres', 'metal'],
    paires: [
      ['Fantôme', 'Ghost', 2],
      ['Zombie', 'Rob Zombie', 2],
      ['Loup-garou', 'Powerwolf', 2],
    ],
  },
  {
    entre: ['moyen-age', 'metal'],
    paires: [['Armure', 'Sabaton', 3]],
  },
  {
    entre: ['instruments', 'jazz-blues'],
    paires: [
      ['Trompette', 'Louis Armstrong', 1],
      ['Saxophone', 'John Coltrane', 2],
      ['Contrebasse', 'Charles Mingus', 3],
      ['Guitare manouche', 'Django Reinhardt', 2],
      ['Piano', 'Ray Charles', 2],
    ],
  },
  {
    entre: ['instruments', 'musique-classique'],
    paires: [
      ['Piano', 'Chopin', 1],
      ['Violon', 'Paganini', 2],
      ['Orgue', 'Bach', 2],
      ['Clavecin', 'Rameau', 3],
    ],
  },
  {
    entre: ['instruments', 'legendes-du-rock'],
    paires: [
      ['Guitare électrique', 'Jimi Hendrix', 1],
      ['Batterie', 'Ringo Starr', 2],
      ['Basse', 'Paul McCartney', 2],
    ],
  },
  {
    entre: ['animaux', 'rap-francais'],
    paires: [
      ['Fouine (animal)', 'La Fouine (rappeur)', 1],
      ['Rat', 'Le Rat Luciano', 2],
      ['Gecko', 'Seth Gueko', 2],
      ['Frelon', 'Hornet La Frappe', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'rap-francais'],
    paires: [
      ['Akhénaton (pharaon)', 'Akhenaton (IAM)', 1],
      ['Khéops (pharaon)', 'Kheops (IAM)', 2],
      ['Imhotep (architecte)', 'Imhotep (IAM)', 3],
      ['Khéphren (pharaon)', 'Kephren (IAM)', 3],
    ],
  },
  {
    entre: ['japon-feodal', 'rap-francais'],
    paires: [['Shuriken', 'Shurik’n', 2]],
  },
  {
    entre: ['villes-de-france', 'rap-francais'],
    paires: [
      ['Marseille', 'Jul', 1],
      ['Caen', 'Orelsan', 1],
      ['Toulouse', 'Bigflo et Oli', 1],
      ['Boulogne-Billancourt', 'Booba', 2],
      ['Corbeil-Essonnes', 'PNL', 2],
      ['Sevran', 'Kaaris', 2],
    ],
  },
  {
    entre: ['animaux', 'rap-us'],
    paires: [
      ['Chien', 'Snoop Dogg', 1],
      ['Chat', 'Doja Cat', 1],
      ['Étalon', 'Megan Thee Stallion', 2],
      ['Canard', 'Drake', 3],
    ],
  },
  {
    entre: ['desserts', 'rap-us'],
    paires: [
      ['Glace à la vanille', 'Vanilla Ice', 1],
      ['M&M’s', 'Eminem', 1],
    ],
  },
  {
    entre: ['bricolage', 'rap-us'],
    paires: [['Marteau', 'MC Hammer', 1]],
  },
  {
    entre: ['metiers', 'rap-us'],
    paires: [['Médecin', 'Dr. Dre', 1]],
  },
  {
    entre: ['races-de-chiens', 'latino-reggaeton'],
    paires: [['Pitbull (chien)', 'Pitbull (chanteur)', 1]],
  },
  {
    entre: ['robots-machines', 'electro-dj'],
    paires: [
      ['Robot', 'Daft Punk', 1],
      ['Calculatrice', 'Kraftwerk', 3],
    ],
  },
  {
    entre: ['animaux', 'electro-dj'],
    paires: [['Souris', 'Deadmau5', 2]],
  },
  {
    entre: ['pays-villes', 'chanson-francaise'],
    paires: [
      ['Amsterdam (ville)', 'Amsterdam (Brel)', 2],
      ['Mexico (ville)', 'Mexico (Mariano)', 2],
      ['San Francisco (ville)', 'San Francisco (chanson)', 2],
      ['Capri', 'Capri, c’est fini', 2],
      ['Göttingen (ville)', 'Göttingen (Barbara)', 3],
      ['Bruxelles (ville)', 'Bruxelles (Brel)', 3],
    ],
  },
  {
    entre: ['villes-de-france', 'chanson-francaise'],
    paires: [
      ['Nantes (ville)', 'Nantes (Barbara)', 3],
      ['Vesoul (ville)', 'Vesoul (Brel)', 2],
    ],
  },
  {
    entre: ['paris', 'chanson-francaise'],
    paires: [
      ['Champs-Élysées (avenue)', 'Champs-Élysées (chanson)', 1],
      ['Montmartre', 'La Bohème', 2],
    ],
  },
  {
    entre: ['metiers', 'chanson-francaise'],
    paires: [
      ['Poinçonneur', 'Le Poinçonneur des Lilas', 2],
      ['Mineur', 'Les Corons', 2],
      ['Chanteur (métier)', 'Le Chanteur (Balavoine)', 2],
      ['Facteur (métier)', 'Le Facteur (Moustaki)', 3],
    ],
  },
  {
    entre: ['animaux', 'chanson-francaise'],
    paires: [
      ['Gorille (animal)', 'Le Gorille (Brassens)', 2],
      ['Aigle', 'L’Aigle noir', 2],
      ['Lion', 'Le lion est mort ce soir', 1],
    ],
  },
  {
    entre: ['poesie', 'chanson-francaise'],
    paires: [
      ['Louis Aragon', 'Jean Ferrat', 2],
      ['Jacques Prévert', 'Les Feuilles mortes', 2],
      ['Paul Verlaine', 'Léo Ferré', 3],
      ['Paul Fort', 'Georges Brassens', 3],
    ],
  },
  {
    entre: ['montagne', 'chanson-francaise'],
    paires: [['Montagne (relief)', 'La Montagne (Ferrat)', 1]],
  },
  {
    entre: ['danses', 'espace'],
    paires: [['Moonwalk (danse)', 'Marche sur la Lune', 1]],
  },
  {
    entre: ['chansons-disney', 'pixar'],
    paires: [
      ['Je suis ton ami', 'Woody', 1],
      ['Ne m’oublie pas', 'Héctor', 2],
    ],
  },
  // ——— Nouveaux liens ———
  {
    entre: ['objets', 'rnb-soul'],
    paires: [
      ['Parapluie', 'Umbrella', 1],
    ],
  },
  {
    entre: ['pierres-mineraux', 'rnb-soul'],
    paires: [
      ['Diamant', 'Diamonds', 1],
      ['Or', '24K Magic', 2],
    ],
  },
  {
    entre: ['metiers', 'variete-annees-80'],
    paires: [
      ['Chauffeur de taxi', 'Joe le taxi', 1],
    ],
  },
  {
    entre: ['afrique', 'variete-annees-80'],
    paires: [
      ['Kilimandjaro', 'Africa', 2],
    ],
  },
  {
    entre: ['ferme', 'variete-annees-80'],
    paires: [
      ['Canard', 'Danse des canards', 1],
    ],
  },
  {
    entre: ['desserts', 'variete-annees-80'],
    paires: [
      ['Cookie', 'Cookie Dingler', 2],
    ],
  },
  {
    entre: ['fleuves-mers-oceans', 'variete-annees-80'],
    paires: [
      ['Chutes du Niagara', 'Niagara', 2],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'tubes-annees-2000'],
    paires: [
      ['Grenouille', 'Crazy Frog', 1],
      ['Crocodile', 'Schnappi', 2],
    ],
  },
  {
    entre: ['reseaux-sociaux', 'tubes-annees-2000'],
    paires: [
      ['TikTok', 'Tecktonik', 2],
      ['Instagram', 'Skyblog', 2],
      ['WhatsApp', 'MSN Messenger', 1],
    ],
  },
  {
    entre: ['football', 'tubes-annees-2000'],
    paires: [
      ['Supporter', 'Seven Nation Army', 2],
    ],
  },
  {
    entre: ['afrique', 'reggae-monde'],
    paires: [
      ['Côte d’Ivoire', 'Magic System', 1],
      ['Sénégal', 'Youssou N’Dour', 2],
      ['Algérie', 'Khaled', 1],
      ['Guinée', 'Mory Kanté', 3],
    ],
  },
  {
    entre: ['iles-archipels', 'reggae-monde'],
    paires: [
      ['Jamaïque', 'Bob Marley', 1],
      ['Martinique', 'Kassav', 2],
      ['Cap-Vert', 'Cesária Évora', 2],
      ['Trinité-et-Tobago', 'Steel drum', 3],
    ],
  },
  {
    entre: ['animaux-australie', 'reggae-monde'],
    paires: [
      ['Kangourou', 'Didgeridoo', 2],
    ],
  },
  {
    entre: ['regions-de-france', 'festivals-concerts'],
    paires: [
      ['Bretagne', 'Vieilles Charrues', 1],
      ['Centre-Val de Loire', 'Printemps de Bourges', 2],
    ],
  },
  {
    entre: ['villes-de-france', 'festivals-concerts'],
    paires: [
      ['La Rochelle', 'Francofolies', 2],
      ['Rennes', 'Transmusicales', 2],
      ['Arras', 'Main Square', 3],
      ['Belfort', 'Eurockéennes', 3],
    ],
  },
  {
    entre: ['etats-unis', 'festivals-concerts'],
    paires: [
      ['Californie', 'Coachella', 1],
      ['Chicago', 'Lollapalooza', 2],
      ['New York', 'Woodstock', 2],
    ],
  },
  {
    entre: ['physique', 'studio-scene'],
    paires: [
      ['Résonance', 'Larsen', 2],
      ['Fréquence', 'Égaliseur', 3],
    ],
  },
  {
    entre: ['cinema', 'studio-scene'],
    paires: [
      ['Doublage', 'Playback', 2],
      ['Figurant', 'Choriste', 2],
      ['Scénario', 'Prompteur', 2],
    ],
  },
  {
    entre: ['moliere-theatre', 'studio-scene'],
    paires: [
      ['Souffleur', 'Prompteur', 2],
    ],
  },
  {
    entre: ['afrique', 'afro-amapiano'],
    paires: [
      ['Lagos', 'Afrobeats', 2],
      ['Johannesburg', 'Amapiano', 2],
      ['Ghana', 'Highlife', 3],
      ['Bénin', 'Angélique Kidjo', 2],
    ],
  },
  {
    entre: ['objets', 'rock-francais'],
    paires: [
      ['Téléphone (objet)', 'Téléphone (groupe)', 1],
    ],
  },
  {
    entre: ['vetements', 'rock-francais'],
    paires: [
      ['Chaussettes', 'Les Chaussettes noires', 2],
    ],
  },
  {
    entre: ['contes', 'rock-francais'],
    paires: [
      ['Cendrillon (conte)', 'Cendrillon (Téléphone)', 2],
    ],
  },
  {
    entre: ['espace', 'rock-francais'],
    paires: [
      ['Lune', 'J’ai demandé à la lune', 1],
    ],
  },
  {
    entre: ['disney-classiques', 'rock-francais'],
    paires: [
      ['Mickey', 'Mickey 3D', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'rock-francais'],
    paires: [
      ['Dionysos (dieu)', 'Dionysos (groupe)', 2],
    ],
  },
  {
    entre: ['noel', 'nouvelle-pop-francaise'],
    paires: [
      ['Père Noël', 'Santa', 1],
    ],
  },
  {
    entre: ['fruits-legumes', 'nouvelle-pop-francaise'],
    paires: [
      ['Pomme (fruit)', 'Pomme (chanteuse)', 1],
    ],
  },
  {
    entre: ['cinema', 'nouvelle-pop-francaise'],
    paires: [
      ['Pop-corn', 'Popcorn salé', 1],
    ],
  },
  {
    entre: ['meteo', 'nouvelle-pop-francaise'],
    paires: [
      ['Orage', 'La Symphonie des éclairs', 2],
    ],
  },
  {
    entre: ['cafe-the', 'nouvelle-pop-francaise'],
    paires: [
      ['Café gourmand', 'Trois Cafés Gourmands', 1],
    ],
  },
  {
    entre: ['pirates', 'nouvelle-pop-francaise'],
    paires: [
      ['Corsaire', 'Cœur de pirate', 2],
    ],
  },
  {
    entre: ['objets-connectes', 'rap-belge-suisse'],
    paires: [
      ['Chargeur', 'Batterie faible', 1],
    ],
  },
  {
    entre: ['medecine-hopital', 'disco-funk'],
    paires: [
      ['Massage cardiaque', 'Stayin’ Alive', 2],
      ['Fièvre', 'Night Fever', 1],
    ],
  },
  {
    entre: ['egypte-ancienne', 'disco-funk'],
    paires: [
      ['Alexandrie', 'Alexandrie Alexandra', 1],
    ],
  },
  {
    entre: ['fleurs-plantes', 'disco-funk'],
    paires: [
      ['Magnolia', 'Magnolias for Ever', 1],
      ['Rose', 'La Vie en rose', 3],
    ],
  },
  {
    entre: ['coupes-du-monde-foot', 'disco-funk'],
    paires: [
      ['France 98', 'I Will Survive', 1],
      ['Zidane', 'Gloria Gaynor', 2],
    ],
  },
  {
    entre: ['football', 'tubes-annees-90'],
    paires: [
      ['Chant de supporters', 'Freed from Desire', 2],
    ],
  },
  {
    entre: ['italie-espagne', 'tubes-annees-90'],
    paires: [
      ['Séville', 'Macarena', 2],
    ],
  },
  {
    entre: ['films-cultes-francais', 'tubes-annees-90'],
    paires: [
      ['Un Indien dans la ville', 'Chacun sa route', 2],
    ],
  },
  {
    entre: ['jouets', 'tubes-annees-90'],
    paires: [
      ['Barbie', 'Barbie Girl', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'tubes-annees-90'],
    paires: [
      ['Zombie (monstre)', 'Zombie (Cranberries)', 2],
    ],
  },
  {
    entre: ['meteo', 'yeye-annees-60-70'],
    paires: [
      ['Neige', 'Tombe la neige', 1],
      ['Soleil', 'Le Lundi au soleil', 2],
      ['Été', 'L’Été indien', 1],
    ],
  },
  {
    entre: ['ecole-bureau', 'yeye-annees-60-70'],
    paires: [
      ['Grandes vacances', 'L’École est finie', 1],
    ],
  },
  {
    entre: ['jouets', 'yeye-annees-60-70'],
    paires: [
      ['Poupée', 'Poupée de cire', 1],
    ],
  },
  {
    entre: ['jazz-blues', 'yeye-annees-60-70'],
    paires: [
      ['Frank Sinatra', 'Claude François', 2],
    ],
  },
  {
    entre: ['far-west', 'country-folk'],
    paires: [
      ['Cheval', 'Old Town Road', 1],
      ['Saloon', 'Grand Ole Opry', 3],
      ['Cow-boy', 'Johnny Cash', 2],
    ],
  },
  {
    entre: ['etats-unis', 'country-folk'],
    paires: [
      ['Virginie-Occidentale', 'Country Roads', 2],
      ['Tennessee', 'Dolly Parton', 2],
    ],
  },
  {
    entre: ['metiers', 'country-folk'],
    paires: [
      ['Secrétaire', '9 to 5', 2],
    ],
  },
  {
    entre: ['informatique', 'french-touch'],
    paires: [
      ['Mémoire vive', 'Random Access Memories', 2],
    ],
  },
  {
    entre: ['ecole-bureau', 'french-touch'],
    paires: [
      ['Devoirs', 'Homework', 1],
    ],
  },
  {
    entre: ['conquete-spatiale', 'french-touch'],
    paires: [
      ['Discovery (navette)', 'Discovery (album)', 2],
    ],
  },
  {
    entre: ['mythologie', 'french-touch'],
    paires: [
      ['Phénix', 'Phoenix (groupe)', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'french-touch'],
    paires: [
      ['Tour du monde', 'Around the World', 1],
    ],
  },
  {
    entre: ['metiers', 'tele-crochets'],
    paires: [
      ['Coach sportif', 'Coach', 1],
      ['Juge', 'Juré', 1],
    ],
  },
  {
    entre: ['grece-antique', 'generiques-dessins-animes'],
    paires: [
      ['Ulysse', 'Ulysse 31', 1],
    ],
  },
  {
    entre: ['azteques-mayas', 'generiques-dessins-animes'],
    paires: [
      ['Eldorado', 'Les Cités d’or', 1],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'generiques-dessins-animes'],
    paires: [
      ['Marie-Antoinette', 'Lady Oscar', 1],
    ],
  },
  {
    entre: ['litterature-francaise', 'generiques-dessins-animes'],
    paires: [
      ['Hector Malot', 'Rémi sans famille', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'generiques-dessins-animes'],
    paires: [
      ['Fraise', 'Charlotte aux fraises', 1],
    ],
  },
  {
    entre: ['insectes', 'generiques-dessins-animes'],
    paires: [
      ['Cafard', 'Oggy et les Cafards', 1],
    ],
  },
  {
    entre: ['marins', 'generiques-dessins-animes'],
    paires: [
      ['Requin', 'Zig et Sharko', 1],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'generiques-dessins-animes'],
    paires: [
      ['Tortue', 'Les Tortues Ninja', 1],
    ],
  },
  {
    entre: ['ferme', 'comptines-enfance'],
    paires: [
      ['Poule', 'Une poule sur un mur', 1],
      ['Chat', 'Trois petits chats', 1],
    ],
  },
  {
    entre: ['animaux-foret', 'comptines-enfance'],
    paires: [
      ['Cerf', 'Le Grand Cerf', 1],
      ['Hibou', 'Coucou hibou', 1],
    ],
  },
  {
    entre: ['reptiles-amphibiens', 'comptines-enfance'],
    paires: [
      ['Crocodile', 'Ah ! Les crocodiles', 1],
    ],
  },
  {
    entre: ['marins', 'comptines-enfance'],
    paires: [
      ['Requin', 'Bébé Requin', 1],
    ],
  },
  {
    entre: ['insectes', 'comptines-enfance'],
    paires: [
      ['Araignée', 'L’Araignée Gipsy', 1],
    ],
  },
  {
    entre: ['noel', 'comptines-enfance'],
    paires: [
      ['Sapin de Noël', 'Mon beau sapin', 1],
      ['Traîneau', 'Vive le vent', 2],
    ],
  },
  {
    entre: ['villes-de-france', 'comptines-enfance'],
    paires: [
      ['Avignon', 'Sur le pont d’Avignon', 1],
    ],
  },
  {
    entre: ['transports', 'comptines-enfance'],
    paires: [
      ['Bateau', 'Bateau sur l’eau', 1],
      ['Autobus', 'Les Roues de l’autobus', 1],
      ['Navire', 'Il était un petit navire', 1],
    ],
  },
  {
    entre: ['oiseaux', 'comptines-enfance'],
    paires: [
      ['Alouette (oiseau)', 'Alouette (comptine)', 1],
    ],
  },
  {
    entre: ['espace', 'comptines-enfance'],
    paires: [
      ['Lune', 'Au clair de la lune', 1],
    ],
  },
  {
    entre: ['metiers', 'comptines-enfance'],
    paires: [
      ['Pompier', 'Au feu les pompiers', 1],
      ['Meunier', 'Meunier, tu dors', 1],
      ['Bergère', 'Il était une bergère', 1],
    ],
  },
  {
    entre: ['fleurs-plantes', 'comptines-enfance'],
    paires: [
      ['Coquelicot', 'Gentil coquelicot', 1],
    ],
  },
  {
    entre: ['renaissance', 'rap-pop-feminin'],
    paires: [
      ['Renaissance (époque)', 'Renaissance (Beyoncé)', 2],
    ],
  },
  {
    entre: ['sodas-boissons', 'rap-pop-feminin'],
    paires: [
      ['Limonade', 'Lemonade', 1],
    ],
  },
  {
    entre: ['insectes', 'rap-pop-feminin'],
    paires: [
      ['Abeille', 'Beyhive', 2],
    ],
  },
  {
    entre: ['oiseaux', 'rap-pop-feminin'],
    paires: [
      ['Martinet', 'Taylor Swift', 3],
    ],
  },
  {
    entre: ['metiers', 'rap-pop-feminin'],
    paires: [
      ['Charpentier', 'Sabrina Carpenter', 2],
    ],
  },
  {
    entre: ['pays-villes', 'eurovision'],
    paires: [
      ['Suède', 'ABBA', 1],
      ['Italie', 'Måneskin', 1],
      ['Suisse', 'Céline Dion', 2],
      ['Irlande', 'Johnny Logan', 3],
    ],
  },
  {
    entre: ['amerique-latine', 'danses'],
    paires: [
      ['Argentine', 'Tango', 1],
      ['Brésil', 'Samba', 1],
      ['Cuba', 'Mambo', 2],
    ],
  },
  {
    entre: ['italie-espagne', 'danses'],
    paires: [
      ['Andalousie', 'Flamenco', 1],
      ['Pouilles', 'Tarentelle', 3],
    ],
  },
  {
    entre: ['etats-unis', 'jazz-blues'],
    paires: [
      ['La Nouvelle-Orléans', 'Louis Armstrong', 1],
      ['Mississippi', 'B.B. King', 2],
      ['Harlem', 'Duke Ellington', 2],
    ],
  },
  {
    entre: ['pays-villes', 'electro-dj'],
    paires: [
      ['Suède', 'Avicii', 1],
      ['Pays-Bas', 'Martin Garrix', 2],
      ['Écosse', 'Calvin Harris', 2],
    ],
  },
  {
    entre: ['capitales-du-monde', 'k-pop'],
    paires: [
      ['Séoul', 'Gangnam Style', 1],
    ],
  },
  {
    entre: ['amerique-latine', 'latino-reggaeton'],
    paires: [
      ['Porto Rico', 'Daddy Yankee', 1],
      ['Colombie', 'J Balvin', 1],
      ['Cuba', 'Celia Cruz', 2],
    ],
  },
  {
    entre: ['etats-unis', 'rap-us'],
    paires: [
      ['Detroit', 'Eminem', 1],
      ['Compton', 'Kendrick Lamar', 2],
      ['Houston', 'Travis Scott', 2],
      ['Atlanta', 'OutKast', 2],
    ],
  },
  {
    entre: ['etats-unis', 'hip-hop-annees-90'],
    paires: [
      ['Brooklyn', 'Notorious B.I.G.', 2],
      ['Californie', 'California Love', 1],
    ],
  },
  {
    entre: ['capitales-du-monde', 'musique-classique'],
    paires: [
      ['Vienne', 'Le Beau Danube bleu', 2],
      ['Varsovie', 'Chopin', 2],
    ],
  },
  {
    entre: ['italie-espagne', 'opera'],
    paires: [
      ['Milan', 'La Scala', 1],
      ['Séville', 'Carmen', 1],
      ['Venise', 'La Fenice', 3],
    ],
  },
  {
    entre: ['films-d-espions', 'totally-spies'],
    paires: [
      ['MI6', 'WOOHP', 2],
      ['James Bond', 'Sam', 2],
      ['Gadget', 'Compowder', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'gravity-falls'],
    paires: [
      ['Pyramide', 'Bill Cipher', 2],
    ],
  },
  {
    entre: ['classiques-etrangers', 'bridgerton'],
    paires: [
      ['Jane Austen', 'Julia Quinn', 2],
      ['Mr Darcy', 'Simon Basset', 1],
      ['Elizabeth Bennet', 'Daphné Bridgerton', 2],
    ],
  },
  {
    entre: ['noel', 'films-de-noel'],
    paires: [
      ['Lutin', 'Buddy', 1],
      ['Renne', 'Rudolph', 1],
      ['Bonhomme de neige', 'Frosty', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'films-de-noel'],
    paires: [
      ['Squelette', 'Jack Skellington', 1],
      ['Croque-mitaine', 'Oogie Boogie', 2],
      ['Fantôme', 'Fantôme des Noëls passés', 1],
    ],
  },
  {
    entre: ['classiques-etrangers', 'films-de-noel'],
    paires: [
      ['Charles Dickens', 'Scrooge', 1],
    ],
  },
  {
    entre: ['contes', 'kaamelott'],
    paires: [
      ['Enchanteur', 'Merlin', 1],
      ['Fée', 'Dame du Lac', 1],
      ['Épée magique', 'Excalibur', 1],
    ],
  },
  {
    entre: ['rome-antique', 'kaamelott'],
    paires: [
      ['Légionnaire', 'Arthur', 2],
    ],
  },
  {
    entre: ['jeux', 'kaamelott'],
    paires: [
      ['Jeu de société', 'Sloubi', 2],
    ],
  },
  {
    entre: ['astronomie', 'sitcoms-americaines'],
    paires: [
      ['Astrophysicien', 'Raj', 2],
      ['Astronaute', 'Howard', 2],
    ],
  },
  {
    entre: ['metiers', 'sitcoms-americaines'],
    paires: [
      ['Architecte', 'Ted Mosby', 1],
      ['Médecin', 'J.D.', 1],
      ['Policier', 'Jake Peralta', 1],
      ['Agent immobilier', 'Phil Dunphy', 2],
    ],
  },
  {
    entre: ['instruments', 'sitcoms-americaines'],
    paires: [
      ['Cor', 'Cor bleu', 2],
    ],
  },
  {
    entre: ['medecine-hopital', 'series-medicales'],
    paires: [
      ['Diagnostic', 'Dr House', 1],
      ['Interne', 'Meredith Grey', 1],
      ['Lupus', 'Gregory House', 2],
    ],
  },
  {
    entre: ['classiques-etrangers', 'lost'],
    paires: [
      ['Robinson Crusoé', 'Jack Shephard', 2],
      ['Sa Majesté des mouches', 'Les Autres', 3],
    ],
  },
  {
    entre: ['transports', 'lost'],
    paires: [
      ['Avion', 'Oceanic 815', 1],
    ],
  },
  {
    entre: ['animaux-polaires', 'lost'],
    paires: [
      ['Ours polaire (animal)', 'Ours polaire (Lost)', 2],
    ],
  },
  {
    entre: ['jeux-de-societe', 'stranger-things'],
    paires: [
      ['Donjons et Dragons', 'Club Hellfire', 2],
      ['Maître du jeu', 'Mike', 2],
    ],
  },
  {
    entre: ['bricolage', 'doctor-who'],
    paires: [
      ['Tournevis', 'Tournevis sonique', 1],
    ],
  },
  {
    entre: ['robots-machines', 'doctor-who'],
    paires: [
      ['Cyborg', 'Cybermen', 1],
      ['Robot chien', 'K-9', 2],
      ['Robot', 'Dalek', 1],
    ],
  },
  {
    entre: ['animaux-foret', 'twilight'],
    paires: [
      ['Loup', 'Jacob', 1],
    ],
  },
  {
    entre: ['meteo', 'twilight'],
    paires: [
      ['Pluie', 'Forks', 2],
      ['Soleil', 'Edward', 2],
    ],
  },
  {
    entre: ['photographie', 'spider-man'],
    paires: [
      ['Appareil photo', 'Peter Parker', 1],
    ],
  },
  {
    entre: ['chine', 'avatar-dernier-maitre-de-l-air'],
    paires: [
      ['Grande Muraille', 'Ba Sing Se', 1],
      ['Moine', 'Aang', 1],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'game-of-thrones'],
    paires: [
      ['Château fort', 'Winterfell', 1],
      ['Rempart', 'Le Mur', 1],
      ['Trône', 'Trône de fer', 1],
    ],
  },
  {
    entre: ['meteo', 'game-of-thrones'],
    paires: [
      ['Neige', 'Jon Snow', 1],
      ['Tempête', 'Daenerys', 2],
      ['Hiver', 'Marcheurs blancs', 1],
    ],
  },
  {
    entre: ['contes', 'game-of-thrones'],
    paires: [
      ['Dragon', 'Daenerys', 1],
      ['Sorcière', 'Mélisandre', 2],
      ['Princesse', 'Sansa', 2],
    ],
  },
  {
    entre: ['moyen-age', 'seigneur-des-anneaux'],
    paires: [
      ['Roi', 'Aragorn', 1],
      ['Château fort', 'Minas Tirith', 2],
      ['Archer', 'Legolas', 1],
    ],
  },
  {
    entre: ['ecologie-energies', 'simpson'],
    paires: [
      ['Centrale nucléaire', 'Monsieur Burns', 1],
      ['Déchets radioactifs', 'Blinky', 2],
    ],
  },
  {
    entre: ['chine', 'kung-fu-panda'],
    paires: [
      ['Panda géant', 'Po', 1],
      ['Taoïsme', 'Paix intérieure', 2],
      ['Acupuncture', 'Point de pression', 2],
      ['Lao Tseu', 'Maître Oogway', 2],
      ['Danse du dragon', 'Guerrier Dragon', 2],
    ],
  },
  {
    entre: ['animaux-foret', 'asterix'],
    paires: [
      ['Sanglier', 'Obélix', 1],
    ],
  },
  {
    entre: ['metiers', 'harry-potter'],
    paires: [
      ['Garde-chasse', 'Hagrid', 1],
      ['Concierge', 'Rusard', 1],
      ['Journaliste', 'Rita Skeeter', 2],
      ['Policier', 'Auror', 2],
    ],
  },
  {
    entre: ['pays-villes', 'harry-potter'],
    paires: [
      ['France', 'Beauxbâtons', 1],
      ['Bulgarie', 'Viktor Krum', 2],
    ],
  },
  {
    entre: ['ferme', 'shrek-dreamworks'],
    paires: [
      ['Chat', 'Le Chat Potté', 1],
      ['Cochon', 'Trois Petits Cochons', 1],
    ],
  },
  {
    entre: ['marins', 'pirates-des-caraibes'],
    paires: [
      ['Pieuvre', 'Davy Jones', 1],
    ],
  },
  {
    entre: ['iles-archipels', 'pirates-des-caraibes'],
    paires: [
      ['Jamaïque', 'Port Royal', 2],
      ['Haïti', 'Tortuga', 2],
    ],
  },
  {
    entre: ['detectives', 'handball'],
    paires: [
      ['Les Experts (série)', 'Les Experts (hand)', 1],
    ],
  },
  {
    entre: ['danses', 'patinage'],
    paires: [
      ['Danse classique', 'Danse sur glace', 1],
      ['Pas de deux', 'Patinage en couple', 2],
    ],
  },
  {
    entre: ['pays-villes', 'metal'],
    paires: [
      ['Allemagne', 'Rammstein', 1],
      ['Brésil', 'Sepultura', 2],
      ['Finlande', 'Nightwish', 2],
      ['Suède', 'Sabaton', 2],
      ['Australie', 'AC/DC', 2],
    ],
  },
  {
    entre: ['pays-villes', 'pop-internationale'],
    paires: [
      ['Colombie', 'Shakira', 1],
      ['Australie', 'Kylie Minogue', 2],
      ['Canada', 'Justin Bieber', 1],
      ['Nouvelle-Zélande', 'Lorde', 2],
    ],
  },
  {
    entre: ['cafe-the', 'pop-internationale'],
    paires: [
      ['Expresso', 'Espresso', 1],
    ],
  },
  {
    entre: ['animaux', 'comptines-enfance'],
    paires: [
      ['Souris', 'Une souris verte', 1],
      ['Escargot', 'Petit escargot', 1],
    ],
  },
  {
    entre: ['capitales-du-monde', 'danses'],
    paires: [
      ['Vienne', 'Valse', 1],
      ['Madrid', 'Paso doble', 2],
      ['La Havane', 'Cha-cha-cha', 2],
    ],
  },
  {
    entre: ['iles-archipels', 'danses'],
    paires: [
      ['Nouvelle-Zélande', 'Haka', 1],
      ['Hawaï', 'Hula', 1],
    ],
  },
  {
    entre: ['rugby', 'danses'],
    paires: [
      ['All Blacks', 'Haka', 1],
    ],
  },
  {
    entre: ['inde', 'danses'],
    paires: [
      ['Bombay', 'Bollywood', 1],
    ],
  },
  {
    entre: ['royaume-uni', 'danses'],
    paires: [
      ['Écosse', 'Scottish', 2],
    ],
  },
  {
    entre: ['meteo', 'chansons-disney'],
    paires: [
      ['Neige', 'Libérée, délivrée', 1],
      ['Vent', 'L’Air du vent', 1],
    ],
  },
  {
    entre: ['capitales-du-monde', 'latino-reggaeton'],
    paires: [
      ['La Havane', 'Havana', 1],
    ],
  },
  {
    entre: ['marvel', 'metal'],
    paires: [
      ['Iron Man (Marvel)', 'Iron Man (Sabbath)', 2],
    ],
  },
  {
    entre: ['opera', 'rap-francais'],
    paires: [
      ['Soprano (voix)', 'Soprano (rappeur)', 1],
    ],
  },
  {
    entre: ['etats-unis', 'madagascar'],
    paires: [
      ['New York', 'Zoo de Central Park', 1],
    ],
  },
  {
    entre: ['sport', 'harry-potter'],
    paires: [
      ['Ballon de rugby', 'Souafle', 2],
      ['Arbitre', 'Madame Bibine', 3],
      ['Vélo', 'Nimbus 2000', 2],
    ],
  },
  {
    entre: ['bonbons-gouters', 'harry-potter'],
    paires: [
      ['Dragibus', 'Dragées surprises', 1],
      ['Barre chocolatée', 'Chocogrenouille', 1],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'star-wars'],
    paires: [
      ['Chevalier', 'Jedi', 1],
      ['Écuyer', 'Padawan', 1],
      ['Ordre des Templiers', 'Ordre Jedi', 2],
      ['Épée', 'Sabre laser', 1],
    ],
  },
  {
    entre: ['cafe-the', 'harry-potter'],
    paires: [
      ['Feuilles de thé', 'Sybille Trelawney', 2],
    ],
  },
  {
    entre: ['jeux', 'harry-potter'],
    paires: [
      ['Bataille', 'Bataille explosive', 1],
      ['Échecs', 'Échecs version sorcier', 1],
    ],
  },
  {
    entre: ['ferme', 'comedies-musicales'],
    paires: [
      ['Chat', 'Cats', 1],
    ],
  },
  {
    entre: ['villes-de-france', 'comedies-musicales'],
    paires: [
      ['Rochefort', 'Demoiselles de Rochefort', 1],
      ['Cherbourg', 'Parapluies de Cherbourg', 1],
    ],
  },
  {
    entre: ['etats-unis', 'comedies-musicales'],
    paires: [
      ['Chicago (ville)', 'Chicago (spectacle)', 2],
      ['New York', 'Broadway', 1],
    ],
  },
  {
    entre: ['grece-antique', 'asterix'],
    paires: [
      ['Jeux olympiques', 'Potion magique', 2],
      ['Athlète', 'Claudius Cornedurus', 3],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'shrek-dreamworks'],
    paires: [
      ['Château fort', 'Duloc', 2],
      ['Tour', 'Donjon de Fiona', 2],
    ],
  },
  {
    entre: ['espace', 'marvel'],
    paires: [
      ['Galaxie', 'Star-Lord', 1],
      ['Trou noir', 'Thanos', 3],
    ],
  },
  {
    entre: ['oiseaux', 'pixar'],
    paires: [
      ['Mouette', 'Mien !', 2],
      ['Oiseau géant', 'Kevin', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'dessins-animes-enfance'],
    paires: [
      ['Tomate', 'Bob la tomate', 2],
    ],
  },
  {
    entre: ['oiseaux', 'disney-classiques'],
    paires: [
      ['Corbeau', 'Diablo', 2],
      ['Hibou', 'Archimède', 2],
    ],
  },
  {
    entre: ['contes', 'disney-classiques'],
    paires: [
      ['Cendrillon', 'Pantoufle de verre', 1],
      ['La Belle au bois dormant', 'Aurore', 1],
      ['Blanche-Neige', 'Les Sept Nains', 1],
    ],
  },
  {
    entre: ['fleurs-plantes', 'harry-potter'],
    paires: [
      ['Mandragore', 'Cours de botanique', 1],
      ['Saule', 'Saule cogneur', 1],
      ['Branchiflore', 'Neville Londubat', 2],
    ],
  },
];
