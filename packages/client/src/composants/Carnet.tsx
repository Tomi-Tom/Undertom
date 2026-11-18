/**
 * Le carnet du barman : ce que chacun a dit au comptoir, tour par tour.
 * Consultable à tout moment de la manche. Il ne lit que `carnet()` du
 * moteur, qui ne contient jamais un mot de passe : seulement les mots dits
 * à voix haute et notés. Les raccompagnés sont barrés, leur rôle écrit.
 */

import { useLayoutEffect, useRef } from 'react';

import { carnet, type Partie } from '@undertom/engine';

import { Dialogue } from './Dialogue.js';
import { Jeton, ROLES } from './Insignes.js';

export function BoutonCarnet({ surOuvrir }: { surOuvrir: () => void }) {
  return (
    <button type="button" className="bouton-carnet" onClick={surOuvrir} aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12v18H6z M9 3v18 M12 8h4 M12 12h4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span>Le carnet</span>
    </button>
  );
}

export function Carnet({ partie, surFermer }: { partie: Partie; surFermer: () => void }) {
  const c = carnet(partie);
  const serre = c.lignes.length > 12;
  const tours = Array.from({ length: c.tours }, (_, k) => k + 1);
  // Un trait plus marqué au premier tour après chaque vote.
  const sorties = new Set(c.lignes.map((l) => l.sortiAuTour).filter((t): t is number => t !== null));
  const defile = useRef<HTMLDivElement>(null);
  // On ouvre sur les derniers tours : c'est eux qu'on veut relire.
  // Les colonnes se partagent la largeur pour tomber juste, et l'on ouvre sur
  // les derniers tours : ce sont eux qu'on veut relire.
  useLayoutEffect(() => {
    const el = defile.current;
    if (!el) return;
    const nom = el.querySelector<HTMLElement>('thead th')?.getBoundingClientRect().width ?? 0;
    const k = el.getBoundingClientRect().width / (el.offsetWidth || 1);
    const place = el.clientWidth - nom / (k || 1);
    const mini = parseFloat(getComputedStyle(el).getPropertyValue('--col-min')) || 160;
    const visibles = Math.max(1, Math.min(c.tours, Math.floor(place / mini)));
    el.style.setProperty('--col', `${(place / visibles).toFixed(2)}px`);
    el.scrollLeft = el.scrollWidth;
  }, [c.tours]);
  return (
    <Dialogue
      titre="Le carnet du barman"
      entete={
        <header>
          <h2>Le carnet du barman</h2>
          <p>
            {c.tours === 0
              ? 'Rien encore : personne n’a parlé.'
              : 'Ce que chacun a dit au comptoir, tour par tour. Jamais un mot de passe.'}
          </p>
        </header>
      }
      className={`carnet${serre ? ' serre' : ''}`}
      surFermer={surFermer}
    >
      <div className="defile-carnet" ref={defile} tabIndex={0} aria-label="Les mots de chacun, tour par tour">
        <table>
          <thead>
            <tr>
              <th scope="col" className="col-qui">
                Membre
              </th>
              {tours.map((t) => (
                <th key={t} scope="col" className={`${t === c.tours ? 'courant' : ''}${sorties.has(t - 1) ? ' apres-vote' : ''}`}>
                  Tour {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.lignes.map((l) => (
              <tr key={l.id} className={l.elimine ? 'sorti' : ''}>
                <th scope="row" className="col-qui">
                  <span className="qui">
                    <Jeton place={l.place} />
                    <span className="nr">
                      <span className="n">{l.nom}</span>
                      {l.role && (
                        <span className={`role r-${l.role}`}>
                          {ROLES[l.role].nom}
                          {l.elimine && <span className="sr">, raccompagné au tour {l.sortiAuTour}</span>}
                        </span>
                      )}
                    </span>
                  </span>
                </th>
                {tours.map((t) => {
                  const x = l.mots.find((y) => y.tour === t);
                  return (
                    <td key={t} className={`${x?.mot ? '' : 'vide'}${sorties.has(t - 1) ? ' apres-vote' : ''}`}>
                      {x ? (x.mot ?? <span aria-label="rien noté">—</span>) : ''}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className="laiton fermer" onClick={surFermer} data-focus-initial>
        Refermer le carnet
      </button>
      <button type="button" className="fermer-x" aria-label="Fermer le carnet" onClick={surFermer}>
        ×
      </button>
    </Dialogue>
  );
}
