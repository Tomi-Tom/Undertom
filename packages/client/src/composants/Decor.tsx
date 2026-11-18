/**
 * Le décor procédural du bar : tout est dessiné, rien n'est une image.
 * Filets de laiton incrustés dans la laque, imposte rayonnante, arrière-bar
 * à redans, soleil de la révélation, seau à glace du vote secret, videur.
 */

import { memo, useEffect, useMemo, useRef, type HTMLAttributes, type ReactNode, type Ref } from 'react';

import { useScene } from '../lib/scene.js';

/** Un hasard à graine pour que le décor soit le même à chaque visite. */
export function hasardGraine(graine: number): () => number {
  let s = graine | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const RayonsImposte = memo(function RayonsImposte() {
  const lignes = [];
  for (let k = 0; k <= 16; k++) {
    const a = Math.PI * (k / 16);
    const x = 50 - Math.cos(a) * 70;
    const y = 40 - Math.sin(a) * 60;
    lignes.push(<line key={k} x1="50" y1="40" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="#5b4216" strokeWidth=".55" />);
  }
  return (
    <svg className="rayons" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      {lignes}
      <path d="M44 40 A6 5 0 0 1 56 40 Z" fill="#3b2b10" stroke="#c9a24a" strokeWidth="1" />
    </svg>
  );
});

/** Filets de laiton incrustés : cadre double et fontaine à redans. */
export const Marqueterie = memo(function Marqueterie({ w, h, className = 'marqueterie' }: { w: number; h: number; className?: string }) {
  const cx = w / 2;
  const by = h - 12;
  const redans = [];
  for (let k = 1; k <= 5; k++) {
    const rw = 7 * k;
    const rh = 11 * k;
    redans.push(
      <path
        key={k}
        d={`M${cx - rw} ${by} V${by - rh + 4} H${cx - rw + 3} V${by - rh} H${cx + rw - 3} V${by - rh + 4} H${cx + rw} V${by}`}
      />,
    );
  }
  const jets = [];
  for (let k = 0; k <= 8; k++) {
    const a = Math.PI * (0.15 + (0.7 * k) / 8);
    jets.push(
      <line key={k} x1={cx} y1={by} x2={(cx - Math.cos(a) * 34).toFixed(1)} y2={(by - Math.sin(a) * 66).toFixed(1)} opacity=".5" />,
    );
  }
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#b48a3a" strokeWidth="1" opacity=".55">
        <path d={`M8 6 H${w - 8} V${h - 6} H8 Z`} />
        <path d={`M14 12 H${w - 14} V${h - 12} H14 Z`} opacity=".6" />
        {redans}
        {jets}
      </g>
    </svg>
  );
});

/** L'arrière-bar : pilastres cannelés, miroir à redans gravé d'un soleil, étagère de bouteilles. */
export const ArriereBar = memo(function ArriereBar({ W, H, graine }: { W: number; H: number; graine: number }) {
  const contenu = useMemo(() => {
    const r = hasardGraine(graine);
    const por = W < 800;
    const els: ReactNode[] = [];
    const pil = por ? 78 : 230;
    for (let x = pil / 2, i = 0; x < W; x += pil, i++) {
      els.push(<rect key={`p${i}`} x={x - 18} y={0} width={36} height={H} fill="#1a1511" />);
      for (let k = -2; k <= 2; k++) {
        els.push(<line key={`c${i}${k}`} x1={x + k * 6} y1={0} x2={x + k * 6} y2={H} stroke="rgba(201,162,74,.18)" strokeWidth="1.2" />);
      }
    }
    const mw = por ? 300 : 980;
    const mh = por ? 420 : 620;
    const mx = (W - mw) / 2;
    const my = por ? 70 : 40;
    const st = por ? 16 : 40;
    const pm = `M${mx} ${my + mh} V${my + st * 3} H${mx + st} V${my + st * 2} H${mx + st * 2} V${my + st} H${mx + st * 3} V${my} H${mx + mw - st * 3} V${my + st} H${mx + mw - st * 2} V${my + st * 2} H${mx + mw - st} V${my + st * 3} H${mx + mw} V${my + mh} Z`;
    const idM = `mir${graine}`;
    const idC = `cm${graine}`;
    const cx = W / 2;
    const cy = my + mh;
    const rayons: ReactNode[] = [];
    for (let k = 0; k <= 30; k++) {
      const a = (Math.PI * k) / 30;
      rayons.push(
        <line
          key={k}
          x1={cx}
          y1={cy}
          x2={(cx - Math.cos(a) * mw).toFixed(1)}
          y2={(cy - Math.sin(a) * mw).toFixed(1)}
          stroke={`rgba(240,213,144,${k % 2 ? 0.07 : 0.14})`}
          strokeWidth={por ? 1 : 2}
        />,
      );
    }
    const y = my + mh * (por ? 0.42 : 0.4);
    const verres = ['rgba(190,120,40,.85)', 'rgba(60,110,60,.85)', 'rgba(200,200,190,.45)', 'rgba(130,30,40,.85)', 'rgba(220,170,70,.8)', 'rgba(40,70,60,.9)'];
    const bouteilles: ReactNode[] = [];
    let x = mx + (por ? 12 : 30);
    let n = 0;
    while (x < mx + mw - (por ? 20 : 50)) {
      const k = por ? 0.42 : 1;
      const bw = (22 + r() * 22) * k;
      const bh = (70 + r() * 70) * k;
      const nw = bw * (0.28 + r() * 0.12);
      const nh = (18 + r() * 22) * k;
      const col = verres[Math.floor(r() * verres.length)] as string;
      const bx = x;
      const byy = y - bh;
      bouteilles.push(
        <g key={n++}>
          <path
            d={`M${bx} ${y} V${byy + bw * 0.4} Q${bx} ${byy} ${bx + bw / 2 - nw / 2} ${byy - 2} V${byy - nh} H${bx + bw / 2 + nw / 2} V${byy - 2} Q${bx + bw} ${byy} ${bx + bw} ${byy + bw * 0.4} V${y} Z`}
            fill={col}
          />
          <rect x={bx + bw * 0.18} y={byy + bw * 0.3} width={Math.max(1, bw * 0.1)} height={bh * 0.6} fill="rgba(255,240,210,.35)" />
          {r() < 0.5 && <rect x={bx + bw * 0.12} y={byy + bh * 0.45} width={bw * 0.76} height={bh * 0.22} fill="#e8dcc0" opacity=".75" />}
        </g>,
      );
      x += bw + (6 + r() * 14) * k;
      if (r() < 0.1) x += 30 * k;
    }
    return (
      <>
        <defs>
          <linearGradient id={idM} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2a2620" />
            <stop offset=".45" stopColor="#14120f" />
            <stop offset=".55" stopColor="#211d18" />
            <stop offset="1" stopColor="#0d0c0a" />
          </linearGradient>
          <clipPath id={idC}>
            <path d={pm} />
          </clipPath>
        </defs>
        {els}
        <path d={pm} fill={`url(#${idM})`} stroke="#c9a24a" strokeWidth={por ? 2 : 4} />
        <g clipPath={`url(#${idC})`}>
          {rayons}
          <path d={`M${mx + mw * 0.18} ${my} L${mx + mw * 0.3} ${my} L${mx + mw * 0.08} ${my + mh} L${mx - mw * 0.04} ${my + mh} Z`} fill="rgba(255,255,255,.035)" />
        </g>
        <rect x={mx - 20} y={y} width={mw + 40} height={por ? 4 : 8} fill="url(#g-laiton-h)" />
        {bouteilles}
      </>
    );
  }, [W, H, graine]);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      {contenu}
    </svg>
  );
});

export const RayonsSoleil = memo(function RayonsSoleil() {
  const p = [];
  for (let k = 0; k < 36; k++) {
    const a0 = (k / 36) * Math.PI * 2;
    const a1 = ((k + 0.5) / 36) * Math.PI * 2;
    p.push(
      <path
        key={k}
        d={`M0 0 L${(Math.cos(a0) * 140).toFixed(1)} ${(Math.sin(a0) * 140).toFixed(1)} L${(Math.cos(a1) * 140).toFixed(1)} ${(Math.sin(a1) * 140).toFixed(1)} Z`}
        fill={`rgba(240,200,110,${k % 2 ? 0.1 : 0.22})`}
      />,
    );
  }
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true">
      {p}
      <circle r="22" fill="none" stroke="rgba(240,213,144,.5)" strokeWidth=".6" />
      <circle r="26" fill="none" stroke="rgba(240,213,144,.3)" strokeWidth=".4" />
    </svg>
  );
});

/** La silhouette du videur, chapeau mou et carrure. */
export function Videur() {
  return (
    <svg viewBox="0 0 300 400" aria-hidden="true">
      <path
        fill="#000"
        d="M95 70 C95 40 120 30 150 30 C180 30 205 40 205 70 L240 74 C246 76 246 82 238 84 L205 86 C204 110 196 128 184 138 C232 150 276 176 290 230 L300 400 H0 L10 230 C24 176 68 150 116 138 C104 128 96 110 95 86 L62 84 C54 82 54 76 60 74 Z"
      />
      <path d="M96 68 C120 62 180 62 204 68 L204 74 C180 69 120 69 96 74 Z" fill="#2a2018" />
    </svg>
  );
}

/**
 * Le seau à glace du vote secret : laiton martelé à bandes de redans, deux
 * anses à anneau, la glace qui dépasse. Les jetons y tombent un à un.
 */
export function SeauAGlace({ jetons, secousse }: { jetons: number; secousse: number }) {
  const glacons = [
    { x: 52, y: 40, w: 30, h: 26, r: -12 },
    { x: 80, y: 32, w: 34, h: 30, r: 8 },
    { x: 112, y: 38, w: 28, h: 25, r: 18 },
    { x: 66, y: 22, w: 26, h: 22, r: 30 },
    { x: 98, y: 20, w: 24, h: 22, r: -20 },
  ];
  return (
    <svg className="seau" viewBox="0 0 200 220" aria-hidden="true" data-secousse={secousse % 2}>
      <defs>
        <linearGradient id="seau-corps" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e521f" />
          <stop offset=".18" stopColor="#e7c873" />
          <stop offset=".34" stopColor="#b48a3a" />
          <stop offset=".62" stopColor="#f3dc9a" />
          <stop offset=".82" stopColor="#9a7430" />
          <stop offset="1" stopColor="#5f4517" />
        </linearGradient>
        <linearGradient id="seau-glace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4fbff" stopOpacity=".95" />
          <stop offset="1" stopColor="#a9cfe0" stopOpacity=".8" />
        </linearGradient>
        <clipPath id="seau-bouche">
          <rect x="0" y="0" width="200" height="66" />
        </clipPath>
      </defs>
      {/* L'ombre posée sur le velours */}
      <ellipse cx="100" cy="208" rx="70" ry="9" fill="rgba(0,0,0,.45)" />
      {/* La glace, derrière le bord */}
      <g clipPath="url(#seau-bouche)">
        {glacons.map((g, i) => (
          <g key={i} transform={`translate(${g.x + g.w / 2} ${g.y + g.h / 2}) rotate(${g.r})`}>
            <rect x={-g.w / 2} y={-g.h / 2} width={g.w} height={g.h} rx="5" fill="url(#seau-glace)" stroke="rgba(255,255,255,.8)" strokeWidth="1.2" />
            <path d={`M${-g.w / 2 + 5} ${-g.h / 2 + 5} L${-g.w / 2 + 12} ${-g.h / 2 + 4}`} stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      {/* Le corps, évasé vers le haut */}
      <path d="M30 62 H170 L156 198 Q100 206 44 198 Z" fill="url(#seau-corps)" />
      {/* Bord roulé */}
      <rect x="24" y="56" width="152" height="12" rx="6" fill="url(#seau-corps)" stroke="#5f4517" strokeWidth="1" />
      {/* Bandes à redans */}
      <g fill="none" stroke="#4a3510" strokeWidth="1.6" opacity=".75">
        <path d="M36 92 H164" />
        <path d="M37 98 H163" />
        <path d="M48 172 H152" />
        <path d="M47 178 H153" />
      </g>
      <g fill="#4a3510" opacity=".55">
        <path d="M100 108 L116 135 L100 162 L84 135 Z" />
        <path d="M70 118 H78 V152 H70 Z M122 118 H130 V152 H122 Z" />
        <path d="M58 126 H64 V144 H58 Z M136 126 H142 V144 H136 Z" />
      </g>
      <path d="M100 116 L111 135 L100 154 L89 135 Z" fill="#f3dc9a" opacity=".65" />
      {/* Anses à anneau */}
      {[22, 178].map((x) => (
        <g key={x}>
          <circle cx={x} cy="96" r="8" fill="#b48a3a" stroke="#5f4517" strokeWidth="1.2" />
          <circle cx={x} cy="112" r="11" fill="none" stroke="url(#seau-corps)" strokeWidth="4" />
        </g>
      ))}
      {/* Buée qui perle */}
      <g fill="rgba(255,255,255,.55)">
        <circle cx="62" cy="120" r="1.6" />
        <circle cx="140" cy="150" r="1.4" />
        <circle cx="118" cy="104" r="1.2" />
        <circle cx="78" cy="160" r="1.5" />
      </g>
      {/* Le nombre de jetons déjà glissés, gravé sur le pied */}
      <text x="100" y="193" textAnchor="middle" className="seau-compte">
        {jetons > 0 ? `${jetons} JETON${jetons > 1 ? 'S' : ''}` : ''}
      </text>
    </svg>
  );
}

/** Le judas : plaque de laiton, fente, volet. Le contenu derrière la fente est fourni. */
export function Judas({
  ouvert,
  yeux,
  derriere,
  className = '',
  ref,
  ...reste
}: {
  ouvert: boolean;
  yeux?: boolean;
  derriere?: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div ref={ref} className={['judas', ouvert && 'ouvert', yeux && 'yeux-on', className].filter(Boolean).join(' ')} {...reste}>
      <div className="plaque" />
      {[
        [3.5, 40],
        [96.5, 40],
        [3.5, 60],
        [96.5, 60],
      ].map(([x, y]) => (
        <i key={`${x}-${y}`} className="vis" style={{ left: `calc(${x}% - 6px)`, top: `calc(${y}% - 6px)` }} />
      ))}
      <div className="fente">
        <div className="derriere">{derriere}</div>
        <div className="yeux">
          <i />
          <i />
        </div>
        <div className="volet">
          <div className="prise" />
        </div>
      </div>
      <div className="lueur" />
    </div>
  );
}

/** Fumée et grain, au-dessus de tout, selon l'éclairage. */
export function Atmosphere() {
  const { palier, reduit, W, H } = useScene();
  const toile = useRef<HTMLCanvasElement>(null);
  const grain = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 140;
      const x = c.getContext('2d');
      if (!x) return;
      const id = x.createImageData(140, 140);
      const r = hasardGraine(4);
      for (let i = 0; i < id.data.length; i += 4) {
        const v = r() * 255;
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      x.putImageData(id, 0, 0);
      el.style.backgroundImage = `url(${c.toDataURL()})`;
    } catch {
      // Pas de grain : tant pis.
    }
  }, []);

  useEffect(() => {
    const c = toile.current;
    if (!c || palier === 'eco') return;
    const ctx = (() => {
      try {
        return c.getContext('2d');
      } catch {
        return null;
      }
    })();
    if (!ctx) return;
    const r = hasardGraine(12);
    const blobs = Array.from({ length: 9 }, () => ({
      x: r(),
      y: 0.2 + r() * 0.7,
      rx: 0.15 + r() * 0.2,
      ry: 0.05 + r() * 0.06,
      v: 0.004 + r() * 0.008,
      p: r() * 6,
      a: 0.05 + r() * 0.06,
    }));
    const w = Math.round(W / 4);
    const h = Math.round(H / 4);
    c.width = w;
    c.height = h;
    const peindre = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of blobs) {
        const px = (((b.x + t * b.v * 0.001) % 1.4) - 0.2) * w;
        const py = (b.y + Math.sin(t * 0.0002 + b.p) * 0.03) * h;
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(1, b.ry / b.rx);
        const R = b.rx * w;
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
        g.addColorStop(0, `rgba(220,200,170,${b.a})`);
        g.addColorStop(1, 'rgba(220,200,170,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, 7);
        ctx.fill();
        ctx.restore();
      }
    };
    peindre(0);
    if (palier !== 'splen' || reduit) return;
    // Splendide : la fumée dérive, peinte au quart de la résolution, 30 images par seconde.
    let id = 0;
    let der = 0;
    const boucle = (t: number) => {
      if (t - der > 33) {
        der = t;
        peindre(t);
      }
      id = requestAnimationFrame(boucle);
    };
    id = requestAnimationFrame(boucle);
    return () => cancelAnimationFrame(id);
  }, [palier, reduit, W, H]);

  return (
    <>
      <canvas className="fumee" ref={toile} aria-hidden="true" />
      <div className="grain" ref={grain} aria-hidden="true" />
    </>
  );
}
