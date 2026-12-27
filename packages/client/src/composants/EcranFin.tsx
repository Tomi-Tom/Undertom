/**
 * L'écran de fin de la collection, recopié de `@tombp/arcade` (`EcranFin`,
 * 0.1.3) à une chose près : il ne joue pas le « verdict » de l'arcade, une
 * petite mélodie fabriquée par oscillateurs. Undertom ne fait entendre que de
 * vrais enregistrements, et sa fin de manche a déjà les siens (piano et
 * applaudissements, ou le jazz des intrus).
 *
 * Même gabarit, mêmes classes `arcade-fin-*`, même ordre des trois boutons :
 * `REJOUER · L'ARCADE · PARTAGER`, puis les actions du jeu.
 */

import { LienArcade, fiche } from '@tombp/arcade';
import { useState, type ReactNode } from 'react';

export interface ActionFin {
  libelle: string;
  surClic: () => void;
}

export interface EcranFinProps {
  id: string;
  /** Un mot, en capitales : GAGNÉ, PERDU, SERVICE TERMINÉ. */
  verdict: string;
  /** Le chiffre qui résume la partie. Déjà mis en forme par le jeu. */
  chiffre: string;
  /** Trois lignes de détail. */
  lignes: readonly string[];
  /** Gardé pour la compatibilité avec le gabarit de l'arcade ; ici, aucun son n'en dépend. */
  couleur?: 'gagne' | 'perdu' | 'neutre';
  /** Absent = le jeu ne sait pas rejouer sur place, et le bouton disparaît. */
  surRejouer?: (() => void) | undefined;
  /** Les actions propres au jeu, après les trois. */
  actions?: readonly ActionFin[];
  /** Le contenu libre du jeu, sous les trois lignes et avant les actions. */
  children?: ReactNode;
  className?: string;
}

/** Partager le résultat : la feuille du téléphone, sinon le presse-papiers. */
export function usePartageFin(id: string, verdict: string, chiffre: string) {
  const f = fiche(id);
  const [partage, setPartage] = useState<'prêt' | 'copié'>('prêt');

  const partager = () => {
    const texte = `${f.title} — ${verdict} · ${chiffre}\n${f.url ?? 'https://arcade.tombp.fr'}`;
    const partageNatif = (navigator as Navigator & { share?: (d: ShareData) => Promise<void> }).share;
    if (partageNatif) {
      void partageNatif.call(navigator, { title: f.title, text: texte }).catch(() => {});
      return;
    }
    void navigator.clipboard?.writeText(texte).then(() => {
      setPartage('copié');
      window.setTimeout(() => setPartage('prêt'), 2000);
    });
  };

  return { partage, partager };
}

export function EcranFin({ id, verdict, chiffre, lignes, surRejouer, actions = [], children, className = '' }: EcranFinProps) {
  const f = fiche(id);
  const { partage, partager } = usePartageFin(id, verdict, chiffre);

  return (
    <section className={`arcade-fin ${className}`.trim()}>
      <div role="status" className="arcade-sr arcade-fin-annonce">
        {verdict} · {chiffre}
      </div>

      <h1 className="arcade-fin-verdict">{verdict}</h1>
      <p className="arcade-fin-chiffre">{chiffre}</p>

      <ul className="arcade-fin-lignes">
        {lignes.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>

      {children && <div className="arcade-fin-libre">{children}</div>}

      <nav className="arcade-fin-actions" aria-label="Fin de partie">
        {surRejouer && (
          <button type="button" className="arcade-fin-action est-premiere" onClick={surRejouer}>
            REJOUER
          </button>
        )}
        <LienArcade id={f.id} className="arcade-fin-action" />
        <button type="button" className="arcade-fin-action" onClick={partager}>
          {partage === 'copié' ? 'COPIÉ' : 'PARTAGER'}
        </button>
        {actions.map((a) => (
          <button key={a.libelle} type="button" className="arcade-fin-action" onClick={a.surClic}>
            {a.libelle}
          </button>
        ))}
      </nav>

      <footer className="arcade-fin-pied">
        <span>{f.id}</span>
        <span>
          fait par{' '}
          <a href="https://www.tombp.fr" target="_blank" rel="noopener noreferrer">
            Tomi-Tom
          </a>
        </span>
      </footer>
    </section>
  );
}
