/**
 * Liens entre Sport et Internet et culture pop, avec tout le reste.
 * Voir `docs/BIBLIOTHEQUE.md`, section « Les liens entre thèmes ».
 */

import type { Lien } from '../types.js';

export const LIENS_SPORT_POP: readonly Lien[] = [
  // ——— Voitures et bêtes ———
  {
    entre: ['animaux', 'voitures'],
    paires: [
      ['Jaguar (animal)', 'Jaguar (voiture)', 1],
      ['Lion', 'Peugeot', 1],
      ['Puma', 'Ford Puma', 2],
      ['Panda', 'Fiat Panda', 2],
      ['Cobra', 'Shelby Cobra', 3],
      ['Impala', 'Chevrolet Impala', 3],
      ['Vipère', 'Dodge Viper', 3],
      ['Dromadaire', 'Citroën Méhari', 3],
    ],
  },
  {
    entre: ['ferme', 'voitures'],
    paires: [
      ['Taureau', 'Lamborghini', 1],
      ['Bélier', 'Dodge Ram', 3],
      ['Cheval', 'Porsche', 3],
    ],
  },
  {
    entre: ['insectes', 'voitures'],
    paires: [
      ['Coccinelle (insecte)', 'Coccinelle (VW)', 1],
      ['Scorpion', 'Abarth', 3],
      ['Scarabée', 'Volkswagen Beetle', 1],
    ],
  },
  {
    entre: ['far-west', 'voitures'],
    paires: [
      ['Mustang', 'Ford Mustang', 1],
      ['Chariot bâché', 'Combi', 2],
      ['Bronco', 'Ford Bronco', 2],
      ['Cherokee', 'Jeep Cherokee', 2],
    ],
  },
  {
    entre: ['grands-scientifiques', 'voitures'],
    paires: [
      ['Nikola Tesla', 'Tesla', 1],
      ['Ferdinand Porsche', 'Porsche', 2],
    ],
  },
  {
    entre: ['espace', 'voitures'],
    paires: [
      ['Étoile', 'Mercedes', 2],
      ['Pléiades', 'Subaru', 3],
      ['Galaxie', 'Ford Galaxy', 2],
    ],
  },
  {
    entre: ['equitation', 'voitures'],
    paires: [
      ['Polo (équitation)', 'Polo (VW)', 2],
      ['Pur-sang', 'Ferrari', 2],
    ],
  },
  {
    entre: ['golf', 'voitures'],
    paires: [
      ['Golf (sport)', 'Golf (VW)', 1],
      ['Voiturette', 'Smart', 2],
    ],
  },

  // ——— Formule 1 ———
  {
    entre: ['ferme', 'formule-1'],
    paires: [
      ['Cheval', 'Ferrari', 1],
      ['Taureau', 'Red Bull Racing', 1],
    ],
  },
  {
    entre: ['equitation', 'formule-1'],
    paires: [
      ['Écurie (cheval)', 'Écurie (F1)', 2],
      ['Jockey', 'Pilote', 1],
      ['Paddock (chevaux)', 'Paddock (F1)', 3],
      ['Grand Prix (saut)', 'Grand Prix (F1)', 2],
      ['Box', 'Arrêt au stand', 3],
      ['Pur-sang', 'Monoplace', 2],
    ],
  },
  {
    entre: ['fleurs-plantes', 'formule-1'],
    paires: [['Lotus (fleur)', 'Lotus (écurie)', 2]],
  },
  {
    entre: ['metiers', 'formule-1'],
    paires: [
      ['Professeur', 'Alain Prost', 2],
      ['Ingénieur', 'Adrian Newey', 3],
    ],
  },
  {
    entre: ['marques', 'formule-1'],
    paires: [
      ['Red Bull (boisson)', 'Red Bull (écurie)', 1],
      ['Michelin', 'Pirelli', 2],
      ['Mercedes-Benz', 'Lewis Hamilton', 2],
    ],
  },
  {
    entre: ['formule-1', 'youtubeurs'],
    paires: [['Formule 1', 'GP Explorer', 2]],
  },
  // ——— Football : surnoms, blasons, mascottes ———
  {
    entre: ['animaux', 'clubs-foot'],
    paires: [
      ['Lion', 'Olympique lyonnais', 2],
      ['Zèbre', 'Juventus', 2],
      ['Crocodile', 'Nîmes Olympique', 2],
      ['Renard', 'Leicester City', 3],
    ],
  },
  {
    entre: ['oiseaux', 'clubs-foot'],
    paires: [
      ['Aigle', 'Benfica', 2],
      ['Canari', 'FC Nantes', 2],
      ['Pie', 'Newcastle', 3],
      ['Aiglon', 'OGC Nice', 3],
    ],
  },
  {
    entre: ['ferme', 'clubs-foot'],
    paires: [
      ['Taureau', 'RB Leipzig', 2],
      ['Coq', 'Tottenham', 2],
    ],
  },
  {
    entre: ['rome-antique', 'clubs-foot'],
    paires: [
      ['Louve', 'AS Roma', 1],
      ['Aigle', 'Lazio', 2],
    ],
  },
  {
    entre: ['mythologie', 'clubs-foot'],
    paires: [
      ['Ajax', 'Ajax Amsterdam', 2],
      ['Atalante', 'Atalanta', 2],
    ],
  },
  {
    entre: ['moyen-age', 'clubs-foot'],
    paires: [
      ['Couronne', 'Real Madrid', 2],
      ['Canon', 'Arsenal', 2],
    ],
  },
  {
    entre: ['espace', 'clubs-foot'],
    paires: [
      ['Galaxie', 'Real Madrid', 3],
      ['Étoile', 'Red Star', 2],
    ],
  },
  {
    entre: ['emojis', 'clubs-foot'],
    paires: [
      ['Diablotin', 'Manchester United', 2],
      ['Lion', 'Chelsea', 2],
    ],
  },
  {
    entre: ['capitales-du-monde', 'clubs-foot'],
    paires: [
      ['Paris', 'PSG', 1],
      ['Londres', 'Arsenal', 1],
      ['Rome', 'Lazio', 2],
      ['Lisbonne', 'Benfica', 2],
      ['Bruxelles', 'Anderlecht', 3],
    ],
  },
  {
    entre: ['villes-de-france', 'ligue-1'],
    paires: [
      ['Lyon', 'Les Gones', 2],
      ['Saint-Étienne', 'Les Verts', 2],
      ['Lens', 'Les Sang et Or', 2],
      ['Lille', 'Les Dogues', 2],
      ['Nantes', 'Les Canaris', 2],
      ['Nice', 'Les Aiglons', 2],
      ['Lorient', 'Les Merlus', 3],
      ['Brest', 'Les Pirates', 3],
    ],
  },
  {
    entre: ['races-de-chiens', 'ligue-1'],
    paires: [['Dogue allemand', 'Les Dogues', 2]],
  },
  {
    entre: ['animaux', 'coupes-du-monde-foot'],
    paires: [
      ['Loup', 'Zabivaka', 2],
      ['Tatou', 'Fuleco', 3],
      ['Léopard', 'Zakumi', 3],
      ['Lion', 'Goleo', 3],
    ],
  },
  {
    entre: ['ferme', 'coupes-du-monde-foot'],
    paires: [['Coq', 'Footix', 1]],
  },
  {
    entre: ['insectes', 'coupes-du-monde-foot'],
    paires: [['Puce', 'Lionel Messi', 2]],
  },
  {
    entre: ['animaux', 'football'],
    paires: [
      ['Éléphant', 'Didier Drogba', 2],
      ['Fennec', 'Riyad Mahrez', 3],
      ['Lion', 'Samuel Eto’o', 3],
    ],
  },
  {
    entre: ['ecole-bureau', 'equipe-de-france-foot'],
    paires: [['Clairefontaine (cahier)', 'Clairefontaine (foot)', 2]],
  },

  // ——— Rugby ———
  {
    entre: ['fleurs-plantes', 'rugby'],
    paires: [
      ['Rose', 'XV de la Rose', 2],
      ['Chardon', 'Écosse', 2],
      ['Trèfle', 'Irlande', 2],
      ['Fougère', 'All Blacks', 3],
      ['Jonquille', 'Pays de Galles', 3],
      ['Protéa', 'Springboks', 3],
    ],
  },
  {
    entre: ['animaux', 'rugby'],
    paires: [
      ['Kangourou', 'Wallabies', 1],
      ['Antilope', 'Springboks', 2],
      ['Puma (animal)', 'Pumas (rugby)', 1],
    ],
  },
  {
    entre: ['ferme', 'rugby'],
    paires: [['Coq', 'XV de France', 1]],
  },
  {
    entre: ['prehistoire', 'rugby'],
    paires: [['Homme des cavernes', 'Sébastien Chabal', 2]],
  },
  // ——— Basket et sports américains ———
  {
    entre: ['animaux', 'basket-nba'],
    paires: [
      ['Grizzli', 'Memphis Grizzlies', 2],
      ['Cerf', 'Milwaukee Bucks', 3],
      ['Loup', 'Minnesota Timberwolves', 3],
      ['Mamba noir', 'Kobe Bryant', 2],
    ],
  },
  {
    entre: ['oiseaux', 'basket-nba'],
    paires: [
      ['Pélican', 'New Orleans Pelicans', 3],
      ['Faucon', 'Atlanta Hawks', 3],
      ['Aigle', 'Boston Celtics', 3],
    ],
  },
  {
    entre: ['espace', 'basket-nba'],
    paires: [
      ['Extraterrestre', 'Victor Wembanyama', 1],
      ['Fusée', 'Houston Rockets', 2],
      ['Soleil', 'Phoenix Suns', 2],
      ['Étoile', 'All-Star Game', 2],
    ],
  },
  {
    entre: ['meteo', 'basket-nba'],
    paires: [
      ['Orage', 'Oklahoma City Thunder', 3],
      ['Canicule', 'Miami Heat', 2],
    ],
  },
  {
    entre: ['magie-sorcellerie', 'basket-nba'],
    paires: [
      ['Sorcier', 'Washington Wizards', 3],
      ['Tour de magie', 'Magic Johnson', 2],
      ['Baguette magique', 'Orlando Magic', 2],
    ],
  },
  {
    entre: ['fast-food', 'basket-nba'],
    paires: [
      ['Nuggets', 'Denver Nuggets', 2],
      ['Burger King', 'LeBron James', 3],
      ['Bucket', 'Panier à trois points', 3],
    ],
  },
  {
    entre: ['ferme', 'basket-nba'],
    paires: [
      ['Taureau', 'Bulls', 1],
      ['Chèvre', 'Michael Jordan', 2],
    ],
  },
  {
    entre: ['dinosaures', 'basket-nba'],
    paires: [['Vélociraptor', 'Toronto Raptors', 2]],
  },
  {
    entre: ['mode-streetwear', 'basket-nba'],
    paires: [['Air Jordan', 'Michael Jordan', 1]],
  },
  {
    entre: ['animaux', 'sports-americains'],
    paires: [
      ['Ourson', 'Chicago Cubs', 3],
      ['Ours brun', 'Bruins de Boston', 3],
      ['Bison', 'Buffalo Bills', 3],
    ],
  },
  {
    entre: ['oiseaux', 'sports-americains'],
    paires: [
      ['Manchot', 'Pittsburgh Penguins', 2],
      ['Corbeau', 'Baltimore Ravens', 3],
      ['Aigle', 'Philadelphia Eagles', 3],
    ],
  },
  {
    entre: ['marins', 'sports-americains'],
    paires: [
      ['Dauphin', 'Miami Dolphins', 2],
      ['Requin', 'San Jose Sharks', 3],
      ['Espadon', 'Miami Marlins', 3],
    ],
  },
  {
    entre: ['ferme', 'sports-americains'],
    paires: [
      ['Poulain', 'Indianapolis Colts', 3],
      ['Bélier', 'Los Angeles Rams', 3],
      ['Canard', 'Anaheim Ducks', 3],
    ],
  },
  {
    entre: ['far-west', 'sports-americains'],
    paires: [
      ['Cow-boy', 'Dallas Cowboys', 1],
      ['Chercheur d’or', 'San Francisco 49ers', 3],
      ['Shérif', 'Texas Rangers', 2],
    ],
  },
  {
    entre: ['pirates', 'sports-americains'],
    paires: [
      ['Pirate', 'Pittsburgh Pirates', 2],
      ['Boucanier', 'Tampa Bay Buccaneers', 3],
      ['Flibustier', 'Las Vegas Raiders', 3],
    ],
  },
  {
    entre: ['mythologie', 'sports-americains'],
    paires: [
      ['Viking', 'Minnesota Vikings', 2],
      ['Titan', 'Tennessee Titans', 3],
      ['Géant', 'New York Giants', 2],
    ],
  },
  {
    entre: ['meteo', 'sports-americains'],
    paires: [
      ['Ouragan', 'Carolina Hurricanes', 3],
      ['Éclair', 'Tampa Bay Lightning', 3],
    ],
  },

  // ——— Tennis et golf ———
  {
    entre: ['mode-streetwear', 'tennis'],
    paires: [
      ['Stan Smith (chaussure)', 'Stan Smith (joueur)', 2],
      ['Lacoste', 'René Lacoste', 1],
      ['Fila', 'Björn Borg', 3],
      ['Sergio Tacchini', 'John McEnroe', 3],
      ['Le Coq Sportif', 'Yannick Noah', 3],
    ],
  },
  {
    entre: ['animaux', 'tennis'],
    paires: [['Crocodile', 'René Lacoste', 2]],
  },
  {
    entre: ['ferme', 'tennis'],
    paires: [
      ['Taureau', 'Rafael Nadal', 2],
      ['Chèvre', 'GOAT', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'tennis'],
    paires: [['Les Trois Mousquetaires', 'Quatre Mousquetaires', 2]],
  },
  {
    entre: ['animaux', 'golf'],
    paires: [
      ['Tigre', 'Tiger Woods', 1],
      ['Ours', 'Jack Nicklaus', 3],
      ['Requin', 'Greg Norman', 3],
    ],
  },
  {
    entre: ['oiseaux', 'golf'],
    paires: [
      ['Aigle', 'Eagle', 2],
      ['Albatros (oiseau)', 'Albatros (golf)', 2],
      ['Oisillon', 'Birdie', 2],
    ],
  },
  {
    entre: ['golf', 'enseignes-magasins'],
    paires: [['Caddie (golf)', 'Caddie (magasin)', 1]],
  },
  // ——— Olympisme, Grèce et Rome ———
  {
    entre: ['dieux-grecs', 'jeux-olympiques'],
    paires: [
      ['Mont Olympe', 'Olympie', 2],
      ['Niké', 'Médaille d’or', 2],
      ['Hermès', 'Relayeur de la flamme', 2],
      ['Hercule', 'Teddy Riner', 2],
      ['Héra', 'Flamme olympique', 3],
      ['Zeus', 'Pierre de Coubertin', 3],
    ],
  },
  {
    entre: ['grece-antique', 'jeux-olympiques'],
    paires: [
      ['Couronne d’olivier', 'Médaille d’or', 2],
      ['Pentathlon', 'Pentathlon moderne', 2],
      ['Trirème', 'Aviron', 2],
    ],
  },
  {
    entre: ['mythologie', 'jeux-olympiques'],
    paires: [
      ['Cheval de Troie', 'Cheval d’arçons', 2],
      ['Hercule', 'Haltérophilie', 2],
    ],
  },
  {
    entre: ['revolution-empire', 'jeux-olympiques'],
    paires: [['Bonnet phrygien', 'Phryge', 1]],
  },
  {
    entre: ['espace', 'jeux-olympiques'],
    paires: [
      ['Saturne', 'Anneaux olympiques', 2],
      ['Soleil', 'Flamme olympique', 2],
    ],
  },
  {
    entre: ['paris', 'jeux-olympiques'],
    paires: [
      ['Seine', 'Cérémonie d’ouverture', 2],
      ['Jardin des Tuileries', 'Vasque', 3],
      ['Grand Palais', 'Escrime', 3],
      ['Place de la Concorde', 'Breakdance', 3],
    ],
  },
  {
    entre: ['grece-antique', 'athletisme'],
    paires: [
      ['Marathon (bataille)', 'Marathon (course)', 2],
      ['Discobole', 'Lancer du disque', 2],
      ['Stade', '100 mètres', 3],
    ],
  },
  {
    entre: ['animaux', 'athletisme'],
    paires: [
      ['Guépard', 'Usain Bolt', 1],
      ['Gazelle', 'Marie-José Pérec', 2],
      ['Kangourou', 'Saut en longueur', 3],
    ],
  },
  {
    entre: ['meteo', 'athletisme'],
    paires: [
      ['Éclair', 'Usain Bolt', 2],
      ['Vent', 'Carl Lewis', 3],
    ],
  },
  {
    entre: ['grece-antique', 'arts-martiaux'],
    paires: [
      ['Pancrace', 'MMA', 2],
      ['Spartiate', 'Shaolin', 2],
      ['Gymnase', 'Dojo', 2],
    ],
  },
  {
    entre: ['rome-antique', 'boxe'],
    paires: [
      ['Colisée', 'Madison Square Garden', 2],
      ['Gladiateur', 'Rocky Balboa', 2],
      ['Arène', 'Ring', 1],
    ],
  },
  {
    entre: ['mythologie', 'fitness-musculation'],
    paires: [
      ['Hercule', 'Arnold Schwarzenegger', 1],
      ['Atlas', 'Strongman', 3],
    ],
  },
  {
    entre: ['mythologie', 'equitation'],
    paires: [
      ['Centaure', 'Cavalier', 2],
      ['Pégase', 'Jappeloup', 3],
    ],
  },

  // ——— Sports de combat ———
  {
    entre: ['insectes', 'boxe'],
    paires: [
      ['Abeille', 'Muhammad Ali', 2],
      ['Mouche', 'Poids mouche', 1],
      ['Papillon', 'Esquive', 3],
    ],
  },
  {
    entre: ['oiseaux', 'boxe'],
    paires: [
      ['Plume', 'Poids plume', 1],
      ['Coq', 'Poids coq', 2],
    ],
  },
  {
    entre: ['ferme', 'boxe'],
    paires: [
      ['Étalon', 'Rocky Balboa', 2],
      ['Taureau', 'Raging Bull', 2],
    ],
  },
  {
    entre: ['animaux', 'boxe'],
    paires: [['Kangourou', 'Gants de boxe', 2]],
  },
  {
    entre: ['animaux', 'arts-martiaux'],
    paires: [
      ['Panda', 'Kung Fu Panda', 1],
      ['Ours', 'Teddy Riner', 2],
    ],
  },
  {
    entre: ['oiseaux', 'arts-martiaux'],
    paires: [
      ['Grue', 'Karaté Kid', 2],
      ['Aigle', 'Khabib Nurmagomedov', 3],
    ],
  },
  {
    entre: ['contes', 'arts-martiaux'],
    paires: [['Dragon', 'Bruce Lee', 2]],
  },
  {
    entre: ['japon-feodal', 'arts-martiaux'],
    paires: [
      ['Samouraï', 'Kendo', 2],
      ['Katana', 'Iaido', 3],
    ],
  },
  {
    entre: ['moyen-age', 'echecs'],
    paires: [
      ['Roi (Moyen Âge)', 'Roi (échecs)', 1],
      ['Reine', 'Dame', 1],
      ['Chevalier', 'Cavalier', 1],
      ['Donjon', 'Tour', 2],
      ['Bouffon', 'Fou', 2],
      ['Paysan', 'Pion', 2],
      ['Château fort', 'Roque', 3],
    ],
  },

  // ——— Eau, glisse, neige ———
  {
    entre: ['marins', 'natation'],
    paires: [
      ['Poisson volant', 'Michael Phelps', 2],
      ['Dauphin', 'Papillon (nage)', 2],
      ['Requin', 'Combinaison', 3],
    ],
  },
  {
    entre: ['insectes', 'natation'],
    paires: [['Papillon (insecte)', 'Papillon (nage)', 1]],
  },
  {
    entre: ['animaux', 'natation'],
    paires: [
      ['Grenouille', 'Brasse', 2],
      ['Dauphin', 'Ondulation', 2],
      ['Poisson', 'Nage libre', 1],
      ['Papillon', 'Nage papillon', 1],
    ],
  },
  {
    entre: ['animaux', 'sports-d-hiver'],
    paires: [
      ['Ourson (animal)', 'Ourson (ski)', 2],
      ['Chamois (animal)', 'Chamois (ski)', 3],
    ],
  },
  {
    entre: ['meteo', 'sports-d-hiver'],
    paires: [
      ['Flocon (neige)', 'Flocon (ski)', 2],
      ['Avalanche', 'Hors-piste', 2],
      ['Neige', 'Poudreuse', 1],
    ],
  },
  {
    entre: ['ustensiles', 'sports-d-hiver'],
    paires: [['Balai', 'Curling', 2]],
  },
  {
    entre: ['animaux', 'sports-extremes'],
    paires: [
      ['Écureuil volant', 'Wingsuit', 2],
      ['Chauve-souris', 'Base jump', 3],
    ],
  },
  {
    entre: ['insectes', 'sports-extremes'],
    paires: [['Araignée', 'Alain Robert', 2]],
  },

  // ——— Deux-roues ———
  {
    entre: ['animaux', 'cyclisme'],
    paires: [
      ['Blaireau', 'Bernard Hinault', 2],
      ['Aigle', 'Federico Bahamontes', 3],
    ],
  },
  {
    entre: ['insectes', 'cyclisme'],
    paires: [['Coccinelle', 'Maillot à pois', 2]],
  },
  {
    entre: ['far-west', 'cyclisme'],
    paires: [
      ['Diligence', 'Voiture balai', 3],
      ['Chariot bâché', 'Caravane du Tour', 2],
      ['Pistolero', 'Alberto Contador', 3],
    ],
  },
  {
    entre: ['pirates', 'cyclisme'],
    paires: [['Pirate', 'Marco Pantani', 3]],
  },
  {
    entre: ['jeux-de-societe', 'cyclisme'],
    paires: [['Mille Bornes', 'Tour de France', 2]],
  },
  {
    entre: ['insectes', 'moto'],
    paires: [
      ['Guêpe', 'Vespa', 2],
      ['Frelon', 'Honda Hornet', 3],
      ['Fourmi', 'Marc Márquez', 3],
    ],
  },
  {
    entre: ['metiers', 'moto'],
    paires: [
      ['Médecin', 'Valentino Rossi', 2],
      ['Livreur', 'Scooter', 1],
      ['Gendarme', 'Motard', 1],
    ],
  },

  // ——— Autres jeux de sport ———
  {
    entre: ['ecole-bureau', 'billard-flechettes'],
    paires: [
      ['Craie (tableau)', 'Craie (billard)', 2],
      ['Équerre', 'Triangle', 2],
    ],
  },
  {
    entre: ['ferme', 'petanque-boules'],
    paires: [['Cochon', 'Cochonnet', 1]],
  },
  {
    entre: ['jeux', 'petanque-boules'],
    paires: [
      ['Carreau (cartes)', 'Carreau (pétanque)', 2],
      ['Billes', 'Boule de pétanque', 1],
      ['Jeu de quilles', 'Bowling', 1],
    ],
  },
  {
    entre: ['prehistoire', 'gymnastique'],
    paires: [['Massue (préhistoire)', 'Massues (GR)', 2]],
  },
  {
    entre: ['couture-tricot', 'gymnastique'],
    paires: [['Ruban (couture)', 'Ruban (GR)', 2]],
  },
  {
    entre: ['insectes', 'esport'],
    paires: [['Abeille', 'Team Vitality', 2]],
  },
  {
    entre: ['bonbons-gouters', 'escalade-alpinisme'],
    paires: [
      ['Mont Blanc (crème)', 'Mont Blanc (sommet)', 1],
      ['Toblerone', 'Cervin', 2],
      ['Chamonix (gâteau)', 'Chamonix (ville)', 2],
    ],
  },
  // ——— Mode et marques ———
  {
    entre: ['dieux-grecs', 'mode-streetwear'],
    paires: [
      ['Niké (déesse)', 'Nike (marque)', 1],
      ['Hermès (dieu)', 'Hermès (marque)', 1],
      ['Méduse', 'Versace', 3],
    ],
  },
  {
    entre: ['animaux', 'mode-streetwear'],
    paires: [
      ['Crocodile', 'Lacoste', 1],
      ['Puma (animal)', 'Puma (marque)', 1],
      ['Kangourou', 'Kangol', 3],
    ],
  },
  {
    entre: ['ferme', 'mode-streetwear'],
    paires: [
      ['Oie', 'Canada Goose', 2],
      ['Coq', 'Le Coq Sportif', 1],
      ['Cheval', 'Ralph Lauren', 2],
    ],
  },
  {
    entre: ['far-west', 'mode-streetwear'],
    paires: [
      ['Gilet en cuir', 'Perfecto', 2],
      ['Chercheur d’or', 'Levi’s', 3],
      ['Chapeau de cow-boy', 'Casquette', 2],
    ],
  },
  {
    entre: ['ferme', 'marques'],
    paires: [
      ['Taureau', 'Red Bull', 1],
      ['Lapin', 'Duracell', 2],
      ['Vache', 'Lactel', 2],
    ],
  },
  {
    entre: ['animaux', 'marques'],
    paires: [['Ours polaire', 'Coca-Cola', 2]],
  },
  {
    entre: ['noel', 'marques'],
    paires: [['Père Noël', 'Coca-Cola', 2]],
  },

  // ——— Bonbons, goûters, céréales ———
  {
    entre: ['animaux', 'bonbons-gouters'],
    paires: [
      ['Lion (animal)', 'Lion (barre)', 1],
      ['Ours', 'Ours d’or', 1],
      ['Crocodile (animal)', 'Crocodile (Haribo)', 2],
    ],
  },
  {
    entre: ['ferme', 'bonbons-gouters'],
    paires: [
      ['Vache', 'Milka', 1],
      ['Lapin', 'Nesquik', 1],
    ],
  },
  {
    entre: ['noel', 'bonbons-gouters'],
    paires: [
      ['Papillote', 'Carambar', 2],
      ['Sucre d’orge', 'Berlingot', 2],
    ],
  },
  {
    entre: ['espace', 'bonbons-gouters'],
    paires: [
      ['Mars (planète)', 'Mars (barre)', 1],
      ['Voie lactée', 'Milky Way', 2],
      ['Galaxie', 'Galaxy', 2],
    ],
  },
  {
    entre: ['peintres-celebres', 'bonbons-gouters'],
    paires: [['Salvador Dalí', 'Chupa Chups', 3]],
  },
  {
    entre: ['animaux', 'cereales-petit-dej'],
    paires: [
      ['Tigre', 'Tony le tigre', 1],
      ['Singe', 'Coco Pops', 2],
      ['Grenouille', 'Smacks', 3],
    ],
  },
  {
    entre: ['insectes', 'cereales-petit-dej'],
    paires: [['Abeille', 'Miel Pops', 1]],
  },
  {
    entre: ['volcans-geologie', 'sodas-boissons'],
    paires: [
      ['Volcan', 'Volvic', 2],
      ['Geyser', 'Eau gazeuse', 3],
    ],
  },

  // ——— Fast-food ———
  {
    entre: ['cuisine-italienne', 'fast-food'],
    paires: [
      ['Pizza napolitaine', 'Domino’s Pizza', 1],
      ['Panini', 'Club sandwich', 2],
      ['Gelato', 'McFlurry', 2],
      ['Calzone', 'Burrito', 2],
      ['Arancini', 'Nuggets', 3],
      ['Tiramisu', 'Sundae', 3],
      ['Focaccia', 'Bagel', 3],
    ],
  },
  {
    entre: ['cuisine-du-monde', 'fast-food'],
    paires: [
      ['Tacos', 'O’Tacos', 1],
      ['Fajitas', 'Wrap', 2],
      ['Nachos', 'Doritos', 1],
    ],
  },
  {
    entre: ['fruits-legumes', 'fast-food'],
    paires: [
      ['Pomme de terre', 'Potatoes', 1],
      ['Pomme', 'Pomme de Pain', 2],
      ['Maïs', 'Pop-corn salé', 1],
      ['Tomate', 'Ketchup', 1],
      ['Cornichon', 'Big Mac', 3],
      ['Pitaya (fruit)', 'Pitaya (resto)', 3],
    ],
  },
  {
    entre: ['fromages', 'fast-food'],
    paires: [
      ['Cheddar', 'Cheeseburger', 1],
      ['Mozzarella', 'Pizza Hut', 2],
    ],
  },
  {
    entre: ['desserts', 'fast-food'],
    paires: [
      ['Coupe glacée', 'Sundae', 1],
      ['Crème glacée', 'McFlurry', 1],
    ],
  },

  // ——— Emojis, applis, réseaux ———
  {
    entre: ['fruits-legumes', 'emojis'],
    paires: [
      ['Banane', 'Grand sourire', 2],
      ['Tomate', 'Visage gêné', 2],
      ['Oignon', 'Visage qui pleure', 1],
      ['Piment', 'Feu', 1],
      ['Patate', 'Poing fermé', 3],
      ['Pomme', 'Visage endormi', 3],
    ],
  },
  {
    entre: ['peintres-celebres', 'emojis'],
    paires: [['Le Cri', 'Visage qui crie', 2]],
  },
  {
    entre: ['iles-archipels', 'emojis'],
    paires: [['Île de Pâques', 'Moaï', 1]],
  },
  {
    entre: ['fruits-legumes', 'applis-smartphones'],
    paires: [
      ['Pomme', 'Apple', 1],
      ['Orange (fruit)', 'Orange (opérateur)', 1],
      ['Mûre', 'BlackBerry', 2],
      ['Citron vert', 'Lime', 3],
    ],
  },
  {
    entre: ['espace', 'applis-smartphones'],
    paires: [
      ['Galaxie', 'Samsung Galaxy', 1],
      ['Étoile', 'Favoris', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'reseaux-sociaux'],
    paires: [
      ['Narcisse', 'Instagram', 2],
      ['Hermès', 'Messenger', 2],
      ['Éris', 'Discord', 3],
      ['Écho', 'Retweet', 3],
    ],
  },
  {
    entre: ['oiseaux', 'reseaux-sociaux'],
    paires: [
      ['Gazouillis', 'Tweet', 1],
      ['Pigeon voyageur', 'Message privé', 2],
      ['Perroquet', 'Retweet', 2],
    ],
  },
  {
    entre: ['emojis', 'reseaux-sociaux'],
    paires: [
      ['Fantôme', 'Snapchat', 1],
      ['Oiseau bleu', 'Twitter', 1],
    ],
  },
  {
    entre: ['contes', 'ia-tech'],
    paires: [
      ['Miroir magique', 'Siri', 2],
      ['Génie', 'ChatGPT', 1],
      ['Golem', 'Robot humanoïde', 3],
      ['Pinocchio', 'Hallucination', 3],
    ],
  },
  {
    entre: ['mythologie', 'objets-connectes'],
    paires: [
      ['Viking', 'Bluetooth', 3],
      ['Oracle', 'Alexa', 2],
    ],
  },
  {
    entre: ['mathematiques', 'argot-jeunes'],
    paires: [
      ['Sigma (maths)', 'Sigma (argot)', 2],
      ['Ratio (maths)', 'Ratio (argot)', 2],
      ['Carré', 'C’est carré', 2],
    ],
  },

  // ——— Mèmes et tendances ———
  {
    entre: ['contes', 'memes'],
    paires: [
      ['Troll (conte)', 'Troll (internet)', 1],
      ['Chat de Cheshire', 'Grumpy Cat', 3],
    ],
  },
  {
    entre: ['ferme', 'memes'],
    paires: [
      ['Chat', 'Grumpy Cat', 1],
      ['Chaton', 'Lolcat', 2],
    ],
  },
  {
    entre: ['races-de-chiens', 'memes'],
    paires: [['Shiba Inu', 'Doge', 1]],
  },
  {
    entre: ['animaux', 'memes'],
    paires: [['Grenouille', 'Pepe the Frog', 1]],
  },
  {
    entre: ['marins', 'memes'],
    paires: [['Requin', 'Tralalero Tralala', 2]],
  },
  {
    entre: ['italie-espagne', 'memes'],
    paires: [['Doge (Venise)', 'Doge (mème)', 2]],
  },
  {
    entre: ['animaux', 'tiktok-tendances'],
    paires: [
      ['Hippopotame', 'Moo Deng', 1],
      ['Chimpanzé', 'Chimpanzini Bananini', 1],
    ],
  },
  {
    entre: ['oiseaux', 'tiktok-tendances'],
    paires: [['Manchot', 'Pesto le pingouin', 2]],
  },
  // ——— Télé, pubs, mascottes ———
  {
    entre: ['metiers', 'animateurs-tele'],
    paires: [
      ['Agent immobilier', 'Stéphane Plaza', 1],
      ['Météorologue', 'Évelyne Dhéliat', 2],
      ['Professeur', 'Jamy Gourmaud', 2],
      ['Peintre en bâtiment', 'Valérie Damidot', 2],
      ['Historien', 'Stéphane Bern', 2],
    ],
  },
  {
    entre: ['metiers', 'emissions-tele'],
    paires: [
      ['Chef cuisinier', 'Philippe Etchebest', 1],
      ['Pâtissier', 'Cyril Lignac', 2],
    ],
  },
  {
    entre: ['metiers', 'telerealite-francaise'],
    paires: [
      ['Agriculteur', 'L’amour est dans le pré', 1],
      ['Nounou', 'Super Nanny', 1],
      ['Agent immobilier', 'Recherche appartement', 2],
    ],
  },
  {
    entre: ['egypte-ancienne', 'emissions-tele'],
    paires: [
      ['Pyramide (Égypte)', 'Pyramide (jeu télé)', 2],
      ['Sphinx', 'Père Fouras', 2],
    ],
  },
  {
    entre: ['animaux', 'emissions-tele'],
    paires: [['Tigre', 'Fort Boyard', 2]],
  },
  {
    entre: ['iles-archipels', 'emissions-tele'],
    paires: [['Île déserte', 'Koh-Lanta', 1]],
  },
  {
    entre: ['prehistoire', 'pubs-slogans'],
    paires: [['Mammouth', 'Mammouth écrase les prix', 2]],
  },
  {
    entre: ['animaux', 'pubs-slogans'],
    paires: [
      ['Marmotte', 'Marmotte Milka', 1],
      ['Ours', 'Ours Cajoline', 1],
    ],
  },
  {
    entre: ['peintres-celebres', 'pubs-slogans'],
    paires: [['La Laitière (Vermeer)', 'La Laitière (pub)', 2]],
  },
  {
    entre: ['dieux-grecs', 'pubs-slogans'],
    paires: [['Icare', 'Red Bull donne des ailes', 2]],
  },
  {
    entre: ['ferme', 'super-heros-mascottes'],
    paires: [['Vache', 'La Vache qui rit', 1]],
  },

  // ——— Jeux, jouets, parcs ———
  {
    entre: ['metiers', 'jeux-de-societe'],
    paires: [
      ['Chirurgien', 'Docteur Maboul', 1],
      ['Banquier', 'Monopoly', 2],
      ['Détective', 'Cluedo', 1],
    ],
  },
  {
    entre: ['animaux', 'jeux-de-societe'],
    paires: [
      ['Lapin', 'Croque-Carotte', 2],
      ['Hippopotame', 'Hippos gloutons', 2],
      ['Serpent', 'Serpents et échelles', 2],
    ],
  },
  {
    entre: ['mythologie', 'jeux-de-societe'],
    paires: [
      ['Labyrinthe (mythe)', 'Labyrinthe (jeu)', 2],
      ['Boîte de Pandore', 'Pandémie', 3],
    ],
  },
  {
    entre: ['animaux', 'jouets'],
    paires: [
      ['Girafe', 'Sophie la girafe', 1],
      ['Ours', 'Bisounours', 1],
    ],
  },
  {
    entre: ['ferme', 'jouets'],
    paires: [
      ['Cheval', 'Cheval à bascule', 1],
      ['Hamster', 'Zhu Zhu Pets', 2],
      ['Canard', 'Pêche aux canards', 1],
      ['Poney', 'Mon Petit Poney', 1],
    ],
  },
  {
    entre: ['contes', 'parcs-attractions'],
    paires: [
      ['Fantôme', 'Train fantôme', 1],
      ['Château hanté', 'Phantom Manor', 2],
      ['Belle au bois dormant', 'Disneyland Paris', 2],
      ['Tapis volant', 'Chaises volantes', 2],
    ],
  },
  {
    entre: ['mythologie', 'parcs-attractions'],
    paires: [
      ['Zeus', 'Tonnerre de Zeus', 2],
      ['Osiris', 'Oziris', 3],
      ['Labyrinthe', 'Palais des glaces', 2],
    ],
  },

  // ——— Personnalités du Web ———
  {
    entre: ['metiers', 'youtubeurs'],
    paires: [
      ['Coach sportif', 'Tibo InShape', 1],
      ['Journaliste', 'Hugo Décrypte', 1],
      ['Chimiste', 'Dr Nozman', 2],
    ],
  },
  {
    entre: ['montagnes-deserts', 'youtubeurs'],
    paires: [['Everest', 'Inoxtag', 2]],
  },
  // ——— Nouveaux liens ———
  {
    entre: ['iles-archipels', 'sports-de-glisse'],
    paires: [
      ['Tahiti', 'Teahupoo', 1],
    ],
  },
  {
    entre: ['pays-villes', 'sports-de-glisse'],
    paires: [
      ['Portugal', 'Nazaré', 2],
    ],
  },
  {
    entre: ['oiseaux', 'badminton-tennis-de-table'],
    paires: [
      ['Oie', 'Volant en plumes', 2],
    ],
  },
  {
    entre: ['pirates', 'voile-nautisme'],
    paires: [
      ['Capitaine', 'Skipper', 1],
      ['Mousse', 'Moussaillon', 1],
      ['Vigie', 'Balise', 3],
    ],
  },
  {
    entre: ['grandes-explorations', 'voile-nautisme'],
    paires: [
      ['Magellan', 'Vendée Globe', 2],
      ['Tour du monde', 'Trophée Jules Verne', 1],
      ['Cap de Bonne-Espérance', 'Cap Horn', 2],
    ],
  },
  {
    entre: ['litterature-francaise', 'voile-nautisme'],
    paires: [
      ['Jules Verne', 'Trophée Jules Verne', 1],
    ],
  },
  {
    entre: ['fleuves-mers-oceans', 'voile-nautisme'],
    paires: [
      ['Atlantique', 'Transat Jacques Vabre', 1],
    ],
  },
  {
    entre: ['capitales-du-monde', 'rallye-sports-auto'],
    paires: [
      ['Monaco', 'Rallye de Monte-Carlo', 1],
    ],
  },
  {
    entre: ['iles-archipels', 'rallye-sports-auto'],
    paires: [
      ['Corse', 'Tour de Corse', 1],
    ],
  },
  {
    entre: ['montagnes-deserts', 'rallye-sports-auto'],
    paires: [
      ['Sahara', 'Dakar', 1],
      ['Montagnes Rocheuses', 'Pikes Peak', 2],
    ],
  },
  {
    entre: ['villes-de-france', 'rallye-sports-auto'],
    paires: [
      ['Le Mans', '24 Heures du Mans', 1],
    ],
  },
  {
    entre: ['grece-antique', 'running-marathon'],
    paires: [
      ['Phidippidès', 'Marathonien', 2],
    ],
  },
  {
    entre: ['dieux-grecs', 'legendes-du-sport'],
    paires: [
      ['Hermès', 'Usain Bolt', 1],
      ['Héraclès', 'Teddy Riner', 2],
      ['Poséidon', 'Michael Phelps', 1],
    ],
  },
  {
    entre: ['regions-de-france', 'humoristes-francais'],
    paires: [
      ['Hauts-de-France', 'Dany Boon', 1],
    ],
  },
  {
    entre: ['informatique', 'nostalgie-annees-90'],
    paires: [
      ['Clé USB', 'Disquette', 1],
      ['E-mail', 'Fax', 2],
    ],
  },
  {
    entre: ['applis-smartphones', 'nostalgie-annees-90'],
    paires: [
      ['Spotify', 'Walkman', 1],
      ['Netflix', 'Cassette VHS', 1],
      ['Wikipédia', 'Encarta', 2],
    ],
  },
  {
    entre: ['applis-smartphones', 'nostalgie-annees-2000'],
    paires: [
      ['Google Maps', 'GPS TomTom', 1],
      ['Snapchat', 'MMS', 2],
      ['Discord', 'MSN', 2],
      ['Spotify', 'Lecteur MP3', 1],
    ],
  },
  {
    entre: ['desserts', 'nostalgie-annees-90'],
    paires: [
      ['Esquimau', 'Calippo', 1],
      ['Sorbet', 'Mr Freeze', 2],
    ],
  },
  {
    entre: ['vetements', 'nostalgie-annees-2000'],
    paires: [
      ['Bermuda', 'Pantacourt', 1],
      ['Baskets', 'Heelys', 1],
      ['Casquette', 'Von Dutch', 2],
    ],
  },
  {
    entre: ['vetements', 'nostalgie-annees-90'],
    paires: [
      ['Sac à dos', 'Eastpak', 1],
      ['Bottines', 'Kickers', 2],
    ],
  },
  {
    entre: ['fromages', 'fetes-soirees'],
    paires: [
      ['Raclette (fromage)', 'Raclette (soirée)', 1],
    ],
  },
  {
    entre: ['bricolage', 'enseignes-magasins'],
    paires: [
      ['Perceuse', 'Leroy Merlin', 1],
      ['Pot de peinture', 'Castorama', 2],
    ],
  },
  {
    entre: ['jardin', 'enseignes-magasins'],
    paires: [
      ['Graines', 'Truffaut', 2],
      ['Tondeuse', 'Jardiland', 2],
    ],
  },
  {
    entre: ['sport', 'enseignes-magasins'],
    paires: [
      ['Raquette', 'Decathlon', 1],
      ['Ballon de foot', 'Intersport', 2],
    ],
  },
  {
    entre: ['fruits-legumes', 'sodas-boissons'],
    paires: [
      ['Cerise', 'Coca Cherry', 1],
      ['Pêche', 'Ice Tea pêche', 1],
      ['Citron', 'Sprite', 2],
      ['Orange', 'Tropicana', 1],
    ],
  },
  {
    entre: ['transports', 'tennis'],
    paires: [
      ['Avion', 'Roland-Garros', 2],
    ],
  },
  {
    entre: ['rois-reines-de-france', 'echecs'],
    paires: [
      ['Triboulet', 'Fou', 2],
    ],
  },
  {
    entre: ['far-west', 'parcs-attractions'],
    paires: [
      ['Chercheur d’or', 'Big Thunder Mountain', 2],
    ],
  },
  {
    entre: ['espace', 'parcs-attractions'],
    paires: [
      ['Fusée', 'Space Mountain', 1],
    ],
  },
];
