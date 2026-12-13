/**
 * Liens de la troisième vague : ceux qui touchent les nouveaux thèmes.
 * Voir `docs/BIBLIOTHEQUE.md`, « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_V3_ECRANS_MUSIQUE: readonly Lien[] = [
  // ——— Sitcoms ———
  {
    entre: ['metiers', 'the-office'],
    paires: [
      ['Réceptionniste', 'Pam Beesly', 1],
      ['Comptable', 'Angela Martin', 2],
      ['Agriculteur', 'Dwight Schrute', 2],
      ['Commercial', 'Jim Halpert', 2],
      ['Cariste', 'Darryl Philbin', 3],
      ['Responsable RH', 'Toby Flenderson', 2],
    ],
  },
  {
    entre: ['ecole-bureau', 'the-office'],
    paires: [
      ['Agrafeuse', 'Gelée de Jim', 2],
      ['Ramette', 'Dunder Mifflin', 1],
      ['Mug', 'Mug du meilleur patron', 2],
    ],
  },
  {
    entre: ['the-office', 'big-bang-theory'],
    paires: [
      ['Dwight Schrute', 'Sheldon Cooper', 2],
      ['Pam Beesly', 'Penny', 2],
      ['Jim Halpert', 'Leonard Hofstadter', 2],
      ['Angela Martin', 'Amy Farrah Fowler', 3],
      ['Ryan Howard', 'Howard Wolowitz', 3],
    ],
  },
  {
    entre: ['how-i-met-your-mother', 'friends'],
    paires: [
      ['Ted Mosby', 'Ross Geller', 1],
      ['Barney Stinson', 'Joey Tribbiani', 2],
      ['Lily Aldrin', 'Monica Geller', 2],
      ['Robin Scherbatsky', 'Rachel Green', 2],
      ['MacLaren’s Pub', 'Central Perk', 1],
      ['Marshall Eriksen', 'Chandler Bing', 3],
    ],
  },
  {
    entre: ['metiers', 'how-i-met-your-mother'],
    paires: [
      ['Avocat', 'Marshall Eriksen', 1],
      ['Institutrice', 'Lily Aldrin', 2],
      ['Présentatrice télé', 'Robin Scherbatsky', 2],
      ['Professeur', 'Ted Mosby', 2],
    ],
  },
  {
    entre: ['vetements', 'how-i-met-your-mother'],
    paires: [
      ['Costume', 'Barney Stinson', 1],
      ['Parapluie', 'Parapluie jaune', 1],
    ],
  },
  {
    entre: ['physique', 'big-bang-theory'],
    paires: [
      ['Effet Doppler', 'Sheldon Cooper', 3],
      ['Chat de Schrödinger', 'Penny', 3],
      ['Physique quantique', 'Leonard Hofstadter', 2],
    ],
  },
  {
    entre: ['metiers', 'big-bang-theory'],
    paires: [
      ['Serveuse', 'Penny', 1],
      ['Astronaute', 'Howard Wolowitz', 1],
      ['Astronome', 'Raj Koothrappali', 2],
      ['Neurologue', 'Amy Farrah Fowler', 2],
      ['Libraire', 'Stuart Bloom', 3],
    ],
  },
  {
    entre: ['simpson', 'malcolm'],
    paires: [
      ['Lisa Simpson', 'Malcolm', 2],
      ['Bart Simpson', 'Reese', 2],
      ['Maggie Simpson', 'Jamie', 2],
      ['Milhouse', 'Stevie Kenarban', 2],
      ['Principal Skinner', 'Commandant Spangler', 3],
    ],
  },
  {
    entre: ['ecole-bureau', 'malcolm'],
    paires: [
      ['Premier de la classe', 'Malcolm', 1],
      ['Cancre', 'Reese', 1],
      ['Internat', 'Académie militaire', 2],
      ['Proviseur', 'Commandant Spangler', 2],
    ],
  },

  // ——— Mercredi et la famille Addams ———
  {
    entre: ['halloween-monstres', 'famille-addams'],
    paires: [
      ['Monstre de Frankenstein', 'Max', 1],
      ['Sorcière', 'Grand-mère Addams', 1],
      ['Vampire', 'Morticia', 2],
      ['Gorgone', 'Ajax Petropolus', 3],
    ],
  },
  {
    entre: ['classiques-etrangers', 'famille-addams'],
    paires: [
      ['Le Corbeau', 'Nevermore', 1],
      ['Edgar Allan Poe', 'Coupe Poe', 2],
      ['Docteur Jekyll', 'Hyde', 2],
    ],
  },
  {
    entre: ['danses', 'famille-addams'],
    paires: [
      ['Tango', 'Gomez', 2],
      ['Danse macabre', 'Danse de Mercredi', 2],
    ],
  },
  {
    entre: ['instruments', 'famille-addams'],
    paires: [
      ['Violoncelle', 'Mercredi', 1],
      ['Clavecin', 'Max', 3],
    ],
  },

  // ——— Arcane ———
  {
    entre: ['metiers', 'arcane'],
    paires: [
      ['Policière', 'Caitlyn', 1],
      ['Professeur', 'Heimerdinger', 1],
      ['Inventeur', 'Jayce', 1],
      ['Chimiste', 'Singed', 2],
      ['Diplomate', 'Mel Medarda', 2],
    ],
  },
  {
    entre: ['arcane', 'batman'],
    paires: [
      ['Jinx', 'Joker', 1],
      ['Zaun', 'Gotham', 2],
      ['Silco', 'Pingouin', 2],
      ['Caitlyn', 'Commissaire Gordon', 2],
      ['Viktor', 'Mister Freeze', 3],
    ],
  },

  // ——— Le Monde de Narnia ———
  {
    entre: ['dieux-grecs', 'narnia'],
    paires: [
      ['Pan', 'M. Tumnus', 2],
      ['Chiron', 'Oreius', 3],
      ['Méduse', 'Sorcière blanche', 2],
      ['Nymphe', 'Dryade', 2],
    ],
  },
  {
    entre: ['narnia', 'seigneur-des-anneaux'],
    paires: [
      ['Aslan', 'Gandalf', 2],
      ['Sorcière blanche', 'Saroumane', 2],
      ['Prince Caspian', 'Aragorn', 2],
      ['Trumpkin', 'Gimli', 2],
      ['Cair Paravel', 'Minas Tirith', 3],
    ],
  },
  {
    entre: ['noel', 'narnia'],
    paires: [
      ['Père Noël (fête)', 'Père Noël (Narnia)', 2],
      ['Lutin', 'Ginarrbrik', 3],
      ['Traîneau', 'Traîneau de la sorcière', 2],
    ],
  },
  {
    entre: ['animaux', 'narnia'],
    paires: [
      ['Castor', 'M. Castor', 1],
      ['Souris', 'Ripitchip', 1],
      ['Loup', 'Maugrim', 2],
      ['Cheval', 'Bree', 2],
    ],
  },
  {
    entre: ['narnia', 'harry-potter'],
    paires: [
      ['Armoire magique', 'Armoire à disparaître', 3],
      ['Aslan', 'Dumbledore', 2],
      ['Sorcière blanche', 'Voldemort', 2],
      ['Lucy', 'Luna Lovegood', 3],
      ['Edmund', 'Peter Pettigrow', 3],
    ],
  },
  {
    entre: ['narnia', 'roi-lion'],
    paires: [
      ['Aslan', 'Mufasa', 1],
      ['Sorcière blanche', 'Scar', 2],
      ['Table de pierre', 'Rocher des Lions', 2],
      ['Maugrim', 'Shenzi', 3],
    ],
  },

  // ——— Le Roi Lion ———
  {
    entre: ['animaux-savane', 'roi-lion'],
    paires: [
      ['Lion', 'Mufasa', 1],
      ['Lionne', 'Sarabi', 2],
      ['Hyène', 'Banzai', 2],
      ['Guépard', 'Fuli', 2],
      ['Hippopotame', 'Beshte', 2],
      ['Ratel', 'Bunga', 3],
      ['Éléphant', 'Cimetière des éléphants', 2],
    ],
  },
  {
    entre: ['shakespeare', 'roi-lion'],
    paires: [
      ['Spectre d’Hamlet', 'Mufasa', 2],
      ['Gertrude', 'Sarabi', 3],
      ['Ophélie', 'Nala', 3],
      ['Falstaff', 'Pumbaa', 3],
      ['Roméo', 'Kovu', 2],
      ['Juliette', 'Kiara', 2],
    ],
  },
  {
    entre: ['afrique', 'roi-lion'],
    paires: [
      ['Serengeti', 'Terre des Lions', 2],
      ['Baobab', 'Arbre de Rafiki', 2],
      ['Afrique du Sud', 'Lebo M', 3],
    ],
  },
  {
    entre: ['roi-lion', 'beyonce-destinys-child'],
    paires: [
      ['Nala', 'Beyoncé', 1],
      ['Le Roi Lion 2019', 'Black Is King', 2],
      ['L’Histoire de la vie', 'Spirit', 3],
      ['Kiara', 'Blue Ivy', 3],
    ],
  },
  {
    entre: ['roi-lion', 'zootopie'],
    paires: [
      ['Mufasa', 'Lionheart', 2],
      ['Scar', 'Bellwether', 2],
      ['Timon', 'Finnick', 3],
      ['Zazu', 'Clawhauser', 3],
    ],
  },

  // ——— La Reine des neiges ———
  {
    entre: ['animaux-polaires', 'reine-des-neiges'],
    paires: [
      ['Renne', 'Sven', 1],
      ['Ours polaire', 'Guimauve', 2],
    ],
  },
  {
    entre: ['andersen-grimm', 'reine-des-neiges'],
    paires: [
      ['Gerda', 'Anna', 2],
      ['Kay', 'Kristoff', 2],
      ['Éclat de miroir', 'Cœur gelé', 3],
    ],
  },
  {
    entre: ['reine-des-neiges', 'scandinavie'],
    paires: [
      ['Arendelle', 'Norvège', 1],
      ['Northuldra', 'Samis', 2],
      ['Oaken', 'Sauna', 3],
    ],
  },
  {
    entre: ['meteo', 'reine-des-neiges'],
    paires: [
      ['Flocon', 'Elsa', 1],
      ['Vent', 'Gale', 2],
      ['Brume', 'Forêt enchantée', 3],
    ],
  },
  {
    entre: ['mythologie-nordique', 'reine-des-neiges'],
    paires: [
      ['Troll', 'Grand Pabbie', 2],
      ['Jötunn', 'Géants de pierre', 2],
      ['Skadi', 'Elsa', 3],
      ['Nixe', 'Nokk', 3],
    ],
  },
  {
    entre: ['reine-des-neiges', 'sos-fantomes'],
    paires: [
      ['Guimauve', 'Bonhomme Chamallow', 2],
      ['Snowgies', 'Mini-Pufts', 3],
      ['La Reine des neiges', 'La Menace de glace', 2],
    ],
  },
  // ——— Dragons ———
  {
    entre: ['vikings', 'dragons-dreamworks'],
    paires: [
      ['Ragnar Lodbrok', 'Stoïck', 2],
      ['Lagertha', 'Astrid', 2],
      ['Berserker', 'Dagur le Dérangé', 3],
    ],
  },
  {
    entre: ['animaux', 'dragons-dreamworks'],
    paires: [
      ['Chat', 'Krokmou', 2],
      ['Chauve-souris', 'Furie Nocturne', 2],
      ['Porc-épic', 'Tempête', 3],
      ['Bouledogue', 'Bouledogre', 2],
    ],
  },
  {
    entre: ['dragons-dreamworks', 'game-of-thrones'],
    paires: [
      ['Krokmou', 'Drogon', 2],
      ['Dragonnier', 'Targaryen', 2],
      ['Valka', 'Daenerys', 2],
      ['Beurk', 'Peyredragon', 3],
    ],
  },

  // ——— Les Schtroumpfs ———
  {
    entre: ['champignons', 'schtroumpfs'],
    paires: [['Amanite tue-mouches', 'Maison schtroumpf', 1]],
  },
  {
    entre: ['revolution-empire', 'schtroumpfs'],
    paires: [
      ['Bonnet phrygien', 'Bonnet blanc', 2],
      ['Marianne', 'Schtroumpfette', 2],
      ['Napoléon', 'Le Schtroumpfissime', 3],
    ],
  },
  {
    entre: ['schtroumpfs', 'moi-moche-et-mechant'],
    paires: [
      ['Gargamel', 'Gru', 1],
      ['Grand Schtroumpf', 'Dr Nefario', 2],
      ['Azraël', 'Kyle', 3],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'schtroumpfs'],
    paires: [
      ['Sorcier', 'Gargamel', 1],
      ['Chat noir', 'Azraël', 1],
      ['Sorcière', 'Hogatha', 2],
      ['Chaudron', 'Masure de Gargamel', 3],
    ],
  },
  {
    entre: ['moyen-age', 'schtroumpfs'],
    paires: [
      ['Chevalier', 'Johan', 2],
      ['Écuyer', 'Pirlouit', 2],
      ['Alchimiste', 'Gargamel', 2],
    ],
  },
  {
    entre: ['danses', 'schtroumpfs'],
    paires: [['Smurf', 'Schtroumpf', 2]],
  },

  // ——— Lucky Luke ———
  {
    entre: ['far-west', 'lucky-luke'],
    paires: [
      ['Pistolero', 'Lucky Luke', 1],
      ['Hors-la-loi', 'Les Dalton', 1],
      ['Mustang', 'Jolly Jumper', 1],
      ['Saloon', 'Daisy Town', 2],
      ['Juge', 'Roy Bean', 2],
    ],
  },
  {
    entre: ['asterix', 'lucky-luke'],
    paires: [
      ['Astérix', 'Lucky Luke', 1],
      ['Uderzo', 'Morris', 2],
      ['Obélix', 'Averell Dalton', 2],
      ['Panoramix', 'Doc Doxey', 3],
    ],
  },
  {
    entre: ['lucky-luke', 'toy-story'],
    paires: [
      ['Jolly Jumper', 'Pile-Poil', 1],
      ['Calamity Jane', 'Jessie', 1],
      ['Rantanplan', 'Zigzag', 2],
      ['Joe Dalton', 'Papy Pépite', 3],
    ],
  },

  // ——— Louis de Funès ———
  {
    entre: ['metiers', 'louis-de-funes'],
    paires: [
      ['Gendarme', 'Ludovic Cruchot', 1],
      ['Rabbin', 'Rabbi Jacob', 1],
      ['Critique gastronomique', 'Charles Duchemin', 2],
      ['Ministre', 'Don Salluste', 2],
      ['Restaurateur', 'Septime', 2],
      ['Chef d’orchestre', 'Stanislas Lefort', 3],
    ],
  },
  {
    entre: ['cuisine', 'louis-de-funes'],
    paires: [
      ['Soupe', 'La Soupe aux choux', 1],
      ['Cuisse de poulet', 'L’Aile ou la Cuisse', 1],
      ['Restaurant', 'Le Grand Restaurant', 1],
      ['Malbouffe', 'Tricatel', 3],
    ],
  },
  {
    entre: ['espace', 'louis-de-funes'],
    paires: [
      ['Extraterrestre', 'La Denrée', 2],
      ['Soucoupe volante', 'La Soupe aux choux', 2],
    ],
  },

  // ——— Transformers ———
  {
    entre: ['voitures', 'transformers'],
    paires: [
      ['Chevrolet Camaro', 'Bumblebee', 1],
      ['Camion', 'Optimus Prime', 1],
      ['Ambulance', 'Ratchet', 2],
      ['Voiture de police', 'Barricade', 2],
      ['Porsche', 'Jazz', 3],
    ],
  },
  {
    entre: ['dinosaures', 'transformers'],
    paires: [
      ['Tyrannosaure', 'Grimlock', 1],
      ['Tricératops', 'Slug', 2],
      ['Ptéranodon', 'Swoop', 2],
      ['Stégosaure', 'Snarl', 3],
    ],
  },

  // ——— SOS Fantômes ———
  {
    entre: ['halloween-monstres', 'sos-fantomes'],
    paires: [
      ['Fantôme', 'Bouffe-tout', 1],
      ['Démon', 'Gozer', 2],
      ['Chien de l’enfer', 'Zuul', 2],
      ['Possédé', 'Louis Tully', 3],
    ],
  },
  {
    entre: ['metiers', 'sos-fantomes'],
    paires: [
      ['Secrétaire', 'Janine Melnitz', 1],
      ['Scientifique', 'Egon Spengler', 1],
      ['Comptable', 'Louis Tully', 2],
      ['Violoncelliste', 'Dana Barrett', 3],
    ],
  },

  // ——— Christopher Nolan ———
  {
    entre: ['physique', 'christopher-nolan'],
    paires: [
      ['Trou noir', 'Gargantua', 1],
      ['Dilatation du temps', 'Planète de Miller', 2],
      ['Fission nucléaire', 'Oppenheimer', 2],
      ['Entropie', 'Inversion', 3],
      ['Quatrième dimension', 'Tesseract', 3],
    ],
  },
  {
    entre: ['grands-scientifiques', 'christopher-nolan'],
    paires: [
      ['Robert Oppenheimer', 'Cillian Murphy', 1],
      ['Nikola Tesla', 'Le Prestige', 2],
      ['Niels Bohr', 'Kenneth Branagh', 3],
    ],
  },
  {
    entre: ['reves-sommeil', 'christopher-nolan'],
    paires: [
      ['Rêve lucide', 'Inception', 1],
      ['Insomnie', 'Insomnia', 1],
      ['Paralysie du sommeil', 'Limbes', 3],
    ],
  },
  {
    entre: ['christopher-nolan', 'batman'],
    paires: [
      ['Christian Bale', 'Bruce Wayne', 1],
      ['Heath Ledger', 'Joker', 1],
      ['Tom Hardy', 'Bane', 1],
      ['Michael Caine', 'Alfred', 1],
      ['Cillian Murphy', 'Épouvantail', 2],
      ['Anne Hathaway', 'Selina Kyle', 2],
      ['Marion Cotillard', 'Talia al Ghul', 3],
      ['Batman Begins', 'Année Un', 3],
    ],
  },

  // ——— Tim Burton ———
  {
    entre: ['halloween-monstres', 'tim-burton'],
    paires: [
      ['Citrouille', 'Jack Skellington', 1],
      ['Fantôme', 'Beetlejuice', 1],
      ['Monstre de Frankenstein', 'Sparky', 2],
      ['Mort-vivant', 'Emily', 2],
    ],
  },
  {
    entre: ['tim-burton', 'famille-addams'],
    paires: [
      ['Edward', 'La Chose', 2],
      ['Sally', 'Morticia', 2],
      ['Docteur Finkelstein', 'Grand-mère Addams', 3],
    ],
  },
  {
    entre: ['noel', 'tim-burton'],
    paires: [
      ['Père Noël', 'Jack Skellington', 2],
      ['Rudolph', 'Zéro', 2],
      ['Neige', 'Edward', 3],
    ],
  },
  {
    entre: ['tim-burton', 'batman'],
    paires: [
      ['Michael Keaton', 'Ben Affleck', 2],
      ['Danny DeVito', 'Pingouin', 1],
      ['Michelle Pfeiffer', 'Selina Kyle', 2],
    ],
  },

  // ——— Batman ———
  {
    entre: ['animaux', 'batman'],
    paires: [
      ['Crocodile', 'Killer Croc', 1],
      ['Chauve-souris', 'Batcave', 2],
      ['Chat', 'Selina Kyle', 2],
    ],
  },
  {
    entre: ['oiseaux', 'batman'],
    paires: [
      ['Pingouin (oiseau)', 'Pingouin (Batman)', 1],
      ['Hibou', 'Cour des Hiboux', 2],
    ],
  },
  {
    entre: ['jeux', 'batman'],
    paires: [
      ['Joker (carte)', 'Joker (Batman)', 1],
      ['Énigme', 'Homme-Mystère', 1],
      ['Pile ou face', 'Double-Face', 1],
    ],
  },
  {
    entre: ['marvel', 'batman'],
    paires: [
      ['Jarvis', 'Alfred', 1],
      ['Stark Industries', 'Wayne Enterprises', 1],
      ['Bouffon Vert', 'Joker', 2],
      ['Bucky Barnes', 'Jason Todd', 3],
      ['Kingpin', 'Pingouin', 2],
    ],
  },
  {
    entre: ['metiers', 'batman'],
    paires: [
      ['Majordome', 'Alfred', 1],
      ['Botaniste', 'Poison Ivy', 2],
      ['Procureur', 'Harvey Dent', 2],
      ['Psychiatre', 'Épouvantail', 3],
    ],
  },

  // ——— Les Gardiens de la Galaxie ———
  {
    entre: ['animaux', 'gardiens-de-la-galaxie'],
    paires: [
      ['Chien', 'Cosmo', 1],
      ['Loutre', 'Lylla', 2],
      ['Morse', 'Teefs', 3],
    ],
  },
  {
    entre: ['jardin', 'gardiens-de-la-galaxie'],
    paires: [
      ['Arbre', 'Groot', 1],
      ['Pot de fleurs', 'Bébé Groot', 2],
    ],
  },
  {
    entre: ['gardiens-de-la-galaxie', 'star-wars'],
    paires: [
      ['Milano', 'Faucon Millenium', 1],
      ['Groot', 'Chewbacca', 1],
      ['Gamora', 'Leia', 2],
      ['Nébula', 'Dark Vador', 2],
    ],
  },

  // ——— Futurama ———
  {
    entre: ['simpson', 'futurama'],
    paires: [
      ['Duff', 'Slurm', 1],
      ['Homer Simpson', 'Fry', 1],
      ['Kang', 'Lrrr', 2],
      ['Mr. Burns', 'Professeur Farnsworth', 2],
    ],
  },
  {
    entre: ['sciences', 'futurama'],
    paires: [
      ['Robot', 'Bender', 1],
      ['Cryogénie', 'Fry', 1],
      ['Clone', 'Cubert', 2],
      ['Mutation', 'Leela', 2],
    ],
  },
  {
    entre: ['espace', 'futurama'],
    paires: [
      ['Vaisseau spatial', 'Planet Express', 1],
      ['Extraterrestre', 'Kif Kroker', 2],
      ['Mars', 'Amy Wong', 3],
    ],
  },
  {
    entre: ['marins', 'futurama'],
    paires: [
      ['Homard', 'Dr Zoidberg', 1],
      ['Langouste', 'Décapodien', 2],
    ],
  },

  // ——— Code Lyoko ———
  {
    entre: ['informatique', 'code-lyoko'],
    paires: [
      ['Virus', 'XANA', 1],
      ['Ordinateur', 'Supercalculateur', 1],
      ['Réalité virtuelle', 'Lyoko', 2],
      ['Développeur', 'Jérémie', 2],
    ],
  },
  {
    entre: ['matrix', 'code-lyoko'],
    paires: [
      ['Agent Smith', 'XANA', 2],
      ['Trinity', 'Yumi', 2],
      ['Cabine téléphonique', 'Scanner', 2],
      ['Nabuchodonosor', 'Skidbladnir', 3],
    ],
  },

  // ——— Winx Club ———
  {
    entre: ['sailor-moon', 'winx-club'],
    paires: [
      ['Sailor Mars', 'Bloom', 2],
      ['Sailor Mercure', 'Tecna', 2],
      ['Sailor Vénus', 'Stella', 2],
      ['Tuxedo Mask', 'Sky', 2],
      ['Sailor Jupiter', 'Layla', 3],
    ],
  },
  {
    entre: ['contes', 'winx-club'],
    paires: [
      ['Sorcière', 'Icy', 1],
      ['Prince charmant', 'Sky', 1],
      ['Fée marraine', 'Mme Faragonda', 2],
    ],
  },
  {
    entre: ['winx-club', 'totally-spies'],
    paires: [
      ['Stella', 'Clover', 1],
      ['Tecna', 'Sam', 2],
      ['Layla', 'Alex', 2],
      ['Mme Faragonda', 'Jerry', 3],
    ],
  },
  {
    entre: ['winx-club', 'harry-potter'],
    paires: [
      ['Alféa', 'Poudlard', 1],
      ['Mme Faragonda', 'Dumbledore', 1],
      ['Tour Nuage', 'Serpentard', 2],
      ['Fontaine Rouge', 'Durmstrang', 3],
    ],
  },

  // ——— Toy Story ———
  {
    entre: ['jouets', 'toy-story'],
    paires: [
      ['Nounours', 'Lotso', 1],
      ['Soldat de plomb', 'Soldats verts', 1],
      ['Poupon', 'Grand Bébé', 2],
      ['Licorne en peluche', 'Bouton d’Or', 2],
      ['Ressort', 'Zigzag', 2],
    ],
  },
  {
    entre: ['conquete-spatiale', 'toy-story'],
    paires: [
      ['Combinaison spatiale', 'Ranger de l’espace', 2],
      ['Station spatiale', 'Star Command', 3],
    ],
  },
  {
    entre: ['toy-story', 'star-wars'],
    paires: [
      ['Zurg', 'Dark Vador', 1],
      ['Buzz l’Éclair', 'Luke Skywalker', 2],
      ['Le grappin', 'La Force', 3],
    ],
  },

  // ——— Zootopie ———
  {
    entre: ['animaux', 'zootopie'],
    paires: [
      ['Lapin', 'Judy Hopps', 1],
      ['Renard', 'Nick Wilde', 1],
      ['Paresseux', 'Flash', 1],
      ['Mouton', 'Bellwether', 2],
      ['Musaraigne', 'Mr. Big', 2],
      ['Belette', 'Duke Weaselton', 2],
      ['Loutre', 'Mme Otterton', 3],
    ],
  },
  {
    entre: ['animaux-savane', 'zootopie'],
    paires: [
      ['Lion', 'Lionheart', 1],
      ['Buffle', 'Chef Bogo', 2],
      ['Guépard', 'Clawhauser', 2],
      ['Fennec', 'Finnick', 2],
      ['Éléphant', 'Jumbeaux', 3],
    ],
  },
  {
    entre: ['metiers', 'zootopie'],
    paires: [
      ['Policier', 'Judy Hopps', 1],
      ['Fonctionnaire', 'Flash', 1],
      ['Maire', 'Lionheart', 2],
      ['Agent d’accueil', 'Clawhauser', 2],
      ['Chanteuse', 'Gazelle', 2],
    ],
  },

  // ——— Michael Jackson ———
  {
    entre: ['danses', 'michael-jackson'],
    paires: [
      ['Fred Astaire', 'Michael Jackson', 2],
      ['Pointes', 'Pointe des pieds', 2],
      ['Popping', 'Moonwalk', 3],
    ],
  },
  {
    entre: ['halloween-monstres', 'michael-jackson'],
    paires: [['Zombie', 'Thriller', 1]],
  },
  {
    entre: ['animaux', 'michael-jackson'],
    paires: [
      ['Chimpanzé', 'Bubbles', 1],
      ['Serpent', 'Muscles', 2],
      ['Lama', 'Louie', 3],
    ],
  },
  {
    entre: ['litterature-jeunesse', 'michael-jackson'],
    paires: [
      ['Peter Pan', 'Michael Jackson', 2],
      ['Pays imaginaire', 'Neverland', 2],
    ],
  },
  {
    entre: ['rnb-soul', 'michael-jackson'],
    paires: [
      ['The Supremes', 'Jackson 5', 1],
      ['Whitney Houston', 'Janet Jackson', 2],
    ],
  },

  // ——— Queen ———
  {
    entre: ['rois-reines-de-france', 'queen'],
    paires: [
      ['Manteau du sacre', 'Cape et couronne', 2],
      ['Louis XIV', 'Freddie Mercury', 2],
      ['Marie-Antoinette', 'Killer Queen', 3],
    ],
  },
  {
    entre: ['royaume-uni', 'queen'],
    paires: [
      ['Elizabeth II', 'Queen', 1],
      ['Londres', 'Wembley', 2],
    ],
  },
  {
    entre: ['sport', 'queen'],
    paires: [
      ['Coupe du monde', 'We Are the Champions', 1],
      ['Stade', 'We Will Rock You', 1],
      ['Vélo', 'Bicycle Race', 1],
    ],
  },
  {
    entre: ['opera', 'queen'],
    paires: [
      ['Montserrat Caballé', 'Freddie Mercury', 1],
      ['Le Barbier de Séville', 'Bohemian Rhapsody', 2],
    ],
  },

  // ——— Taylor Swift ———
  {
    entre: ['shakespeare', 'taylor-swift'],
    paires: [
      ['Roméo et Juliette', 'Love Story', 1],
      ['Ophélie', 'The Fate of Ophelia', 1],
    ],
  },
  {
    entre: ['sports-americains', 'taylor-swift'],
    paires: [
      ['Football américain', 'Travis Kelce', 1],
      ['Pom-pom girl', 'You Belong with Me', 3],
    ],
  },
  {
    entre: ['country-folk', 'taylor-swift'],
    paires: [
      ['Folk', 'Folklore', 2],
      ['Bob Dylan', 'Bon Iver', 3],
    ],
  },
  {
    entre: ['races-de-chats', 'taylor-swift'],
    paires: [
      ['Scottish Fold', 'Olivia Benson', 2],
      ['Ragdoll', 'Benjamin Button', 3],
    ],
  },
  {
    entre: ['series-medicales', 'taylor-swift'],
    paires: [['Meredith Grey (série)', 'Meredith Grey (chat)', 2]],
  },

  // ——— Beyoncé ———
  {
    entre: ['insectes', 'beyonce-destinys-child'],
    paires: [
      ['Reine des abeilles', 'Queen Bey', 1],
      ['Abeille', 'Beyoncé', 2],
    ],
  },
  {
    entre: ['far-west', 'beyonce-destinys-child'],
    paires: [
      ['Rodéo', 'Cowboy Carter', 2],
      ['Chapeau de cow-boy', 'Texas Hold ’Em', 2],
    ],
  },

  // ——— Johnny, Québec, Goldman, Mylène ———
  {
    entre: ['legendes-du-rock', 'johnny-hallyday'],
    paires: [
      ['Elvis Presley', 'L’Idole des jeunes', 1],
      ['The Animals', 'Le Pénitencier', 2],
      ['Jimi Hendrix', 'Hey Joe', 2],
    ],
  },
  {
    entre: ['comedies-musicales', 'chanson-quebecoise'],
    paires: [
      ['Quasimodo', 'Garou', 1],
      ['Starmania', 'Diane Dufresne', 2],
    ],
  },
  {
    entre: ['chanson-quebecoise', 'goldman-enfoires'],
    paires: [
      ['Céline Dion', 'Jean-Jacques Goldman', 1],
      ['Vole', 'Envole-moi', 2],
    ],
  },
  {
    entre: ['classiques-etrangers', 'mylene-farmer'],
    paires: [
      ['Lolita', 'Moi... Lolita', 2],
      ['Edgar Allan Poe', 'Nevermore', 3],
    ],
  },

  // ——— Afropop, pop belge, BTS, pop alternative, Coldplay ———
  {
    entre: ['afrique', 'afropop-francaise'],
    paires: [
      ['Côte d’Ivoire', 'Coupé-décalé', 1],
      ['RD Congo', 'Ndombolo', 2],
      ['Mali', 'Aya Nakamura', 2],
      ['Abidjan', 'Magic System', 2],
    ],
  },
  {
    entre: ['mathematiques', 'pop-belge'],
    paires: [
      ['Racine carrée (maths)', 'Racine carrée (album)', 1],
      ['Quatre-vingt-dix', 'Nonante', 1],
      ['Soixante-dix', 'Septante', 1],
    ],
  },
  {
    entre: ['animaux', 'bts'],
    paires: [
      ['Koala', 'Koya', 1],
      ['Alpaga', 'RJ', 2],
      ['Lapin', 'Cooky', 2],
      ['Chiot', 'Chimmy', 2],
    ],
  },
  {
    entre: ['coldplay', 'bts'],
    paires: [
      ['Chris Martin', 'RM', 2],
      ['Bracelet lumineux', 'ARMY Bomb', 2],
      ['Music of the Spheres', 'Map of the Soul', 3],
    ],
  },
  {
    entre: ['films-d-espions', 'pop-alternative'],
    paires: [
      ['Mourir peut attendre', 'No Time to Die', 1],
      ['Sam Smith', 'Billie Eilish', 2],
    ],
  },
  {
    entre: ['halloween-monstres', 'pop-alternative'],
    paires: [
      ['Vampire (monstre)', 'Vampire (chanson)', 2],
      ['Monstre sous le lit', 'Bury a Friend', 3],
    ],
  },
  {
    entre: ['astronomie', 'coldplay'],
    paires: [
      ['Ciel étoilé', 'A Sky Full of Stars', 1],
      ['Système solaire', 'Music of the Spheres', 2],
      ['Lune', 'Moon Music', 2],
      ['Étoile', 'Yellow', 2],
    ],
  },
  {
    entre: ['ecologie-energies', 'coldplay'],
    paires: [
      ['Dynamo', 'Vélo générateur', 2],
      ['Énergie cinétique', 'Sol cinétique', 2],
      ['Recyclage', 'Bracelet lumineux', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'coldplay'],
    paires: [
      ['Frida Kahlo', 'Viva la Vida', 2],
      ['Delacroix', 'Viva la Vida', 3],
    ],
  },

  // ——— Grunge et punk ———
  {
    entre: ['espace', 'grunge'],
    paires: [
      ['Trou noir', 'Black Hole Sun', 1],
      ['OVNI', 'Foo Fighters', 2],
    ],
  },
  {
    entre: ['elements-chimiques', 'grunge'],
    paires: [['Lithium (élément)', 'Lithium (Nirvana)', 1]],
  },
  {
    entre: ['natation', 'grunge'],
    paires: [['Bébé nageur', 'Bébé dans l’eau', 1]],
  },
  {
    entre: ['royaume-uni', 'punk'],
    paires: [
      ['Elizabeth II', 'God Save the Queen', 1],
      ['Londres', 'London Calling', 1],
    ],
  },
  {
    entre: ['ferme', 'punk'],
    paires: [['Coq', 'Crête', 1]],
  },
  {
    entre: ['sports-de-glisse', 'punk'],
    paires: [['Skateboard', 'Sk8er Boi', 1]],
  },

  // ——— Solfège, chorales ———
  {
    entre: ['mathematiques', 'solfege-theorie'],
    paires: [
      ['Fraction', 'Mesure', 2],
      ['Moitié', 'Blanche', 2],
      ['Quart', 'Noire', 2],
      ['Pythagore', 'Gamme', 3],
    ],
  },
  {
    entre: ['emotions', 'solfege-theorie'],
    paires: [
      ['Soupir (émotion)', 'Soupir (solfège)', 1],
      ['Tristesse', 'Mineur', 2],
      ['Joie', 'Majeur', 2],
    ],
  },
  {
    entre: ['metiers', 'chorales-gospel'],
    paires: [
      ['Religieuse', 'Deloris', 2],
      ['Surveillant', 'Clément Mathieu', 2],
      ['Directeur d’école', 'Rachin', 3],
    ],
  },
  {
    entre: ['moyen-age', 'chorales-gospel'],
    paires: [
      ['Moine', 'Chant grégorien', 1],
      ['Cathédrale', 'Maîtrise', 3],
    ],
  },
  {
    entre: ['noel', 'chorales-gospel'],
    paires: [
      ['Chant de Noël', 'Cantique', 1],
      ['Messe de minuit', 'Chorale d’église', 2],
      ['Douce nuit', 'Amazing Grace', 2],
    ],
  },

  // ——— Tubes de l’été ———
  {
    entre: ['plage', 'tubes-ete'],
    paires: [
      ['Serviette de plage', 'Tourner les serviettes', 1],
      ['Coup de soleil (plage)', 'Coup de soleil (tube)', 1],
      ['Île', 'La Isla Bonita', 2],
    ],
  },
  {
    entre: ['animaux', 'tubes-ete'],
    paires: [
      ['Sardine (poisson)', 'Les Sardines (tube)', 1],
      ['Chihuahua (chien)', 'Chihuahua (tube)', 1],
      ['Chenille (insecte)', 'La Chenille (danse)', 1],
      ['Manchot', 'Pigloo', 2],
    ],
  },
  {
    entre: ['amerique-latine', 'tubes-ete'],
    paires: [
      ['Porto Rico', 'Despacito', 1],
      ['Brésil', 'Lambada', 2],
      ['Colombie', 'Waka Waka', 2],
      ['Cuba', 'Mambo No. 5', 2],
    ],
  },
  {
    entre: ['coupes-du-monde-foot', 'tubes-ete'],
    paires: [
      ['Afrique du Sud 2010', 'Waka Waka', 1],
      ['Vuvuzela', 'Wavin’ Flag', 2],
    ],
  },
  {
    entre: ['tubes-ete', 'musique-bresilienne'],
    paires: [
      ['Ai Se Eu Te Pego', 'Michel Teló', 1],
    ],
  },

  // ——— Musiques du monde ———
  {
    entre: ['legendes-du-rock', 'bollywood'],
    paires: [['George Harrison', 'Ravi Shankar', 1]],
  },
  {
    entre: ['cinema', 'bollywood'],
    paires: [
      ['Slumdog Millionaire', 'Jai Ho', 1],
      ['Oscars', 'Naatu Naatu', 2],
    ],
  },
  {
    entre: ['mariages-ceremonies', 'bollywood'],
    paires: [
      ['Robe de mariée', 'Lehenga', 2],
      ['Première danse', 'Danse de mariage', 2],
    ],
  },
  {
    entre: ['fetes', 'musique-bresilienne'],
    paires: [
      ['Déguisement', 'Costume à plumes', 1],
      ['Défilé', 'Sambodrome', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'musique-bresilienne'],
    paires: [['Banane', 'Carmen Miranda', 1]],
  },
  {
    entre: ['arts-martiaux', 'musique-bresilienne'],
    paires: [['Capoeira', 'Berimbau', 1]],
  },
  {
    entre: ['flamenco', 'tubes-annees-2010'],
    paires: [
      ['Rumba catalane', 'Andalouse', 2],
      ['Chico & the Gypsies', 'Color Gitano', 2],
    ],
  },
  {
    entre: ['opera', 'flamenco'],
    paires: [['Carmen', 'Danseuse de flamenco', 1]],
  },
  {
    entre: ['royaume-uni', 'musique-celtique'],
    paires: [
      ['Highlands', 'Cornemuse écossaise', 1],
      ['Kilt', 'Pipe band', 2],
      ['Pays de Galles', 'Harpe celtique', 2],
    ],
  },
  {
    entre: ['seigneur-des-anneaux', 'musique-celtique'],
    paires: [
      ['Galadriel', 'Enya', 2],
      ['La Comté', 'Flûte irlandaise', 2],
    ],
  },
  {
    entre: ['fleurs-plantes', 'musique-celtique'],
    paires: [
      ['Trèfle', 'Saint-Patrick', 1],
      ['Chardon', 'Flower of Scotland', 2],
    ],
  },
  {
    entre: ['asterix', 'musique-celtique'],
    paires: [
      ['Menhir', 'Les Ramoneurs de menhirs', 1],
      ['Assurancetourix', 'Alan Stivell', 2],
      ['Armorique', 'Gwenn-ha-du', 2],
    ],
  },
  {
    entre: ['danses', 'musique-celtique'],
    paires: [
      ['Claquettes', 'Riverdance', 1],
      ['Fred Astaire', 'Michael Flatley', 2],
      ['Fest-noz', 'An dro', 2],
    ],
  },

  // ——— Tubes des années 2010 ———
  {
    entre: ['moi-moche-et-mechant', 'tubes-annees-2010'],
    paires: [
      ['Minions', 'Happy', 1],
      ['Gru', 'Pharrell Williams', 3],
    ],
  },
  {
    entre: ['animaux', 'tubes-annees-2010'],
    paires: [
      ['Tigre', 'Roar', 1],
      ['Cheval', 'Dark Horse', 2],
      ['Louve', 'She Wolf', 2],
    ],
  },
  {
    entre: ['films-d-espions', 'tubes-annees-2010'],
    paires: [['Skyfall', 'Adele', 2]],
  },
];
