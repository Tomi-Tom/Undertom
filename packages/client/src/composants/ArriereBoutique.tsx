/**
 * L'arrière-boutique : derrière le rideau du comptoir, les manettes de la
 * maison. Trois tiroirs :
 *
 *  - **Le son** : le volume de la maison (celui de toute la collection, le
 *    même que le bouton en haut à droite), les bruitages, l'ambiance du bar
 *    et son volume, et de quoi écouter ;
 *  - **Le confort** : vibrations, mouvements réduits, taille du texte,
 *    contraste ;
 *  - **Les usages** : les règles de la table (minuteur, dévoilement, chance
 *    de l'Ardoise, qui parle en premier, barème). Elles appartiennent à la
 *    partie, pas à l'appareil : on ne les change qu'entre deux manches, et en
 *    ligne seul le patron les règle — les autres les lisent.
 *
 * Fermable à tout moment : Échap, clic à côté, la croix, « Refermer ». Les
 * préférences se rangent toutes seules dans le navigateur.
 */

import { useVolume } from '@tombp/arcade';
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { BAREME_MAX, type Bareme, type Reglages } from '@undertom/engine';

import { peutVibrer, usePreferences } from '../lib/preferences.js';
import { eveillerSons, jouerEssai } from '../lib/sons.js';
import { MINUTEURS, TABLE_PAR_DEFAUT, regleDeLaMaison, type ChangementTable } from '../lib/table.js';
import { Dialogue } from './Dialogue.js';
import '../arriere-boutique.css';

export type Onglet = 'son' | 'confort' | 'usages';

export interface ReglesTable {
  reglages: Reglages;
  /** Pourquoi on ne peut pas y toucher d'ici (`null` : on peut). */
  verrou: string | null;
  /** Applique le changement ; rend le message d'erreur éventuel. */
  changer: (c: ChangementTable) => string | null;
}

export interface ArriereBoutiqueProps {
  /** Le tiroir ouvert en arrivant. */
  onglet?: Onglet;
  /** Les règles de la table ; `null` quand il n'y a pas de table (avant d'entrer dans un salon). */
  table: ReglesTable | null;
  surFermer: () => void;
}

const ONGLETS: { id: Onglet; nom: string }[] = [
  { id: 'son', nom: 'Le son' },
  { id: 'confort', nom: 'Le confort' },
  { id: 'usages', nom: 'Les usages' },
];

/** Les flèches déplacent le choix dans un groupe (onglets, choix exclusifs). */
function flecher(e: KeyboardEvent<HTMLElement>, n: number, i: number, aller: (k: number) => void): void {
  const pas = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
  if (e.key === 'Home') aller(0);
  else if (e.key === 'End') aller(n - 1);
  else if (pas !== 0) aller((i + pas + n) % n);
  else return;
  e.preventDefault();
}

function Ligne({ titre, detail, id, children }: { titre: string; detail?: ReactNode; id: string; children: ReactNode }) {
  return (
    <div className="ab-ligne">
      <div className="ab-libelle">
        <span id={`${id}-t`}>{titre}</span>
        {detail && <small id={`${id}-d`}>{detail}</small>}
      </div>
      <div className="ab-commande">{children}</div>
    </div>
  );
}

/** Une bascule de laiton : oui ou non. */
function Interrupteur({ titre, detail, actif, surChanger, desactive = false }: { titre: string; detail?: string; actif: boolean; surChanger: (v: boolean) => void; desactive?: boolean }) {
  const id = useId();
  return (
    <Ligne titre={titre} detail={detail} id={id}>
      <button
        type="button"
        role="switch"
        className="ab-bascule"
        aria-checked={actif}
        aria-labelledby={`${id}-t`}
        aria-describedby={detail ? `${id}-d` : undefined}
        disabled={desactive}
        onClick={() => surChanger(!actif)}
      >
        <span className="ab-rail" aria-hidden="true">
          <i />
        </span>
        <span className="ab-etat" aria-hidden="true">
          {actif ? 'Oui' : 'Non'}
        </span>
      </button>
    </Ligne>
  );
}

/** Un choix parmi quelques-uns, comme les crans d'un sélecteur. */
function Choix<T extends string | number | boolean | null>({
  titre,
  detail,
  options,
  valeur,
  surChoisir,
  desactive = false,
}: {
  titre: string;
  detail?: string;
  options: readonly { v: T; nom: string }[];
  valeur: T;
  surChoisir: (v: T) => void;
  desactive?: boolean;
}) {
  const id = useId();
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const i = Math.max(
    0,
    options.findIndex((o) => o.v === valeur),
  );
  const aller = (k: number) => {
    const o = options[k];
    if (!o) return;
    surChoisir(o.v);
    boutons.current[k]?.focus();
  };
  return (
    <Ligne titre={titre} detail={detail} id={id}>
      <div className="ab-crans" role="radiogroup" aria-labelledby={`${id}-t`} aria-describedby={detail ? `${id}-d` : undefined}>
        {options.map((o, k) => (
          <button
            key={String(o.v)}
            ref={(el) => {
              boutons.current[k] = el;
            }}
            type="button"
            role="radio"
            aria-checked={o.v === valeur}
            tabIndex={k === i ? 0 : -1}
            disabled={desactive}
            onClick={() => surChoisir(o.v)}
            onKeyDown={(e) => flecher(e, options.length, k, aller)}
          >
            {o.nom}
          </button>
        ))}
      </div>
    </Ligne>
  );
}

/** Un curseur de 0 à 100 %, par pas de 5. */
function Curseur({ titre, detail, valeur, texte, surChanger, desactive = false }: { titre: string; detail?: string; valeur: number; texte: string; surChanger: (v: number) => void; desactive?: boolean }) {
  const id = useId();
  const pct = Math.round(valeur * 100);
  return (
    <Ligne titre={titre} detail={detail} id={id}>
      <div className="ab-curseur">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={pct}
          disabled={desactive}
          aria-labelledby={`${id}-t`}
          aria-describedby={detail ? `${id}-d` : undefined}
          aria-valuetext={texte}
          style={{ ['--remplissage' as string]: `${pct}%` }}
          onChange={(e) => surChanger(Number(e.currentTarget.value) / 100)}
        />
        <output aria-hidden="true">{texte}</output>
      </div>
    </Ligne>
  );
}

/** Les points d'un rôle : moins, le chiffre, plus. */
function Points({ nom, valeur, surChanger, desactive }: { nom: string; valeur: number; surChanger: (v: number) => void; desactive: boolean }) {
  return (
    <div className="ab-points" role="group" aria-label={`${nom} : ${valeur} point${valeur > 1 ? 's' : ''}`}>
      <span className="ab-points-nom" aria-hidden="true">
        {nom}
      </span>
      <div className="ab-pas">
        <button type="button" aria-label={`${nom} : un point de moins`} disabled={desactive || valeur <= 0} onClick={() => surChanger(valeur - 1)}>
          −
        </button>
        <output aria-live="polite">{valeur}</output>
        <button type="button" aria-label={`${nom} : un point de plus`} disabled={desactive || valeur >= BAREME_MAX} onClick={() => surChanger(valeur + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

function TiroirSon() {
  const [p, regler] = usePreferences();
  const { volume, regler: reglerVolume } = useVolume();
  const [ecoute, setEcoute] = useState<string | null>(null);
  const pctTexte = (v: number) => (v <= 0 ? 'Coupé' : `${Math.round(v * 100)} %`);
  return (
    <>
      <Curseur
        titre="Le volume de la maison"
        detail="Le même que le bouton de son, en haut à droite, et que toute l’arcade."
        valeur={volume}
        texte={pctTexte(volume)}
        surChanger={(v) => {
          eveillerSons();
          reglerVolume(v);
        }}
      />
      <Interrupteur titre="Les bruitages" detail="La porte, le judas, le poinçon, les jetons dans le seau." actif={p.effets} surChanger={(v) => regler({ effets: v })} />
      <Interrupteur titre="L’ambiance du bar" detail="Les conversations et les verres, tout bas, une fois la porte passée." actif={p.ambiance} surChanger={(v) => regler({ ambiance: v })} />
      <Curseur
        titre="Le volume de l’ambiance"
        valeur={p.volumeAmbiance}
        texte={pctTexte(p.volumeAmbiance)}
        desactive={!p.ambiance}
        surChanger={(v) => regler({ volumeAmbiance: v })}
      />
      <div className="ab-ecouter">
        <button
          type="button"
          className="cuivre"
          onClick={() => {
            jouerEssai('sonnette');
            setEcoute(volume <= 0 ? 'Le son est coupé : montez le volume de la maison pour entendre.' : 'Ding : la sonnette du comptoir.');
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* La sonnette de comptoir. */}
            <path d="M4 18h16 M6 18a6 6 0 0 1 12 0 M12 8v4 M10 8h4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Écouter
        </button>
        <p className="ab-note" aria-live="polite">
          {ecoute ?? ''}
        </p>
      </div>
    </>
  );
}

function TiroirConfort() {
  const [p, regler] = usePreferences();
  const vibre = peutVibrer();
  return (
    <>
      {vibre ? (
        <Interrupteur titre="Les vibrations" detail="Le téléphone tressaille quand la porte claque, quand la taupe tombe, quand l’Ardoise trouve." actif={p.vibrations} surChanger={(v) => regler({ vibrations: v })} />
      ) : (
        <div className="ab-ligne ab-muette">
          <div className="ab-libelle">
            <span>Les vibrations</span>
            <small>Cet appareil ne sait pas vibrer.</small>
          </div>
        </div>
      )}
      <Choix
        titre="Les mouvements réduits"
        detail="Moins d’animations : la fumée se fige, les cartes ne volent plus, les mises en scène vont droit au but."
        options={[
          { v: 'auto', nom: 'Comme l’appareil' },
          { v: 'toujours', nom: 'Toujours' },
        ]}
        valeur={p.mouvement}
        surChoisir={(v) => regler({ mouvement: v })}
      />
      <Choix
        titre="La taille du texte"
        options={[
          { v: 'normal', nom: 'Normale' },
          { v: 'grand', nom: 'Grande' },
        ]}
        valeur={p.texte}
        surChoisir={(v) => regler({ texte: v })}
      />
      <Interrupteur titre="Le contraste renforcé" detail="Des textes plus clairs, sans fumée ni grain par-dessus." actif={p.contraste} surChanger={(v) => regler({ contraste: v })} />
    </>
  );
}

function TiroirUsages({ table }: { table: ReglesTable | null }) {
  const [erreur, setErreur] = useState<string | null>(null);
  if (!table) {
    return <p className="ab-verrou">Les usages se règlent au registre, une fois la porte passée.</p>;
  }
  const r = table.reglages;
  const ferme = table.verrou !== null;
  const changer = (c: ChangementTable) => setErreur(table.changer(c));
  const bareme = (cle: keyof Bareme, v: number) => changer({ bareme: { ...r.bareme, [cle]: v } });
  return (
    <>
      {table.verrou && <p className="ab-verrou">{table.verrou}</p>}
      <Choix
        titre="Le minuteur de parole"
        detail="Le temps de chacun au comptoir. La sonnette tinte à la fin."
        options={MINUTEURS.map((m) => ({ v: m, nom: m === null ? 'Sans' : `${m} s` }))}
        valeur={r.minuteurParole}
        desactive={ferme}
        surChoisir={(v) => changer({ minuteurParole: v })}
      />
      <Choix
        titre="Quand le videur raccompagne"
        detail={r.devoilement === 'camp' ? 'On apprend seulement s’il était civil ou intrus. Taupe ou Ardoise : à vous de le deviner.' : 'On retourne sa carte : civil, taupe ou Ardoise.'}
        options={[
          { v: 'role', nom: 'On dit son rôle' },
          { v: 'camp', nom: 'Seulement son camp' },
        ]}
        valeur={r.devoilement}
        desactive={ferme}
        surChoisir={(v) => changer({ devoilement: v })}
      />
      <Choix
        titre="La dernière chance de l’Ardoise"
        detail="Raccompagnée, elle peut encore gagner seule en devinant le mot des civils."
        options={[
          { v: true, nom: 'Oui' },
          { v: false, nom: 'Non' },
        ]}
        valeur={r.derniereChance}
        desactive={ferme}
        surChoisir={(v) => changer({ derniereChance: v })}
      />
      <Choix
        titre="L’Ardoise peut parler la première"
        detail="Sans mot, ouvrir le tour est un sacré bluff."
        options={[
          { v: false, nom: 'Non' },
          { v: true, nom: 'Oui' },
        ]}
        valeur={r.ardoiseEnPremier}
        desactive={ferme}
        surChoisir={(v) => changer({ ardoiseEnPremier: v })}
      />
      <div className="ab-ligne ab-addition">
        <div className="ab-libelle">
          <span>L’addition</span>
          <small>Ce que marque chaque gagnant, à chaque manche.</small>
        </div>
        <div className="ab-commande ab-bareme">
          <Points nom="Civil" valeur={r.bareme.civil} desactive={ferme} surChanger={(v) => bareme('civil', v)} />
          <Points nom="Taupe" valeur={r.bareme.taupe} desactive={ferme} surChanger={(v) => bareme('taupe', v)} />
          <Points nom="Ardoise" valeur={r.bareme.ardoise} desactive={ferme} surChanger={(v) => bareme('ardoise', v)} />
        </div>
      </div>
      {!ferme && !regleDeLaMaison(r) && (
        <button
          type="button"
          className="filet ab-maison"
          onClick={() => {
            const { minuteurParole: _, ...usages } = TABLE_PAR_DEFAUT;
            changer(usages);
          }}
        >
          Revenir aux usages de la maison
        </button>
      )}
      <p className="ab-note" role="alert">
        {erreur ?? ''}
      </p>
    </>
  );
}

export function ArriereBoutique({ onglet: initial = 'son', table, surFermer }: ArriereBoutiqueProps) {
  const [onglet, setOnglet] = useState<Onglet>(initial);
  const base = useId();
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const i = ONGLETS.findIndex((o) => o.id === onglet);
  const aller = (k: number) => {
    const o = ONGLETS[k];
    if (!o) return;
    setOnglet(o.id);
    onglets.current[k]?.focus();
  };
  return (
    <Dialogue
      titre="L’arrière-boutique"
      className="arriere-boutique"
      surFermer={surFermer}
      entete={
        <header className="ab-entete">
          <h2>L’arrière-boutique</h2>
          <p>Derrière le rideau, les manettes de la maison.</p>
        </header>
      }
    >
      <div className="ab-tiroirs" role="tablist" aria-label="Les tiroirs de l’arrière-boutique">
        {ONGLETS.map((o, k) => (
          <button
            key={o.id}
            ref={(el) => {
              onglets.current[k] = el;
            }}
            id={`${base}-${o.id}`}
            type="button"
            role="tab"
            aria-selected={o.id === onglet}
            aria-controls={`${base}-${o.id}-p`}
            tabIndex={k === i ? 0 : -1}
            data-focus-initial={k === i ? '' : undefined}
            onClick={() => setOnglet(o.id)}
            onKeyDown={(e) => flecher(e, ONGLETS.length, k, aller)}
          >
            {o.nom}
          </button>
        ))}
      </div>
      <div className="ab-contenu" role="tabpanel" id={`${base}-${onglet}-p`} aria-labelledby={`${base}-${onglet}`} tabIndex={0}>
        {onglet === 'son' && <TiroirSon />}
        {onglet === 'confort' && <TiroirConfort />}
        {onglet === 'usages' && <TiroirUsages table={table} />}
      </div>
      <div className="ab-pied">
        <button type="button" className="laiton" onClick={surFermer}>
          Refermer
        </button>
      </div>
      <button type="button" className="fermer-x" aria-label="Refermer l’arrière-boutique" onClick={surFermer}>
        ×
      </button>
    </Dialogue>
  );
}

/** Le bouton de l'arrière-boutique, dans le coin de la salle pendant la partie. */
export function BoutonArriereBoutique({ surOuvrir }: { surOuvrir: () => void }) {
  return (
    <button type="button" className="bouton-arriere-boutique" onClick={surOuvrir} aria-haspopup="dialog" aria-label="L’arrière-boutique : son, confort et usages" title="L’arrière-boutique">
      <Cle />
    </button>
  );
}

/** La clé de l'arrière-boutique : un panneton, un anneau à redans. */
export function Cle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="cle">
      <circle cx="7.5" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.5" cy="12" r="1.4" fill="currentColor" />
      <path d="M11.5 12H21 M17 12v3 M20 12v2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
