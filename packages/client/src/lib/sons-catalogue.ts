/**
 * Les sons d'Undertom tels que Tom les a choisis à l'oreille (18 nov. :
 * toutes les ★ de la page d'écoute, sauf le judas #119494). Le 18 au soir,
 * consigne « aucun son IA, aucun son généré » : six sons produits par
 * logiciel ou douteux (taupe, ardoise-trouve, victoire-civils,
 * victoire-infiltres, ambiance, toucher) ont été remplacés par de vraies
 * prises ; ce sont des choix par défaut, à confirmer par Tom à l'écoute.
 *
 * Recopié de `public/sons/manifeste.json` (le pack livré avec ses licences)
 * pour ne pas charger un JSON de plus au premier geste : pour chaque événement
 * du jeu, ses prises (fichier sans extension, gain en dB mesuré pour que rien
 * ne saute) et l'écart de hauteur toléré. Chaque fichier existe en `.ogg`
 * (Opus) et en `.m4a` (AAC, repli Safari). Un test vérifie que les deux tables
 * disent la même chose.
 */

export const NOMS_SONS = [
  'troisCoups',
  'judasCoulisse',
  'judasClac',
  'poincon',
  'grincement',
  'porteClaque',
  'retournement',
  'cuivresTaupe',
  'notesCivil',
  'souffleArdoise',
  'ardoiseTrouve',
  'tromboneRate',
  'victoireCivils',
  'victoireInfiltres',
  'jeton',
  'ticTac',
  'sonnette',
  'toucher',
] as const;

export type NomSon = (typeof NOMS_SONS)[number];

export interface FicheSon {
  /** Le moment du manifeste (nom de la page d'écoute). */
  moment: string;
  /** Les prises : nom de fichier sans extension, gain en dB. */
  fichiers: readonly (readonly [string, number])[];
  /** Variation aléatoire de hauteur, en pourcents (0 : joué tel quel). */
  hauteurPct: number;
}

export const CATALOGUE: Record<NomSon, FicheSon> = {
  troisCoups: { moment: 'trois-coups', fichiers: [['trois-coups', 2.3]], hauteurPct: 0 },
  judasCoulisse: { moment: 'judas-ouvre', fichiers: [['judas-ouvre', 2.3]], hauteurPct: 3 },
  judasClac: { moment: 'judas-claque', fichiers: [['judas-claque', 4.6]], hauteurPct: 3 },
  poincon: { moment: 'poincon', fichiers: [['poincon', 4.5]], hauteurPct: 5 },
  grincement: { moment: 'porte-grince', fichiers: [['porte-grince', -0.8]], hauteurPct: 0 },
  porteClaque: { moment: 'porte-claque', fichiers: [['porte-claque', -1.8]], hauteurPct: 0 },
  retournement: { moment: 'carte-retourne', fichiers: [['carte-retourne', 1.4]], hauteurPct: 3 },
  cuivresTaupe: { moment: 'taupe', fichiers: [['taupe', -2.0]], hauteurPct: 0 },
  notesCivil: { moment: 'civil', fichiers: [['civil', -4.4]], hauteurPct: 0 },
  souffleArdoise: { moment: 'ardoise-revelee', fichiers: [['ardoise-revelee', -4.6]], hauteurPct: 0 },
  ardoiseTrouve: { moment: 'ardoise-trouve', fichiers: [['ardoise-trouve', -1.7]], hauteurPct: 0 },
  tromboneRate: { moment: 'ardoise-rate', fichiers: [['ardoise-rate', -5.0]], hauteurPct: 0 },
  victoireCivils: { moment: 'victoire-civils', fichiers: [['victoire-civils', -2.2]], hauteurPct: 0 },
  victoireInfiltres: { moment: 'victoire-infiltres', fichiers: [['victoire-infiltres', -1.1]], hauteurPct: 0 },
  // Le glaçon tombe jusqu'à vingt fois d'affilée : deux prises en alternance,
  // hauteur ±7 %, pour qu'aucun jeton ne sonne comme le précédent.
  jeton: { moment: 'jeton', fichiers: [['jeton-1', -1.4], ['jeton-2', -1.6]], hauteurPct: 7 },
  ticTac: { moment: 'tic-tac', fichiers: [['tic-tac', -10.3]], hauteurPct: 2 },
  sonnette: { moment: 'sonnette', fichiers: [['sonnette', -5.1]], hauteurPct: 0 },
  toucher: { moment: 'toucher', fichiers: [['toucher', -8.5]], hauteurPct: 4 },
};

/** L'ambiance de bar : une boucle de 20 s, coupée par défaut. */
export const AMBIANCE = { fichier: 'ambiance', gainDb: -13.0 } as const;

/** Ce qui sert dans la seconde qui suit le premier geste : chargé d'abord. */
export const PRIORITAIRES: readonly NomSon[] = ['troisCoups', 'judasCoulisse', 'judasClac', 'toucher'];
