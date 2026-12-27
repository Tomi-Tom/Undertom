/**
 * La fin de manche, sur la carte de la maison : qui l'emporte, les deux mots
 * enfin dits, puis l'addition. La manche suivante reste sous le pouce.
 */

import { LienArcade } from '@tombp/arcade';
import { useEffect, useRef } from 'react';

import { revelation } from '@undertom/engine';

import { usePartageFin } from '../composants/EcranFin.js';
import { Jeton, ROLES } from '../composants/Insignes.js';
import { TITRES, phraseIssue, useTotaux, type FinProps } from '../ecrans/Fin.js';
import { ARCADE_ID } from '../lib/identite.js';
import { useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';
import { Pied } from './pieces.js';

export function FinPoche({ partie, instant, surMancheSuivante, surRegistre, actions, attente = null }: FinProps) {
  const { reduit } = useScene();
  const r = revelation(partie);
  const m = partie.manche;
  const liste = useRef<HTMLUListElement>(null);
  const { partage, partager } = usePartageFin(ARCADE_ID, TITRES[r.camp], `Manche ${m?.numero ?? 1}`);
  useEffect(() => {
    if (instant) return;
    const id = window.setTimeout(() => jouer(r.camp === 'civils' ? 'victoireCivils' : 'victoireInfiltres'), 450);
    return () => window.clearTimeout(id);
  }, [instant]);
  useTotaux(liste, instant || reduit);
  if (!m) return null;

  const taupes = r.joueurs.filter((j) => j.role === 'taupe').length;
  const classement = r.joueurs.map((j, i) => ({ j, i })).sort((a, c) => c.j.pointsTotal - a.j.pointsTotal || a.i - c.i);
  const suites = actions ?? [{ libelle: 'Changer les membres', surClic: surRegistre }];
  return (
    <section className={`po-vue po-fin camp-${r.camp}${instant ? ' fige' : ''}`} aria-label="Fin de manche">
      <div className="po-carte-maison">
        <h2 role="status">{TITRES[r.camp]}</h2>
        <p className="po-issue">{phraseIssue(partie)}</p>
        <dl className="po-mots">
          <div>
            <dt>Le mot des civils</dt>
            <dd>{r.motCivils}</dd>
          </div>
          <div className="t">
            <dt>{taupes > 1 ? 'Le mot des taupes' : 'Le mot de la taupe'}</dt>
            <dd>{r.motTaupes}</dd>
          </div>
        </dl>
        <ul className="po-addition" ref={liste} aria-label="L’addition">
          {classement.map(({ j, i }) => (
            <li key={j.id} className={j.gagnant ? 'gagnant' : ''}>
              <Jeton place={i} />
              <span className="n">
                {j.nom}
                <small className={j.role}>{ROLES[j.role].nom}</small>
              </span>
              <span className="gain">{j.pointsManche ? `+${j.pointsManche}` : '0'}</span>
              <span className="total" data-de={j.pointsTotal - j.pointsManche} data-a={j.pointsTotal} aria-label={`${j.pointsTotal} points en tout`}>
                {j.pointsTotal}
              </span>
            </li>
          ))}
        </ul>
        <div className="po-suites">
          {suites.map((s) => (
            <button key={s.libelle} type="button" className="po-encre" onClick={s.surClic}>
              {s.libelle}
            </button>
          ))}
          <button type="button" className="po-encre" onClick={partager}>
            {partage === 'copié' ? 'Copié' : 'Partager'}
          </button>
          <LienArcade id={ARCADE_ID} className="po-encre" />
        </div>
      </div>
      <Pied>
        {surMancheSuivante ? (
          <button type="button" className="laiton po-principal" onClick={surMancheSuivante}>
            Manche suivante
          </button>
        ) : (
          attente && <p className="po-attente">{attente}</p>
        )}
      </Pied>
    </section>
  );
}
