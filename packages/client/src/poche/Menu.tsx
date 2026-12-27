/** Le menu du bar, pendant la manche : tout ce qui se consulte, et la sortie, qui demande confirmation. */

import { LienArcade } from '@tombp/arcade';
import { useState, type ReactNode } from 'react';

import { ARCADE_ID } from '../lib/identite.js';
import { Feuille } from './pieces.js';

export interface EntreeMenu {
  libelle: string;
  dit?: string;
  surClic: () => void;
  /** Ce qu'on demande avant de le faire. */
  confirmer?: { question: string; oui: string };
}

export function MenuPoche({ titre, tete, entrees, surFermer }: { titre: string; tete?: ReactNode; entrees: readonly EntreeMenu[]; surFermer: () => void }) {
  const [demande, setDemande] = useState<EntreeMenu | null>(null);
  if (demande?.confirmer) {
    return (
      <Feuille titre={demande.libelle} surFermer={surFermer}>
        <p className="po-question">{demande.confirmer.question}</p>
        <button type="button" className="cuivre po-large" onClick={() => setDemande(null)}>
          Non, on reste
        </button>
        <button type="button" className="filet po-large" onClick={demande.surClic}>
          {demande.confirmer.oui}
        </button>
      </Feuille>
    );
  }
  return (
    <Feuille titre={titre} surFermer={surFermer}>
      {tete}
      <ul className="po-menu">
        {entrees.map((e) => (
          <li key={e.libelle}>
            <button type="button" onClick={() => (e.confirmer ? setDemande(e) : e.surClic())}>
              <b>{e.libelle}</b>
              {e.dit && <span>{e.dit}</span>}
            </button>
          </li>
        ))}
      </ul>
      <LienArcade id={ARCADE_ID} />
    </Feuille>
  );
}
