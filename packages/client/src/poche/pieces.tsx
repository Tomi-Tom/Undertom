/**
 * Les pièces du téléphone : la barre du haut, la fenêtre tirée du bas, et la
 * plaque d'un membre, seule ou en tablée (de 3 à 20, sans couper un nom).
 */

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

import { Dialogue } from '../composants/Dialogue.js';
import { DessinInsigne, allure } from '../composants/Insignes.js';
import { useScene } from '../lib/scene.js';

/** La barre du haut : ce qui se consulte. L'action, elle, reste sous le pouce. */
export function Barre({ titre, surMenu, children }: { titre: ReactNode; surMenu: () => void; children?: ReactNode }) {
  return (
    <header className="po-barre">
      <button type="button" className="po-barre-bouton" onClick={surMenu} aria-haspopup="dialog" aria-label="Le bar : règles, son, registre">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16 M4 12h16 M4 17h10" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <p className="po-barre-titre">{titre}</p>
      <div className="po-barre-droite">{children}</div>
    </header>
  );
}

export function BoutonCarnetPoche({ surOuvrir }: { surOuvrir: () => void }) {
  return (
    <button type="button" className="po-barre-bouton po-barre-carnet" onClick={surOuvrir} aria-haspopup="dialog" aria-label="Le carnet du barman">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12v18H6z M9 3v18 M12 8h4 M12 12h4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span>Carnet</span>
    </button>
  );
}

export interface FeuilleProps {
  titre: string;
  dit?: ReactNode;
  className?: string;
  surFermer: () => void;
  /** Ce qui reste sous le pouce pendant que le reste défile. */
  pied?: ReactNode;
  children: ReactNode;
}

/** Une fenêtre tirée du bas : « Fermer », un glissé vers le bas, le fond ou le bouton retour la referment. */
export function Feuille({ titre, dit, className = '', surFermer, pied, children }: FeuilleProps) {
  const depart = useRef<number | null>(null);
  const boite = (e: PointerEvent<HTMLElement>) => e.currentTarget.closest<HTMLElement>('[role="dialog"]');
  const lacher = (e: PointerEvent<HTMLElement>) => {
    const el = boite(e);
    if (depart.current === null || !el) return;
    const course = e.clientY - depart.current;
    depart.current = null;
    el.style.translate = '';
    if (course > 70 && e.type === 'pointerup') surFermer();
  };
  return (
    <Dialogue
      titre={titre}
      className={`po-feuille ${className}`.trim()}
      surFermer={surFermer}
      entete={
        <header
          className="po-feuille-tete"
          onPointerDown={(e) => {
            if ((e.target as Element).closest('button')) return;
            depart.current = e.clientY;
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // Capture refusée : le bouton « Fermer » reste là.
            }
          }}
          onPointerMove={(e) => {
            const el = boite(e);
            if (depart.current !== null && el) el.style.translate = `0 ${Math.max(0, e.clientY - depart.current)}px`;
          }}
          onPointerUp={lacher}
          onPointerCancel={lacher}
        >
          <h2>{titre}</h2>
          <button type="button" className="po-fermer" onClick={surFermer}>
            Fermer
          </button>
          {dit && <p>{dit}</p>}
        </header>
      }
    >
      <div className="po-feuille-corps">{children}</div>
      {pied && <div className="po-feuille-pied">{pied}</div>}
    </Dialogue>
  );
}

export interface MembreProps {
  place: number;
  nom: string;
  /** Ce qu'on dit sous le nom : « entré », « a voté », des points. */
  note?: ReactNode;
  className?: string;
  libelle?: string;
  presse?: boolean;
  desactive?: boolean;
  surClic?: (() => void) | undefined;
}

/** La plaque d'un membre : son insigne, sa couleur, son nom entier. */
export function Membre({ place, nom, note, className = '', libelle, presse, desactive = false, surClic }: MembreProps) {
  const a = allure(place);
  const classe = `po-membre ${className}`.trim();
  const style = { '--c': a.couleur } as CSSProperties;
  const contenu = (
    <>
      <span className="po-medaille" aria-hidden="true">
        <DessinInsigne insigne={a.insigne} />
      </span>
      <span className="po-membre-nom">{nom}</span>
      {note !== undefined && note !== null && <span className="po-membre-note">{note}</span>}
    </>
  );
  if (!surClic)
    return (
      <li className={classe} style={style}>
        {contenu}
      </li>
    );
  return (
    <li>
      <button type="button" className={classe} style={style} onClick={surClic} aria-label={libelle} aria-pressed={presse} disabled={desactive}>
        {contenu}
      </button>
    </li>
  );
}

/** De quoi écrire un nom en grand sans jamais couper un mot : la longueur du plus long. */
export function lettresDuNom(nom: string): CSSProperties {
  return { '--lettres': Math.max(4, ...nom.split(/[\s-]+/).map((mot, i, tous) => mot.length + (i < tous.length - 1 ? 1 : 0))) } as CSSProperties;
}

/** La tablée : plus on est nombreux, plus les plaques se serrent — jamais au point de couper un nom. */
export function Tablee({ n, libelle, className = '', enListe = false, children }: { n: number; libelle: string; className?: string; /** Toujours en plaques basses, même à trois. */ enListe?: boolean; children: ReactNode }) {
  const { couche } = useScene();
  const colonnes = couche ? (n <= 4 && !enListe ? n : n <= 12 ? 3 : 5) : n <= 12 ? 2 : 3;
  return (
    <ul
      className={`po-tablee ${className}`.trim()}
      data-serre={n > 12 || undefined}
      data-large={(n <= 6 && !enListe) || undefined}
      style={{ '--colonnes': colonnes } as CSSProperties}
      aria-label={libelle}
    >
      {children}
    </ul>
  );
}

/** Le pied de l'écran : l'action principale, là où tombe le pouce. */
export function Pied({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <footer className={`po-pied ${className}`.trim()}>{children}</footer>;
}
