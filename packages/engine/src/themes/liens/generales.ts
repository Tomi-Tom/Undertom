/**
 * Liens entre les catégories générales et les thèmes.
 * Voir `docs/BIBLIOTHEQUE.md`, section « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_GENERALES: readonly Lien[] = [
  // ——— Les bêtes ———
  {
    entre: ['animaux', 'egypte-ancienne'],
    paires: [
      ['Chacal', 'Anubis', 1],
      ['Crocodile', 'Sobek', 2],
      ['Lion', 'Sphinx', 1],
      ['Lionne', 'Sekhmet', 3],
      ['Hippopotame', 'Taouret', 3],
      ['Cobra', 'Uræus', 3],
    ],
  },
  {
    entre: ['oiseaux', 'egypte-ancienne'],
    paires: [
      ['Faucon', 'Horus', 1],
      ['Ibis', 'Thot', 2],
      ['Vautour', 'Nekhbet', 3],
      ['Héron', 'Bénou', 3],
    ],
  },
  {
    entre: ['ferme', 'egypte-ancienne'],
    paires: [
      ['Chat', 'Bastet', 1],
      ['Vache', 'Hathor', 3],
      ['Taureau', 'Apis', 3],
      ['Bélier', 'Amon', 3],
    ],
  },
  {
    entre: ['insectes', 'egypte-ancienne'],
    paires: [
      ['Bousier', 'Khépri', 3],
      ['Scorpion', 'Serket', 3],
      ['Cocon', 'Sarcophage', 2],
    ],
  },
  {
    entre: ['animaux', 'mythologie-nordique'],
    paires: [
      ['Loup', 'Fenrir', 1],
      ['Serpent', 'Jörmungandr', 2],
      ['Écureuil', 'Ratatosk', 3],
    ],
  },
  {
    entre: ['oiseaux', 'mythologie-nordique'],
    paires: [
      ['Corbeau', 'Hugin et Munin', 2],
      ['Aigle', 'Yggdrasil', 3],
    ],
  },
  {
    entre: ['ferme', 'mythologie-nordique'],
    paires: [
      ['Cheval', 'Sleipnir', 2],
      ['Chat', 'Freyja', 3],
      ['Bouc', 'Thor', 3],
    ],
  },
  {
    entre: ['animaux', 'mythologie-japonaise'],
    paires: [
      ['Renard', 'Kitsune', 1],
      ['Raton laveur', 'Tanuki', 1],
      ['Tortue', 'Kappa', 2],
      ['Serpent', 'Orochi', 2],
    ],
  },
  {
    entre: ['oiseaux', 'mythologie-japonaise'],
    paires: [
      ['Corbeau', 'Tengu', 2],
      ['Faisan', 'Momotarō', 3],
    ],
  },
  {
    entre: ['marins', 'dieux-grecs'],
    paires: [
      ['Méduse (animal)', 'Méduse (gorgone)', 1],
      ['Dauphin', 'Poséidon', 2],
      ['Pieuvre', 'Hydre de Lerne', 2],
      ['Calamar géant', 'Scylla', 3],
      ['Hippocampe (poisson)', 'Hippocampe (mythe)', 3],
    ],
  },
  {
    entre: ['oiseaux', 'dieux-grecs'],
    paires: [
      ['Chouette', 'Athéna', 1],
      ['Aigle', 'Zeus', 2],
      ['Paon', 'Héra', 2],
      ['Colombe', 'Aphrodite', 2],
      ['Corbeau', 'Apollon', 3],
    ],
  },
  {
    entre: ['insectes', 'dieux-grecs'],
    paires: [
      ['Mygale', 'Arachné', 1],
      ['Papillon', 'Psyché', 3],
      ['Taon', 'Io', 3],
    ],
  },
  {
    entre: ['animaux', 'races-de-chiens'],
    paires: [
      ['Loup', 'Husky', 1],
      ['Lion', 'Chow-chow', 2],
      ['Renard', 'Shiba inu', 2],
      ['Ours', 'Terre-neuve', 2],
      ['Guépard', 'Lévrier', 2],
    ],
  },
  {
    entre: ['ferme', 'races-de-chiens'],
    paires: [
      ['Mouton', 'Bobtail', 2],
      ['Vache', 'Dalmatien', 2],
      ['Cochon', 'Shar-pei', 2],
      ['Poney', 'Dogue allemand', 2],
    ],
  },
  {
    entre: ['animaux', 'races-de-chats'],
    paires: [
      ['Léopard', 'Bengal', 2],
      ['Panthère noire', 'Bombay', 2],
      ['Lion', 'Maine coon', 2],
      ['Guépard', 'Savannah', 3],
    ],
  },
  {
    entre: ['oiseaux', 'races-de-chats'],
    paires: [['Hibou', 'Scottish fold', 3]],
  },
  {
    entre: ['animaux', 'halloween-monstres'],
    paires: [
      ['Chauve-souris', 'Dracula', 1],
      ['Loup', 'Loup-garou', 1],
      ['Ours', 'Bigfoot', 2],
    ],
  },
  {
    entre: ['insectes', 'halloween-monstres'],
    paires: [
      ['Moustique', 'Vampire', 1],
      ['Luciole', 'Feu follet', 2],
      ['Cocon', 'Momie', 2],
      ['Asticot', 'Zombie', 2],
    ],
  },
  {
    entre: ['oiseaux', 'halloween-monstres'],
    paires: [
      ['Vautour', 'Faucheuse', 2],
      ['Corbeau', 'Sorcière', 1],
    ],
  },
  {
    entre: ['animaux', 'dinosaures'],
    paires: [
      ['Girafe', 'Brachiosaure', 1],
      ['Rhinocéros', 'Tricératops', 1],
      ['Tatou', 'Ankylosaure', 2],
      ['Kangourou', 'Tyrannosaure', 3],
    ],
  },
  {
    entre: ['oiseaux', 'dinosaures'],
    paires: [
      ['Pélican', 'Ptéranodon', 2],
      ['Autruche', 'Gallimimus', 3],
    ],
  },
  {
    entre: ['ferme', 'dinosaures'],
    paires: [
      ['Poule', 'Vélociraptor', 2],
      ['Coq', 'Tyrannosaure', 2],
    ],
  },
  {
    entre: ['marins', 'dinosaures'],
    paires: [
      ['Dauphin', 'Ichtyosaure', 2],
      ['Requin', 'Mosasaure', 2],
    ],
  },
  {
    entre: ['animaux', 'inde'],
    paires: [
      ['Éléphant', 'Ganesh', 1],
      ['Singe', 'Hanuman', 2],
      ['Cobra', 'Charmeur de serpents', 2],
    ],
  },
  {
    entre: ['animaux', 'chine'],
    paires: [
      ['Singe', 'Sun Wukong', 2],
      ['Panda', 'Yin et yang', 2],
    ],
  },
  {
    entre: ['animaux', 'azteques-mayas'],
    paires: [
      ['Serpent', 'Quetzalcoatl', 2],
      ['Jaguar', 'Tezcatlipoca', 3],
    ],
  },
  {
    entre: ['oiseaux', 'azteques-mayas'],
    paires: [
      ['Colibri', 'Huitzilopochtli', 3],
      ['Aigle', 'Tenochtitlan', 3],
    ],
  },
  {
    entre: ['animaux', 'canada-quebec'],
    paires: [
      ['Élan', 'Orignal', 1],
      ['Castor', 'Feuille d’érable', 2],
    ],
  },
  {
    entre: ['animaux', 'rome-antique'],
    paires: [
      ['Loup', 'Romulus et Rémus', 2],
      ['Lion', 'Colisée', 2],
    ],
  },
  {
    entre: ['oiseaux', 'rome-antique'],
    paires: [
      ['Aigle', 'Légion romaine', 2],
      ['Oie', 'Capitole', 3],
    ],
  },
  {
    entre: ['ferme', 'japon-aujourd-hui'],
    paires: [
      ['Chat', 'Maneki-neko', 2],
      ['Chien', 'Hachikō', 2],
    ],
  },
  {
    entre: ['animaux', 'litterature-jeunesse'],
    paires: [
      ['Éléphant', 'Babar', 1],
      ['Loup', 'Croc-Blanc', 2],
    ],
  },
  {
    entre: ['ferme', 'litterature-jeunesse'],
    paires: [
      ['Chèvre', 'Heidi', 2],
      ['Lapin', 'Pierre Lapin', 1],
      ['Cochon', 'Wilbur', 3],
    ],
  },
  {
    entre: ['ferme', 'biologie-genetique'],
    paires: [
      ['Mouton', 'Dolly', 1],
      ['Cochon d’Inde', 'Cobaye', 2],
    ],
  },
  {
    entre: ['ferme', 'andersen-grimm'],
    paires: [
      ['Âne', 'Les Musiciens de Brême', 2],
      ['Oie', 'La Gardeuse d’oies', 3],
    ],
  },
  {
    entre: ['oiseaux', 'andersen-grimm'],
    paires: [
      ['Cygne', 'Le Vilain Petit Canard', 1],
      ['Hirondelle', 'Poucette', 3],
    ],
  },
  {
    entre: ['ferme', 'astrologie-zodiaque'],
    paires: [
      ['Bélier (animal)', 'Bélier (signe)', 1],
      ['Taureau (animal)', 'Taureau (signe)', 1],
      ['Bouc', 'Capricorne', 1],
    ],
  },
  {
    entre: ['animaux', 'astrologie-zodiaque'],
    paires: [
      ['Lion (animal)', 'Lion (signe)', 1],
      ['Tigre (animal)', 'Tigre (zodiaque)', 2],
    ],
  },
  {
    entre: ['marins', 'astrologie-zodiaque'],
    paires: [
      ['Crabe', 'Cancer', 1],
      ['Poisson-clown', 'Poissons', 1],
    ],
  },
  {
    entre: ['insectes', 'astrologie-zodiaque'],
    paires: [['Scorpion (animal)', 'Scorpion (signe)', 1]],
  },
  {
    entre: ['marins', 'cuisine-japonaise'],
    paires: [
      ['Saumon', 'Sashimi', 1],
      ['Pieuvre', 'Takoyaki', 2],
      ['Crevette', 'Tempura', 2],
    ],
  },
  {
    entre: ['marins', 'classiques-etrangers'],
    paires: [
      ['Cachalot', 'Moby Dick', 1],
      ['Baleine', 'Pinocchio', 2],
    ],
  },
  {
    entre: ['insectes', 'classiques-etrangers'],
    paires: [
      ['Cafard', 'La Métamorphose', 2],
      ['Mouche', 'Sa Majesté des mouches', 1],
    ],
  },
  {
    entre: ['insectes', 'papillons-coleopteres'],
    paires: [
      ['Mite', 'Sphinx tête-de-mort', 2],
      ['Libellule', 'Machaon', 2],
      ['Hanneton', 'Lucane cerf-volant', 2],
    ],
  },
  {
    entre: ['insectes', 'mathematiques'],
    paires: [
      ['Ruche', 'Hexagone', 1],
      ['Toile d’araignée', 'Spirale', 2],
    ],
  },
  {
    entre: ['insectes', 'medecine-hopital'],
    paires: [
      ['Moustique', 'Seringue', 1],
      ['Sangsue', 'Prise de sang', 2],
    ],
  },
  {
    entre: ['insectes', 'couture-tricot'],
    paires: [
      ['Mite', 'Pelote de laine', 2],
      ['Araignée', 'Métier à tisser', 2],
    ],
  },
  {
    entre: ['insectes', 'chine'],
    paires: [
      ['Ver à soie', 'Route de la soie', 2],
      ['Grillon', 'Combat de grillons', 3],
    ],
  },
  {
    entre: ['oiseaux', 'poesie'],
    paires: [
      ['Albatros', 'Baudelaire', 2],
      ['Cygne', 'Mallarmé', 3],
    ],
  },
  {
    entre: ['oiseaux', 'iles-archipels'],
    paires: [
      ['Dodo', 'Île Maurice', 2],
      ['Fou à pieds bleus', 'Galápagos', 2],
    ],
  },
  {
    entre: ['oiseaux', 'grands-scientifiques'],
    paires: [
      ['Pinson', 'Charles Darwin', 2],
      ['Oie', 'Konrad Lorenz', 3],
    ],
  },
  {
    entre: ['oiseaux', 'inventions-inventeurs'],
    paires: [['Pigeon voyageur', 'Télégraphe', 2]],
  },
  {
    entre: ['oiseaux', 'peintres-celebres'],
    paires: [
      ['Colombe', 'Picasso', 2],
      ['Corbeau', 'Van Gogh', 2],
    ],
  },
  {
    entre: ['oiseaux', 'royaume-uni'],
    paires: [
      ['Corbeau', 'Tour de Londres', 3],
      ['Rouge-gorge', 'Carte de Noël', 3],
    ],
  },
  // ——— Il était une fois ———
  {
    entre: ['mythologie', 'astronomie'],
    paires: [
      ['Mars (dieu)', 'Mars (planète)', 1],
      ['Vénus (déesse)', 'Vénus (planète)', 1],
      ['Pégase (mythe)', 'Pégase (constellation)', 2],
      ['Orion (chasseur)', 'Orion (constellation)', 2],
      ['Andromède (princesse)', 'Andromède (galaxie)', 2],
      ['Cerbère', 'Trou noir', 3],
    ],
  },
  {
    entre: ['mythologie', 'elements-chimiques'],
    paires: [
      ['Titan', 'Titane', 2],
      ['Hélios', 'Hélium', 2],
      ['Thor', 'Thorium', 2],
      ['Mercure (dieu)', 'Mercure (métal)', 1],
      ['Prométhée', 'Prométhium', 3],
      ['Tantale (supplice)', 'Tantale (métal)', 3],
      ['Niobé', 'Niobium', 3],
    ],
  },
  {
    entre: ['mythologie', 'organes-corps'],
    paires: [
      ['Achille', 'Tendon d’Achille', 1],
      ['Prométhée', 'Foie', 2],
      ['Atlas (titan)', 'Atlas (vertèbre)', 3],
    ],
  },
  {
    entre: ['mythologie', 'cerveau-sens'],
    paires: [
      ['Iris (déesse)', 'Iris (œil)', 2],
      ['Morphée', 'Sommeil', 2],
      ['Cyclope', 'Vision', 2],
      ['Écho (nymphe)', 'Ouïe', 3],
    ],
  },
  {
    entre: ['mythologie', 'fleurs-plantes'],
    paires: [
      ['Narcisse (mythe)', 'Narcisse (fleur)', 2],
      ['Hyacinthe', 'Jacinthe', 3],
      ['Daphné', 'Laurier', 3],
      ['Adonis', 'Anémone', 3],
    ],
  },
  {
    entre: ['mythologie', 'astrologie-zodiaque'],
    paires: [
      ['Centaure', 'Sagittaire', 1],
      ['Lion de Némée', 'Lion', 2],
      ['Toison d’or', 'Bélier', 3],
      ['Castor et Pollux', 'Gémeaux', 3],
      ['Ganymède', 'Verseau', 3],
    ],
  },
  {
    entre: ['mythologie', 'percy-jackson'],
    paires: [
      ['Poséidon', 'Percy Jackson', 1],
      ['Athéna', 'Annabeth', 2],
      ['Satyre', 'Grover', 2],
      ['Olympe', 'Colonie des Sang-Mêlé', 2],
      ['Arès', 'Clarisse', 3],
      ['Hermès', 'Luke', 3],
      ['Zeus', 'Thalia', 3],
    ],
  },
  {
    entre: ['mythologie', 'volcans-geologie'],
    paires: [
      ['Vulcain', 'Volcan', 1],
      ['Atlantide', 'Santorin', 2],
      ['Cyclope', 'Etna', 3],
    ],
  },
  {
    entre: ['mythologie', 'physique'],
    paires: [
      ['Écho (nymphe)', 'Écho (son)', 2],
      ['Icare', 'Gravité', 2],
      ['Atlas', 'Poids', 3],
    ],
  },
  {
    entre: ['contes', 'fables-la-fontaine'],
    paires: [
      ['Grand méchant loup', 'Le Loup et l’Agneau', 1],
      ['Chat botté', 'Maître Renard', 2],
      ['Trois Petits Cochons', 'La Cigale et la Fourmi', 2],
      ['Pinocchio', 'Le Corbeau et le Renard', 3],
    ],
  },
  {
    entre: ['contes', 'dieux-grecs'],
    paires: [
      ['Ogre', 'Cronos', 2],
      ['Prince charmant', 'Persée', 2],
      ['Belle au bois dormant', 'Endymion', 3],
    ],
  },
  {
    entre: ['contes', 'shakespeare'],
    paires: [
      ['Prince charmant', 'Roméo', 1],
      ['Sorcière', 'Sorcières de Macbeth', 2],
      ['Méchante reine', 'Lady Macbeth', 2],
      ['Fantôme', 'Spectre d’Hamlet', 2],
      ['Elfe', 'Puck', 2],
      ['Belle au bois dormant', 'Juliette', 3],
    ],
  },
  {
    entre: ['contes', 'litterature-francaise'],
    paires: [
      ['Cendrillon', 'Cosette', 2],
      ['Petit Poucet', 'Gavroche', 2],
      ['Géant', 'Gargantua', 2],
      ['Princesse', 'La Princesse de Clèves', 3],
    ],
  },
  {
    entre: ['contes', 'classiques-etrangers'],
    paires: [
      ['Vampire', 'Dracula', 1],
      ['Prince charmant', 'Monsieur Darcy', 2],
      ['Pinocchio', 'Frankenstein', 3],
    ],
  },
  {
    entre: ['contes', 'mythologie-japonaise'],
    paires: [
      ['Ogre', 'Oni', 1],
      ['Fantôme', 'Yūrei', 2],
      ['Sirène', 'Ningyo', 3],
      ['Dragon', 'Ryūjin', 3],
    ],
  },
  {
    entre: ['contes', 'mythologie-nordique'],
    paires: [
      ['Géant', 'Ymir', 2],
      ['Dragon', 'Fafnir', 2],
      ['Elfe', 'Alfheim', 3],
    ],
  },
  {
    entre: ['contes', 'monuments-du-monde'],
    paires: [
      ['Château enchanté', 'Neuschwanstein', 2],
      ['Haricot magique', 'Burj Khalifa', 2],
    ],
  },
  {
    entre: ['contes', 'arbres-forets'],
    paires: [
      ['Forêt enchantée', 'Brocéliande', 2],
      ['Haricot magique', 'Séquoia', 2],
    ],
  },
  {
    entre: ['moyen-age', 'japon-feodal'],
    paires: [
      ['Chevalier', 'Samouraï', 1],
      ['Épée', 'Katana', 1],
      ['Roi', 'Shogun', 1],
      ['Seigneur', 'Daimyo', 2],
      ['Château fort', 'Château d’Himeji', 2],
      ['Moine', 'Bonze', 3],
    ],
  },
  {
    entre: ['moyen-age', 'classiques-etrangers'],
    paires: [
      ['Chevalier', 'Don Quichotte', 1],
      ['Écuyer', 'Sancho Panza', 2],
      ['Château fort', 'Château de Dracula', 3],
    ],
  },
  {
    entre: ['moyen-age', 'romans-policiers'],
    paires: [
      ['Moine', 'Le Nom de la rose', 2],
      ['Moine', 'Frère Cadfael', 2],
    ],
  },
  {
    entre: ['moyen-age', 'villes-de-france'],
    paires: [
      ['Remparts', 'Carcassonne', 2],
      ['Pape', 'Avignon', 2],
      ['Sacre', 'Reims', 2],
    ],
  },
  {
    entre: ['moyen-age', 'royaume-uni'],
    paires: [
      ['Château fort', 'Château de Windsor', 2],
      ['Roi', 'Richard Cœur de Lion', 2],
    ],
  },
  {
    entre: ['moyen-age', 'renaissance'],
    paires: [
      ['Enluminure', 'Imprimerie', 2],
      ['Château fort', 'Chambord', 2],
    ],
  },
  {
    entre: ['pirates', 'grandes-explorations'],
    paires: [
      ['Corsaire', 'Conquistador', 2],
      ['Trésor', 'Eldorado', 2],
      ['Île déserte', 'Nouveau Monde', 2],
      ['Capitaine', 'Magellan', 2],
    ],
  },
  {
    entre: ['pirates', 'classiques-etrangers'],
    paires: [
      ['Île déserte', 'Robinson Crusoé', 1],
      ['Carte au trésor', 'L’Île au trésor', 2],
      ['Jambe de bois', 'Capitaine Achab', 2],
    ],
  },
  {
    entre: ['pirates', 'fonds-marins'],
    paires: [
      ['Kraken', 'Calamar géant', 2],
      ['Perle', 'Huître perlière', 2],
      ['Serpent de mer', 'Régalec', 3],
    ],
  },
  {
    entre: ['pirates', 'iles-archipels'],
    paires: [
      ['Repaire', 'Île de la Tortue', 2],
      ['Île au trésor', 'Île Cocos', 3],
    ],
  },
  {
    entre: ['pirates', 'fleuves-mers-oceans'],
    paires: [
      ['Tempête en mer', 'Triangle des Bermudes', 2],
      ['Galion', 'Mer des Caraïbes', 2],
      ['Naufrage', 'Cap Horn', 2],
    ],
  },
  {
    entre: ['pirates', 'astronomie'],
    paires: [
      ['Longue-vue', 'Lunette astronomique', 1],
      ['Sextant', 'Étoile polaire', 2],
    ],
  },
  {
    entre: ['pirates', 'villes-de-france'],
    paires: [
      ['Corsaire', 'Saint-Malo', 2],
      ['Flibustier', 'La Rochelle', 3],
    ],
  },
  {
    entre: ['pirates', 'philosophes'],
    paires: [['Tonneau', 'Diogène', 2]],
  },
  {
    entre: ['prehistoire', 'sculpture-street-art'],
    paires: [
      ['Peinture rupestre', 'Graffiti', 1],
      ['Main négative', 'Pochoir', 2],
      ['Vénus de Willendorf', 'Vénus de Milo', 2],
    ],
  },
  {
    entre: ['prehistoire', 'monuments-du-monde'],
    paires: [
      ['Dolmen', 'Stonehenge', 1],
      ['Menhir', 'Moaï', 2],
    ],
  },
  {
    entre: ['prehistoire', 'regions-de-france'],
    paires: [
      ['Menhir', 'Bretagne', 1],
      ['Peinture rupestre', 'Périgord', 2],
    ],
  },
  {
    entre: ['prehistoire', 'fonds-marins'],
    paires: [
      ['Mégalodon', 'Requin-baleine', 2],
      ['Ammonite', 'Nautile', 2],
      ['Fossile', 'Cœlacanthe', 3],
    ],
  },
  {
    entre: ['prehistoire', 'reptiles-amphibiens'],
    paires: [
      ['Dinosaure', 'Dragon de Komodo', 1],
      ['Tricératops', 'Caméléon de Jackson', 3],
    ],
  },
  {
    entre: ['prehistoire', 'rapaces-oiseaux-monde'],
    paires: [
      ['Dinosaure', 'Casoar', 2],
      ['Ptérodactyle', 'Condor des Andes', 2],
      ['Archéoptéryx', 'Hoatzin', 3],
    ],
  },
  {
    entre: ['prehistoire', 'animaux-polaires'],
    paires: [
      ['Mammouth', 'Bœuf musqué', 2],
      ['Glaciation', 'Banquise', 2],
    ],
  },
  {
    entre: ['prehistoire', 'philosophes'],
    paires: [['Caverne', 'Platon', 2]],
  },
  {
    entre: ['prehistoire', 'primates'],
    paires: [
      ['Homme des cavernes', 'Gorille', 1],
      ['Néandertalien', 'Chimpanzé', 2],
    ],
  },
  {
    entre: ['prehistoire', 'pierres-mineraux'],
    paires: [
      ['Silex', 'Obsidienne', 2],
      ['Pierre taillée', 'Diamant taillé', 2],
    ],
  },
  {
    entre: ['far-west', 'etats-unis'],
    paires: [
      ['Cow-boy', 'Texas', 1],
      ['Saloon', 'Las Vegas', 2],
      ['Diligence', 'Route 66', 2],
      ['Ruée vers l’or', 'Silicon Valley', 2],
      ['Totem', 'Mont Rushmore', 3],
    ],
  },
  {
    entre: ['far-west', 'montagnes-deserts'],
    paires: [
      ['Ville fantôme', 'Vallée de la Mort', 2],
      ['Canyon', 'Monument Valley', 2],
    ],
  },
  {
    entre: ['far-west', 'amerique-latine'],
    paires: [
      ['Ranch', 'Pampa', 2],
      ['Lasso', 'Bolas', 3],
      ['Hors-la-loi', 'Pancho Villa', 3],
    ],
  },
  {
    entre: ['far-west', 'canada-quebec'],
    paires: [
      ['Shérif', 'Police montée', 2],
      ['Trappeur', 'Coureur des bois', 2],
      ['Chercheur d’or', 'Klondike', 3],
    ],
  },
  {
    entre: ['far-west', 'japon-feodal'],
    paires: [
      ['Chasseur de primes', 'Rōnin', 2],
      ['Saloon', 'Maison de thé', 3],
    ],
  },
  {
    entre: ['annees-folles', 'belle-epoque'],
    paires: [
      ['Charleston', 'French cancan', 1],
      ['Joséphine Baker', 'La Goulue', 2],
      ['Cabaret', 'Moulin Rouge', 2],
    ],
  },
  {
    entre: ['annees-folles', 'architecture'],
    paires: [['Gratte-ciel', 'Art déco', 2]],
  },
  {
    entre: ['annees-folles', 'etats-unis'],
    paires: [
      ['Jazz', 'La Nouvelle-Orléans', 2],
      ['Krach boursier', 'Wall Street', 2],
      ['Gangster', 'Chicago', 2],
    ],
  },
  {
    entre: ['annees-folles', 'mode-haute-couture'],
    paires: [
      ['Robe à franges', 'Petite robe noire', 2],
      ['Garçonne', 'Coco Chanel', 2],
    ],
  },
  {
    entre: ['annees-folles', 'classiques-etrangers'],
    paires: [['Millionnaire', 'Gatsby le Magnifique', 2]],
  },
  // ——— À table ———
  {
    entre: ['cuisine', 'villes-de-france'],
    paires: [
      ['Moutarde', 'Dijon', 1],
      ['Bouillabaisse', 'Marseille', 1],
      ['Quenelle', 'Lyon', 2],
      ['Cassoulet', 'Toulouse', 2],
      ['Andouillette', 'Troyes', 3],
    ],
  },
  {
    entre: ['cuisine', 'regions-de-france'],
    paires: [
      ['Choucroute', 'Alsace', 1],
      ['Ratatouille', 'Provence', 1],
      ['Quiche', 'Lorraine', 1],
      ['Bœuf bourguignon', 'Bourgogne', 1],
      ['Tartiflette', 'Savoie', 2],
      ['Piperade', 'Pays basque', 2],
    ],
  },
  {
    entre: ['cuisine', 'rois-reines-de-france'],
    paires: [
      ['Poule au pot', 'Henri IV', 2],
      ['Béchamel', 'Louis XIV', 3],
    ],
  },
  {
    entre: ['desserts', 'villes-de-france'],
    paires: [
      ['Calisson', 'Aix-en-Provence', 2],
      ['Nougat', 'Montélimar', 2],
      ['Canelé', 'Bordeaux', 2],
      ['Paris-Brest', 'Brest', 2],
      ['Bergamote', 'Nancy', 3],
    ],
  },
  {
    entre: ['desserts', 'litterature-francaise'],
    paires: [['Madeleine', 'Proust', 1]],
  },
  {
    entre: ['desserts', 'litterature-jeunesse'],
    paires: [
      ['Tablette de chocolat', 'Willy Wonka', 1],
      ['Gâteau', 'Alice', 2],
    ],
  },
  {
    entre: ['desserts', 'andersen-grimm'],
    paires: [
      ['Pain d’épices', 'Hansel et Gretel', 1],
      ['Galette', 'Le Petit Chaperon rouge', 1],
    ],
  },
  {
    entre: ['desserts', 'rois-reines-de-france'],
    paires: [
      ['Brioche', 'Marie-Antoinette', 1],
      ['Galette des rois', 'Roi', 1],
    ],
  },
  {
    entre: ['desserts', 'montagnes-deserts'],
    paires: [
      ['Mont-Blanc (dessert)', 'Mont Blanc (sommet)', 2],
      ['Forêt-noire (gâteau)', 'Forêt-Noire (massif)', 2],
    ],
  },
  {
    entre: ['fromages', 'regions-de-france'],
    paires: [
      ['Camembert', 'Normandie', 1],
      ['Comté', 'Franche-Comté', 1],
      ['Roquefort', 'Occitanie', 2],
      ['Munster', 'Alsace', 2],
      ['Brie', 'Île-de-France', 2],
      ['Cantal', 'Auvergne', 2],
      ['Brocciu', 'Corse', 3],
    ],
  },
  {
    entre: ['fromages', 'fables-la-fontaine'],
    paires: [
      ['Camembert', 'Maître Corbeau', 1],
      ['Fromage', 'Le Corbeau et le Renard', 1],
    ],
  },
  {
    entre: ['fruits-legumes', 'dieux-grecs'],
    paires: [
      ['Grenade', 'Perséphone', 2],
      ['Olive', 'Athéna', 2],
      ['Raisin', 'Dionysos', 2],
      ['Pomme', 'Éris', 3],
    ],
  },
  {
    entre: ['fruits-legumes', 'grands-scientifiques'],
    paires: [
      ['Pomme', 'Isaac Newton', 1],
      ['Petit pois', 'Gregor Mendel', 3],
    ],
  },
  {
    entre: ['fruits-legumes', 'andersen-grimm'],
    paires: [
      ['Pomme', 'Blanche-Neige', 1],
      ['Raiponce (salade)', 'Raiponce (conte)', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'peintres-celebres'],
    paires: [
      ['Pomme', 'Magritte', 2],
      ['Banane', 'Andy Warhol', 2],
      ['Chou-fleur', 'Arcimboldo', 3],
    ],
  },
  {
    entre: ['boissons', 'azteques-mayas'],
    paires: [['Chocolat chaud', 'Xocolatl', 3]],
  },
  // ——— La maison ———
  {
    entre: ['ustensiles', 'dieux-grecs'],
    paires: [
      ['Fourchette', 'Trident', 1],
      ['Faucille', 'Cronos', 2],
    ],
  },
  {
    entre: ['ustensiles', 'inventions-inventeurs'],
    paires: [
      ['Cocotte-minute', 'Denis Papin', 2],
      ['Micro-ondes', 'Radar', 3],
    ],
  },
  {
    entre: ['ustensiles', 'magie-sorcellerie'],
    paires: [
      ['Marmite', 'Chaudron', 1],
      ['Balai', 'Balai volant', 1],
    ],
  },
  {
    entre: ['objets', 'inventions-inventeurs'],
    paires: [
      ['Ampoule', 'Thomas Edison', 1],
      ['Téléphone', 'Graham Bell', 1],
      ['Appareil photo', 'Niépce', 2],
    ],
  },
  {
    entre: ['objets', 'magie-sorcellerie'],
    paires: [
      ['Boule à neige', 'Boule de cristal', 1],
      ['Bâton', 'Baguette magique', 1],
    ],
  },
  {
    entre: ['objets', 'litterature-jeunesse'],
    paires: [
      ['Parapluie', 'Mary Poppins', 1],
      ['Valise', 'Paddington', 2],
    ],
  },
  {
    entre: ['objets', 'egypte-ancienne'],
    paires: [
      ['Clé', 'Ankh', 2],
      ['Coffre', 'Sarcophage', 2],
    ],
  },
  {
    entre: ['vetements', 'royaume-uni'],
    paires: [
      ['Jupe plissée', 'Kilt', 1],
      ['Bonnet', 'Bonnet à poils', 2],
    ],
  },
  {
    entre: ['vetements', 'japon-feodal'],
    paires: [
      ['Peignoir', 'Kimono', 1],
      ['Tongs', 'Geta', 2],
    ],
  },
  {
    entre: ['vetements', 'chevaliers-chateaux'],
    paires: [
      ['Pull', 'Cotte de mailles', 2],
      ['Gants', 'Gantelet', 2],
    ],
  },
  {
    entre: ['vetements', 'amerique-latine'],
    paires: [
      ['Châle', 'Poncho', 2],
      ['Chapeau', 'Sombrero', 1],
      ['Bonnet', 'Chullo', 3],
    ],
  },
  {
    entre: ['vetements', 'inde'],
    paires: [
      ['Robe', 'Sari', 1],
      ['Écharpe', 'Turban', 2],
    ],
  },
  {
    entre: ['bricolage', 'mythologie-nordique'],
    paires: [
      ['Marteau', 'Mjöllnir', 1],
      ['Enclume', 'Forge des nains', 2],
    ],
  },
  {
    entre: ['bricolage', 'dieux-grecs'],
    paires: [
      ['Enclume', 'Héphaïstos', 2],
      ['Ficelle', 'Fil d’Ariane', 2],
    ],
  },
  {
    entre: ['bricolage', 'medecine-hopital'],
    paires: [
      ['Perceuse', 'Fraise de dentiste', 2],
      ['Scie', 'Scalpel', 2],
      ['Mastic', 'Plombage', 3],
    ],
  },
  {
    entre: ['jardin', 'peintres-celebres'],
    paires: [
      ['Nénuphar', 'Monet', 1],
      ['Tournesol', 'Van Gogh', 1],
    ],
  },
  {
    entre: ['jardin', 'litterature-jeunesse'],
    paires: [
      ['Rose', 'Le Petit Prince', 2],
      ['Potager', 'Pierre Lapin', 2],
    ],
  },
  // ——— Au grand air ———
  {
    entre: ['meteo', 'dieux-grecs'],
    paires: [
      ['Éclair', 'Zeus', 1],
      ['Vent', 'Éole', 2],
      ['Tempête', 'Poséidon', 3],
      ['Arc-en-ciel', 'Iris', 3],
    ],
  },
  {
    entre: ['meteo', 'mythologie-nordique'],
    paires: [
      ['Tonnerre', 'Thor', 1],
      ['Arc-en-ciel', 'Bifröst', 2],
      ['Glace', 'Géant de givre', 2],
    ],
  },
  {
    entre: ['meteo', 'mythologie-japonaise'],
    paires: [
      ['Tonnerre', 'Raijin', 2],
      ['Vent', 'Fujin', 2],
      ['Tempête', 'Susanoo', 3],
    ],
  },
  {
    entre: ['meteo', 'physique'],
    paires: [
      ['Éclair', 'Électricité statique', 2],
      ['Arc-en-ciel', 'Prisme', 2],
      ['Tonnerre', 'Mur du son', 3],
    ],
  },
  {
    entre: ['meteo', 'ecologie-energies'],
    paires: [
      ['Vent', 'Éolienne', 1],
      ['Soleil', 'Panneau solaire', 1],
    ],
  },
  {
    entre: ['meteo', 'azteques-mayas'],
    paires: [
      ['Pluie', 'Tlaloc', 3],
      ['Soleil', 'Tonatiuh', 3],
    ],
  },
  {
    entre: ['montagne', 'races-de-chiens'],
    paires: [
      ['Avalanche', 'Saint-Bernard', 2],
      ['Chalet', 'Bouvier bernois', 2],
      ['Traîneau', 'Malamute', 3],
    ],
  },
  {
    entre: ['plage', 'races-de-chiens'],
    paires: [['Maître-nageur', 'Terre-neuve', 2]],
  },
  {
    entre: ['plage', 'iles-archipels'],
    paires: [
      ['Surf', 'Hawaï', 1],
      ['Paréo', 'Tahiti', 2],
    ],
  },
  {
    entre: ['plage', 'meteo-extreme'],
    paires: [
      ['Vague', 'Tsunami', 1],
      ['Coup de soleil', 'Canicule', 2],
    ],
  },
  {
    entre: ['transports', 'inventions-inventeurs'],
    paires: [
      ['Avion', 'Frères Wright', 1],
      ['Hélicoptère', 'Léonard de Vinci', 2],
      ['Vélo', 'Draisienne', 2],
    ],
  },
  {
    entre: ['transports', 'science-fiction-en-livres'],
    paires: [
      ['Sous-marin', 'Nautilus', 1],
      ['Montgolfière', 'Cinq semaines en ballon', 2],
    ],
  },
  // ——— Les savoirs ———
  {
    entre: ['metiers', 'medecine-hopital'],
    paires: [
      ['Pompier', 'Urgentiste', 1],
      ['Photographe', 'Radiologue', 2],
      ['Détective', 'Médecin légiste', 2],
      ['Mécanicien', 'Chirurgien', 2],
      ['Plombier', 'Cardiologue', 3],
      ['Électricien', 'Neurologue', 3],
    ],
  },
  {
    entre: ['metiers', 'peintres-celebres'],
    paires: [
      ['Peintre en bâtiment', 'Pollock', 2],
      ['Danseur', 'Degas', 2],
      ['Horloger', 'Dalí', 2],
      ['Boucher (métier)', 'Boucher (peintre)', 3],
    ],
  },
  {
    entre: ['metiers', 'moliere-theatre'],
    paires: [
      ['Médecin', 'Le Médecin malgré lui', 1],
      ['Majordome', 'Scapin', 2],
      ['Pharmacien', 'Le Malade imaginaire', 2],
      ['Banquier', 'Harpagon', 2],
    ],
  },
  {
    entre: ['metiers', 'fables-la-fontaine'],
    paires: [
      ['Chanteur', 'Maître Corbeau', 2],
      ['Fermière', 'La Laitière', 2],
      ['Livreur', 'L’Âne chargé d’éponges', 3],
    ],
  },
  {
    entre: ['metiers', 'romans-policiers'],
    paires: [
      ['Détective', 'Hercule Poirot', 1],
      ['Policier', 'Commissaire Maigret', 1],
      ['Cambrioleur', 'Arsène Lupin', 1],
      ['Journaliste', 'Rouletabille', 2],
    ],
  },
  {
    entre: ['metiers', 'conquete-spatiale'],
    paires: [
      ['Astronaute', 'Thomas Pesquet', 1],
      ['Pilote', 'Neil Armstrong', 1],
    ],
  },
  {
    entre: ['metiers', 'japon-feodal'],
    paires: [
      ['Espion', 'Ninja', 1],
      ['Garde du corps', 'Samouraï', 2],
    ],
  },
  {
    entre: ['metiers', 'noel'],
    paires: [
      ['Livreur', 'Père Noël', 1],
      ['Fabricant de jouets', 'Lutin', 1],
      ['Facteur', 'Lettre au Père Noël', 2],
    ],
  },
  {
    entre: ['metiers', 'egypte-ancienne'],
    paires: [
      ['Comptable', 'Scribe', 2],
      ['Maçon', 'Bâtisseur de pyramides', 2],
      ['Architecte', 'Imhotep', 3],
    ],
  },
  {
    entre: ['espace', 'dieux-grecs'],
    paires: [
      ['Fusée', 'Icare', 2],
      ['Terre', 'Atlas', 2],
      ['Lune', 'Séléné', 3],
      ['Comète', 'Phaéton', 3],
    ],
  },
  {
    entre: ['espace', 'egypte-ancienne'],
    paires: [
      ['Lune', 'Khonsou', 3],
      ['Astéroïde', 'Apophis', 3],
    ],
  },
  {
    entre: ['espace', 'mythologie-japonaise'],
    paires: [
      ['Soleil', 'Amaterasu', 2],
      ['Lune', 'Tsukuyomi', 3],
    ],
  },
  {
    entre: ['espace', 'conquete-spatiale'],
    paires: [
      ['Lune', 'Apollo 11', 1],
      ['Mars', 'Perseverance', 2],
      ['Soucoupe volante', 'Spoutnik', 2],
      ['Extraterrestre', 'Laïka', 2],
      ['Comète', 'Rosetta', 3],
      ['Saturne', 'Cassini', 3],
    ],
  },
  {
    entre: ['espace', 'science-fiction-en-livres'],
    paires: [
      ['Extraterrestre', 'La Guerre des mondes', 1],
      ['Lune', 'De la Terre à la Lune', 2],
      ['Mars', 'Chroniques martiennes', 2],
      ['Planète', 'Arrakis', 2],
      ['Robot', 'Isaac Asimov', 2],
      ['Clone', 'Le Meilleur des mondes', 2],
    ],
  },
  {
    entre: ['espace', 'litterature-jeunesse'],
    paires: [['Astéroïde', 'Le Petit Prince', 1]],
  },
  {
    entre: ['espace', 'grands-scientifiques'],
    paires: [
      ['Télescope', 'Galilée', 1],
      ['Comète', 'Edmond Halley', 3],
      ['Planète', 'Copernic', 2],
    ],
  },
  {
    entre: ['espace', 'astrologie-zodiaque'],
    paires: [
      ['Télescope', 'Boule de cristal', 2],
      ['Astronome', 'Cartomancienne', 2],
    ],
  },
  {
    entre: ['espace', 'regions-de-france'],
    paires: [
      ['Fusée', 'Guyane', 2],
      ['Cosmodrome', 'Kourou', 2],
    ],
  },
  {
    entre: ['ecole-bureau', 'langues-ecritures'],
    paires: [
      ['Cahier', 'Papyrus', 2],
      ['Stylo plume', 'Calligraphie', 2],
      ['Ardoise', 'Tablette d’argile', 2],
    ],
  },
  {
    entre: ['ecole-bureau', 'litterature-jeunesse'],
    paires: [
      ['Cancre', 'Le Petit Nicolas', 2],
      ['Bibliothèque', 'Matilda', 2],
    ],
  },
  {
    entre: ['corps-sante', 'moliere-theatre'],
    paires: [
      ['Nez', 'Cyrano de Bergerac', 1],
      ['Hypocondriaque', 'Argan', 2],
    ],
  },
  {
    entre: ['corps-sante', 'litterature-francaise'],
    paires: [
      ['Bosse', 'Quasimodo', 1],
      ['Long nez', 'Cyrano', 1],
    ],
  },
  {
    entre: ['corps-sante', 'egypte-ancienne'],
    paires: [
      ['Bandage', 'Momie', 1],
      ['Embaumement', 'Momie', 2],
    ],
  },
  {
    entre: ['corps-sante', 'grands-scientifiques'],
    paires: [
      ['Vaccin', 'Louis Pasteur', 1],
      ['Antibiotique', 'Alexander Fleming', 2],
      ['Radiographie', 'Röntgen', 3],
    ],
  },
  {
    entre: ['corps-sante', 'sculpture-street-art'],
    paires: [
      ['Bras cassé', 'Vénus de Milo', 2],
      ['Mal de tête', 'Le Penseur', 2],
    ],
  },
  {
    entre: ['sciences', 'magie-sorcellerie'],
    paires: [
      ['Chimie', 'Alchimie', 1],
      ['Éprouvette', 'Potion', 2],
      ['Laboratoire', 'Grimoire', 3],
    ],
  },
  {
    entre: ['emotions', 'cerveau-sens'],
    paires: [
      ['Joie', 'Dopamine', 2],
      ['Stress', 'Adrénaline', 2],
      ['Peur', 'Amygdale', 3],
      ['Amour', 'Ocytocine', 3],
    ],
  },
  {
    entre: ['emotions', 'peintres-celebres'],
    paires: [
      ['Angoisse', 'Munch', 2],
      ['Tristesse', 'Période bleue', 3],
    ],
  },
  {
    entre: ['emotions', 'shakespeare'],
    paires: [
      ['Jalousie', 'Othello', 1],
      ['Coup de foudre', 'Roméo et Juliette', 1],
      ['Doute', 'Hamlet', 2],
      ['Ambition', 'Macbeth', 2],
    ],
  },
  {
    entre: ['emotions', 'philosophes'],
    paires: [
      ['Bonheur', 'Épicure', 2],
      ['Doute', 'Descartes', 2],
    ],
  },
  {
    entre: ['emotions', 'moliere-theatre'],
    paires: [
      ['Mensonge', 'Tartuffe', 2],
      ['Colère', 'Le Misanthrope', 2],
    ],
  },
  // ——— Les loisirs ———
  {
    entre: ['sport', 'grece-antique'],
    paires: [
      ['Jeux olympiques', 'Olympie', 1],
      ['Flamme olympique', 'Prométhée', 3],
      ['Médaille d’or', 'Couronne de laurier', 2],
    ],
  },
  {
    entre: ['sport', 'rome-antique'],
    paires: [
      ['Course automobile', 'Course de chars', 2],
      ['Stade', 'Circus Maximus', 2],
    ],
  },
  {
    entre: ['jeux', 'chevaliers-chateaux'],
    paires: [
      ['Tour (échecs)', 'Donjon', 2],
      ['Cavalier (échecs)', 'Destrier', 2],
      ['Fou (échecs)', 'Bouffon', 2],
      ['Pion', 'Fantassin', 3],
    ],
  },
  {
    entre: ['jeux', 'rome-antique'],
    paires: [
      ['Dés', 'Alea jacta est', 2],
      ['Roi de carreau', 'Jules César', 3],
    ],
  },
  {
    entre: ['jeux', 'rois-reines-de-france'],
    paires: [['Roi de cœur', 'Charlemagne', 3]],
  },
  {
    entre: ['jeux', 'mathematiques'],
    paires: [
      ['Dés', 'Probabilités', 2],
      ['Sudoku', 'Carré magique', 2],
    ],
  },
  {
    entre: ['jeux', 'physique'],
    paires: [
      ['Toupie', 'Gyroscope', 2],
      ['Balançoire', 'Pendule', 2],
      ['Bascule', 'Levier', 2],
    ],
  },
  {
    entre: ['jeux', 'courants-artistiques'],
    paires: [['Cubes', 'Cubisme', 2]],
  },
  {
    entre: ['instruments', 'dieux-grecs'],
    paires: [
      ['Flûte', 'Pan', 2],
      ['Harpe', 'Orphée', 2],
      ['Trompette', 'Triton', 3],
    ],
  },
  {
    entre: ['instruments', 'royaume-uni'],
    paires: [
      ['Cornemuse', 'Écosse', 1],
      ['Cloche', 'Big Ben', 1],
    ],
  },
  {
    entre: ['instruments', 'inde'],
    paires: [
      ['Guitare', 'Sitar', 1],
      ['Tambour', 'Tabla', 2],
    ],
  },
  {
    entre: ['musique-danse', 'amerique-latine'],
    paires: [
      ['Samba', 'Rio de Janeiro', 1],
      ['Tango', 'Buenos Aires', 1],
      ['Salsa', 'Cuba', 2],
    ],
  },
  {
    entre: ['cinema', 'inde'],
    paires: [
      ['Comédie musicale', 'Bollywood', 1],
      ['Acteur', 'Shah Rukh Khan', 2],
    ],
  },
  {
    entre: ['cinema', 'belle-epoque'],
    paires: [
      ['Projecteur', 'Frères Lumière', 2],
      ['Effets spéciaux', 'Georges Méliès', 2],
    ],
  },
  {
    entre: ['fetes', 'amerique-latine'],
    paires: [
      ['Halloween', 'Día de los Muertos', 2],
      ['Mardi gras', 'Carnaval de Rio', 1],
    ],
  },
  {
    entre: ['fetes', 'inde'],
    paires: [
      ['Carnaval', 'Holi', 2],
      ['Feu d’artifice', 'Diwali', 2],
    ],
  },
  {
    entre: ['fetes', 'etats-unis'],
    paires: [
      ['14 Juillet', '4 Juillet', 1],
      ['Mardi gras', 'La Nouvelle-Orléans', 2],
      ['Repas de Noël', 'Thanksgiving', 2],
    ],
  },
  // ——— Nouveaux liens ———
  {
    entre: ['corps-sante', 'maquillage-beaute'],
    paires: [
      ['Cils', 'Mascara', 1],
      ['Ongles', 'Vernis à ongles', 1],
      ['Joues', 'Fard à joues', 2],
    ],
  },
  {
    entre: ['cuisine', 'cuisine-asiatique'],
    paires: [
      ['Sandwich', 'Banh mi', 1],
      ['Pot-au-feu', 'Phở', 2],
      ['Fondue savoyarde', 'Fondue chinoise', 1],
      ['Riz au lait', 'Riz gluant à la mangue', 2],
    ],
  },
  {
    entre: ['cuisine', 'cuisine-latino'],
    paires: [
      ['Crêpe', 'Tortilla de blé', 1],
      ['Chausson', 'Empanada', 1],
      ['Croque-monsieur', 'Quesadilla', 1],
    ],
  },
  {
    entre: ['desserts', 'cuisine-latino'],
    paires: [
      ['Crème caramel', 'Tres leches', 2],
      ['Sablé', 'Alfajor', 2],
    ],
  },
  {
    entre: ['fetes', 'climats-saisons-monde'],
    paires: [
      ['Noël', 'Noël en été', 1],
    ],
  },
  {
    entre: ['espace', 'climats-saisons-monde'],
    paires: [
      ['Soleil', 'Soleil de minuit', 1],
      ['Aurore boréale', 'Nuit polaire', 2],
    ],
  },
  {
    entre: ['ecole-bureau', 'philosophes'],
    paires: [
      ['Professeur particulier', 'Aristote', 2],
      ['Dissertation', 'Sartre', 2],
    ],
  },
  {
    entre: ['transports', 'grandes-explorations'],
    paires: [
      ['Paquebot', 'Caravelle', 1],
      ['Voilier', 'Santa María', 2],
    ],
  },
  {
    entre: ['objets', 'grandes-explorations'],
    paires: [
      ['Montre', 'Sablier', 2],
      ['Carte routière', 'Portulan', 3],
    ],
  },
  {
    entre: ['vetements', 'rome-antique'],
    paires: [
      ['Robe de chambre', 'Toge', 1],
    ],
  },
  {
    entre: ['jeux', 'egypte-ancienne'],
    paires: [
      ['Jeu de dames', 'Senet', 2],
    ],
  },
  {
    entre: ['instruments', 'grece-antique'],
    paires: [
      ['Flûte', 'Aulos', 2],
    ],
  },
  {
    entre: ['fetes', 'chine'],
    paires: [
      ['Nouvel An', 'Nouvel An chinois', 1],
      ['Carnaval', 'Danse du lion', 2],
      ['Étrennes', 'Enveloppe rouge', 2],
    ],
  },
  {
    entre: ['fetes', 'rome-antique'],
    paires: [
      ['Carnaval', 'Saturnales', 2],
    ],
  },
  {
    entre: ['ferme', 'dieux-grecs'],
    paires: [
      ['Chèvre', 'Pan', 2],
      ['Vache', 'Io', 3],
      ['Cheval', 'Poséidon', 2],
    ],
  },
  {
    entre: ['animaux', 'dieux-grecs'],
    paires: [
      ['Serpent', 'Asclépios', 2],
      ['Biche', 'Artémis', 2],
      ['Ours', 'Callisto', 3],
    ],
  },
  {
    entre: ['insectes', 'fables-la-fontaine'],
    paires: [
      ['Cigale', 'La Cigale et la Fourmi', 1],
      ['Moucheron', 'Le Lion et le Moucheron', 2],
      ['Mouche', 'Le Coche et la Mouche', 3],
    ],
  },
  {
    entre: ['oiseaux', 'fables-la-fontaine'],
    paires: [
      ['Corbeau', 'Maître Corbeau', 1],
      ['Coq', 'Le Coq et la Perle', 2],
      ['Cigogne', 'Le Renard et la Cigogne', 1],
      ['Pigeon', 'Les Deux Pigeons', 2],
      ['Paon', 'Le Geai paré', 3],
    ],
  },
  {
    entre: ['marins', 'mythologie-nordique'],
    paires: [
      ['Serpent de mer', 'Jörmungand', 2],
    ],
  },
  {
    entre: ['meteo', 'grece-antique'],
    paires: [
      ['Éclair', 'Foudre de Zeus', 1],
      ['Vent du nord', 'Borée', 3],
      ['Tonnerre', 'Cyclopes', 3],
    ],
  },
  {
    entre: ['espace', 'mythologie-nordique'],
    paires: [
      ['Soleil', 'Sól', 3],
      ['Lune', 'Máni', 3],
      ['Éclipse', 'Sköll et Hati', 3],
    ],
  },
  {
    entre: ['fleurs-plantes', 'contes'],
    paires: [
      ['Rose', 'La Belle et la Bête', 1],
      ['Haricot', 'Jack', 1],
      ['Pois', 'Princesse au petit pois', 1],
    ],
  },
  {
    entre: ['pierres-mineraux', 'contes'],
    paires: [
      ['Diamant', 'Les Fées (Perrault)', 3],
      ['Cristal', 'Pantoufle de verre', 2],
    ],
  },
  {
    entre: ['animaux-foret', 'contes'],
    paires: [
      ['Loup', 'Le Petit Chaperon rouge', 1],
      ['Ours', 'Boucle d’or', 1],
      ['Renard', 'Le Roman de Renart', 2],
    ],
  },
];
