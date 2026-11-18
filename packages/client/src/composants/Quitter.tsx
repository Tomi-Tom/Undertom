/**
 * « Le registre », dans le coin : abandonner la manche pour revenir aux
 * réglages, après confirmation (personne ne marque).
 */

import { useState } from 'react';

import { Dialogue } from './Dialogue.js';

export function QuitterManche({ surRegistre, rester }: { surRegistre: () => void; rester: string }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <>
      <div className="coin">
        <button type="button" className="filet petit" onClick={() => setOuvert(true)}>
          Le registre
        </button>
      </div>
      {ouvert && (
        <Dialogue titre="Quitter la manche" className="confirmation" surFermer={() => setOuvert(false)}>
          <p>Retourner au registre ? La manche s’arrête là et personne ne marque.</p>
          <div className="actions">
            <button type="button" className="laiton" onClick={surRegistre}>
              Retourner au registre
            </button>
            <button type="button" className="filet" onClick={() => setOuvert(false)} data-focus-initial>
              {rester}
            </button>
          </div>
        </Dialogue>
      )}
    </>
  );
}
