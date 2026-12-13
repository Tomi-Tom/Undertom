/**
 * Liens de la troisième vague : ceux qui touchent les nouveaux thèmes.
 * Voir `docs/BIBLIOTHEQUE.md`, « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_V3_AUTRES: readonly Lien[] = [
  // --- Sport ---
  {
    entre: ['escrime', 'alexandre-dumas'],
    paires: [
      ['Masque d’escrime', 'Masque de fer', 1],
      ['Épéiste', 'Mousquetaire', 1],
      ['Fleuret', 'Rapière', 2],
      ['En garde', 'Tous pour un', 2],
      ['Maître d’armes', 'Capitaine de Tréville', 3],
    ],
  },
  {
    entre: ['escrime', 'star-wars'],
    paires: [
      ['Sabre d’escrime', 'Sabre laser', 1],
      ['Maître d’armes', 'Maître Jedi', 1],
      ['Masque d’escrime', 'Casque de Dark Vador', 2],
      ['Tenue blanche', 'Stormtrooper', 2],
    ],
  },
  {
    entre: ['escrime', 'chevaliers-chateaux'],
    paires: [
      ['Épée (escrime)', 'Épée (chevalier)', 1],
      ['Plastron', 'Cuirasse', 1],
      ['Masque d’escrime', 'Heaume', 1],
      ['Poule', 'Tournoi', 2],
      ['Salut', 'Adoubement', 2],
    ],
  },
  {
    entre: ['catch-wwe', 'sumo-luttes'],
    paires: [
      ['Yokozuna (catch)', 'Yokozuna (sumo)', 1],
      ['Andre the Giant', 'Akebono', 2],
      ['Musique d’entrée', 'Lancer de sel', 2],
      ['Ceinture de champion', 'Tsuna', 3],
    ],
  },
  {
    entre: ['catch-wwe', 'marvel'],
    paires: [
      ['Hulk Hogan', 'Hulk', 1],
      ['Batista', 'Drax', 2],
      ['Undertaker', 'Ghost Rider', 2],
    ],
  },
  {
    entre: ['catch-wwe', 'dc-comics'],
    paires: [
      ['The Rock', 'Black Adam', 1],
      ['John Cena', 'Peacemaker', 2],
      ['Lucha libre', 'Bane', 3],
    ],
  },
  {
    entre: ['catch-wwe', 'metiers'],
    paires: [
      ['Undertaker', 'Croque-mort', 1],
      ['Big Boss Man', 'Gardien de prison', 3],
      ['Kane', 'Dentiste', 3],
    ],
  },
  {
    entre: ['catch-wwe', 'tekken'],
    paires: [
      ['Rey Mysterio', 'King', 2],
      ['Lucha libre', 'Armor King', 3],
    ],
  },
  {
    entre: ['catch-wwe', 'street-fighter'],
    paires: [
      ['Andre the Giant', 'Hugo', 3],
      ['Lucha libre', 'El Fuerte', 3],
    ],
  },
  {
    entre: ['catch-wwe', 'pokemon'],
    paires: [
      ['Lucha libre', 'Brutalibré', 2],
      ['Ceinture de champion', 'Badge d’arène', 2],
    ],
  },
  {
    entre: ['sumo-luttes', 'street-fighter'],
    paires: [
      ['Sumotori', 'E. Honda', 1],
      ['Aleksandr Karelin', 'Zangief', 2],
    ],
  },
  {
    entre: ['sumo-luttes', 'pokemon'],
    paires: [
      ['Sumotori', 'Hariyama', 2],
      ['Lutteur', 'Mackogneur', 2],
    ],
  },
  {
    entre: ['hockey-sur-glace', 'sports-d-hiver'],
    paires: [
      ['Palet', 'Pierre de curling', 1],
      ['Crosse de hockey', 'Balai de curling', 2],
      ['Miracle sur glace', 'Rasta Rockett', 2],
    ],
  },
  {
    entre: ['pelote-basque-sports-insolites', 'harry-potter'],
    paires: [
      ['Quidditch moldu', 'Quidditch', 1],
      ['Pelote', 'Cognard', 2],
      ['Lacrosse', 'Poursuiveur', 3],
    ],
  },
  {
    entre: ['pelote-basque-sports-insolites', 'chevaliers-chateaux'],
    paires: [
      ['Joutes de Sète', 'Joute à cheval', 1],
      ['Highland games', 'Tournoi de chevalerie', 2],
      ['Lancer de tronc', 'Bélier', 2],
    ],
  },
  {
    entre: ['supporters-ambiance-stade', 'rome-antique'],
    paires: [
      ['Tribune présidentielle', 'Loge impériale', 1],
      ['Sifflets', 'Pouce baissé', 2],
      ['Tifo', 'Mosaïque romaine', 2],
    ],
  },
  {
    entre: ['supporters-ambiance-stade', 'oceanie'],
    paires: [
      ['Clapping islandais', 'Haka', 1],
      ['Visage peint', 'Tā moko', 2],
      ['Ola', 'Teahupoo', 3],
    ],
  },
  {
    entre: ['supporters-ambiance-stade', 'instruments'],
    paires: [
      ['Vuvuzela', 'Trompette', 2],
      ['Corne de brume', 'Cor des Alpes', 2],
    ],
  },
  {
    entre: ['stades-mythiques', 'rome-antique'],
    paires: [
      ['Stade Olympique de Rome', 'Circus Maximus', 2],
      ['Vestiaire', 'Hypogée', 3],
      ['Toit rétractable', 'Velum', 3],
    ],
  },
  {
    entre: ['marques-equipementiers-sport', 'animaux'],
    paires: [
      ['Venum', 'Cobra', 3],
      ['Hummel', 'Bourdon', 3],
    ],
  },
  {
    entre: ['entraineurs-foot', 'pokemon'],
    paires: [
      ['Entraîneur de club', 'Dresseur Pokémon', 1],
      ['Préparateur physique', 'Infirmière Joëlle', 3],
    ],
  },
  {
    entre: ['entraineurs-foot', 'echecs'],
    paires: [
      ['Tableau tactique', 'Échiquier', 1],
      ['Schéma tactique', 'Ouverture', 2],
    ],
  },
  {
    entre: ['aviron-canoe-kayak', 'vikings'],
    paires: [['Dragon boat', 'Drakkar', 1]],
  },
  {
    entre: ['aviron-canoe-kayak', 'grece-antique'],
    paires: [
      ['Barque', 'Charon', 1],
      ['Huit barré', 'Trirème', 2],
      ['Rameur', 'Argonaute', 2],
    ],
  },
  {
    entre: ['aviron-canoe-kayak', 'canada-quebec'],
    paires: [
      ['Canoë canadien', 'Chasse-galerie', 2],
      ['Pagayeur', 'Coureur des bois', 2],
    ],
  },
  {
    entre: ['triathlon', 'marvel'],
    paires: [
      ['Ironman (triathlon)', 'Iron Man (Marvel)', 1],
      ['Roue lenticulaire', 'Captain America', 2],
    ],
  },
  {
    entre: ['plongee-sous-marine', 'jules-verne'],
    paires: [
      ['Jacques-Yves Cousteau', 'Capitaine Nemo', 1],
      ['Le Monde du silence', 'Vingt Mille Lieues', 2],
      ['Épave', 'Atlantide', 2],
      ['Albert Falco', 'Conseil', 3],
    ],
  },
  {
    entre: ['plongee-sous-marine', 'bob-l-eponge'],
    paires: [
      ['Scaphandrier', 'Sandy Écureuil', 1],
      ['Récif corallien', 'Bikini Bottom', 2],
    ],
  },
  {
    entre: ['plongee-sous-marine', 'conquete-spatiale'],
    paires: [
      ['Combinaison étanche', 'Scaphandre spatial', 1],
      ['Palier de décompression', 'Sas de décompression', 2],
      ['Flottabilité neutre', 'Apesanteur', 2],
      ['Binôme', 'Équipage', 2],
    ],
  },
  // --- Culture pop ---
  {
    entre: ['loup-garou-thiercelieux', 'halloween-monstres'],
    paires: [
      ['Loup-garou (jeu)', 'Loup-garou (monstre)', 1],
      ['Sorcière (jeu)', 'Sorcière (Halloween)', 1],
      ['Chasseur', 'Van Helsing', 2],
      ['Salvateur', 'Gousse d’ail', 3],
    ],
  },
  {
    entre: ['loup-garou-thiercelieux', 'animaux-foret'],
    paires: [
      ['Grand Méchant Loup', 'Loup gris', 1],
      ['Renard (carte)', 'Renard (animal)', 1],
      ['Corbeau (carte)', 'Corbeau (oiseau)', 1],
      ['Montreur d’ours', 'Ours brun', 2],
      ['Enfant sauvage', 'Louveteau', 2],
    ],
  },
  {
    entre: ['loup-garou-thiercelieux', 'contes'],
    paires: [
      ['Petite fille', 'Petit Chaperon rouge', 1],
      ['Joueur de flûte', 'Hamelin', 2],
      ['Ancien', 'Mère-grand', 2],
      ['Servante dévouée', 'Cendrillon', 2],
    ],
  },
  {
    entre: ['loup-garou-thiercelieux', 'dieux-grecs'],
    paires: [
      ['Petite fille', 'Pandore', 3],
      ['Voyante', 'Cassandre', 2],
      ['Sorcière', 'Médée', 2],
      ['Loup-garou', 'Lycaon', 3],
    ],
  },
  {
    entre: ['loup-garou-thiercelieux', 'among-us'],
    paires: [
      ['Camp des loups', 'Imposteurs', 1],
      ['Vote du village', 'Réunion d’urgence', 1],
      ['Simple villageois', 'Membre d’équipage', 1],
      ['Carte retournée', 'Éjection', 2],
      ['Voyante', 'Caméras', 3],
    ],
  },
  {
    entre: ['loup-garou-thiercelieux', 'agatha-christie'],
    paires: [
      ['Thiercelieux', 'St. Mary Mead', 2],
      ['Voyante', 'Hercule Poirot', 2],
      ['Ancien', 'Miss Marple', 3],
    ],
  },
  {
    entre: ['jeux-de-role', 'seigneur-des-anneaux'],
    paires: [
      ['Halfelin', 'Hobbit', 1],
      ['Rôdeur', 'Aragorn', 1],
      ['Elfe', 'Legolas', 1],
      ['Orc', 'Uruk-hai', 2],
      ['Dragon rouge', 'Smaug', 2],
    ],
  },
  {
    entre: ['jeux-de-role', 'harry-potter'],
    paires: [
      ['Gobelin (D&D)', 'Gobelin (Gringotts)', 1],
      ['Mimique', 'Épouvantard', 2],
      ['Dragon rouge', 'Magyar à pointes', 2],
      ['Potion de soins', 'Pimentine', 3],
    ],
  },
  {
    entre: ['jeux-de-role', 'stranger-things'],
    paires: [
      ['Démogorgon (D&D)', 'Démogorgon (série)', 1],
      ['Vecna (D&D)', 'Vecna (série)', 1],
      ['Maître du jeu', 'Mike Wheeler', 2],
      ['Magicien', 'Will Byers', 2],
    ],
  },
  {
    entre: ['jeux-de-role', 'dofus-wakfu'],
    paires: [
      ['Rôdeur', 'Crâ', 2],
      ['Clerc', 'Eniripsa', 2],
      ['Roublard', 'Sram', 2],
      ['Barbare', 'Iop', 2],
      ['Druide', 'Sadida', 3],
    ],
  },
  {
    entre: ['jeux-de-role', 'the-witcher'],
    paires: [
      ['Barde', 'Jaskier', 1],
      ['Rôdeur', 'Geralt', 2],
      ['Ensorceleur', 'Yennefer', 2],
      ['Potion de soins', 'Hirondelle', 2],
    ],
  },
  {
    entre: ['jeux-de-role', 'vikings'],
    paires: [
      ['Barbare', 'Berserker', 1],
      ['Maître du jeu', 'Skald', 2],
      ['Parchemin', 'Pierre runique', 2],
    ],
  },
  {
    entre: ['lego', 'minecraft'],
    paires: [
      ['Brique', 'Bloc', 1],
      ['Lego Creator', 'Mode créatif', 1],
      ['Minifigurine', 'Steve', 2],
      ['Bac de vrac', 'Inventaire', 2],
      ['Notice de montage', 'Table de craft', 2],
    ],
  },
  {
    entre: ['lego', 'matrix'],
    paires: [
      ['Emmet', 'Neo', 2],
      ['Vitruvius', 'Morpheus', 2],
      ['Cool-Tag', 'Trinity', 2],
      ['Président Business', 'Agent Smith', 3],
    ],
  },
  {
    entre: ['lego', 'tetris-casse-tetes'],
    paires: [
      ['Brique 2×4', 'Tétrimino', 2],
      ['Plaque de base', 'Grille de Tetris', 2],
    ],
  },
  {
    entre: ['barbie-poupees', 'halloween-monstres'],
    paires: [
      ['Draculaura', 'Dracula', 1],
      ['Frankie Stein', 'Frankenstein', 1],
      ['Clawdeen Wolf', 'Loup-garou', 1],
      ['Cleo de Nile', 'Momie', 1],
      ['Lagoona Blue', 'Créature du lac noir', 2],
      ['Poupée de porcelaine', 'Annabelle', 2],
    ],
  },
  {
    entre: ['barbie-poupees', 'mode-haute-couture'],
    paires: [
      ['Poupée mannequin', 'Mannequin cabine', 1],
      ['Rose Barbie', 'Rose shocking', 2],
      ['Maison de Barbie', 'Maison de couture', 2],
    ],
  },
  {
    entre: ['jeux-televises', 'mathematiques'],
    paires: [
      ['Le compte est bon', 'Calcul mental', 1],
      ['Le Juste Prix', 'Arrondi', 2],
      ['Une famille en or', 'Sondage', 2],
      ['Plinko', 'Planche de Galton', 3],
    ],
  },
  {
    entre: ['jeux-televises', 'legendes-arthuriennes'],
    paires: [
      ['Père Fouras', 'Merlin', 2],
      ['Salle du trésor', 'Saint Graal', 2],
      ['Clés de Fort Boyard', 'Épée dans la pierre', 3],
    ],
  },
  {
    entre: ['jeux-televises', 'pirates'],
    paires: [
      ['Pièces de Boyard', 'Doublons', 1],
      ['Salle du trésor', 'Coffre au trésor', 1],
    ],
  },
  {
    entre: ['sanrio-kawaii', 'animaux-compagnie'],
    paires: [
      ['Hello Kitty', 'Chaton', 1],
      ['My Melody', 'Lapin nain', 1],
      ['Pompompurin', 'Golden retriever', 1],
      ['Cinnamoroll', 'Chiot', 2],
    ],
  },
  {
    entre: ['sanrio-kawaii', 'animaux-polaires'],
    paires: [
      ['Badtz-Maru', 'Manchot empereur', 2],
      ['Shirokuma', 'Ours polaire', 2],
    ],
  },
  {
    entre: ['figurines-collection', 'fetes-du-monde'],
    paires: [
      ['Fève', 'Galette des rois', 1],
      ['Figurine Kinder', 'Œuf de Pâques', 2],
    ],
  },
  {
    entre: ['figurines-collection', 'noel'],
    paires: [
      ['Statuette', 'Santon', 1],
      ['Figurine articulée', 'Casse-noisette', 2],
    ],
  },
  {
    entre: ['conventions-cosplay', 'fetes-du-monde'],
    paires: [
      ['Défilé cosplay', 'Carnaval de Venise', 2],
      ['Concours cosplay', 'Bal masqué', 2],
    ],
  },
  {
    entre: ['legendes-urbaines-mysteres', 'halloween-monstres'],
    paires: [
      ['Dame blanche', 'Fantôme', 1],
      ['Bête du Gévaudan', 'Loup-garou', 1],
      ['Chupacabra', 'Vampire', 2],
    ],
  },
  {
    entre: ['legendes-urbaines-mysteres', 'stranger-things'],
    paires: [
      ['Planche de Ouija', 'Guirlande lumineuse', 1],
      ['Zone 51', 'Laboratoire de Hawkins', 2],
      ['Backrooms', 'Monde à l’envers', 2],
      ['Slender Man', 'Flagelleur mental', 3],
    ],
  },
  {
    entre: ['legendes-urbaines-mysteres', 'legendes-arthuriennes'],
    paires: [
      ['Atlantide', 'Avalon', 2],
      ['Nessie', 'Dame du Lac', 2],
      ['Rennes-le-Château', 'Glastonbury', 3],
    ],
  },
  {
    entre: ['legendes-urbaines-mysteres', 'mythologie-japonaise'],
    paires: [
      ['Bloody Mary', 'Hanako-san', 2],
      ['Auto-stoppeuse fantôme', 'Yuki-onna', 2],
      ['Nessie', 'Kappa', 2],
    ],
  },
  {
    entre: ['plateformes-streaming', 'cinema'],
    paires: [
      ['Top 10 Netflix', 'Box-office', 1],
      ['Tudum', 'Lion de la MGM', 2],
      ['Saison complète', 'Trilogie', 2],
      ['Abonnement', 'Carte illimitée', 2],
    ],
  },
  {
    entre: ['plateformes-streaming', 'nostalgie-annees-90'],
    paires: [
      ['VOD', 'Vidéoclub', 1],
      ['Smart TV', 'Télé cathodique', 1],
      ['Chromecast', 'Magnétoscope', 2],
    ],
  },
  {
    entre: ['sneakers', 'retour-vers-le-futur'],
    paires: [['Nike Mag', 'Hoverboard', 2]],
  },
  {
    entre: ['fournitures-rentree', 'harry-potter'],
    paires: [
      ['Rentrée des classes', 'Quai 9 ¾', 1],
      ['Copie double', 'Parchemin', 1],
      ['Liste de fournitures', 'Chemin de Traverse', 2],
      ['Pronote', 'Carte du Maraudeur', 3],
    ],
  },
  // --- Livres et arts ---
  {
    entre: ['jules-verne', 'conquete-spatiale'],
    paires: [
      ['Autour de la Lune', 'Apollo 8', 2],
      ['Gun-Club', 'NASA', 2],
      ['Michel Ardan', 'Neil Armstrong', 2],
      ['Obus', 'Capsule Apollo', 2],
      ['Stone’s Hill', 'Cap Canaveral', 3],
    ],
  },
  {
    entre: ['jules-verne', 'fonds-marins'],
    paires: [
      ['Calmar géant', 'Pieuvre', 1],
      ['Forêt de Crespo', 'Forêt de kelp', 3],
      ['Perle géante', 'Bénitier', 3],
    ],
  },
  {
    entre: ['jules-verne', 'poles-antarctique'],
    paires: [
      ['Capitaine Hatteras', 'Roald Amundsen', 2],
      ['Forward', 'Fram', 2],
      ['Le Sphinx des glaces', 'Iceberg', 3],
    ],
  },
  {
    entre: ['jules-verne', 'grandes-explorations'],
    paires: [
      ['Phileas Fogg', 'Magellan', 2],
      ['Samuel Fergusson', 'David Livingstone', 2],
    ],
  },
  {
    entre: ['jules-verne', 'volcans-geologie'],
    paires: [
      ['Centre de la Terre', 'Noyau terrestre', 1],
      ['Snæfellsjökull', 'Eyjafjallajökull', 2],
      ['Professeur Lidenbrock', 'Haroun Tazieff', 2],
    ],
  },
  {
    entre: ['jules-verne', 'retour-vers-le-futur'],
    paires: [
      ['Jules Verne', 'Doc Brown', 2],
      ['Steampunk', 'Locomotive temporelle', 3],
    ],
  },
  {
    entre: ['jules-verne', 'avions-aviation'],
    paires: [
      ['Robur le Conquérant', 'Clément Ader', 2],
      ['Albatros', 'Hélicoptère', 2],
      ['Épouvante', 'Hydravion', 3],
    ],
  },
  {
    entre: ['jules-verne', 'requins-cetaces'],
    paires: [
      ['Nautilus', 'Narval', 1],
      ['Vingt Mille Lieues', 'Moby Dick', 2],
    ],
  },
  {
    entre: ['victor-hugo', 'disney-classiques'],
    paires: [
      ['Djali (roman)', 'Djali (Disney)', 2],
      ['Claude Frollo', 'Juge Frollo', 1],
      ['Quasimodo', 'La Bête', 2],
      ['Thénardier', 'Madame de Trémaine', 3],
    ],
  },
  {
    entre: ['victor-hugo', 'opera'],
    paires: [
      ['Esmeralda', 'Carmen', 2],
      ['Phœbus', 'Don José', 2],
      ['Triboulet', 'Rigoletto', 2],
      ['Hernani', 'Ernani', 2],
    ],
  },
  {
    entre: ['victor-hugo', 'revolution-industrielle'],
    paires: [
      ['Les Misérables', 'Germinal', 1],
      ['Gavroche', 'Oliver Twist', 1],
      ['Cour des miracles', 'Coron', 2],
    ],
  },
  {
    entre: ['alexandre-dumas', 'iles-archipels'],
    paires: [
      ['Château d’If', 'Alcatraz', 1],
      ['Trésor de Monte-Cristo', 'Île Cocos', 3],
    ],
  },
  {
    entre: ['alexandre-dumas', 'shakespeare'],
    paires: [
      ['Milady', 'Lady Macbeth', 2],
      ['Edmond Dantès', 'Hamlet', 3],
    ],
  },
  {
    entre: ['agatha-christie', 'tintin'],
    paires: [
      ['Hercule Poirot', 'Tintin', 2],
      ['Moustache', 'Houppe', 2],
      ['Capitaine Hastings', 'Capitaine Haddock', 2],
      ['Inspecteur Japp', 'Dupond et Dupont', 2],
      ['Mort sur le Nil', 'Les Cigares du pharaon', 2],
    ],
  },
  {
    entre: ['agatha-christie', 'jeux-de-societe'],
    paires: [
      ['Whodunit', 'Cluedo', 1],
      ['Majordome', 'Colonel Moutarde', 3],
    ],
  },
  {
    entre: ['stephen-king', 'cirque'],
    paires: [
      ['Grippe-Sou', 'Auguste', 2],
      ['Ballon rouge', 'Nez rouge', 2],
      ['Charlie', 'Cracheur de feu', 3],
    ],
  },
  {
    entre: ['stephen-king', 'stranger-things'],
    paires: [
      ['Charlie', 'Onze', 1],
      ['Derry', 'Hawkins', 1],
      ['Club des Ratés', 'Hellfire Club', 2],
      ['Grippe-Sou', 'Vecna', 2],
    ],
  },
  {
    entre: ['stephen-king', 'races-de-chiens'],
    paires: [['Cujo', 'Saint-Bernard', 1]],
  },
  {
    entre: ['stephen-king', 'magie-illusion'],
    paires: [
      ['Télékinésie', 'Lévitation', 1],
      ['Shining', 'Mentalisme', 2],
    ],
  },
  {
    entre: ['stephen-king', 'pixar'],
    paires: [['Christine', 'Flash McQueen', 2]],
  },
  {
    entre: ['roald-dahl', 'harry-potter'],
    paires: [
      ['Mlle Legourdin', 'Dolores Ombrage', 1],
      ['Matilda', 'Hermione', 1],
      ['Le Bon Gros Géant', 'Hagrid', 1],
      ['M. Verdebois', 'Vernon Dursley', 1],
      ['Bocal à rêves', 'Pensine', 2],
      ['Grandissime Sorcière', 'Voldemort', 2],
    ],
  },
  {
    entre: ['roald-dahl', 'fables-la-fontaine'],
    paires: [['Maître Renard (Dahl)', 'Maître Renard (fable)', 1]],
  },
  {
    entre: ['roald-dahl', 'contes'],
    paires: [
      ['Pêche géante', 'Haricot magique', 1],
      ['Mlle Legourdin', 'Marâtre', 2],
    ],
  },
  {
    entre: ['roald-dahl', 'chocolat-confiserie'],
    paires: [
      ['Rivière de chocolat', 'Fontaine de chocolat', 1],
      ['Ticket d’or', 'Surprise Kinder', 2],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'kaamelott'],
    paires: [
      ['Yvain (légende)', 'Yvain (Kaamelott)', 1],
      ['Gauvain (légende)', 'Gauvain (Kaamelott)', 2],
      ['Sacré Graal', 'Kaamelott', 1],
      ['Bohort (légende)', 'Bohort (Kaamelott)', 2],
      ['Roi Pêcheur', 'Roi Burgonde', 3],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'harry-potter'],
    paires: [
      ['Morgane', 'Bellatrix Lestrange', 2],
      ['Table ronde', 'Ordre du Phénix', 2],
      ['Épée dans la pierre', 'Choixpeau', 2],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'seigneur-des-anneaux'],
    paires: [
      ['Dame du Lac', 'Galadriel', 1],
      ['Arthur', 'Aragorn', 1],
      ['Excalibur', 'Andúril', 1],
      ['Avalon', 'Terres immortelles', 2],
    ],
  },
  {
    entre: ['legendes-arthuriennes', 'celtes-gaulois'],
    paires: [
      ['Merlin', 'Druide', 1],
      ['Saint Graal', 'Chaudron de Gundestrup', 3],
      ['Avalon', 'Tír na nÓg', 3],
    ],
  },
  {
    entre: ['hunger-games', 'rome-antique'],
    paires: [
      ['Capitole (Panem)', 'Capitole (Rome)', 1],
      ['Tributs', 'Gladiateurs', 1],
      ['Panem', 'Du pain et des jeux', 2],
      ['Pacificateurs', 'Légionnaires', 2],
      ['Caesar Flickerman', 'Jules César', 2],
      ['Coriolanus Snow', 'Coriolan', 3],
    ],
  },
  {
    entre: ['hunger-games', 'fortnite'],
    paires: [
      ['Vainqueur', 'Top 1', 1],
      ['Sponsors', 'Ravitaillement aérien', 2],
      ['Arène', 'Tempête', 2],
    ],
  },
  {
    entre: ['hunger-games', 'telerealite-francaise'],
    paires: [
      ['Caesar Flickerman', 'Denis Brogniart', 1],
      ['Arène', 'Île de Koh-Lanta', 2],
      ['Tributs', 'Aventuriers', 2],
      ['Sponsors', 'Vote du public', 2],
    ],
  },
  {
    entre: ['cirque', 'dc-comics'],
    paires: [
      ['Clown blanc', 'Joker', 1],
      ['Trapèze volant', 'Dick Grayson', 2],
      ['Acrobate', 'Harley Quinn', 2],
    ],
  },
  {
    entre: ['cirque', 'one-piece'],
    paires: [
      ['Clown', 'Baggy', 1],
      ['Dompteur', 'Mohji', 2],
      ['Monocycle', 'Cabaji', 2],
    ],
  },
  {
    entre: ['cirque', 'madagascar'],
    paires: [
      ['Trapéziste', 'Gia', 3],
      ['Homme-canon', 'Stefano', 3],
      ['Cerceau', 'Vitaly', 3],
    ],
  },
  {
    entre: ['mille-et-une-nuits', 'harry-potter'],
    paires: [
      ['Tapis volant', 'Nimbus 2000', 1],
      ['Sésame, ouvre-toi', 'Alohomora', 1],
      ['Caverne d’Ali Baba', 'Gringotts', 2],
      ['Djinn', 'Elfe de maison', 2],
      ['Oiseau Roc', 'Hippogriffe', 2],
    ],
  },
  {
    entre: ['mille-et-une-nuits', 'one-piece'],
    paires: [
      ['Bagdad', 'Alabasta', 2],
      ['Badroulboudour', 'Vivi', 2],
      ['Jafar', 'Crocodile (One Piece)', 2],
      ['Calife', 'Roi Cobra', 2],
    ],
  },
  {
    entre: ['design-typographie', 'informatique-code'],
    paires: [
      ['Figma', 'VS Code', 1],
      ['Charte graphique', 'CSS', 2],
      ['Crénage', 'Indentation', 2],
    ],
  },
  {
    entre: ['comic-strips', 'philosophes'],
    paires: [
      ['Hobbes (tigre)', 'Hobbes (philosophe)', 1],
      ['Calvin', 'Jean Calvin', 2],
    ],
  },
  {
    entre: ['comic-strips', 'races-de-chiens'],
    paires: [
      ['Snoopy', 'Beagle', 1],
      ['Bill', 'Cocker anglais', 1],
    ],
  },
  {
    entre: ['comic-strips', 'avions-aviation'],
    paires: [
      ['Baron Rouge', 'Triplan', 2],
      ['Niche de Snoopy', 'Sopwith Camel', 3],
    ],
  },
  {
    entre: ['comic-strips', 'vikings'],
    paires: [
      ['Hägar Dünor', 'Ragnar Lothbrok', 1],
      ['Helga', 'Lagertha', 2],
    ],
  },
  // --- Histoire et géographie ---
  {
    entre: ['vikings', 'mythologie-nordique'],
    paires: [
      ['Guerrière au bouclier', 'Valkyrie', 1],
      ['Floki', 'Loki', 1],
      ['Skald', 'Bragi', 2],
      ['Berserker', 'Odin', 2],
      ['Drakkar', 'Naglfar', 3],
    ],
  },
  {
    entre: ['vikings', 'asterix'],
    paires: [
      ['Casque à nasal', 'Casque ailé', 2],
      ['Skald', 'Assurancetourix', 1],
      ['Drakkar', 'Bateau des pirates', 2],
      ['Ragnar Lothbrok', 'Grossebaf', 3],
    ],
  },
  {
    entre: ['vikings', 'vinland-saga'],
    paires: [
      ['Floki (Vikings)', 'Floki (Vinland Saga)', 2],
      ['Harald à la dent bleue', 'Sven à la Barbe fourchue', 3],
    ],
  },
  {
    entre: ['vikings', 'objets-connectes'],
    paires: [
      ['Harald à la dent bleue', 'Bluetooth', 1],
      ['Pierre runique', 'Logo Bluetooth', 2],
    ],
  },
  {
    entre: ['vikings', 'pirates'],
    paires: [
      ['Pillage', 'Abordage', 1],
      ['Drakkar', 'Galion', 1],
      ['Casque à cornes', 'Tricorne', 1],
      ['Ragnar Lothbrok', 'Barbe Noire', 2],
    ],
  },
  {
    entre: ['vikings', 'marins'],
    paires: [
      ['Casque à cornes', 'Narval', 2],
      ['Tête de dragon', 'Serpent de mer', 2],
    ],
  },
  {
    entre: ['celtes-gaulois', 'asterix'],
    paires: [
      ['Vate', 'Panoramix', 2],
      ['Chef de tribu', 'Abraracourcix', 1],
      ['Teutatès', 'Par Toutatis', 1],
      ['Braies', 'Obélix', 2],
    ],
  },
  {
    entre: ['celtes-gaulois', 'regions-de-france'],
    paires: [
      ['Arvernes', 'Auvergne', 2],
      ['Lémovices', 'Limousin', 3],
      ['Pictons', 'Poitou', 3],
      ['Vénètes', 'Morbihan', 3],
    ],
  },
  {
    entre: ['celtes-gaulois', 'villes-de-france'],
    paires: [
      ['Lutèce', 'Paris', 1],
      ['Gergovie', 'Clermont-Ferrand', 2],
      ['Avaricum', 'Bourges', 3],
    ],
  },
  {
    entre: ['celtes-gaulois', 'rome-antique'],
    paires: [
      ['Taranis', 'Jupiter', 2],
      ['Vercingétorix', 'Hannibal', 2],
      ['Druide', 'Grand pontife', 2],
      ['Lug', 'Mercure', 3],
      ['Belisama', 'Minerve', 3],
    ],
  },
  {
    entre: ['celtes-gaulois', 'mythologie-nordique'],
    paires: [
      ['Taranis', 'Thor', 1],
      ['Lug', 'Odin', 2],
      ['Druide', 'Völva', 2],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'dieux-grecs'],
    paires: [
      ['Ishtar', 'Aphrodite', 1],
      ['Gilgamesh', 'Héraclès', 1],
      ['Marduk', 'Zeus', 2],
      ['Shamash', 'Hélios', 2],
      ['Sîn', 'Séléné', 2],
      ['Utnapishtim', 'Deucalion', 3],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'egypte-ancienne'],
    paires: [
      ['Shamash', 'Râ', 1],
      ['Sceau-cylindre', 'Scarabée', 2],
      ['Ishtar', 'Isis', 2],
      ['Hammurabi', 'Ramsès II', 2],
      ['Gilgamesh', 'Osiris', 3],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'final-fantasy'],
    paires: [
      ['Gilgamesh (épopée)', 'Gilgamesh (FF)', 2],
      ['Tiamat (mythe)', 'Tiamat (FF)', 2],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'grece-antique'],
    paires: [
      ['Xerxès', 'Léonidas', 1],
      ['Immortels', 'Spartiates', 1],
      ['Cyrus le Grand', 'Alexandre le Grand', 1],
      ['Persépolis', 'Athènes', 2],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'astrologie-zodiaque'],
    paires: [
      ['Taureau ailé', 'Taureau', 2],
      ['Lion de Babylone', 'Lion', 2],
      ['Chaldéens', 'Astrologue', 3],
    ],
  },
  {
    entre: ['mesopotamie-perse', 'mille-et-une-nuits'],
    paires: [
      ['Babylone', 'Bagdad', 1],
      ['Cyrus le Grand', 'Haroun al-Rachid', 2],
      ['Taureau ailé', 'Oiseau Roc', 3],
    ],
  },
  {
    entre: ['byzance-ottomans', 'mille-et-une-nuits'],
    paires: [
      ['Grand vizir', 'Jafar', 1],
      ['Sultan', 'Calife', 1],
      ['Roxelane', 'Shéhérazade', 2],
    ],
  },
  {
    entre: ['byzance-ottomans', 'bd-franco-belge'],
    paires: [
      ['Grand vizir', 'Iznogoud', 1],
      ['Sultan', 'Haroun el Poussah', 2],
    ],
  },
  {
    entre: ['mongols-route-soie', 'far-west'],
    paires: [
      ['Steppe', 'Grande Prairie', 1],
      ['Cheval de Przewalski', 'Mustang', 2],
      ['Naadam', 'Rodéo', 2],
    ],
  },
  {
    entre: ['mongols-route-soie', 'disney-classiques'],
    paires: [
      ['Gengis Khan', 'Shan Yu', 2],
      ['Muraille de Chine', 'Mulan', 2],
    ],
  },
  {
    entre: ['revolution-industrielle', 'trains-metro'],
    paires: [
      ['Rocket', 'TGV', 2],
      ['Charbon', 'Caténaire', 2],
    ],
  },
  {
    entre: ['grandes-femmes-histoire', 'informatique-code'],
    paires: [
      ['Ada Lovelace', 'Langage Ada', 1],
      ['Grace Hopper', 'Bug', 2],
      ['Hedy Lamarr', 'Wi-Fi', 2],
    ],
  },
  {
    entre: ['grandes-femmes-histoire', 'avions-aviation'],
    paires: [
      ['Amelia Earhart', 'Charles Lindbergh', 1],
      ['Hélène Boucher', 'Jean Mermoz', 2],
    ],
  },
  {
    entre: ['grandes-femmes-histoire', 'disney-classiques'],
    paires: [
      ['Jeanne d’Arc', 'Mulan', 1],
      ['Pocahontas (histoire)', 'Pocahontas (Disney)', 1],
    ],
  },
  {
    entre: ['poles-antarctique', 'star-wars'],
    paires: [
      ['Banquise', 'Hoth', 1],
      ['Traîneau à chiens', 'Tauntaun', 2],
      ['Base scientifique', 'Base Echo', 2],
      ['Ours polaire', 'Wampa', 2],
    ],
  },
  {
    entre: ['oceanie', 'seigneur-des-anneaux'],
    paires: [
      ['Hobbiton', 'La Comté', 1],
      ['Mont Ngauruhoe', 'Montagne du Destin', 1],
      ['Île du Sud', 'Terre du Milieu', 2],
    ],
  },
  {
    entre: ['oceanie', 'disney-classiques'],
    paires: [
      ['Tatouage polynésien', 'Maui', 1],
      ['Pirogue', 'Vaiana', 2],
      ['Collier de fleurs', 'Lilo', 2],
    ],
  },
  {
    entre: ['coree-du-sud', 'japon-aujourd-hui'],
    paires: [
      ['Samsung', 'Sony', 1],
      ['Noraebang', 'Karaoké', 1],
      ['Bingsu', 'Kakigōri', 2],
      ['Hangeul', 'Hiragana', 2],
      ['PC bang', 'Manga café', 2],
    ],
  },
  {
    entre: ['belgique-suisse', 'tintin'],
    paires: [
      ['Atomium', 'Fusée lunaire', 2],
      ['Lac Léman', 'L’Affaire Tournesol', 3],
    ],
  },
  {
    entre: ['scandinavie', 'noel'],
    paires: [
      ['Tomte', 'Lutin', 1],
      ['Sainte-Lucie', 'Saint Nicolas', 2],
      ['Kanelbulle', 'Pain d’épices', 2],
      ['Rovaniemi', 'Pôle Nord', 2],
    ],
  },
  // --- Nature et sciences ---
  {
    entre: ['felins', 'races-de-chats'],
    paires: [
      ['Lynx', 'Maine coon', 2],
      ['Tigre', 'Toyger', 2],
      ['Guépard', 'Mau égyptien', 2],
      ['Ocelot', 'Ocicat', 2],
    ],
  },
  {
    entre: ['felins', 'animaux-savane'],
    paires: [
      ['Rugissement', 'Barrissement', 1],
      ['Rayures', 'Zèbre', 1],
      ['Coalition de guépards', 'Meute de lycaons', 2],
      ['Chasse à l’affût', 'Crocodile du Nil', 2],
    ],
  },
  {
    entre: ['felins', 'disney-classiques'],
    paires: [
      ['Panthère noire', 'Bagheera', 1],
      ['Lion', 'Prince Jean', 3],
      ['Tigre', 'Rajah', 2],
    ],
  },
  {
    entre: ['felins', 'pokemon'],
    paires: [
      ['Léopard', 'Léopardus', 1],
      ['Lynx', 'Luxray', 2],
      ['Crinière', 'Némélios', 2],
      ['Tigre', 'Félinferno', 2],
    ],
  },
  {
    entre: ['felins', 'kung-fu-panda'],
    paires: [
      ['Panthère des neiges', 'Tai Lung', 1],
      ['Tigresse (fauve)', 'Tigresse (Kung Fu)', 1],
    ],
  },
  {
    entre: ['requins-cetaces', 'pixar'],
    paires: [
      ['Grand requin blanc', 'Bruce', 1],
      ['Requin-baleine', 'Destiny', 2],
      ['Écholocation', 'Bailey', 3],
    ],
  },
  {
    entre: ['requins-cetaces', 'one-piece'],
    paires: [
      ['Requin-scie', 'Arlong', 1],
      ['Requin-baleine', 'Jinbe', 1],
      ['Baleine bleue', 'Laboon', 2],
    ],
  },
  {
    entre: ['requins-cetaces', 'disney-classiques'],
    paires: [['Cachalot', 'Monstro', 1]],
  },
  {
    entre: ['requins-cetaces', 'jurassic-park'],
    paires: [
      ['Requin-baleine', 'Brachiosaure', 2],
      ['Requin blanc', 'Tyrannosaure', 2],
    ],
  },
  {
    entre: ['animaux-asie', 'kung-fu-panda'],
    paires: [
      ['Singe doré', 'Maître Singe', 2],
      ['Grue du Japon', 'Maître Grue', 2],
    ],
  },
  {
    entre: ['animaux-asie', 'pokemon'],
    paires: [
      ['Panda géant', 'Pandarbare', 1],
      ['Pangolin', 'Sabelette', 2],
      ['Tanuki', 'Zigzaton', 2],
    ],
  },
  {
    entre: ['animaux-ameriques', 'looney-tunes'],
    paires: [
      ['Mouffette', 'Pépé le putois', 1],
    ],
  },
  {
    entre: ['animaux-ameriques', 'age-de-glace'],
    paires: [
      ['Paresseux', 'Sid', 1],
      ['Opossum', 'Crash et Eddie', 1],
      ['Écureuil gris', 'Scrat', 2],
    ],
  },
  {
    entre: ['animaux-ameriques', 'disney-classiques'],
    paires: [
      ['Raton laveur', 'Meeko', 1],
      ['Mouffette', 'Fleur', 1],
      ['Colibri', 'Flit', 2],
      ['Grizzli', 'Kenaï', 2],
    ],
  },
  {
    entre: ['animaux-etranges', 'pokemon'],
    paires: [
      ['Dodo', 'Doduo', 1],
      ['Pieuvre mimétique', 'Métamorph', 2],
      ['Anguille électrique', 'Ohmassacre', 2],
    ],
  },
  {
    entre: ['oiseaux-de-france', 'chanson-francaise'],
    paires: [['Moineau', 'Édith Piaf', 1]],
  },
  {
    entre: ['oiseaux-de-france', 'pokemon'],
    paires: [
      ['Pigeon ramier', 'Roucool', 1],
      ['Rouge-gorge', 'Passerouge', 1],
      ['Étourneau', 'Étourmi', 1],
      ['Chouette hulotte', 'Hoothoot', 1],
    ],
  },
  {
    entre: ['fleurs-des-champs', 'superstitions'],
    paires: [
      ['Souffler un pissenlit', 'Étoile filante', 2],
      ['Effeuiller la marguerite', 'Feuilles de thé', 2],
    ],
  },
  {
    entre: ['plantes-etranges', 'harry-potter'],
    paires: [
      ['Mandragore (plante)', 'Mandragore (Poudlard)', 1],
      ['Plante carnivore', 'Filet du Diable', 1],
      ['Mimosa pudique', 'Saule cogneur', 2],
    ],
  },
  {
    entre: ['plantes-etranges', 'super-mario'],
    paires: [
      ['Dionée attrape-mouche', 'Plante Piranha', 1],
      ['Cierge géant', 'Pokey', 2],
    ],
  },
  {
    entre: ['plantes-etranges', 'pokemon'],
    paires: [
      ['Népenthès', 'Empiflor', 1],
      ['Rafflesia (plante)', 'Rafflesia (Pokémon)', 1],
      ['Dionée', 'Vortente', 2],
      ['Cierge géant', 'Cacnea', 2],
    ],
  },
  {
    entre: ['fruits-exotiques', 'bob-l-eponge'],
    paires: [['Ananas', 'Maison de Bob', 1]],
  },
  {
    entre: ['fruits-exotiques', 'one-piece'],
    paires: [['Durian', 'Fruit du démon', 2]],
  },
  {
    entre: ['legumes-oublies', 'disney-classiques'],
    paires: [
      ['Raiponce (légume)', 'Raiponce (Disney)', 1],
      ['Coloquinte', 'Carrosse de Cendrillon', 2],
    ],
  },
  {
    entre: ['oceans-littoral', 'astronomie'],
    paires: [
      ['Grande marée', 'Pleine lune', 1],
      ['Morte-eau', 'Premier quartier', 3],
    ],
  },
  {
    entre: ['grottes-speleologie', 'seigneur-des-anneaux'],
    paires: [
      ['Gouffre de Padirac', 'Moria', 2],
      ['Lac souterrain', 'Gollum', 2],
      ['Spéléologue', 'Gimli', 2],
    ],
  },
  {
    entre: ['grottes-speleologie', 'minecraft'],
    paires: [
      ['Lampe frontale', 'Torche', 1],
      ['Aven', 'Ravin', 2],
      ['Perles des cavernes', 'Géode d’améthyste', 2],
    ],
  },
  {
    entre: ['informatique-code', 'matrix'],
    paires: [
      ['Copier-coller', 'Agent Smith', 2],
      ['Binaire', 'Code vert', 2],
      ['Algorithme', 'L’Architecte', 3],
      ['Développeur', 'Neo', 2],
      ['Hello World', 'Réveille-toi, Neo', 3],
    ],
  },
  {
    entre: ['informatique-code', 'reptiles-amphibiens'],
    paires: [['Python (langage)', 'Python (serpent)', 1]],
  },
  {
    entre: ['informatique-code', 'insectes'],
    paires: [
      ['Bug', 'Papillon de nuit', 2],
      ['Robot d’indexation', 'Araignée', 3],
    ],
  },
  {
    entre: ['informatique-code', 'desserts'],
    paires: [
      ['Cookie (web)', 'Cookie (biscuit)', 1],
      ['Raspberry Pi', 'Tarte aux framboises', 2],
    ],
  },
  {
    entre: ['informatique-code', 'boissons'],
    paires: [['Java', 'Café', 1]],
  },
  {
    entre: ['microbes-virus', 'pokemon'],
    paires: [
      ['Amibe', 'Métamorph', 2],
      ['Virus', 'Deoxys', 3],
      ['Mycose', 'Parasect', 3],
    ],
  },
  {
    entre: ['microbes-virus', 'fromages'],
    paires: [
      ['Pénicilline', 'Roquefort', 2],
      ['Fermentation', 'Affinage', 2],
      ['Listeria', 'Lait cru', 2],
    ],
  },
  {
    entre: ['os-squelette', 'pirates'],
    paires: [
      ['Tibias croisés', 'Pavillon noir', 1],
      ['Béquilles', 'Jambe de bois', 2],
    ],
  },
  {
    entre: ['os-squelette', 'pirates-des-caraibes'],
    paires: [['Squelette', 'Barbossa', 2]],
  },
  {
    entre: ['os-squelette', 'one-piece'],
    paires: [['Crâne', 'Brook', 1]],
  },
  {
    entre: ['os-squelette', 'equitation'],
    paires: [['Étrier (oreille)', 'Étrier (cheval)', 2]],
  },
  {
    entre: ['os-squelette', 'bricolage-outils'],
    paires: [
      ['Cheville (pied)', 'Cheville (murale)', 1],
      ['Marteau (oreille)', 'Marteau (outil)', 2],
      ['Enclume (oreille)', 'Enclume (forge)', 2],
    ],
  },
  {
    entre: ['abeilles-pollinisateurs', 'pokemon'],
    paires: [
      ['Reine des abeilles', 'Apireine', 1],
      ['Frelon asiatique', 'Dardargnan', 1],
      ['Abeille domestique', 'Apitrini', 2],
      ['Bourdon', 'Bombydou', 2],
    ],
  },
  {
    entre: ['abeilles-pollinisateurs', 'harry-potter'],
    paires: [
      ['Bourdon', 'Dumbledore', 2],
      ['Hydromel', 'Bièraubeurre', 2],
    ],
  },
  // --- Passions ---
  {
    entre: ['barbecue-grillades', 'asterix'],
    paires: [['Méchoui', 'Sanglier rôti', 1]],
  },
  {
    entre: ['barbecue-grillades', 'fetes-du-monde'],
    paires: [
      ['Méchoui', 'Aïd el-Kebir', 2],
      ['Marshmallow grillé', 'Feux de la Saint-Jean', 2],
    ],
  },
  {
    entre: ['cuisine-indienne', 'cuisine-italienne'],
    paires: [
      ['Paneer', 'Mozzarella', 1],
      ['Biryani', 'Risotto', 1],
      ['Kulfi', 'Gelato', 2],
      ['Chapati', 'Piadina', 2],
    ],
  },
  {
    entre: ['cuisine-indienne', 'cuisine-latino'],
    paires: [
      ['Chapati', 'Tortilla', 1],
      ['Chutney', 'Salsa', 1],
      ['Dal makhani', 'Frijoles', 2],
    ],
  },
  {
    entre: ['cuisine-orientale', 'cuisine-asiatique'],
    paires: [
      ['Harissa', 'Sriracha', 1],
      ['Couscoussier', 'Panier vapeur', 2],
      ['Brick à l’œuf', 'Rouleau de printemps', 2],
      ['Ras el-hanout', 'Cinq épices', 2],
    ],
  },
  {
    entre: ['street-food', 'bob-l-eponge'],
    paires: [['Burger', 'Pâté de crabe', 1]],
  },
  {
    entre: ['desserts-du-monde', 'superstitions'],
    paires: [
      ['Fortune cookie', 'Feuilles de thé', 2],
      ['Christmas pudding', 'Pièce dans la fontaine', 3],
    ],
  },
  {
    entre: ['desserts-du-monde', 'danses'],
    paires: [['Pavlova', 'Tutu', 2]],
  },
  {
    entre: ['glaces-sorbets', 'pokemon'],
    paires: [
      ['Cornet', 'Sorbébé', 1],
      ['Glace à l’italienne', 'Sorboul', 2],
    ],
  },
  {
    entre: ['bricolage-outils', 'mythologie-nordique'],
    paires: [['Massette', 'Mjöllnir', 1]],
  },
  {
    entre: ['bricolage-outils', 'minecraft'],
    paires: [
      ['Établi (atelier)', 'Établi (Minecraft)', 1],
      ['Meuleuse', 'Meule', 2],
    ],
  },
  {
    entre: ['bricolage-outils', 'super-mario'],
    paires: [
      ['Marteau', 'Frère Marto', 2],
      ['Clé à molette', 'Mario', 2],
    ],
  },
  {
    entre: ['trains-metro', 'harry-potter'],
    paires: [
      ['Wagon-bar', 'Chariot à friandises', 2],
      ['Gare du Nord', 'King’s Cross', 2],
      ['Tramway', 'Magicobus', 2],
      ['Contrôleur', 'Détraqueur', 3],
    ],
  },
  {
    entre: ['trains-metro', 'far-west'],
    paires: [
      ['Locomotive à vapeur', 'Cheval de fer', 1],
      ['Transsibérien', 'Transcontinental', 2],
    ],
  },
  {
    entre: ['avions-aviation', 'oiseaux'],
    paires: [
      ['Hélicoptère', 'Colibri', 1],
      ['Planeur', 'Albatros', 2],
      ['Avion de chasse', 'Faucon pèlerin', 2],
      ['Canadair', 'Pélican', 2],
    ],
  },
  {
    entre: ['avions-aviation', 'requins-cetaces'],
    paires: [
      ['Beluga XL', 'Béluga', 1],
      ['Airbus A380', 'Baleine bleue', 2],
      ['Avion de chasse', 'Requin mako', 2],
    ],
  },
  {
    entre: ['avions-aviation', 'dieux-grecs'],
    paires: [['Frères Wright', 'Dédale et Icare', 1]],
  },
  {
    entre: ['bateaux-navires', 'one-piece'],
    paires: [
      ['Chantier naval', 'Water Seven', 1],
      ['Caravelle', 'Vogue Merry', 2],
      ['Figure de proue', 'Thousand Sunny', 2],
    ],
  },
  {
    entre: ['design-mobilier', 'pixar'],
    paires: [['Lampe Tizio', 'Luxo Jr', 2]],
  },
  {
    entre: ['peche-loisir', 'pokemon'],
    paires: [
      ['Canne à pêche', 'Super Canne', 1],
      ['Silure', 'Barbicha', 2],
      ['Leurre', 'Lanturn', 3],
    ],
  },
  {
    entre: ['fetes-du-monde', 'disney-classiques'],
    paires: [['Fête des lanternes', 'Raiponce', 2]],
  },
  {
    entre: ['fetes-du-monde', 'pixar'],
    paires: [['Día de los Muertos', 'Coco', 1]],
  },
  {
    entre: ['superstitions', 'astrologie-zodiaque'],
    paires: [
      ['Lignes de la main', 'Thème astral', 1],
      ['Vendredi 13', 'Mercure rétrograde', 2],
      ['Feuilles de thé', 'Horoscope', 2],
    ],
  },
  {
    entre: ['superstitions', 'moliere-theatre'],
    paires: [
      ['Couleur verte au théâtre', 'Molière', 1],
      ['Frapper trois coups', 'Brigadier', 2],
    ],
  },
  {
    entre: ['superstitions', 'harry-potter'],
    paires: [
      ['Trèfle à quatre feuilles', 'Felix Felicis', 1],
      ['Feuilles de thé', 'Professeur Trelawney', 1],
      ['Mauvais œil', 'Sinistros', 2],
    ],
  },
  {
    entre: ['reves-sommeil', 'disney-classiques'],
    paires: [
      ['Bâillement', 'Dormeur', 1],
      ['Marchand de sable', 'Fée Clochette', 2],
    ],
  },
  {
    entre: ['reves-sommeil', 'dieux-grecs'],
    paires: [
      ['Sieste', 'Hypnos', 1],
      ['Insomnie', 'Argos', 2],
      ['Rêve prémonitoire', 'Pythie', 2],
      ['Hibernation', 'Perséphone', 3],
    ],
  },
  {
    entre: ['reves-sommeil', 'pokemon'],
    paires: [
      ['Ronflement', 'Ronflex', 1],
      ['Berceuse', 'Rondoudou', 1],
      ['Marchand de sable', 'Soporifik', 2],
      ['Terreur nocturne', 'Darkrai', 2],
      ['Rêve lucide', 'Munna', 3],
    ],
  },
  {
    entre: ['magie-illusion', 'harry-potter'],
    paires: [
      ['Disparition', 'Cape d’invisibilité', 1],
      ['Téléportation', 'Transplanage', 1],
      ['Abracadabra', 'Avada Kedavra', 1],
      ['Lévitation', 'Wingardium Leviosa', 1],
      ['Hypnose', 'Imperium', 2],
      ['Jeux de miroirs', 'Miroir du Riséd', 2],
    ],
  },
  {
    entre: ['magie-illusion', 'cirque'],
    paires: [
      ['Fakir', 'Avaleur de sabres', 1],
      ['Chapeau haut-de-forme', 'Monsieur Loyal', 2],
      ['Femme coupée en deux', 'Contorsionniste', 2],
    ],
  },
  {
    entre: ['magie-illusion', 'marvel'],
    paires: [
      ['Mentalisme', 'Professeur X', 1],
      ['Illusion d’optique', 'Mystério', 2],
      ['Cape noire', 'Doctor Strange', 2],
      ['Anneaux chinois', 'Dix Anneaux', 2],
    ],
  },
];
