/**
 * Le grand moment : le videur raccompagne.
 *
 *  1. la silhouette du videur entre, la porte « LA RUE » s'entrouvre sur la nuit ;
 *  2. la porte claque, la salle tremble ;
 *  3. la carte de membre se retourne : le rôle ;
 *  4. **la carte est révoquée au poinçon de laiton** : coin coupé net, puis
 *     les perforations courent et forment le verdict ;
 *  5. le verdict. La taupe démasquée a seule le gros jus : la suspension
 *     flashe, le soleil art déco tourne, la poussière de laiton tombe, les
 *     cuivres sonnent. Un civil : deux notes tristes. L'Ardoise : un souffle,
 *     et sa seconde chance.
 *
 * Un seul éclat par écran : le poinçon, et pour la taupe le soleil.
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { campVainqueur, derniereElimination, roleAnnonce, type Partie, type RoleAnnonce } from '@undertom/engine';

import { Marqueterie, RayonsSoleil, Videur, hasardGraine } from '../composants/Decor.js';
import { Carte, ROLES } from '../composants/Insignes.js';
import { Revocation } from '../composants/Revocation.js';
import { attendre, rythme, useScene } from '../lib/scene.js';
import { jouer } from '../lib/sons.js';

type Etape = 'debut' | 'videur' | 'claque' | 'retourne' | 'coin' | 'perfore' | 'verdict';
const ORDRE: Etape[] = ['debut', 'videur', 'claque', 'retourne', 'coin', 'perfore', 'verdict'];

export interface EliminationProps {
  partie: Partie;
  /** Reprise après rechargement : tout est montré d'un coup, sans bruit. */
  instant: boolean;
  surContinuer: () => void;
  /** Le verdict est affiché (le carnet peut alors montrer le rôle sans rien gâcher). */
  surVerdict?: () => void;
  /** En ligne : la fin de manche, dite par le salon (les rôles des autres ne sont pas connus ici). */
  fin?: boolean;
  /** En ligne : ce n'est pas à ce téléphone de reprendre la main ; on l'écrit à la place du bouton. */
  attente?: string | null;
}

const TEXTES: Record<RoleAnnonce, { titre: string; dit: (nom: string) => string }> = {
  taupe: { titre: 'C’était la taupe !', dit: (n) => `${n} avait un mot presque bon, et ne le savait peut-être même pas.` },
  civil: { titre: 'Civil…', dit: (n) => `${n} avait le bon mot de passe. Le videur s’excuse. Trop tard.` },
  ardoise: { titre: 'L’Ardoise !', dit: (n) => `${n} n’avait aucun mot. Il lui reste une chance : deviner celui des civils.` },
  // À l'aveugle (variante de la maison) : on sait qu'il n'avait rien à faire ici, pas pourquoi.
  infiltre: { titre: 'Un intrus !', dit: (n) => `${n} n’avait rien à faire ici. Taupe ou Ardoise ? La maison garde ça pour elle.` },
};

/** Sans dernière chance, l'Ardoise sort comme tout le monde. */
const ARDOISE_SANS_CHANCE = (n: string) => `${n} n’avait aucun mot. Ce soir, la maison ne laisse pas de seconde chance.`;

export function Elimination({ partie, instant, surContinuer, surVerdict, fin: finImposee, attente = null }: EliminationProps) {
  const { mode, palier, reduit, W, H, poche, couche } = useScene();
  const portrait = mode === 'por';
  const elim = derniereElimination(partie);
  const [etape, setEtape] = useState<Etape>(instant ? 'verdict' : 'debut');
  const [secousse, setSecousse] = useState(0);
  const toile = useRef<HTMLCanvasElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const carte = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  // Ce que la table apprend : le rôle, ou seulement « intrus » à l'aveugle.
  const role: RoleAnnonce = elim ? (roleAnnonce(partie, elim.joueur) ?? elim.role) : 'civil';
  /** La taupe démasquée — ou l'intrus, à l'aveugle — a seule le gros jus. */
  const eclatant = role === 'taupe' || role === 'infiltre';
  const chance = partie.reglages.derniereChance;
  useEffect(() => {
    if (etape === 'verdict') surVerdict?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etape]);
  const course = reduit || palier === 'eco' ? 0 : eclatant ? 900 : 520;

  useEffect(() => {
    if (instant) return;
    let vivant = true;
    const vers = (e: Etape) => vivant && setEtape(e);
    void (async () => {
      await attendre(350);
      if (!vivant) return;
      vers('videur');
      jouer('grincement');
      await attendre(1100);
      if (!vivant) return;
      vers('claque');
      await attendre(150);
      if (!vivant) return;
      jouer('porteClaque');
      setSecousse((s) => s + 1);
      await attendre(260);
      if (!vivant) return;
      vers('retourne');
      jouer('retournement');
      await attendre(900);
      if (!vivant) return;
      // Le poinçon : le coin d'abord, net.
      vers('coin');
      jouer('poincon');
      await attendre(380);
      if (!vivant) return;
      vers('perfore');
      // Les trous courent : quelques claquements de pince le long des lettres.
      const coups = course === 0 ? 1 : eclatant ? 6 : 4;
      for (let k = 0; k < coups; k++) {
        jouer('poincon');
        await attendre(course === 0 ? 60 : course / coups);
        if (!vivant) return;
      }
      await attendre(200);
      if (!vivant) return;
      vers('verdict');
      if (eclatant) {
        jouer('cuivresTaupe');
        eclat();
      } else if (role === 'civil') jouer('notesCivil');
      else jouer('souffleArdoise');
    })();
    return () => {
      vivant = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (etape === 'verdict') bouton.current?.focus({ preventScroll: true });
  }, [etape]);

  /** Flash de la suspension et poussière de laiton : réservés à la taupe démasquée. */
  function eclat() {
    if (reduit || rythme.instantane) return;
    flash.current?.animate?.([{ opacity: 0.55 }, { opacity: 0 }], { duration: 700, easing: 'ease-out' });
    const n = palier === 'eco' ? 0 : palier === 'equi' ? 40 : 120;
    const cv = toile.current;
    const cr = carte.current;
    if (!n || !cv || !cr) return;
    const k = 0.5;
    cv.width = W * k;
    cv.height = H * k;
    const x = cv.getContext('2d');
    if (!x) return;
    const r = hasardGraine(7 + (partie.manche?.numero ?? 0));
    const ox = (cr.offsetLeft + cr.offsetWidth / 2) * k;
    const oy = (cr.offsetTop + cr.offsetWidth * 0.55) * k;
    const P = Array.from({ length: n }, () => {
      const a = r() * Math.PI * 2;
      const v = (2 + r() * 7) * (portrait ? 0.4 : 1);
      return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, s: 1 + r() * 2.5, rot: r() * 6, vr: (r() - 0.5) * 0.4, c: r() < 0.5 ? '#f0d590' : '#c9a24a' };
    });
    const t0 = performance.now();
    const pas = (t: number) => {
      if (!toile.current) return;
      const e = (t - t0) / 2200;
      x.clearRect(0, 0, cv.width, cv.height);
      if (e >= 1) return;
      for (const p of P) {
        p.vy += 0.12;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        x.save();
        x.globalAlpha = 1 - e;
        x.translate(p.x, p.y);
        x.rotate(p.rot);
        x.fillStyle = p.c;
        x.fillRect(-p.s, -p.s * 0.4, p.s * 2, p.s * 0.8);
        x.restore();
      }
      requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  }

  // Au téléphone, la carte prend la place qu'il y a : la moitié de la hauteur, le verdict dessous (à côté, couché).
  const wCarte = !portrait ? 380 : poche ? Math.round(couche ? Math.min(210, (H - 116) / 1.4) : Math.min(240, W * 0.62, (H * 0.44) / 1.4)) : 220;

  const m = partie.manche;
  if (!elim || !m) return null;
  const nom = partie.joueurs.find((j) => j.id === elim.joueur)?.nom ?? '';
  const place = partie.joueurs.findIndex((j) => j.id === elim.joueur);
  const atteinte = (e: Etape) => ORDRE.indexOf(etape) >= ORDRE.indexOf(e);
  const fin = finImposee ?? campVainqueur(m) !== null;
  const etapeRevocation = atteinte('perfore') ? 'perfore' : atteinte('coin') ? 'coin' : 'rien';

  return (
    <section
      className={`vue v-elim${secousse ? ` secousse s${secousse % 2}` : ''}${atteinte('verdict') ? ` verdict-${role}` : ''}`}
      aria-label="Le videur raccompagne"
      data-etape={etape}
      style={{ '--wc': `${wCarte}px` } as CSSProperties}
    >
      <div className="salle-elim" />
      <div className={`rayons-elim${atteinte('verdict') && eclatant ? ' on' : ''}`}>
        <RayonsSoleil />
      </div>
      <div className={`porte-sortie${etape === 'videur' ? ' entrouverte' : atteinte('claque') ? ' claque' : ''}`}>
        <div className="dehors-nuit" />
        <div className="battant">
          <Marqueterie w={100} h={190} />
          <div className="plaque-sortie">LA RUE</div>
        </div>
      </div>
      <div className={`videur${etape === 'videur' ? ' entre' : etape === 'claque' ? ' sort' : ''}`}>
        <Videur />
      </div>
      <div className={`legende-elim${etape === 'debut' || etape === 'videur' ? ' on' : ''}`}>
        Le videur raccompagne {nom} jusqu’à la porte…
      </div>
      <div className="v-carte" ref={carte}>
        <Carte
          place={place}
          nom={nom}
          w={wCarte}
          role={atteinte('retourne') ? role : undefined}
          retournee={atteinte('retourne')}
          className={atteinte('coin') ? 'coupee' : ''}
          surLeDos={atteinte('retourne') ? <Revocation role={role} etape={etapeRevocation} course={course} /> : null}
          libelle={atteinte('retourne') ? `${nom} : ${ROLES[role].nom}` : nom}
        />
      </div>
      <canvas className="paillettes" ref={toile} aria-hidden="true" />
      <div className="flash-elim" ref={flash} />
      <div className={`verdict ${role}${atteinte('verdict') ? ' on' : ''}`} aria-hidden={!atteinte('verdict')}>
        {atteinte('verdict') && (
          <>
            <h2 role="status">{TEXTES[role].titre}</h2>
            <p>{role === 'ardoise' && !chance ? ARDOISE_SANS_CHANCE(nom) : TEXTES[role].dit(nom)}</p>
            <div className="actions">
              {attente ? (
                <p className="attente-patron">{attente}</p>
              ) : (
                <button ref={bouton} type="button" className="laiton grand" onClick={surContinuer}>
                  {role === 'ardoise' && chance
                    ? 'Tenter le culot'
                    : role === 'infiltre'
                      ? 'La suite'
                      : fin
                        ? 'Voir la fin de manche'
                        : 'Reprendre le tour'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
