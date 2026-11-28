/**
 * La carte des mots : de quoi on parlera ce soir. Sur la page du registre,
 * une ligne résume le choix et ouvre la carte ; la carte, comme celle d'un
 * bar, range les catégories par familles (À table, Les bêtes…), chacune avec
 * son nombre de paires, et se coche ligne par ligne ou famille par famille.
 * On ne peut pas tout décocher : il reste toujours au moins une catégorie.
 *
 * Partagée par le registre (un seul téléphone) et le salon privé, où seul le
 * patron coche — les autres lisent la carte.
 */

import { useState } from 'react';
import { createPortal } from 'react-dom';

import {
  CATEGORIES,
  FAMILLES,
  IDS_CATEGORIES,
  pairesDisponibles,
  type Difficulte,
  type Famille,
  type IdCategorie,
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

/** Le résumé du choix, en une phrase. */
function resume(categories: readonly IdCategorie[], difficultes: readonly Difficulte[]): string {
  const n = pairesDisponibles(categories, difficultes).length;
  if (categories.length === IDS_CATEGORIES.length) return `Toute la carte : ${IDS_CATEGORIES.length} catégories, ${paires(n)}.`;
  const cats = categories.length > 1 ? `${categories.length} catégories` : NOMS.get(categories[0] as IdCategorie);
  return `${cats} sur ${IDS_CATEGORIES.length} : ${paires(n)}.`;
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
    changerSi(toutes(f) ? categories.filter((c) => !f.categories.includes(c)) : [...new Set([...categories, ...f.categories])]);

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
      <fieldset className="carte-familles" disabled={!changer} aria-label="Catégories de mots">
        {FAMILLES.map((f) => {
          const pleine = toutes(f);
          // Décocher toute la famille viderait la carte : on ne le propose pas.
          const seule = pleine && categories.every((c) => f.categories.includes(c));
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
      <footer className="carte-pied">
        <span className="carte-total">{resume(categories, difficultes)}</span>
        {changer && categories.length < IDS_CATEGORIES.length && (
          <button type="button" className="carte-tout" onClick={() => changer([...IDS_CATEGORIES])}>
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

/** Une petite carte de bar pliée. */
function Menu() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4h14v16H5z M8 8h8 M8 11.5h8 M8 15h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
