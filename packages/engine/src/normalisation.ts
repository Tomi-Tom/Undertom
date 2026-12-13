/**
 * Comparaison tolérante des mots, et nettoyage des noms de joueurs.
 *
 * Quand l'Ardoise éliminée tape le mot des civils, on veut juger son idée,
 * pas son orthographe au clavier d'un téléphone : « l'éclair », « Eclairs »,
 * « ÉCLAIR » valent « Éclair ». La comparaison ignore donc :
 *  - les accents, cédilles et ligatures (é → e, ç → c, œ → oe, æ → ae) ;
 *  - les majuscules ;
 *  - les espaces, tirets, apostrophes et la ponctuation (« pomme-de-terre »,
 *    « pomme de terre » et « pommedeterre » se valent) ;
 *  - les articles en tête : le, la, les, l', un, une, des (« le Le Grinch ») ;
 *  - le pluriel simple : un s ou un x final sur chaque mot.
 * Elle reste stricte sur tout le reste : pas de tolérance aux fautes de
 * frappe, sinon « Thé » finirait par valoir « Té ».
 */

const ARTICLES = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des']);

/** Minuscules, sans accents ni ligatures, ponctuation remplacée par des espaces. */
function aplatir(texte: string): string {
  return texte
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Retire un s ou un x final (pluriel simple), sans jamais vider le mot. */
function singulier(mot: string): string {
  if (mot.length > 2 && (mot.endsWith('s') || mot.endsWith('x'))) return mot.slice(0, -1);
  return mot;
}

/** Les mots d'une saisie, aplatis, sans l'article de tête. */
function motsSansArticle(texte: string): string[] {
  const mots = aplatir(texte).split(' ').filter((m) => m.length > 0);
  // « le Le Grinch », « les Les Misérables » : un titre qui commence déjà par un article.
  while (mots.length > 1 && ARTICLES.has(mots[0] as string)) mots.shift();
  return mots;
}

/**
 * La forme canonique d'un mot : ce qui reste quand on a ôté tout ce que la
 * comparaison ignore (pluriel ôté mot par mot). Sert à repérer les doublons.
 */
export function formeCanonique(texte: string): string {
  return motsSansArticle(texte).map(singulier).join('');
}

/**
 * Les formes sous lesquelles une saisie peut être reconnue : pluriel ôté mot
 * par mot (« pains au chocolat »), ou seulement à la fin une fois les espaces
 * retirés (« sousmarin » pour « sous-marin », dont le « sous » perdrait
 * sinon son s). Un titre qui commence par un article se reconnaît aussi
 * collé d'un bloc, article compris (« lesdeuxtours » pour « Les Deux Tours »).
 */
function formes(texte: string): string[] {
  const mots = motsSansArticle(texte);
  const tous = aplatir(texte).split(' ').filter((m) => m.length > 0);
  const f = [mots.map(singulier).join(''), singulier(mots.join(''))];
  if (tous.length > mots.length) f.push(singulier(tous.join('')));
  return f;
}

/**
 * Une référence sans sa précision entre parenthèses : « Crocodile (One Piece) »
 * donne « Crocodile ». Les liens entre thèmes distinguent ainsi deux
 * homonymes ; l'Ardoise qui trouve le mot n'a pas à taper la précision.
 */
function sansPrecision(texte: string): string | null {
  const nu = texte.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return nu !== texte.trim() && nu.length > 0 ? nu : null;
}

/** Vrai si la proposition désigne le même mot que la référence. */
export function memeMot(proposition: string, reference: string): boolean {
  const p = formes(proposition).filter((f) => f.length > 0);
  const nu = sansPrecision(reference);
  const r = nu === null ? formes(reference) : [...formes(reference), ...formes(nu)];
  return p.some((f) => r.includes(f));
}

/** Longueur maximale d'un nom de joueur, après nettoyage. */
export const NOM_LONGUEUR_MAX = 20;

/** Un nom de joueur nettoyé : espaces de bord ôtés, espaces internes réduits à un seul. */
export function nettoyerNom(nom: string): string {
  return nom.normalize('NFC').replace(/\s+/g, ' ').trim();
}

/** La clé d'unicité d'un nom : deux noms de même clé se confondraient à table (« Tom » et « tom »). */
export function cleNom(nom: string): string {
  return aplatir(nettoyerNom(nom)).replace(/ /g, '') || nettoyerNom(nom).toLowerCase();
}
