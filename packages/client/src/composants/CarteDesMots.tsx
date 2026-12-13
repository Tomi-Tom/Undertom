/**
 * La carte des mots : de quoi on parlera ce soir. Sur la page du registre,
 * une ligne résume le choix et ouvre la carte ; la carte, comme celle d'un
 * bar, range les catégories par familles (À table, Les bêtes…), chacune avec
 * son nombre de paires, et se coche ligne par ligne ou famille par famille.
 * On ne peut pas tout décocher : il reste toujours au moins une catégorie.
 *
 * Sous les familles, la bibliothèque : des thèmes précis (One Piece, Rap
 * français, Formule 1…) rangés en rayons repliés, et un champ pour chercher
 * un thème par son nom, son rayon ou l'un de ses mots. Un thème coché
 * s'ajoute à la carte ; on peut aussi ne jouer que les thèmes.
 *
 * Partagée par le registre (un seul téléphone) et le salon privé, où seul le
 * patron coche — les autres lisent la carte (et peuvent fouiller la
 * bibliothèque).
 */

import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  CATEGORIES,
  estTheme,
  FAMILLES,
  IDS_GENERALES,
  LIENS,
  liensDisponibles,
  pairesDisponibles,
  RAYONS,
  THEMES,
  type Difficulte,
  type Famille,
  type IdCategorie,
  type Rayon,
  type Theme,
} from '@undertom/engine';

import { Dialogue } from './Dialogue.js';
import '../carte-mots.css';

export interface CarteDesMotsProps {
  categories: readonly IdCategorie[];
  difficultes: readonly Difficulte[];
  /** `null` : on lit la carte sans pouvoir la changer. */
  changer: ((categories: IdCategorie[]) => void) | null;
}

const NOMS = new Map(CATEGORIES.map((c) => [c.id, c.nom]));
const nombre = (n: number) => n.toLocaleString('fr-FR');
const paires = (n: number) => `${nombre(n)} paire${n > 1 ? 's' : ''}`;

const TOTAL = IDS_GENERALES.length;

/** Vrai si la catégorie fait partie de la famille. */
const dans = (f: Famille, c: IdCategorie) => (f.categories as readonly IdCategorie[]).includes(c);

/** Le résumé du choix, en une phrase. */
export function resume(categories: readonly IdCategorie[], difficultes: readonly Difficulte[]): string {
  const n = pairesDisponibles(categories, difficultes).length;
  const generales = categories.filter((c) => !estTheme(c));
  const themes = categories.filter(estTheme);
  const nomDe = (id: IdCategorie | undefined) => NOMS.get(id as IdCategorie) ?? '';
  if (themes.length === 0) {
    if (generales.length === TOTAL) return `Toute la carte : ${TOTAL} catégories, ${paires(n)}.`;
    const cats = generales.length > 1 ? `${generales.length} catégories` : nomDe(generales[0]);
    return `${cats} sur ${TOTAL} : ${paires(n)}.`;
  }
  const lesThemes = themes.length > 1 ? `${themes.length} thèmes` : nomDe(themes[0]);
  if (generales.length === 0) return `${lesThemes} : ${paires(n)}.`;
  const cats =
    generales.length === TOTAL
      ? 'Toute la carte'
      : generales.length > 1
        ? `${generales.length} catégories`
        : nomDe(generales[0]);
  return `${cats} + ${lesThemes} : ${paires(n)}.`;
}

export function CarteDesMots({ categories, difficultes, changer }: CarteDesMotsProps) {
  const [ouverte, setOuverte] = useState(false);
  return (
    <div className="carte-choix">
      <button type="button" className="carte-ouvrir" onClick={() => setOuverte(true)} aria-haspopup="dialog">
        <Menu />
        La carte des mots
      </button>
      <span className="carte-resume">{resume(categories, difficultes)}</span>
      {ouverte && <Carte categories={categories} difficultes={difficultes} changer={changer} surFermer={() => setOuverte(false)} />}
    </div>
  );
}

function Carte({ categories, difficultes, changer, surFermer }: CarteDesMotsProps & { surFermer: () => void }) {
  const choisies = new Set(categories);
  const changerSi = (suivantes: IdCategorie[]) => {
    if (changer && suivantes.length > 0) changer(suivantes);
  };
  const basculer = (id: IdCategorie) =>
    changerSi(choisies.has(id) ? categories.filter((c) => c !== id) : [...categories, id]);
  const toutes = (f: Famille) => f.categories.every((c) => choisies.has(c));
  const basculerFamille = (f: Famille) =>
    changerSi(toutes(f) ? categories.filter((c) => !dans(f, c)) : [...new Set([...categories, ...f.categories])]);

  const fenetre = (
    <Dialogue
      titre="La carte des mots"
      className="carte-mots"
      surFermer={surFermer}
      entete={
        <header className="carte-entete">
          <h2>La carte des mots</h2>
          <p>{changer ? 'Cochez ce dont on parlera ce soir.' : 'Le patron choisit ce dont on parlera ce soir.'}</p>
        </header>
      }
    >
      <div className="carte-defile">
      <fieldset className="carte-familles" disabled={!changer} aria-label="Catégories de mots">
        {FAMILLES.map((f) => {
          const pleine = toutes(f);
          // Décocher toute la famille viderait la carte : on ne le propose pas.
          const seule = pleine && categories.every((c) => dans(f, c));
          return (
            <section key={f.id} className="carte-famille" aria-labelledby={`famille-${f.id}`}>
              <div className="carte-titre">
                <h3 id={`famille-${f.id}`}>{f.nom}</h3>
                {changer && (
                  <button
                    type="button"
                    className="carte-tout"
                    onClick={() => basculerFamille(f)}
                    disabled={seule}
                    aria-label={`${pleine ? 'Tout décocher' : 'Tout cocher'} : ${f.nom}`}
                  >
                    {pleine ? 'Tout décocher' : 'Tout cocher'}
                  </button>
                )}
              </div>
              <ul>
                {f.categories.map((id) => {
                  const n = pairesDisponibles([id], difficultes).length;
                  return (
                    <li key={id}>
                      <button type="button" className="carte-ligne" aria-pressed={choisies.has(id)} onClick={() => basculer(id)}>
                        <i aria-hidden="true" />
                        <span className="carte-nom">{NOMS.get(id)}</span>
                        <span className="carte-points" aria-hidden="true" />
                        <span className="carte-nb" aria-label={paires(n)}>
                          {nombre(n)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <p className="carte-note">
          <b>Le chiffre de droite</b>
          C’est le nombre de paires de mots de la catégorie, pour les difficultés choisies.
        </p>
      </fieldset>
      <Bibliotheque
        categories={categories}
        difficultes={difficultes}
        changer={changer ? changerSi : null}
      />
      </div>
      <footer className="carte-pied">
        <span className="carte-total">{resume(categories, difficultes)}</span>
        {changer && IDS_GENERALES.some((c) => !choisies.has(c)) && (
          <button
            type="button"
            className="carte-tout"
            onClick={() => changer([...IDS_GENERALES, ...categories.filter(estTheme)])}
          >
            Toute la carte
          </button>
        )}
        <button type="button" className="laiton" onClick={surFermer}>
          C’est noté
        </button>
      </footer>
      <button type="button" className="fermer-x" aria-label="Refermer la carte des mots" onClick={surFermer}>
        ×
      </button>
    </Dialogue>
  );
  // Posée sur toute la scène, pas seulement sur la page du registre.
  const scene = typeof document === 'undefined' ? null : document.getElementById('scene');
  return scene ? createPortal(fenetre, scene) : fenetre;
}

// ---------------------------------------------------------------------------
// La bibliothèque

/** Minuscules sans accents ni ponctuation : ce qu'on compare quand on cherche. */
function plat(texte: string): string {
  return texte
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

interface Fiche {
  theme: Theme;
  rayon: Rayon;
  /** Nom du thème et du rayon, aplatis. */
  titre: string;
  /** Les mots du thème : [aplati, tel qu'écrit]. */
  mots: readonly (readonly [string, string])[];
}

const FICHES: readonly Fiche[] = RAYONS.flatMap((rayon) =>
  rayon.themes.map((theme) => {
    const vus = new Map<string, string>();
    for (const [a, b] of theme.paires) for (const m of [a, b]) if (!vus.has(plat(m))) vus.set(plat(m), m);
    return { theme, rayon, titre: `${plat(theme.nom)} ${plat(rayon.nom)}`, mots: [...vus] };
  }),
);

/** Un résultat de recherche : le thème, et le mot qui l'a trouvé s'il ne se trouve pas par son nom. */
interface Trouve {
  fiche: Fiche;
  mot: string | null;
}

/**
 * À quel point un texte aplati répond à la recherche (plus petit = mieux) :
 * 0 il commence par elle, 1 l'un de ses mots commence par elle, 2 il la
 * contient, `null` pas du tout.
 */
function rang(texte: string, q: string): number | null {
  if (texte.startsWith(q)) return 0;
  if (texte.includes(` ${q}`)) return 1;
  if (texte.includes(q)) return 2;
  return null;
}

/**
 * Les thèmes qui répondent à la recherche : par leur nom ou leur rayon
 * d'abord, puis par l'un de leurs mots (« Pikachu » avant « Kurapika »), dans
 * l'ordre de la bibliothèque à rang égal.
 */
export function chercher(requete: string): Trouve[] {
  const q = plat(requete);
  if (q === '') return [];
  const trouves: (Trouve & { rang: number })[] = [];
  for (const fiche of FICHES) {
    const parNom = rang(fiche.titre, q);
    if (parNom !== null) {
      trouves.push({ fiche, mot: null, rang: parNom });
      continue;
    }
    let meilleur: { mot: string; rang: number } | null = null;
    for (const [aplati, mot] of fiche.mots) {
      const r = rang(aplati, q);
      if (r !== null && (meilleur === null || r < meilleur.rang)) meilleur = { mot, rang: r };
      if (meilleur?.rang === 0) break;
    }
    if (meilleur) trouves.push({ fiche, mot: meilleur.mot, rang: 3 + meilleur.rang });
  }
  return trouves.sort((x, y) => x.rang - y.rang).map(({ fiche, mot }) => ({ fiche, mot }));
}

interface BibliothequeProps {
  categories: readonly IdCategorie[];
  difficultes: readonly Difficulte[];
  changer: ((categories: IdCategorie[]) => void) | null;
}

function Bibliotheque({ categories, difficultes, changer }: BibliothequeProps) {
  const [requete, setRequete] = useState('');
  const [ouverts, setOuverts] = useState<ReadonlySet<string>>(() => new Set());
  const choisies = new Set(categories);
  const themesChoisis = categories.filter(estTheme);
  const trouves = useMemo(() => chercher(requete), [requete]);
  const enRecherche = plat(requete) !== '';
  const totalPaires = useMemo(() => pairesDisponibles(THEMES.map((t) => t.id), difficultes).length, [difficultes]);
  const liens = liensDisponibles(categories, difficultes).length;

  const basculer = (id: IdCategorie) =>
    changer?.(choisies.has(id) ? categories.filter((c) => c !== id) : [...categories, id]);
  const plier = (id: string) =>
    setOuverts((avant) => {
      const apres = new Set(avant);
      if (apres.has(id)) apres.delete(id);
      else apres.add(id);
      return apres;
    });

  const ligne = (t: Theme, mot: string | null = null, rayon: Rayon | null = null) => {
    const n = pairesDisponibles([t.id], difficultes).length;
    return (
      <li key={t.id}>
        <button
          type="button"
          className="carte-ligne"
          aria-pressed={choisies.has(t.id)}
          onClick={() => basculer(t.id)}
          disabled={!changer || n === 0}
        >
          <i aria-hidden="true" />
          <span className="carte-nom">
            {t.nom}
            {(mot || rayon) && (
              <small className="biblio-indice">
                {rayon && rayon.nom}
                {rayon && mot && ' · '}
                {mot && `« ${mot} »`}
              </small>
            )}
          </span>
          <span className="carte-points" aria-hidden="true" />
          <span className="carte-nb" aria-label={paires(n)}>
            {nombre(n)}
          </span>
        </button>
      </li>
    );
  };

  return (
    <section className="biblio" aria-labelledby="biblio-titre">
      <div className="carte-titre biblio-tete">
        <h3 id="biblio-titre">La bibliothèque</h3>
        <span className="biblio-compte">
          {nombre(THEMES.length)} thèmes · {paires(totalPaires)}
        </span>
      </div>
      <p className="biblio-aide">
        Des thèmes précis, à ajouter à la carte ou à jouer seuls.
        {themesChoisis.length > 0 && (
          <>
            {' '}
            <b>{themesChoisis.length > 1 ? `${themesChoisis.length} thèmes cochés.` : '1 thème coché.'}</b>
          </>
        )}
      </p>
      <p className="biblio-liens">
        {liens > 0 ? (
          <>
            <b>{liens > 1 ? `${nombre(liens)} paires-ponts` : '1 paire-pont'}</b> relient ce que vous avez coché :
            un mot d’un thème face à un mot d’un autre qui lui ressemble (le renne et Chopper, Zeus et Barbe Blanche).
          </>
        ) : (
          <>
            Cochez deux thèmes voisins pour faire entrer leurs <b>paires-ponts</b> : deux mots de deux univers qui
            ont quelque chose en commun ({nombre(LIENS.length)} liens en réserve).
          </>
        )}
      </p>
      <div className="biblio-outils">
        <input
          type="search"
          className="biblio-chercher"
          value={requete}
          onChange={(e) => setRequete(e.target.value)}
          placeholder="Chercher un thème ou un mot : One Piece, Pikachu, jazz…"
          aria-label="Chercher dans la bibliothèque"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
        />
        {changer && themesChoisis.length > 0 && categories.length > themesChoisis.length && (
          <button type="button" className="carte-tout" onClick={() => changer(themesChoisis)}>
            Jouer seulement les thèmes
          </button>
        )}
        {changer && themesChoisis.length > 0 && categories.length > themesChoisis.length && (
          <button
            type="button"
            className="carte-tout"
            onClick={() => changer(categories.filter((c) => !estTheme(c)))}
          >
            Décocher les thèmes
          </button>
        )}
      </div>

      {enRecherche ? (
        <div className="biblio-resultats" role="region" aria-label="Résultats de la recherche" aria-live="polite">
          {trouves.length === 0 ? (
            <p className="biblio-rien">Rien dans la bibliothèque pour « {requete.trim()} ».</p>
          ) : (
            <>
              <p className="biblio-nb">
                {trouves.length > 1 ? `${trouves.length} thèmes trouvés` : '1 thème trouvé'}
              </p>
              <ul className="biblio-themes">{trouves.map(({ fiche, mot }) => ligne(fiche.theme, mot, fiche.rayon))}</ul>
            </>
          )}
        </div>
      ) : (
        <div className="biblio-rayons">
          {RAYONS.map((r) => {
            const ouvert = ouverts.has(r.id);
            const coches = r.themes.filter((t) => choisies.has(t.id)).length;
            return (
              <div key={r.id} className="biblio-rayon" data-ouvert={ouvert}>
                <button
                  type="button"
                  className="biblio-plier"
                  aria-expanded={ouvert}
                  aria-controls={`rayon-${r.id}`}
                  onClick={() => plier(r.id)}
                >
                  <Chevron />
                  <span className="biblio-rayon-nom">{r.nom}</span>{' '}
                  <span className="biblio-rayon-nb">
                    {r.themes.length} thème{r.themes.length > 1 ? 's' : ''}
                    {coches > 0 && <b> · {coches} coché{coches > 1 ? 's' : ''}</b>}
                  </span>
                </button>
                {ouvert && (
                  <ul id={`rayon-${r.id}`} className="biblio-themes" aria-label={r.nom}>
                    {r.themes.map((t) => ligne(t))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** Le chevron d'un rayon replié (il pivote à l'ouverture). */
function Chevron() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

/** Une petite carte de bar pliée. */
function Menu() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4h14v16H5z M8 8h8 M8 11.5h8 M8 15h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
