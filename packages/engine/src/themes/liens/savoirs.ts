/**
 * Liens entre Passions, Livres et arts, Histoire et géographie, Nature et sciences, entre eux.
 * Voir `docs/BIBLIOTHEQUE.md`, section « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_SAVOIRS: readonly Lien[] = [
  // --- Mythologies et ciel ---
  {
    entre: ['dieux-grecs', 'astronomie'],
    paires: [
      ['Héra', 'Voie lactée', 2],
      ['Éos', 'Aurore boréale', 2],
      ['Ouranos', 'Uranus', 2],
      ['Atlas', 'Voûte céleste', 2],
      ['Les Pléiades', 'Amas d’étoiles', 2],
      ['Cronos', 'Titan', 2],
      ['Zeus', 'Grande Ourse', 3],
      ['Phaéton', 'Éruption solaire', 3],
      ['Ganymède (mythe)', 'Ganymède (lune)', 3],
      ['Persée (héros)', 'Persée (constellation)', 2],
    ],
  },
  {
    entre: ['rome-antique', 'astronomie'],
    paires: [
      ['Mars', 'Phobos', 2],
      ['Vénus', 'Étoile du berger', 1],
      ['Jupiter (dieu)', 'Jupiter (planète)', 1],
      ['Saturne (dieu)', 'Saturne (planète)', 2],
      ['Diane', 'Nouvelle lune', 2],
      ['Louve', 'Grande Ourse', 2],
      ['Aigle', 'Étoile filante', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'elements-chimiques'],
    paires: [
      ['Cronos', 'Titane', 2],
      ['Hélios', 'Néon', 2],
      ['Prométhée', 'Phosphore', 2],
      ['Séléné', 'Sélénium', 2],
      ['Niobé', 'Tantale', 3],
      ['Ouranos', 'Uranium', 2],
      ['Hadès', 'Plutonium', 2],
      ['Iris', 'Iridium', 2],
      ['Héphaïstos', 'Fer', 2],
      ['Midas', 'Or', 1],
    ],
  },
  {
    entre: ['rome-antique', 'elements-chimiques'],
    paires: [
      ['Pluton', 'Plutonium', 2],
      ['Neptune', 'Neptunium', 3],
      ['Aqueduc', 'Plomb', 3],
      ['Denier', 'Argent', 2],
      ['Sesterce', 'Cuivre', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'elements-chimiques'],
    paires: [
      ['Mjöllnir', 'Fer', 2],
      ['Freyja', 'Vanadium', 3],
      ['Draupnir', 'Or', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'astronomie'],
    paires: [
      ['Sköll', 'Éclipse solaire', 3],
      ['Bifröst', 'Aurore boréale', 2],
      ['Ragnarök', 'Big Crunch', 2],
      ['Yggdrasil', 'Voie lactée', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'conquete-spatiale'],
    paires: [
      ['Apollon', 'Apollo', 1],
      ['Artémis (déesse)', 'Artemis (programme)', 1],
      ['Icare', 'Astronaute', 1],
      ['Atlas', 'Saturn V', 2],
      ['Hermès', 'Sonde', 2],
      ['Pégase', 'Navette spatiale', 2],
    ],
  },
  {
    entre: ['astrologie-zodiaque', 'conquete-spatiale'],
    paires: [
      ['Gémeaux', 'Gemini', 2],
      ['Mercure rétrograde', 'Mercury', 3],
      ['Carte du ciel', 'Compte à rebours', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'conquete-spatiale'],
    paires: [
      ['Pierre de Rosette', 'Rosetta', 2],
      ['Philae (temple)', 'Philae (robot)', 3],
      ['Barque solaire', 'Navette spatiale', 2],
      ['Grande Pyramide', 'Saturn V', 2],
      ['Sarcophage', 'Capsule', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'astronomie'],
    paires: [
      ['Isis', 'Sirius', 3],
      ['Grande Pyramide', 'Ceinture d’Orion', 2],
      ['Osiris', 'Orion', 3],
      ['Obélisque', 'Zénith', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'astrologie-zodiaque'],
    paires: [
      ['Sekhmet', 'Lion', 2],
      ['Khnoum', 'Bélier', 2],
      ['Hathor', 'Taureau', 3],
      ['Hâpy', 'Verseau', 3],
      ['Sobek', 'Poissons', 3],
      ['Scarabée', 'Cancer', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'astrologie-zodiaque'],
    paires: [
      ['Jason', 'Bélier', 2],
      ['Zeus', 'Taureau', 2],
      ['Léda', 'Gémeaux', 3],
      ['Hydre de Lerne', 'Cancer', 3],
      ['Héraclès', 'Lion', 2],
      ['Chiron', 'Sagittaire', 2],
      ['Pan', 'Capricorne', 2],
      ['Hébé', 'Verseau', 3],
      ['Orion', 'Scorpion', 2],
      ['Thémis', 'Balance', 2],
    ],
  },
  {
    entre: ['rome-antique', 'astrologie-zodiaque'],
    paires: [
      ['Mars', 'Bélier', 2],
      ['Romulus', 'Gémeaux', 2],
      ['Janus', 'Capricorne', 3],
      ['Augure', 'Horoscope', 2],
      ['Vestale', 'Vierge', 2],
    ],
  },
  {
    entre: ['pierres-mineraux', 'astrologie-zodiaque'],
    paires: [
      ['Pierre de lune', 'Signe lunaire', 2],
      ['Pierre de soleil', 'Signe solaire', 2],
      ['Cristal de roche', 'Boule de cristal', 1],
      ['Aigue-marine', 'Poissons', 2],
      ['Améthyste', 'Verseau', 3],
      ['Rubis', 'Signe de feu', 2],
      ['Œil-de-tigre', 'Lion', 2],
      ['Grenat', 'Capricorne', 3],
    ],
  },
  {
    entre: ['pierres-mineraux', 'elements-chimiques'],
    paires: [
      ['Diamant', 'Carbone', 1],
      ['Quartz', 'Silicium', 2],
      ['Hématite', 'Fer', 2],
      ['Malachite', 'Cuivre', 2],
      ['Émeraude', 'Béryllium', 3],
      ['Rubis', 'Chrome', 3],
      ['Or blanc', 'Palladium', 3],
      ['Talc', 'Magnésium', 3],
      ['Pyrite', 'Soufre', 2],
    ],
  },
  // --- Volcans, roches et terre ---
  {
    entre: ['rome-antique', 'volcans-geologie'],
    paires: [
      ['Pompéi', 'Vésuve', 1],
      ['Vulcain', 'Volcan actif', 1],
      ['Herculanum', 'Nuée ardente', 3],
      ['Spartacus', 'Stromboli', 3],
      ['Mosaïque', 'Basalte', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'volcans-geologie'],
    paires: [
      ['Héphaïstos', 'Volcan actif', 1],
      ['Typhon', 'Etna', 3],
      ['Gaïa', 'Plaque tectonique', 2],
      ['Atlas', 'Manteau', 3],
      ['Hadès', 'Noyau', 2],
      ['Méduse', 'Pierre ponce', 3],
    ],
  },
  {
    entre: ['volcans-geologie', 'iles-archipels'],
    paires: [
      ['Piton de la Fournaise', 'La Réunion', 1],
      ['Eyjafjallajökull', 'Islande', 2],
      ['Etna', 'Sicile', 1],
      ['Krakatoa', 'Indonésie', 2],
      ['Kilauea', 'Hawaï', 2],
      ['Caldeira', 'Santorin', 3],
      ['Volcan bouclier', 'Atoll', 3],
    ],
  },
  {
    entre: ['volcans-geologie', 'montagnes-deserts'],
    paires: [
      ['Volcan éteint', 'Kilimandjaro', 2],
      ['Puy de Dôme', 'Massif central', 1],
      ['Stratovolcan', 'Mont Fuji', 2],
      ['Calcaire', 'Dolomites', 3],
      ['Grand Canyon', 'Atacama', 2],
      ['Cendres', 'Sahara', 2],
    ],
  },
  {
    entre: ['volcans-geologie', 'fonds-marins'],
    paires: [
      ['Fumerolle', 'Fumeur noir', 2],
      ['Plaque tectonique', 'Fosse océanique', 2],
      ['Stalactite', 'Corail', 2],
      ['Grotte', 'Épave', 2],
    ],
  },
  {
    entre: ['volcans-geologie', 'pierres-mineraux'],
    paires: [
      ['Granite', 'Quartz', 2],
      ['Coulée de lave', 'Obsidienne', 2],
      ['Grotte', 'Géode', 2],
      ['Stalagmite', 'Cristal de roche', 2],
      ['Ardoise', 'Onyx', 3],
    ],
  },
  {
    entre: ['volcans-geologie', 'elements-chimiques'],
    paires: [
      ['Fumerolle', 'Soufre', 2],
      ['Noyau', 'Fer', 2],
      ['Calcaire', 'Calcium', 2],
      ['Geyser', 'Hydrogène', 3],
    ],
  },
  {
    entre: ['meteo-extreme', 'volcans-geologie'],
    paires: [
      ['Tsunami', 'Faille', 2],
      ['Tempête de sable', 'Nuée ardente', 2],
      ['Coulée de boue', 'Lahar', 3],
      ['Canicule', 'Coulée de lave', 2],
    ],
  },
  // --- Sciences et savants ---
  {
    entre: ['grands-scientifiques', 'elements-chimiques'],
    paires: [
      ['Marie Curie', 'Polonium', 1],
      ['Pierre Curie', 'Radium', 2],
      ['Einstein', 'Einsteinium', 2],
      ['Mendeleïev', 'Numéro atomique', 2],
      ['Prix Nobel', 'Nobélium', 2],
      ['Copernic', 'Copernicium', 3],
      ['Niels Bohr', 'Électron', 3],
      ['Lavoisier', 'Oxygène', 3],
    ],
  },
  {
    entre: ['physique', 'grands-scientifiques'],
    paires: [
      ['Newton (unité)', 'Newton (savant)', 1],
      ['Ampère (unité)', 'Ampère (savant)', 2],
      ['Gravité', 'Pomme de Newton', 1],
      ['Relativité', 'Einstein', 1],
      ['Chat de Schrödinger', 'Heisenberg', 3],
      ['Démon de Maxwell', 'Faraday', 3],
      ['Fission', 'Marie Curie', 2],
      ['Trou de ver', 'Carl Sagan', 2],
    ],
  },
  {
    entre: ['inventions-inventeurs', 'physique'],
    paires: [
      ['Thomas Edison', 'Courant continu', 2],
      ['Nikola Tesla', 'Courant alternatif', 2],
      ['Frères Montgolfier', 'Gravité', 2],
      ['Lunettes', 'Prisme', 2],
      ['Radio', 'Onde', 2],
      ['Ampoule', 'Photon', 2],
      ['Volta', 'Anode', 3],
    ],
  },
  {
    entre: ['astronomie', 'conquete-spatiale'],
    paires: [
      ['Saturne', 'Saturn V', 2],
      ['Mercure', 'Mercury', 2],
      ['Mars', 'Sojourner', 2],
      ['Pleine lune', 'Module lunaire', 2],
      ['Satellite', 'Spoutnik', 2],
      ['Comète de Halley', 'Rosetta', 3],
      ['Télescope', 'ISS', 2],
    ],
  },
  {
    entre: ['astrologie-zodiaque', 'astronomie'],
    paires: [
      ['Horoscope', 'Télescope', 1],
      ['Ascendant', 'Zénith', 3],
      ['Descendant', 'Nadir', 3],
      ['Conjonction', 'Éclipse solaire', 3],
      ['Madame Soleil', 'Galilée', 2],
      ['Signe lunaire', 'Premier quartier', 2],
    ],
  },
  {
    entre: ['astronomie', 'physique'],
    paires: [
      ['Année-lumière', 'Vitesse de la lumière', 2],
      ['Matière noire', 'Trou noir', 2],
      ['Satellite', 'Gravité', 2],
      ['Big Bang', 'Boson de Higgs', 3],
      ['Aurore boréale', 'Aimant', 3],
      ['Étoile polaire', 'Boussole', 2],
    ],
  },
  {
    entre: ['astronomie', 'grands-scientifiques'],
    paires: [
      ['Big Bang', 'Stephen Hawking', 2],
      ['Voie lactée', 'Hubert Reeves', 2],
      ['Kepler', 'Newton', 2],
      ['Pleine lune', 'Pomme de Newton', 3],
    ],
  },
  {
    entre: ['astronomie', 'chocolat-confiserie'],
    paires: [
      ['Naine brune', 'Chocolat au lait', 2],
      ['Ceinture d’astéroïdes', 'Mendiant', 3],
      ['Galaxie spirale', 'Sucette', 3],
      ['Planète naine', 'Dragée', 3],
      ['Pleine lune', 'Chocolat blanc', 2],
    ],
  },
  {
    entre: ['inventions-inventeurs', 'dieux-grecs'],
    paires: [
      ['Frères Montgolfier', 'Icare', 1],
      ['Léonard de Vinci', 'Dédale', 2],
      ['Ampoule', 'Prométhée', 2],
      ['Télégraphe', 'Hermès', 2],
      ['Machine à vapeur', 'Héphaïstos', 3],
      ['Boussole', 'Ariane', 3],
    ],
  },
  {
    entre: ['grands-scientifiques', 'primates'],
    paires: [
      ['Darwin', 'Lucy', 2],
      ['Chaînon manquant', 'Homo erectus', 2],
      ['Ancêtre commun', 'Toumaï', 3],
    ],
  },
  {
    entre: ['grands-scientifiques', 'iles-archipels'],
    paires: [
      ['Darwin', 'Îles Galápagos', 1],
      ['Alfred Wallace', 'Bornéo', 3],
    ],
  },
  {
    entre: ['grands-scientifiques', 'jardinage-potager'],
    paires: [
      ['Mendel', 'Petit pois', 2],
      ['Pomme de Newton', 'Pomme de terre', 1],
      ['Darwin', 'Graine', 3],
    ],
  },
  {
    entre: ['grece-antique', 'mathematiques'],
    paires: [
      ['Pythagore', 'Théorème de Thalès', 2],
      ['Thalès', 'Théorème de Pythagore', 2],
      ['Archimède', 'Pi', 2],
      ['Ératosthène', 'Circonférence', 3],
      ['Colonne corinthienne', 'Nombre d’or', 3],
    ],
  },
  {
    entre: ['philosophes', 'mathematiques'],
    paires: [
      ['Leibniz', 'Dérivée', 2],
      ['Pari de Pascal', 'Probabilité', 2],
      ['Descartes', 'Équation', 2],
    ],
  },
  // --- Mythologies entre elles ---
  {
    entre: ['rome-antique', 'dieux-grecs'],
    paires: [
      ['Junon', 'Héra', 1],
      ['Minerve', 'Athéna', 1],
      ['Bacchus', 'Dionysos', 1],
      ['Diane', 'Artémis', 1],
      ['Cérès', 'Déméter', 2],
      ['Vulcain', 'Héphaïstos', 2],
      ['Cupidon', 'Éros', 1],
      ['Romulus et Rémus', 'Castor et Pollux', 2],
      ['Louve', 'Cerbère', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'dieux-grecs'],
    paires: [
      ['Thor', 'Zeus', 1],
      ['Hel', 'Hadès', 1],
      ['Loki', 'Hermès', 2],
      ['Asgard', 'Olympe', 1],
      ['Norne', 'Moires', 2],
      ['Freyja', 'Aphrodite', 2],
      ['Fenrir', 'Cerbère', 2],
      ['Sleipnir', 'Pégase', 1],
      ['Baldr', 'Apollon', 3],
      ['Jörmungand', 'Hydre de Lerne', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'mythologie-japonaise'],
    paires: [
      ['Thor', 'Raijin', 1],
      ['Loki', 'Kitsune', 2],
      ['Jörmungand', 'Yamata no Orochi', 2],
      ['Mjöllnir', 'Kusanagi', 2],
      ['Huginn', 'Tengu', 3],
      ['Géant de glace', 'Yuki-onna', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'mythologie-japonaise'],
    paires: [
      ['Orphée', 'Izanagi', 3],
      ['Hélios', 'Amaterasu', 1],
      ['Séléné', 'Tsukuyomi', 2],
      ['Éole', 'Fūjin', 2],
      ['Zeus', 'Raijin', 2],
      ['Poséidon', 'Ryūjin', 2],
      ['Hydre de Lerne', 'Yamata no Orochi', 2],
      ['Pandore', 'Urashima Tarō', 3],
      ['Cyclope', 'Oni', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'mythologie-japonaise'],
    paires: [
      ['Râ', 'Amaterasu', 1],
      ['Bastet', 'Maneki-neko', 2],
      ['Ankh', 'Omamori', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'egypte-ancienne'],
    paires: [
      ['Zeus', 'Râ', 1],
      ['Hadès', 'Osiris', 1],
      ['Hermès', 'Thot', 2],
      ['Aphrodite', 'Hathor', 2],
      ['Héphaïstos', 'Ptah', 3],
      ['Typhon', 'Seth', 3],
      ['Cerbère', 'Anubis', 2],
      ['Sphinx de Thèbes', 'Sphinx de Gizeh', 2],
      ['Charon', 'Barque solaire', 3],
    ],
  },
  {
    entre: ['azteques-mayas', 'egypte-ancienne'],
    paires: [
      ['Pyramide du Soleil', 'Grande Pyramide', 1],
      ['Glyphe', 'Hiéroglyphe', 2],
      ['Moctezuma', 'Pharaon', 2],
      ['Codex', 'Papyrus', 2],
      ['Pakal', 'Toutânkhamon', 3],
      ['Huitzilopochtli', 'Râ', 3],
      ['Xibalba', 'Vallée des Rois', 3],
    ],
  },
  {
    entre: ['percy-jackson', 'dieux-grecs'],
    paires: [
      ['Percy Jackson', 'Persée', 1],
      ['Annabeth Chase', 'Athéna', 2],
      ['Grover', 'Pan', 2],
      ['Nico Di Angelo', 'Hadès', 2],
      ['Thalia Grace', 'Zeus', 2],
      ['Luke Castellan', 'Hermès', 2],
      ['Clarisse La Rue', 'Arès', 2],
      ['Chiron', 'Centaure', 2],
      ['Le Voleur de foudre', 'Prométhée', 3],
    ],
  },
  {
    entre: ['percy-jackson', 'rome-antique'],
    paires: [
      ['Camp Jupiter', 'Légion', 2],
      ['Frank Zhang', 'Centurion', 3],
      ['Reyna', 'Consul', 3],
      ['Le Fils de Neptune', 'Romulus', 3],
    ],
  },
  {
    entre: ['percy-jackson', 'mythologie-nordique'],
    paires: [['Magnus Chase', 'Freyr', 3]],
  },
  {
    entre: ['percy-jackson', 'egypte-ancienne'],
    paires: [['Kane Chronicles', 'Horus', 3]],
  },
  {
    entre: ['grece-antique', 'dieux-grecs'],
    paires: [
      ['Athénien', 'Athéna', 1],
      ['Olympie', 'Olympe', 1],
      ['Delphes', 'Apollon', 2],
      ['Homère', 'Ulysse', 1],
      ['Hippocrate', 'Asclépios', 2],
      ['Couronne d’olivier', 'Athéna', 3],
      ['Trirème', 'Toison d’or', 3],
      ['Spartiate', 'Arès', 2],
    ],
  },
  {
    entre: ['grece-antique', 'philosophes'],
    paires: [
      ['Lycée', 'Aristote', 2],
      ['Académie', 'Platon', 2],
      ['Pythie', 'Connais-toi toi-même', 3],
      ['Cynisme', 'Diogène', 2],
      ['Stoïcisme', 'Marc Aurèle', 2],
      ['Agora', 'Socrate', 2],
    ],
  },
  {
    entre: ['rome-antique', 'grece-antique'],
    paires: [
      ['Sénat', 'Démocratie', 2],
      ['Légionnaire', 'Spartiate', 1],
      ['Toge', 'Chiton', 2],
      ['Denier', 'Drachme', 2],
      ['Virgile', 'Homère', 2],
      ['Circus Maximus', 'Hippodrome', 2],
      ['Gladiateur', 'Pancrace', 3],
      ['Caldarium', 'Gymnase', 3],
      ['Jules César', 'Alexandre le Grand', 1],
    ],
  },
  {
    entre: ['philosophes', 'dieux-grecs'],
    paires: [
      ['Le Mythe de Sisyphe', 'Atlas', 2],
      ['Connais-toi toi-même', 'Narcisse', 2],
      ['Cynique', 'Cerbère', 3],
      ['Allégorie de la caverne', 'Hadès', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'grece-antique'],
    paires: [
      ['Thèbes (Égypte)', 'Thèbes (Grèce)', 2],
      ['Scribe', 'Aède', 2],
      ['Karnak', 'Acropole', 2],
      ['Pharaon', 'Périclès', 2],
    ],
  },
  // --- Mythes, histoire et bêtes ---
  {
    entre: ['egypte-ancienne', 'rapaces-oiseaux-monde'],
    paires: [
      ['Horus', 'Faucon pèlerin', 1],
      ['Thot', 'Ibis rouge', 2],
      ['Mout', 'Vautour fauve', 3],
      ['Benou', 'Héron cendré', 3],
      ['Némès', 'Aigle royal', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'reptiles-amphibiens'],
    paires: [
      ['Sobek', 'Crocodile du Nil', 1],
      ['Cléopâtre', 'Cobra royal', 2],
      ['Apophis', 'Anaconda', 3],
      ['Pschent', 'Cobra cracheur', 3],
      ['Taouret', 'Caïman', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'papillons-coleopteres'],
    paires: [
      ['Scarabée', 'Scarabée Goliath', 2],
      ['Sphinx de Gizeh', 'Sphinx tête-de-mort', 2],
      ['Momie', 'Chrysalide', 2],
      ['Bandelettes', 'Cocon', 2],
      ['Œil d’Horus', 'Paon-du-jour', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'animaux-savane'],
    paires: [
      ['Anubis', 'Lycaon', 2],
      ['Hathor', 'Buffle d’Afrique', 2],
      ['Thot', 'Babouin', 3],
      ['Bastet', 'Caracal', 3],
      ['Seth', 'Oryctérope', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'races-de-chats'],
    paires: [
      ['Bastet', 'Mau égyptien', 2],
      ['Sphinx de Gizeh', 'Sphynx', 1],
      ['Cléopâtre', 'Abyssin', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'races-de-chiens'],
    paires: [
      ['Anubis', 'Doberman', 2],
      ['Pharaon', 'Basenji', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'rapaces-oiseaux-monde'],
    paires: [
      ['Harpie', 'Harpie féroce', 2],
      ['Zeus', 'Aigle royal', 2],
      ['Athéna', 'Chouette hulotte', 1],
      ['Héra', 'Faisan doré', 3],
      ['Prométhée', 'Gypaète barbu', 3],
      ['Icare', 'Condor', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'reptiles-amphibiens'],
    paires: [
      ['Triton (dieu)', 'Triton (amphibien)', 2],
      ['Méduse', 'Vipère', 2],
      ['Python', 'Python royal', 3],
      ['Hydre de Lerne', 'Salamandre', 3],
      ['Caducée', 'Couleuvre à collier', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'fonds-marins'],
    paires: [
      ['Atlantide', 'Plaine abyssale', 2],
      ['Sirène', 'Lamantin', 2],
      ['Poséidon', 'Grand requin blanc', 2],
      ['Hydre de Lerne', 'Calmar géant', 2],
      ['Cyclope', 'Requin-lutin', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'papillons-coleopteres'],
    paires: [
      ['Apollon (dieu)', 'Apollon (papillon)', 3],
      ['Psyché', 'Monarque', 3],
      ['Hermès', 'Machaon', 3],
      ['Morphée', 'Morpho', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'races-de-chiens'],
    paires: [
      ['Cerbère', 'Rottweiler', 1],
      ['Artémis', 'Lévrier afghan', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'fleurs-plantes'],
    paires: [
      ['Clytie', 'Tournesol', 3],
      ['Iris (déesse)', 'Iris (fleur)', 2],
      ['Hadès', 'Chrysanthème', 2],
      ['Dionysos', 'Lierre', 2],
      ['Perséphone', 'Perce-neige', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'epices-aromates'],
    paires: [
      ['Apollon', 'Laurier', 2],
      ['Minthé', 'Menthe', 3],
      ['Ambroisie', 'Safran', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'arbres-forets'],
    paires: [
      ['Athéna', 'Olivier', 1],
      ['Zeus', 'Chêne', 2],
      ['Pan', 'Pin parasol', 3],
      ['Pomme d’or', 'Amandier', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'iles-archipels'],
    paires: [
      ['Minotaure', 'Crète', 1],
      ['Aphrodite', 'Chypre', 2],
      ['Hélios', 'Rhodes', 3],
      ['Atlas', 'Canaries', 3],
      ['Ulysse', 'Malte', 3],
    ],
  },
  {
    entre: ['rome-antique', 'papillons-coleopteres'],
    paires: [
      ['Vulcain (dieu)', 'Vulcain (papillon)', 3],
      ['Mars', 'Grand Mars changeant', 3],
      ['Empereur', 'Monarque', 2],
    ],
  },
  {
    entre: ['rome-antique', 'rapaces-oiseaux-monde'],
    paires: [
      ['Aigle', 'Aigle impérial', 1],
      ['Augure', 'Grue cendrée', 3],
    ],
  },
  {
    entre: ['rome-antique', 'champignons'],
    paires: [
      ['Jules César', 'Amanite des Césars', 2],
      ['Claude', 'Amanite phalloïde', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'animaux-foret'],
    paires: [
      ['Fenrir', 'Loup gris', 1],
      ['Ratatosk', 'Écureuil roux', 2],
      ['Freyja', 'Chat sauvage', 3],
      ['Gullinbursti', 'Sanglier', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'arbres-forets'],
    paires: [
      ['Yggdrasil', 'Frêne', 2],
      ['Baldr', 'Gui', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'races-de-chiens'],
    paires: [['Fenrir', 'Husky', 1]],
  },
  {
    entre: ['mythologie-nordique', 'races-de-chats'],
    paires: [['Freyja', 'Norvégien', 2]],
  },
  {
    entre: ['mythologie-nordique', 'iles-archipels'],
    paires: [
      ['Erik le Rouge', 'Groenland', 1],
      ['Leif Erikson', 'Islande', 2],
      ['Drakkar', 'Îles Féroé', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'fantasy-en-livres'],
    paires: [
      ['Fimbulvetr', 'Le Trône de fer', 2],
      ['Völva', 'Moiraine', 3],
      ['Ragnarök', 'La Roue du temps', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'halloween-monstres'],
    paires: [
      ['Draugr', 'Zombie', 2],
      ['Valkyrie', 'Banshee', 2],
      ['Fenrir', 'Loup-garou', 1],
      ['Hel', 'Squelette', 2],
    ],
  },
  {
    entre: ['mythologie-nordique', 'magie-sorcellerie'],
    paires: [
      ['Völva', 'Voyante', 2],
      ['Odin', 'Merlin', 2],
      ['Mímir', 'Boule de cristal', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'meteo-extreme'],
    paires: [
      ['Thor', 'Cumulonimbus', 2],
      ['Fimbulvetr', 'Blizzard', 2],
      ['Surt', 'Mégafeu', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'meteo-extreme'],
    paires: [
      ['Zeus', 'Paratonnerre', 2],
      ['Éole', 'Ouragan', 1],
      ['Typhon (monstre)', 'Typhon (cyclone)', 2],
      ['Poséidon', 'Tsunami', 1],
      ['Borée', 'Vague de froid', 3],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'meteo-extreme'],
    paires: [
      ['Fūjin', 'Typhon', 2],
      ['Raijin', 'Supercellule', 3],
      ['Yuki-onna', 'Blizzard', 2],
      ['Ryūjin', 'Trombe marine', 3],
    ],
  },
  {
    entre: ['azteques-mayas', 'meteo-extreme'],
    paires: [
      ['Tlaloc', 'Mousson', 2],
      ['Huracán', 'Ouragan', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'animaux-foret'],
    paires: [
      ['Kitsune', 'Renard roux', 1],
      ['Tanuki', 'Blaireau', 2],
      ['Mujina', 'Martre', 3],
      ['Bakeneko', 'Chat sauvage', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'fleurs-plantes'],
    paires: [
      ['Kaguya-hime', 'Bambou', 1],
      ['Yuki-onna', 'Perce-neige', 2],
      ['Amaterasu', 'Tournesol', 3],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'reptiles-amphibiens'],
    paires: [
      ['Urashima Tarō', 'Tortue de mer', 1],
      ['Kappa', 'Grenouille', 2],
      ['Yamata no Orochi', 'Python réticulé', 2],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'races-de-chats'],
    paires: [
      ['Maneki-neko', 'Bobtail japonais', 2],
      ['Nekomata', 'Manx', 3],
    ],
  },
  {
    entre: ['mythologie-japonaise', 'races-de-chiens'],
    paires: [
      ['Komainu', 'Shih tzu', 3],
      ['Tanuki', 'Shiba inu', 2],
    ],
  },
  {
    entre: ['azteques-mayas', 'rapaces-oiseaux-monde'],
    paires: [
      ['Quetzalcóatl', 'Quetzal', 1],
      ['Huitzilopochtli', 'Souimanga', 3],
      ['Guerrier aigle', 'Aigle royal', 2],
      ['Incas', 'Condor des Andes', 2],
    ],
  },
  {
    entre: ['azteques-mayas', 'reptiles-amphibiens'],
    paires: [
      ['Serpent à plumes', 'Serpent à sonnette', 1],
      ['Tenochtitlan', 'Axolotl', 2],
      ['Itzamna', 'Iguane', 3],
    ],
  },
  {
    entre: ['azteques-mayas', 'chocolat-confiserie'],
    paires: [
      ['Xocolatl', 'Chocolat viennois', 2],
      ['Quetzalcóatl', 'Fève de cacao', 3],
      ['Moctezuma', 'Chocolatier', 2],
      ['Vanille', 'Gousse de vanille', 1],
    ],
  },
  {
    entre: ['azteques-mayas', 'monuments-du-monde'],
    paires: [
      ['Pyramide du Soleil', 'Pyramides de Gizeh', 1],
      ['Calendrier maya', 'Stonehenge', 2],
      ['Têtes colossales', 'Moaï', 2],
    ],
  },
  // --- Monstres, magie, chevaliers ---
  {
    entre: ['mythologie-japonaise', 'halloween-monstres'],
    paires: [
      ['Yūrei', 'Banshee', 2],
      ['Bakeneko', 'Chat noir', 1],
      ['Oni', 'Croque-mitaine', 2],
      ['Gashadokuro', 'Squelette', 2],
      ['Jorōgumo', 'Araignée', 2],
      ['Kitsune', 'Loup-garou', 2],
      ['Yuki-onna', 'Dame blanche', 2],
      ['Kasa-obake', 'Citrouille', 3],
      ['Rokurokubi', 'Vampire', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'halloween-monstres'],
    paires: [
      ['Momie (Égypte)', 'Momie (monstre)', 1],
      ['Bastet', 'Chat noir', 1],
      ['Anubis', 'Loup-garou', 2],
      ['Mastaba', 'Crypte', 3],
      ['Osiris', 'Zombie', 3],
    ],
  },
  {
    entre: ['dieux-grecs', 'halloween-monstres'],
    paires: [
      ['Chimère (mythe)', 'Chimère (gargouille)', 2],
      ['Circé', 'Sorcière', 1],
      ['Harpie', 'Gargouille', 2],
      ['Thanatos', 'Squelette', 2],
      ['Cerbère', 'Chupacabra', 3],
      ['Charon', 'Cercueil', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'magie-sorcellerie'],
    paires: [
      ['Circé', 'Morgane', 2],
      ['Caducée', 'Baguette magique', 2],
      ['Médée', 'Potion magique', 2],
      ['Moires', 'Tarot', 3],
      ['Ambroisie', 'Élixir de longue vie', 2],
    ],
  },
  {
    entre: ['grece-antique', 'magie-sorcellerie'],
    paires: [
      ['Pythie', 'Boule de cristal', 2],
      ['Delphes', 'Voyante', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'paris'],
    paires: [
      ['Squelette', 'Catacombes', 1],
      ['Gargouille', 'Notre-Dame', 1],
      ['Cimetière', 'Père-Lachaise', 1],
      ['Fantôme de l’Opéra', 'Olympia', 2],
      ['Train fantôme', 'Disneyland Paris', 2],
      ['Monstre du Loch Ness', 'Égouts', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'litterature-francaise'],
    paires: [
      ['Gargouille', 'Quasimodo', 1],
      ['Vampire', 'Le Horla', 3],
      ['Fantôme de l’Opéra', 'Notre-Dame de Paris', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'monuments-du-monde'],
    paires: [
      ['Dracula', 'Neuschwanstein', 2],
      ['Fantôme', 'Tour de Londres', 2],
      ['Momie', 'Pyramides de Gizeh', 1],
      ['Día de los Muertos', 'Teotihuacán', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'montagnes-deserts'],
    paires: [
      ['Yéti', 'Himalaya', 1],
      ['Bigfoot', 'Rocheuses', 2],
      ['Wendigo', 'Appalaches', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'primates'],
    paires: [
      ['Yéti', 'Gorille des montagnes', 2],
      ['Bigfoot', 'Orang-outan', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'animaux-polaires'],
    paires: [
      ['Yéti', 'Ours polaire', 1],
      ['Wendigo', 'Renne', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'fonds-marins'],
    paires: [
      ['Kraken', 'Calmar géant', 1],
      ['Léviathan', 'Cachalot', 2],
      ['Vampire', 'Vampire des abysses', 2],
      ['Feu follet', 'Bioluminescence', 2],
      ['Monstre du Loch Ness', 'Coelacanthe', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'reptiles-amphibiens'],
    paires: [
      ['Basilic (monstre)', 'Basilic (lézard)', 2],
      ['Vouivre', 'Vipère', 2],
      ['Sorcière', 'Crapaud', 1],
      ['Chupacabra', 'Dragon de Komodo', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'papillons-coleopteres'],
    paires: [
      ['Ectoplasme', 'Luciole', 3],
      ['Squelette', 'Sphinx tête-de-mort', 2],
      ['Chauve-souris', 'Grand Paon de nuit', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'animaux-foret'],
    paires: [
      ['Loup-garou', 'Loup gris', 1],
      ['Chat noir', 'Chat sauvage', 2],
      ['Hibou', 'Hibou grand-duc', 1],
    ],
  },
  {
    entre: ['halloween-monstres', 'epices-aromates'],
    paires: [
      ['Vampire', 'Ail des ours', 2],
      ['Basilic (monstre)', 'Basilic (herbe)', 2],
      ['Citrouille', 'Muscade', 3],
    ],
  },
  {
    entre: ['epices-aromates', 'reptiles-amphibiens'],
    paires: [
      ['Basilic (herbe)', 'Basilic (lézard)', 2],
      ['Estragon', 'Dragon de Komodo', 3],
    ],
  },
  {
    entre: ['noel', 'halloween-monstres'],
    paires: [
      ['Père Fouettard', 'Krampus', 1],
      ['Le Grinch', 'Croque-mitaine', 2],
      ['Bonnet de lutin', 'Balai', 2],
      ['La Befana', 'Sorcière', 2],
      ['Jour de Noël', 'Halloween', 1],
      ['Boule de Noël', 'Citrouille', 2],
    ],
  },
  {
    entre: ['noel', 'animaux-polaires'],
    paires: [
      ['Rudolphe', 'Renne', 1],
      ['Pôle Nord', 'Ours polaire', 1],
      ['Bonhomme de neige', 'Harfang des neiges', 2],
      ['Pull de Noël', 'Bœuf musqué', 3],
    ],
  },
  {
    entre: ['noel', 'astronomie'],
    paires: [
      ['Comète', 'Comète de Halley', 2],
      ['Étoile', 'Étoile du berger', 2],
      ['Rois mages', 'Orion', 3],
    ],
  },
  {
    entre: ['noel', 'arbres-forets'],
    paires: [
      ['Mon beau sapin', 'Sapin', 1],
      ['Bûche de Noël', 'Bûcheron', 2],
      ['Marrons glacés', 'Châtaigne', 2],
      ['Gui', 'Chêne', 2],
    ],
  },
  {
    entre: ['champignons', 'chocolat-confiserie'],
    paires: [
      ['Truffe noire', 'Truffe en chocolat', 1],
      ['Amanite tue-mouches', 'Fraise Tagada', 3],
    ],
  },
  {
    entre: ['champignons', 'paris'],
    paires: [['Champignon de Paris', 'Catacombes', 2]],
  },
  {
    entre: ['champignons', 'magie-sorcellerie'],
    paires: [
      ['Mycélium', 'Cercle magique', 3],
      ['Trompette de la mort', 'Nécromancien', 3],
      ['Champignon vénéneux', 'Malédiction', 2],
    ],
  },
  {
    entre: ['arbres-forets', 'magie-sorcellerie'],
    paires: [
      ['Brocéliande', 'Merlin', 1],
      ['Chêne', 'Druide', 1],
      ['Noisetier', 'Baguette de sourcier', 2],
      ['Bouleau', 'Balai', 3],
      ['Saule pleureur', 'Baguette magique', 3],
    ],
  },
  {
    entre: ['arbres-forets', 'chevaliers-chateaux'],
    paires: [
      ['Brocéliande', 'Table ronde', 2],
      ['If', 'Écu', 3],
      ['Chêne', 'Robin des Bois', 2],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'magie-sorcellerie'],
    paires: [
      ['Table ronde', 'Merlin', 1],
      ['Lancelot', 'Viviane', 2],
      ['Saint Graal', 'Pierre philosophale', 1],
      ['Excalibur', 'Baguette magique', 2],
      ['Chevalier noir', 'Mage', 3],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'fantasy-en-livres'],
    paires: [
      ['Saint Georges', 'Eragon', 2],
      ['Excalibur', 'L’Épée de vérité', 2],
      ['Destrier', 'Saphira', 2],
      ['Saint Graal', 'Aléthiomètre', 3],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'japon-feodal'],
    paires: [
      ['Haut-Kœnigsbourg', 'Château d’Himeji', 2],
      ['Heaume', 'Kabuto', 2],
      ['Armoiries', 'Kamon', 2],
      ['Bayard', 'Miyamoto Musashi', 3],
      ['Chevalier blanc', 'Samouraï', 1],
    ],
  },
  {
    entre: ['chevaliers-chateaux', 'mythologie-japonaise'],
    paires: [['Excalibur', 'Kusanagi', 2]],
  },
  {
    entre: ['japon-feodal', 'mythologie-japonaise'],
    paires: [
      ['Nô', 'Hannya', 2],
      ['Empereur', 'Amaterasu', 2],
      ['Minamoto', 'Tengu', 3],
      ['Torii', 'Inari', 2],
      ['Rōnin', 'Momotarō', 2],
    ],
  },
  {
    entre: ['japon-feodal', 'peintres-celebres'],
    paires: [
      ['Hiroshige', 'Van Gogh', 2],
      ['Hokusai', 'Monet', 3],
      ['Geisha', 'La Joconde', 2],
    ],
  },
  {
    entre: ['fantasy-en-livres', 'magie-sorcellerie'],
    paires: [
      ['Aléthiomètre', 'Boule de cristal', 2],
      ['Armoire magique', 'Miroir magique', 1],
      ['La Sorcière blanche', 'Morgane', 2],
    ],
  },
  {
    entre: ['fantasy-en-livres', 'animaux-savane'],
    paires: [['Aslan', 'Lion', 1]],
  },
  {
    entre: ['fantasy-en-livres', 'animaux-polaires'],
    paires: [['Iorek Byrnison', 'Ours polaire', 2]],
  },
  {
    entre: ['fantasy-en-livres', 'animaux-foret'],
    paires: [['Pantalaimon', 'Hermine', 3]],
  },
  // --- Fables, contes et jeunesse ---
  {
    entre: ['fables-la-fontaine', 'animaux-foret'],
    paires: [
      ['Maître Renard', 'Renard roux', 1],
      ['Le Loup et le Chien', 'Loup gris', 1],
      ['Le Lièvre et la Tortue', 'Lièvre', 1],
      ['Le Rat des champs', 'Mulot', 2],
      ['Raminagrobis', 'Chat sauvage', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'reptiles-amphibiens'],
    paires: [
      ['La Grenouille et le Bœuf', 'Grenouille taureau', 1],
      ['Le Lièvre et la Tortue', 'Tortue de terre', 1],
      ['Le Pot de terre', 'Tortue luth', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'rapaces-oiseaux-monde'],
    paires: [
      ['Le Renard et la Cigogne', 'Héron cendré', 2],
      ['Maître Corbeau', 'Vautour', 2],
      ['Les Deux Pigeons', 'Colibri', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'animaux-savane'],
    paires: [
      ['Le Lion et le Rat', 'Suricate', 2],
      ['Le Rat et l’Éléphant', 'Éléphant d’Afrique', 2],
      ['Le Lion et le Moucheron', 'Gnou', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'dieux-grecs'],
    paires: [
      ['Le Lièvre et la Tortue', 'Achille', 3],
      ['La Poule aux œufs d’or', 'Toison d’or', 2],
      ['Le Chêne et le Roseau', 'Pan', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'moliere-theatre'],
    paires: [
      ['Jean de La Fontaine', 'Molière', 1],
      ['Raminagrobis', 'Tartuffe', 3],
      ['Maître Renard', 'Scapin', 2],
      ['Le Rat de ville', 'Monsieur Jourdain', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'andersen-grimm'],
    paires: [
      ['La Poule aux œufs d’or', 'L’Oie d’or', 1],
      ['Jean de La Fontaine', 'Hans Christian Andersen', 1],
      ['Le Pot de fer', 'Le Soldat de plomb', 2],
      ['Le Rat des champs', 'Les Musiciens de Brême', 3],
    ],
  },
  {
    entre: ['fables-la-fontaine', 'papillons-coleopteres'],
    paires: [
      ['La Cigale et la Fourmi', 'Hanneton', 2],
      ['Le Lion et le Moucheron', 'Mite', 3],
    ],
  },
  {
    entre: ['andersen-grimm', 'animaux-polaires'],
    paires: [
      ['Gerda', 'Renne', 3],
      ['La Reine des neiges', 'Harfang des neiges', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'halloween-monstres'],
    paires: [
      ['Le Nain Tracassin', 'Croque-mitaine', 3],
      ['Dame Holle', 'Dame blanche', 3],
      ['Hansel', 'Chasse aux bonbons', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'magie-sorcellerie'],
    paires: [
      ['Le Briquet', 'Lampe magique', 2],
      ['La Reine des neiges', 'Miroir magique', 2],
      ['Le Roi Grenouille', 'Malédiction', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'arbres-forets'],
    paires: [
      ['Le Sapin (conte)', 'Sapin (arbre)', 1],
      ['Hansel', 'Bûcheron', 1],
      ['Églantine', 'Aubépine', 3],
    ],
  },
  {
    entre: ['andersen-grimm', 'animaux-foret'],
    paires: [
      ['Le Rossignol (conte)', 'Rossignol (oiseau)', 2],
      ['Frérot et Sœurette', 'Chevreuil', 3],
      ['Le Vilain Petit Canard', 'Faon', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'jardinage-potager'],
    paires: [
      ['Raiponce', 'Tuteur', 2],
      ['Princesse au petit pois', 'Petit pois', 1],
      ['Elisa', 'Purin d’ortie', 3],
    ],
  },
  {
    entre: ['andersen-grimm', 'fleurs-plantes'],
    paires: [
      ['Poucette', 'Tulipe', 1],
      ['Églantine', 'Hortensia', 3],
    ],
  },
  {
    entre: ['andersen-grimm', 'fonds-marins'],
    paires: [
      ['La Petite Sirène', 'Hippocampe', 2],
      ['La Petite Sirène', 'Scaphandrier', 3],
    ],
  },
  {
    entre: ['litterature-jeunesse', 'animaux-foret'],
    paires: [
      ['Croc-Blanc', 'Loup gris', 1],
      ['Petit Ours Brun', 'Marmotte', 2],
      ['Petit Lapin blanc', 'Lapin de garenne', 2],
    ],
  },
  {
    entre: ['litterature-jeunesse', 'animaux-savane'],
    paires: [['Babar', 'Éléphant d’Afrique', 1]],
  },
  {
    entre: ['litterature-jeunesse', 'chocolat-confiserie'],
    paires: [
      ['Willy Wonka', 'Chocolatier', 1],
      ['Charlie Bucket', 'Tablette', 2],
      ['Le Bon Gros Géant', 'Guimauve', 3],
    ],
  },
  {
    entre: ['litterature-jeunesse', 'magie-sorcellerie'],
    paires: [
      ['Sacrées Sorcières', 'Sabbat', 2],
      ['Mary Poppins', 'Prestidigitateur', 2],
    ],
  },
  // --- Livres, théâtre et arts ---
  {
    entre: ['science-fiction-en-livres', 'astronomie'],
    paires: [
      ['Seul sur Mars', 'Curiosity', 2],
      ['Trantor', 'Galaxie spirale', 3],
      ['Rendez-vous avec Rama', 'Comète de Halley', 3],
      ['Solaris', 'Exoplanète', 3],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'conquete-spatiale'],
    paires: [
      ['De la Terre à la Lune', 'Apollo 11', 1],
      ['Seul sur Mars', 'Sojourner', 3],
      ['Starship Troopers', 'Starship', 2],
      ['Capitaine Nemo', 'Youri Gagarine', 2],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'fonds-marins'],
    paires: [
      ['Capitaine Nemo', 'Scaphandrier', 1],
      ['Nautilus', 'Nautile', 2],
      ['Albatros', 'Bathyscaphe', 3],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'primates'],
    paires: [['La Planète des singes', 'Chimpanzé', 1]],
  },
  {
    entre: ['science-fiction-en-livres', 'physique'],
    paires: [
      ['Voyage dans le temps', 'Trou de ver', 2],
      ['L’Homme invisible', 'Réfraction', 3],
      ['Univers parallèle', 'Chat de Schrödinger', 3],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'robots-machines'],
    paires: [
      ['R. Daneel Olivaw', 'Androïde', 2],
      ['Les Robots', 'Terminator', 2],
      ['Psychohistoire', 'Test de Turing', 3],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'ecologie-energies'],
    paires: [
      ['Épice', 'Pétrole', 2],
      ['Arrakis', 'Désertification', 3],
    ],
  },
  {
    entre: ['science-fiction-en-livres', 'dinosaures'],
    paires: [
      ['La Nuit des temps', 'Mammouth', 3],
      ['Le Monde perdu', 'Tyrannosaure', 2],
      ['Jurassic Park', 'Vélociraptor', 1],
    ],
  },
  {
    entre: ['classiques-etrangers', 'halloween-monstres'],
    paires: [
      ['Jekyll et Hyde', 'Loup-garou', 2],
      ['Dorian Gray', 'Vampire', 3],
      ['Edgar Allan Poe', 'Corbeau', 2],
      ['Ebenezer Scrooge', 'Fantôme', 2],
      ['Mary Shelley', 'Golem', 3],
    ],
  },
  {
    entre: ['classiques-etrangers', 'fonds-marins'],
    paires: [
      ['Moby Dick', 'Calmar géant', 2],
      ['Le Vieil Homme et la mer', 'Requin-tigre', 2],
    ],
  },
  {
    entre: ['shakespeare', 'rome-antique'],
    paires: [
      ['Jules César (pièce)', 'Jules César (Rome)', 1],
      ['Brutus (pièce)', 'Brutus (Rome)', 2],
      ['Titus Andronicus', 'Titus', 3],
      ['Antoine et Cléopâtre', 'Octave', 3],
    ],
  },
  {
    entre: ['shakespeare', 'egypte-ancienne'],
    paires: [['Antoine et Cléopâtre', 'Cléopâtre', 1]],
  },
  {
    entre: ['shakespeare', 'renaissance'],
    paires: [
      ['Le Marchand de Venise', 'Venise', 1],
      ['Shakespeare', 'Ronsard', 2],
      ['Élisabeth Ire', 'Henri VIII', 2],
    ],
  },
  {
    entre: ['shakespeare', 'royaume-uni'],
    paires: [
      ['Macbeth', 'Écosse', 1],
      ['Richard III', 'Richard Cœur de Lion', 2],
      ['Globe Theatre', 'London Eye', 2],
    ],
  },
  {
    entre: ['shakespeare', 'moliere-theatre'],
    paires: [
      ['Shylock', 'Harpagon', 1],
      ['Iago', 'Tartuffe', 2],
      ['Puck', 'Scapin', 2],
      ['Roméo', 'Rodrigue', 2],
      ['Juliette', 'Chimène', 2],
      ['Globe Theatre', 'Comédie-Française', 1],
      ['La Mégère apprivoisée', 'L’École des femmes', 3],
    ],
  },
  {
    entre: ['shakespeare', 'magie-sorcellerie'],
    paires: [
      ['Prospero', 'Merlin', 2],
      ['Les Trois Sorcières', 'Chaudron', 1],
      ['Puck', 'Familier', 3],
    ],
  },
  {
    entre: ['shakespeare', 'halloween-monstres'],
    paires: [
      ['Le Spectre du roi', 'Fantôme', 1],
      ['Yorick', 'Squelette', 1],
      ['Caliban', 'Golem', 3],
    ],
  },
  {
    entre: ['moliere-theatre', 'litterature-francaise'],
    paires: [
      ['Cyrano de Bergerac', 'D’Artagnan', 2],
      ['Harpagon', 'Eugénie Grandet', 2],
      ['Ruy Blas', 'Les Misérables', 1],
      ['Dom Juan', 'Les Liaisons dangereuses', 2],
      ['Tartuffe', 'Claude Frollo', 3],
    ],
  },
  {
    entre: ['moliere-theatre', 'paris'],
    paires: [
      ['Illustre Théâtre', 'Odéon', 2],
      ['Hôtel de Bourgogne', 'Moulin-Rouge', 3],
    ],
  },
  {
    entre: ['moliere-theatre', 'rois-reines-de-france'],
    paires: [
      ['Molière', 'Louis XIV', 1],
      ['Le Bourgeois gentilhomme', 'Chambord', 3],
      ['Corneille', 'Richelieu', 3],
    ],
  },
  {
    entre: ['moliere-theatre', 'philosophes'],
    paires: [
      ['Le Misanthrope', 'Diogène', 2],
      ['Tartuffe', 'Machiavel', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'paris'],
    paires: [
      ['Notre-Dame de Paris', 'Notre-Dame', 1],
      ['Victor Hugo', 'Panthéon', 2],
      ['Gavroche', 'Place de la Bastille', 2],
      ['Jean Valjean', 'Égouts', 2],
      ['Au Bonheur des Dames', 'Bon Marché', 2],
      ['Eugène de Rastignac', 'Père-Lachaise', 3],
    ],
  },
  {
    entre: ['litterature-francaise', 'patisserie-boulangerie'],
    paires: [
      ['Marcel Proust', 'Madeleine', 1],
      ['Jean Valjean', 'Pain de campagne', 1],
      ['Madame Bovary', 'Pièce montée', 3],
    ],
  },
  {
    entre: ['litterature-francaise', 'revolution-empire'],
    paires: [
      ['Germinal (Zola)', 'Germinal (mois)', 2],
      ['Edmond Dantès', 'Île d’Elbe', 2],
      ['Fabrice del Dongo', 'Waterloo', 3],
      ['Julien Sorel', 'Napoléon Ier', 3],
      ['Gavroche', 'Sans-culotte', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'rois-reines-de-france'],
    paires: [
      ['Les Trois Mousquetaires', 'Louis XIII', 1],
      ['Milady', 'Richelieu', 2],
      ['Constance Bonacieux', 'Anne d’Autriche', 3],
      ['La Princesse de Clèves', 'Henri II', 3],
    ],
  },
  {
    entre: ['philosophes', 'litterature-francaise'],
    paires: [
      ['Jean-Paul Sartre', 'Simone de Beauvoir', 1],
      ['Leibniz', 'Candide', 3],
      ['Le Mythe de Sisyphe', 'L’Étranger', 2],
    ],
  },
  {
    entre: ['philosophes', 'paris'],
    paires: [
      ['Jean-Paul Sartre', 'Saint-Germain-des-Prés', 2],
      ['Voltaire', 'Panthéon', 2],
    ],
  },
  {
    entre: ['philosophes', 'revolution-empire'],
    paires: [
      ['Rousseau', 'Robespierre', 2],
      ['L’Esprit des lois', 'Code civil', 3],
    ],
  },
  {
    entre: ['poesie', 'rapaces-oiseaux-monde'],
    paires: [
      ['L’Albatros (Baudelaire)', 'Albatros (oiseau)', 2],
      ['Le Corbeau (Poe)', 'Grand corbeau', 2],
    ],
  },
  {
    entre: ['poesie', 'dieux-grecs'],
    paires: [
      ['Lyre', 'Orphée', 1],
      ['Muse', 'Apollon', 2],
    ],
  },
  {
    entre: ['poesie', 'paris'],
    paires: [
      ['Le Pont Mirabeau', 'Pont Neuf', 2],
      ['Guillaume Apollinaire', 'Tour Eiffel', 2],
      ['Charles Baudelaire', 'Île Saint-Louis', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'fleurs-plantes'],
    paires: [
      ['Van Gogh', 'Iris', 2],
      ['Les Nymphéas', 'Nénuphar', 1],
      ['Frida Kahlo', 'Bougainvillier', 3],
      ['Hokusai', 'Cerisier du Japon', 2],
    ],
  },
  {
    entre: ['peintres-celebres', 'astronomie'],
    paires: [
      ['La Nuit étoilée', 'Voie lactée', 1],
      ['Magritte', 'Pleine lune', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'musees-du-monde'],
    paires: [
      ['La Joconde', 'Louvre', 1],
      ['Guernica', 'Reina Sofía', 2],
      ['Les Ménines', 'Musée du Prado', 2],
      ['La Nuit étoilée', 'MoMA', 3],
      ['Rembrandt', 'Rijksmuseum', 2],
      ['La Naissance de Vénus', 'Galerie des Offices', 2],
      ['Les Nymphéas', 'Musée de l’Orangerie', 2],
      ['Le Déjeuner sur l’herbe', 'Musée d’Orsay', 2],
    ],
  },
  {
    entre: ['peintres-celebres', 'paris'],
    paires: [
      ['Toulouse-Lautrec', 'Moulin-Rouge', 1],
      ['Picasso', 'Montmartre', 2],
      ['Monet', 'Saint-Lazare', 3],
      ['Modigliani', 'Montparnasse', 2],
    ],
  },
  {
    entre: ['peintres-celebres', 'dieux-grecs'],
    paires: [
      ['La Naissance de Vénus', 'Aphrodite', 1],
      ['Dalí', 'Narcisse', 3],
      ['Caravage', 'Méduse', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'fonds-marins'],
    paires: [['Le Radeau de la Méduse', 'Méduse', 2]],
  },
  {
    entre: ['peintres-celebres', 'meteo-extreme'],
    paires: [
      ['Hokusai', 'Tsunami', 2],
      ['Turner', 'Tempête', 3],
      ['Le Cri', 'Canicule', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'jardinage-potager'],
    paires: [
      ['Arcimboldo', 'Potiron', 2],
      ['Van Gogh', 'Épouvantail', 3],
    ],
  },
  // --- Histoire, lieux et monuments ---
  {
    entre: ['rome-antique', 'paris'],
    paires: [
      ['Panthéon (Rome)', 'Panthéon (Paris)', 1],
      ['Arc de Titus', 'Arc de Triomphe', 1],
      ['Colisée', 'Stade de France', 2],
      ['Caldarium', 'Égouts', 3],
      ['Forum', 'Les Halles', 3],
    ],
  },
  {
    entre: ['rome-antique', 'villes-de-france'],
    paires: [
      ['Via Domitia', 'Nîmes', 3],
      ['Vercingétorix', 'Clermont-Ferrand', 2],
      ['Herculanum', 'Arles', 3],
      ['Rome', 'Lyon', 2],
    ],
  },
  {
    entre: ['rome-antique', 'monuments-du-monde'],
    paires: [
      ['Panthéon', 'Parthénon', 1],
      ['Hadrien', 'Grande Muraille', 2],
      ['Arc de Titus', 'Porte de Brandebourg', 2],
      ['Via Appia', 'Pont du Gard', 2],
      ['Pompéi', 'Machu Picchu', 3],
    ],
  },
  {
    entre: ['rome-antique', 'royaume-uni'],
    paires: [
      ['Hadrien', 'Mur d’Hadrien', 1],
      ['Légionnaire', 'Garde royal', 2],
      ['Empereur', 'Elizabeth II', 2],
    ],
  },
  {
    entre: ['rome-antique', 'fleuves-mers-oceans'],
    paires: [
      ['Romulus', 'Tibre', 2],
      ['Guerres puniques', 'Mer Égée', 3],
      ['Galère', 'Mer Adriatique', 2],
    ],
  },
  {
    entre: ['rome-antique', 'montagnes-deserts'],
    paires: [
      ['Hannibal', 'Alpes', 1],
      ['Capitole', 'Mont Olympe', 3],
    ],
  },
  {
    entre: ['grece-antique', 'villes-de-france'],
    paires: [
      ['Corinthe', 'Marseille', 3],
      ['Acropole', 'Carcassonne', 3],
    ],
  },
  {
    entre: ['grece-antique', 'iles-archipels'],
    paires: [
      ['Trirème', 'Crète', 2],
      ['Ligue de Délos', 'Mykonos', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'paris'],
    paires: [
      ['Obélisque', 'Place de la Concorde', 1],
      ['Grande Pyramide', 'Louvre', 1],
      ['Champollion', 'Quartier latin', 3],
    ],
  },
  {
    entre: ['egypte-ancienne', 'monuments-du-monde'],
    paires: [
      ['Grande Pyramide', 'Chichén Itzá', 1],
      ['Karnak', 'Angkor Vat', 2],
      ['Vallée des Rois', 'Taj Mahal', 3],
      ['Sphinx de Gizeh', 'Statue de la Liberté', 2],
      ['Alexandrie', 'Phare d’Alexandrie', 1],
    ],
  },
  {
    entre: ['egypte-ancienne', 'musees-du-monde'],
    paires: [
      ['Pierre de Rosette', 'British Museum', 2],
      ['Toutânkhamon', 'Grand Musée égyptien', 2],
      ['Momie', 'Musée Grévin', 2],
    ],
  },
  {
    entre: ['revolution-empire', 'egypte-ancienne'],
    paires: [
      ['Campagne d’Égypte', 'Pierre de Rosette', 2],
      ['Aboukir', 'Alexandrie', 3],
      ['Bicorne', 'Némès', 2],
      ['Napoléon Ier', 'Ramsès II', 2],
    ],
  },
  {
    entre: ['revolution-empire', 'paris'],
    paires: [
      ['Napoléon Ier', 'Invalides', 1],
      ['Liberté', 'Place de la République', 2],
      ['Robespierre', 'Conciergerie', 3],
      ['Napoléon III', 'Bois de Boulogne', 3],
      ['Austerlitz', 'Gare d’Austerlitz', 1],
    ],
  },
  {
    entre: ['revolution-empire', 'iles-archipels'],
    paires: [
      ['Napoléon Ier', 'Corse', 1],
      ['Joséphine', 'Île Maurice', 3],
      ['Sainte-Hélène', 'Îles Kerguelen', 3],
    ],
  },
  {
    entre: ['revolution-empire', 'villes-de-france'],
    paires: [
      ['Marseillaise', 'Marseille', 1],
      ['Bonnet phrygien', 'Ajaccio', 3],
      ['Valmy', 'Reims', 3],
    ],
  },
  {
    entre: ['revolution-empire', 'royaume-uni'],
    paires: [
      ['Wellington', 'Winston Churchill', 2],
      ['Trafalgar', 'Tower Bridge', 3],
      ['Napoléon Ier', 'Reine Victoria', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'chevaliers-chateaux'],
    paires: [
      ['Saint Louis', 'Croisade', 1],
      ['Charlemagne', 'Roland', 1],
      ['Philippe le Bel', 'Templier', 2],
      ['François Ier', 'Bayard', 2],
      ['Fleur de lys', 'Lion héraldique', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'paris'],
    paires: [
      ['Henri IV', 'Pont Neuf', 2],
      ['Saint Louis', 'Sainte-Chapelle', 2],
      ['Louis XIV', 'Invalides', 2],
      ['Marie-Antoinette', 'Conciergerie', 2],
      ['Versailles', 'Disneyland Paris', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'royaume-uni'],
    paires: [
      ['Louis XIV', 'Elizabeth II', 2],
      ['Versailles', 'Buckingham Palace', 1],
      ['Aliénor d’Aquitaine', 'Richard Cœur de Lion', 3],
      ['Dauphin', 'Prince William', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'astronomie'],
    paires: [['Roi-Soleil', 'Soleil', 1]],
  },
  {
    entre: ['rois-reines-de-france', 'animaux-polaires'],
    paires: [['Dauphin (héritier)', 'Dauphin (animal)', 1]],
  },
  {
    entre: ['rois-reines-de-france', 'animaux-foret'],
    paires: [
      ['Hermine (blason)', 'Hermine (animal)', 2],
      ['Chambord', 'Cerf élaphe', 3],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'fleurs-plantes'],
    paires: [['Fleur de lys', 'Iris', 2]],
  },
  {
    entre: ['rois-reines-de-france', 'papillons-coleopteres'],
    paires: [['Roi-Soleil', 'Monarque', 2]],
  },
  {
    entre: ['rois-reines-de-france', 'patisserie-boulangerie'],
    paires: [
      ['Marie-Antoinette', 'Brioche des rois', 2],
      ['Catherine de Médicis', 'Merveilleux', 3],
      ['Versailles', 'Pièce montée', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'cuisine-francaise'],
    paires: [['Louis XVI', 'Hachis parmentier', 2]],
  },
  {
    entre: ['renaissance', 'inventions-inventeurs'],
    paires: [
      ['L’Homme de Vitruve', 'Frères Wright', 3],
      ['Perspective', 'Photographie', 3],
      ['Gravure', 'Machine à écrire', 2],
    ],
  },
  {
    entre: ['renaissance', 'dieux-grecs'],
    paires: [
      ['Le David', 'Hercule', 2],
      ['Humanisme', 'Prométhée', 3],
    ],
  },
  // --- Préhistoire, médecine, machines, planète ---
  {
    entre: ['dinosaures', 'reptiles-amphibiens'],
    paires: [
      ['Tyrannosaure', 'Dragon de Komodo', 1],
      ['Ankylosaure', 'Tortue alligator', 2],
      ['Vélociraptor', 'Varan', 2],
      ['Spinosaure', 'Gavial', 3],
    ],
  },
  {
    entre: ['dinosaures', 'rapaces-oiseaux-monde'],
    paires: [
      ['Ptéranodon', 'Marabout', 3],
      ['Quetzalcoatlus', 'Condor', 2],
    ],
  },
  {
    entre: ['dinosaures', 'azteques-mayas'],
    paires: [['Quetzalcoatlus', 'Quetzalcóatl', 1]],
  },
  {
    entre: ['dinosaures', 'halloween-monstres'],
    paires: [
      ['Plésiosaure', 'Monstre du Loch Ness', 1],
      ['Tyrannosaure', 'Léviathan', 3],
    ],
  },
  {
    entre: ['dinosaures', 'fonds-marins'],
    paires: [
      ['Mégalodon', 'Grand requin blanc', 1],
      ['Trilobite', 'Isopode géant', 2],
      ['Liopleurodon', 'Cachalot', 3],
    ],
  },
  {
    entre: ['dinosaures', 'volcans-geologie'],
    paires: [
      ['Pangée', 'Plaque tectonique', 2],
      ['Paléontologue', 'Volcanologue', 1],
      ['Coprolithe', 'Lapilli', 3],
    ],
  },
  {
    entre: ['dinosaures', 'pierres-mineraux'],
    paires: [
      ['Ammonite', 'Opale', 3],
    ],
  },
  {
    entre: ['dinosaures', 'animaux-savane'],
    paires: [
      ['Tricératops', 'Rhinocéros blanc', 1],
      ['Brachiosaure', 'Éléphant d’Afrique', 2],
      ['Ankylosaure', 'Pangolin', 3],
    ],
  },
  {
    entre: ['dinosaures', 'animaux-polaires'],
    paires: [['Mammouth laineux', 'Bœuf musqué', 2]],
  },
  {
    entre: ['dinosaures', 'grands-scientifiques'],
    paires: [
      ['Georges Cuvier', 'Lamarck', 3],
      ['Mary Anning', 'Marie Curie', 2],
    ],
  },
  {
    entre: ['moliere-theatre', 'medecine-hopital'],
    paires: [
      ['Le Malade imaginaire', 'Ordonnance', 2],
      ['Le Médecin malgré lui', 'Généraliste', 2],
      ['Toinette', 'Infirmier', 2],
    ],
  },
  {
    entre: ['grands-scientifiques', 'medecine-hopital'],
    paires: [
      ['Fleming', 'Antibiotique', 1],
      ['Hippocrate', 'Généraliste', 2],
      ['Galien', 'Ordonnance', 3],
    ],
  },
  {
    entre: ['champignons', 'medecine-hopital'],
    paires: [
      ['Penicillium', 'Antibiotique', 2],
      ['Champignon vénéneux', 'SAMU', 2],
    ],
  },
  {
    entre: ['grands-scientifiques', 'biologie-genetique'],
    paires: [
      ['Mendel', 'Allèle dominant', 2],
      ['Rosalind Franklin', 'ADN', 1],
      ['Darwin', 'Mutation', 2],
    ],
  },
  {
    entre: ['robots-machines', 'inventions-inventeurs'],
    paires: [
      ['Automate', 'Pascaline', 2],
      ['Imprimante 3D', 'Imprimerie', 2],
    ],
  },
  {
    entre: ['robots-machines', 'conquete-spatiale'],
    paires: [
      ['Bras robotique', 'ISS', 2],
      ['Exosquelette', 'Combinaison spatiale', 2],
    ],
  },
  {
    entre: ['robots-machines', 'dieux-grecs'],
    paires: [
      ['Le Géant de fer', 'Talos', 2],
      ['Atlas (robot)', 'Atlas (Titan)', 3],
      ['Bras robotique', 'Héphaïstos', 3],
    ],
  },
  {
    entre: ['ecologie-energies', 'animaux-foret'],
    paires: [
      ['Barrage', 'Castor', 1],
      ['Déforestation', 'Écureuil roux', 3],
    ],
  },
  {
    entre: ['ecologie-energies', 'arbres-forets'],
    paires: [
      ['Déforestation', 'Bûcheron', 1],
      ['Empreinte carbone', 'Cerne', 3],
    ],
  },
  {
    entre: ['ecologie-energies', 'animaux-polaires'],
    paires: [['Espèce menacée', 'Ours polaire', 1]],
  },
  {
    entre: ['ecologie-energies', 'fonds-marins'],
    paires: [
      ['Sac plastique', 'Méduse', 2],
      ['Marée noire', 'Fumeur noir', 3],
    ],
  },
  {
    entre: ['ecologie-energies', 'meteo-extreme'],
    paires: [
      ['Gaz à effet de serre', 'Canicule', 1],
      ['Éolienne', 'Mistral', 2],
      ['Barrage', 'Inondation', 2],
    ],
  },
  {
    entre: ['ecologie-energies', 'volcans-geologie'],
    paires: [['Géothermie', 'Geyser', 2]],
  },
  {
    entre: ['ecologie-energies', 'elements-chimiques'],
    paires: [
      ['Centrale nucléaire', 'Uranium', 1],
      ['Batterie', 'Lithium', 1],
      ['Panneau solaire', 'Silicium', 2],
    ],
  },
  {
    entre: ['cafe-the', 'royaume-uni'],
    paires: [
      ['Earl Grey', 'Chambre des lords', 3],
      ['Afternoon tea', 'Buckingham Palace', 2],
    ],
  },
  {
    entre: ['cafe-the', 'litterature-francaise'],
    paires: [
      ['Expresso', 'Balzac', 3],
      ['Tilleul', 'Proust', 2],
    ],
  },
  // --- Explorations ---
  {
    entre: ['epices-aromates', 'grandes-explorations'],
    paires: [
      ['Clou de girofle', 'Magellan', 2],
      ['Muscade', 'Vasco de Gama', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'iles-archipels'],
    paires: [
      ['Christophe Colomb', 'Haïti', 2],
      ['Magellan', 'Philippines', 2],
      ['James Cook', 'Hawaï', 2],
      ['Bougainville', 'Tahiti', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'fleuves-mers-oceans'],
    paires: [
      ['Jacques Cartier', 'Saint-Laurent', 1],
      ['Passage du Nord-Ouest', 'Océan Arctique', 2],
      ['Cap de Bonne-Espérance', 'Océan Indien', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'astronomie'],
    paires: [
      ['Astrolabe', 'Étoile polaire', 2],
      ['Nouveau Monde', 'Exoplanète', 2],
      ['Terra incognita', 'Matière noire', 3],
    ],
  },
  {
    entre: ['grandes-explorations', 'conquete-spatiale'],
    paires: [
      ['Christophe Colomb', 'Neil Armstrong', 1],
      ['Caravelle', 'Navette spatiale', 2],
      ['Tour du monde', 'ISS', 2],
    ],
  },
  {
    entre: ['grandes-explorations', 'azteques-mayas'],
    paires: [
      ['Eldorado', 'Incas', 2],
      ['Nouveau Monde', 'Tenochtitlan', 2],
    ],
  },
  // ——— Nouveaux liens ———
  {
    entre: ['astronomie', 'drapeaux-du-monde'],
    paires: [
      ['Croix du Sud', 'Drapeau australien', 2],
      ['Soleil', 'Drapeau japonais', 1],
      ['Croissant de lune', 'Drapeau turc', 2],
      ['Étoile Polaire', 'Drapeau européen', 3],
    ],
  },
  {
    entre: ['arbres-forets', 'drapeaux-du-monde'],
    paires: [
      ['Érable', 'Drapeau canadien', 1],
      ['Cèdre', 'Drapeau libanais', 2],
    ],
  },
  {
    entre: ['rapaces-oiseaux-monde', 'drapeaux-du-monde'],
    paires: [
      ['Aigle royal', 'Drapeau mexicain', 2],
      ['Pygargue à tête blanche', 'Stars and Stripes', 2],
    ],
  },
  {
    entre: ['pirates', 'drapeaux-du-monde'],
    paires: [
      ['Jolly Roger', 'Drapeau pirate', 1],
    ],
  },
  {
    entre: ['chine', 'cuisine-asiatique'],
    paires: [
      ['Pékin', 'Canard laqué', 1],
      ['Canton', 'Raviolis vapeur', 2],
      ['Sichuan', 'Fondue chinoise', 3],
    ],
  },
  {
    entre: ['japon-aujourd-hui', 'cuisine-asiatique'],
    paires: [
      ['Osaka', 'Poulet karaage', 3],
      ['Konbini', 'Onigiri', 1],
    ],
  },
  {
    entre: ['amerique-latine', 'cuisine-latino'],
    paires: [
      ['Mexique', 'Tacos al pastor', 1],
      ['Pérou', 'Lomo saltado', 2],
      ['Argentine', 'Asado', 2],
      ['Brésil', 'Feijoada', 2],
    ],
  },
  {
    entre: ['azteques-mayas', 'cuisine-latino'],
    paires: [
      ['Maïs', 'Tortilla de maïs', 1],
      ['Cacao', 'Mole poblano', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'maquillage-beaute'],
    paires: [
      ['Khôl', 'Eye-liner', 1],
      ['Cléopâtre', 'Rouge à lèvres', 2],
    ],
  },
  {
    entre: ['capitales-du-monde', 'voyages-aeroports'],
    paires: [
      ['Paris', 'Roissy', 1],
      ['Londres', 'Heathrow', 2],
    ],
  },
  {
    entre: ['royaume-uni', 'petit-dejeuner-monde'],
    paires: [
      ['Angleterre', 'English breakfast', 1],
      ['Écosse', 'Porridge', 2],
    ],
  },
  {
    entre: ['canada-quebec', 'petit-dejeuner-monde'],
    paires: [
      ['Québec', 'Sirop d’érable', 1],
    ],
  },
  {
    entre: ['italie-espagne', 'mode-haute-couture'],
    paires: [
      ['Milan', 'Prada', 1],
      ['Rome', 'Valentino', 2],
    ],
  },
  {
    entre: ['capitales-du-monde', 'musees-du-monde'],
    paires: [
      ['Madrid', 'Musée du Prado', 1],
      ['Londres', 'British Museum', 1],
      ['Amsterdam', 'Rijksmuseum', 2],
      ['Le Caire', 'Musée égyptien du Caire', 2],
    ],
  },
  {
    entre: ['capitales-du-monde', 'monuments-du-monde'],
    paires: [
      ['Rome', 'Colisée', 1],
      ['Athènes', 'Parthénon', 1],
      ['Pékin', 'Cité interdite', 1],
      ['Moscou', 'Kremlin', 1],
    ],
  },
  {
    entre: ['photographie', 'cerveau-sens'],
    paires: [
      ['Objectif', 'Cristallin', 2],
      ['Diaphragme', 'Pupille', 2],
      ['Capteur', 'Rétine', 2],
      ['Lunettes', 'Lunettes de vue', 1],
    ],
  },
  {
    entre: ['cuisine-francaise', 'regions-de-france'],
    paires: [
      ['Potjevleesch', 'Hauts-de-France', 3],
      ['Kouign-amann', 'Bretagne', 1],
      ['Aligot', 'Auvergne', 2],
      ['Flammekueche', 'Alsace', 2],
    ],
  },
  {
    entre: ['cuisine-francaise', 'villes-de-france'],
    paires: [
      ['Salade niçoise', 'Nice', 1],
      ['Tripes à la mode de Caen', 'Caen', 2],
    ],
  },
  {
    entre: ['patisserie-boulangerie', 'villes-de-france'],
    paires: [
      ['Cannelé', 'Bordeaux', 1],
      ['Kouglof', 'Strasbourg', 2],
      ['Bugne', 'Lyon', 3],
    ],
  },
  {
    entre: ['italie-espagne', 'fromages-du-monde'],
    paires: [
      ['Parme', 'Parmesan', 1],
      ['La Manche', 'Manchego', 2],
    ],
  },
  {
    entre: ['canada-quebec', 'animaux-polaires'],
    paires: [
      ['Caribou', 'Renne', 2],
    ],
  },
  {
    entre: ['iles-archipels', 'animaux-australie'],
    paires: [
      ['Tasmanie', 'Diable de Tasmanie', 1],
    ],
  },
  {
    entre: ['grece-antique', 'couture-tricot'],
    paires: [
      ['Pénélope', 'Tapisserie', 2],
      ['Moires', 'Fil à coudre', 3],
    ],
  },
  {
    entre: ['shakespeare', 'romance-young-adult'],
    paires: [
      ['Roméo et Juliette', 'Nos étoiles contraires', 2],
      ['Coup de foudre', 'Premier baiser', 1],
    ],
  },
  {
    entre: ['climats-saisons-monde', 'japon-aujourd-hui'],
    paires: [
      ['Hanami', 'Cerisier en fleurs', 1],
      ['Momiji', 'Érable rouge', 2],
    ],
  },
  {
    entre: ['climats-saisons-monde', 'afrique'],
    paires: [
      ['Harmattan', 'Sahel', 2],
      ['Saison sèche', 'Savane africaine', 2],
    ],
  },
  {
    entre: ['grece-antique', 'percy-jackson'],
    paires: [
      ['Oracle de Delphes', 'Rachel Elizabeth Dare', 3],
      ['Mont Olympe', 'Empire State Building', 2],
    ],
  },
  {
    entre: ['sculpture-street-art', 'musees-du-monde'],
    paires: [
      ['Le Penseur', 'Musée Rodin', 1],
      ['Vénus de Milo', 'Louvre', 1],
    ],
  },
  {
    entre: ['courants-artistiques', 'musees-du-monde'],
    paires: [
      ['Impressionnisme', 'Musée d’Orsay', 1],
      ['Art moderne', 'Centre Pompidou', 1],
      ['Pop art', 'MoMA', 2],
    ],
  },
  {
    entre: ['architecture', 'paris'],
    paires: [
      ['Gustave Eiffel', 'Tour Eiffel', 1],
      ['Haussmann', 'Grands boulevards', 2],
      ['Ieoh Ming Pei', 'Pyramide du Louvre', 2],
    ],
  },
  {
    entre: ['belle-epoque', 'paris'],
    paires: [
      ['French cancan', 'Moulin-Rouge', 1],
      ['Exposition universelle', 'Grand Palais', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'monuments-du-monde'],
    paires: [
      ['Louis XIV', 'Château de Versailles', 1],
      ['François Ier', 'Chambord', 1],
    ],
  },
  {
    entre: ['architecture', 'monuments-du-monde'],
    paires: [
      ['Gaudí', 'Sagrada Família', 1],
      ['Art déco', 'Chrysler Building', 2],
      ['Gothique', 'Notre-Dame de Paris', 1],
    ],
  },
  {
    entre: ['peintres-celebres', 'courants-artistiques'],
    paires: [
      ['Monet', 'Impressionnisme', 1],
      ['Picasso', 'Cubisme', 1],
      ['Dalí', 'Surréalisme', 1],
      ['Andy Warhol', 'Pop art', 1],
    ],
  },
  {
    entre: ['sculpture-street-art', 'grece-antique'],
    paires: [
      ['Le Penseur', 'Discobole', 2],
      ['Rodin', 'Phidias', 2],
    ],
  },
  {
    entre: ['cafe-the', 'amerique-latine'],
    paires: [
      ['Café', 'Colombie', 1],
      ['Maté', 'Argentine', 2],
    ],
  },
  {
    entre: ['cafe-the', 'chine'],
    paires: [
      ['Thé fumé', 'Lapsang souchong', 3],
      ['Théière', 'Yixing', 3],
    ],
  },
  {
    entre: ['cafe-the', 'inde'],
    paires: [
      ['Thé noir', 'Darjeeling', 1],
      ['Chaï', 'Masala', 2],
    ],
  },
  {
    entre: ['cafe-the', 'afrique'],
    paires: [
      ['Arabica', 'Éthiopie', 2],
      ['Thé à la menthe', 'Maroc', 1],
    ],
  },
  {
    entre: ['cafe-the', 'italie-espagne'],
    paires: [
      ['Expresso', 'Italie', 1],
      ['Cortado', 'Espagne', 2],
    ],
  },
  {
    entre: ['epices-aromates', 'afrique'],
    paires: [
      ['Ras el-hanout', 'Maroc', 2],
      ['Clou de girofle', 'Zanzibar', 2],
    ],
  },
  {
    entre: ['epices-aromates', 'amerique-latine'],
    paires: [
      ['Piment', 'Mexique', 1],
      ['Vanille', 'Mexique', 2],
    ],
  },
  {
    entre: ['inde', 'epices-aromates'],
    paires: [
      ['Kerala', 'Poivre noir', 3],
      ['Garam masala', 'Cardamome', 2],
    ],
  },
];
