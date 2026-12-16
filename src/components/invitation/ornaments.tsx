import { useId, type SVGProps } from "react";

/* All ornaments paint with the invitation's CSS variables, so one drawing
   works across every palette. Decorative only — hidden from assistive tech. */

type P = SVGProps<SVGSVGElement>;
const base = { "aria-hidden": true, focusable: false } as const;

export function Flourish(props: P) {
  return (
    <svg viewBox="0 0 240 40" fill="none" stroke="currentColor" strokeWidth={1.2} {...base} {...props}>
      <path d="M120 8 L128 20 L120 32 L112 20 Z" fill="currentColor" stroke="none" />
      <g>
        <path d="M106 20 H24" />
        <path d="M106 20 C97 7 80 6 76 15 C73 23 83 28 88 21" />
        <path d="M76 20 C66 30 50 30 46 22 C43 15 52 12 56 18" />
        <circle cx="20" cy="20" r="2.4" fill="currentColor" stroke="none" />
      </g>
      <g transform="matrix(-1 0 0 1 240 0)">
        <path d="M106 20 H24" />
        <path d="M106 20 C97 7 80 6 76 15 C73 23 83 28 88 21" />
        <path d="M76 20 C66 30 50 30 46 22 C43 15 52 12 56 18" />
        <circle cx="20" cy="20" r="2.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function CornerFlourish(props: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" {...base} {...props}>
      <path d="M4 60 V22 C4 11 11 4 22 4 H60" strokeWidth={1.4} />
      <path d="M11 60 V27 C11 18 18 11 27 11 H60" strokeWidth={0.8} />
      <path d="M22 22 C30 21 32 30 26 31 C21 32 20 26 24 26" strokeWidth={1.2} />
      <circle cx="4" cy="62" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="62" cy="4" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DamaskPattern({ opacity = 0.09 }: { opacity?: number }) {
  const id = useId();
  return (
    <svg className="pointer-events-none absolute inset-0 size-full text-inv-accent" {...base}>
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <path
            d="M28 4 C34 14 42 18 52 18 C44 24 40 32 40 40 C34 36 30 36 28 52 C26 36 22 36 16 40 C16 32 12 24 4 18 C14 18 22 14 28 4 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth={0.8}
          />
          <circle cx="28" cy="28" r="2" fill="currentColor" />
          <circle cx="0" cy="0" r="1.4" fill="currentColor" />
          <circle cx="56" cy="56" r="1.4" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

export function StarPattern({ opacity = 0.14 }: { opacity?: number }) {
  const id = useId();
  return (
    <svg className="pointer-events-none absolute inset-0 size-full text-inv-accent" {...base}>
      <defs>
        <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth={0.8}>
            <rect x="14" y="14" width="20" height="20" />
            <rect x="14" y="14" width="20" height="20" transform="rotate(45 24 24)" />
            <path d="M0 0 L10 10 M48 0 L38 10 M0 48 L10 38 M48 48 L38 38" />
            <circle cx="24" cy="24" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

export function EightStar(props: P) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={1} {...base} {...props}>
      <rect x="10" y="10" width="20" height="20" />
      <rect x="10" y="10" width="20" height="20" transform="rotate(45 20 20)" />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export function PointedArch(props: P) {
  return (
    <svg viewBox="0 0 300 460" fill="none" stroke="currentColor" preserveAspectRatio="none" {...base} {...props}>
      <path d="M14 458 V196 C14 112 84 58 150 12 C216 58 286 112 286 196 V458" strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
      <path d="M26 458 V200 C26 122 92 72 150 30 C208 72 274 122 274 200 V458" strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Rose({ x, y, r, rot = 0 }: { x: number; y: number; r: number; rot?: number }) {
  const petals = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + rot;
    return { cx: Math.cos(a) * r * 0.62, cy: Math.sin(a) * r * 0.62 };
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={r * 0.55} fill="var(--inv-accent)" opacity={0.45} />
      ))}
      <circle r={r * 0.72} fill="var(--inv-accent)" />
      <path
        d={`M${-r * 0.45} 0 a${r * 0.45} ${r * 0.45} 0 1 1 ${r * 0.9} 0 a${r * 0.32} ${r * 0.32} 0 1 1 ${-r * 0.64} 0 a${r * 0.18} ${r * 0.18} 0 1 1 ${r * 0.36} 0`}
        fill="none"
        stroke="var(--inv-bg)"
        strokeOpacity={0.6}
        strokeWidth={1.3}
      />
    </g>
  );
}

function Leaf({ x, y, s = 1, rot = 0, light = false }: { x: number; y: number; s?: number; rot?: number; light?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C8 -11 28 -11 40 0 C28 11 8 11 0 0 Z" fill="var(--inv-accent-2)" opacity={light ? 0.5 : 0.9} />
      <path d="M2 0 H36" stroke="var(--inv-bg)" strokeOpacity={0.5} strokeWidth={0.8} />
    </g>
  );
}

function Eucalyptus({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  const leaves = [12, 26, 40, 54, 68];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C20 -4 50 -6 80 -2" stroke="var(--inv-accent-2)" strokeWidth={1.2} fill="none" />
      {leaves.map((lx, i) => (
        <circle key={lx} cx={lx} cy={i % 2 ? 6 : -9} r={6 - i * 0.6} fill="var(--inv-accent-2)" opacity={0.55} />
      ))}
    </g>
  );
}

/** A clustered bouquet for corners. Mirror it with CSS transforms for other corners. */
export function FloralCluster(props: P) {
  return (
    <svg viewBox="0 0 200 200" {...base} {...props}>
      <Eucalyptus x={20} y={120} rot={-30} s={1.3} />
      <Eucalyptus x={60} y={30} rot={30} s={1.2} />
      <Leaf x={40} y={70} rot={-60} s={1.3} />
      <Leaf x={70} y={90} rot={10} s={1.2} />
      <Leaf x={20} y={40} rot={20} s={1} light />
      <Leaf x={90} y={50} rot={-20} s={1.1} light />
      <Leaf x={30} y={100} rot={80} s={1.1} />
      <Rose x={50} y={55} r={24} />
      <Rose x={86} y={78} r={16} rot={0.4} />
      <Rose x={28} y={88} r={13} rot={0.9} />
      <circle cx="104" cy="44" r="5" fill="var(--inv-accent)" opacity={0.7} />
      <circle cx="114" cy="56" r="3.5" fill="var(--inv-accent)" opacity={0.5} />
      <circle cx="62" cy="112" r="4" fill="var(--inv-accent)" opacity={0.6} />
    </svg>
  );
}

export function Lamp({ animated = true, ...props }: P & { animated?: boolean }) {
  const uid = useId();
  const brass = `${uid}-brass`;
  const glow = `${uid}-glow`;
  return (
    <svg viewBox="0 0 80 150" {...base} {...props}>
      <defs>
        <linearGradient id={brass} x1="0" x2="1">
          <stop offset="0" stopColor="#9c7428" />
          <stop offset="0.5" stopColor="#e8c873" />
          <stop offset="1" stopColor="#9c7428" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="22" r="22" fill={`url(#${glow})`} className={animated ? "origin-center animate-pulse" : undefined} />
      <g className={animated ? "animate-flicker" : undefined} style={{ transformOrigin: "40px 30px" }}>
        <path d="M40 6 C47 16 48 25 40 31 C32 25 33 16 40 6 Z" fill="#f4a23a" />
        <path d="M40 14 C43 20 43 25 40 28 C37 25 37 20 40 14 Z" fill="#fff2c4" />
      </g>
      <rect x="39" y="30" width="2" height="5" fill="#5b3a12" />
      <path d="M18 36 Q40 48 62 36 L57 43 Q40 51 23 43 Z" fill={`url(#${brass})`} />
      <rect x="37" y="46" width="6" height="58" fill={`url(#${brass})`} />
      <ellipse cx="40" cy="60" rx="6" ry="3" fill={`url(#${brass})`} />
      <ellipse cx="40" cy="82" rx="7" ry="3.5" fill={`url(#${brass})`} />
      <path d="M22 104 Q40 112 58 104 L55 109 Q40 115 25 109 Z" fill={`url(#${brass})`} />
      <rect x="36" y="110" width="8" height="20" fill={`url(#${brass})`} />
      <path d="M20 146 Q24 130 40 128 Q56 130 60 146 Z" fill={`url(#${brass})`} />
    </svg>
  );
}

export function Crescent(props: P) {
  const uid = useId();
  return (
    <svg viewBox="0 0 100 100" {...base} {...props}>
      <defs>
        <mask id={`${uid}-m`}>
          <rect width="100" height="100" fill="white" />
          <circle cx="64" cy="40" r="36" fill="black" />
        </mask>
        <radialGradient id={`${uid}-g`}>
          <stop offset="0.55" stopColor="var(--inv-accent)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--inv-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#${uid}-g)`} />
      <circle cx="50" cy="50" r="36" fill="var(--inv-accent)" mask={`url(#${uid}-m)`} />
    </svg>
  );
}

export function Sparkle(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" />
    </svg>
  );
}

export function Balloon({ color, ...props }: P & { color: string }) {
  return (
    <svg viewBox="0 0 60 150" {...base} {...props}>
      <path d="M30 76 C26 92 36 104 28 120 C22 132 34 140 30 150" stroke="var(--inv-muted)" strokeWidth={1} fill="none" />
      <path d="M30 4 C48 4 58 20 58 36 C58 56 42 72 30 74 C18 72 2 56 2 36 C2 20 12 4 30 4 Z" fill={color} />
      <path d="M26 74 L34 74 L30 80 Z" fill={color} />
      <path d="M14 22 C16 16 22 12 28 12" stroke="white" strokeOpacity={0.6} strokeWidth={3} strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Grass(props: P) {
  return (
    <svg viewBox="0 0 200 80" fill="none" stroke="currentColor" strokeLinecap="round" {...base} {...props}>
      <path d="M30 80 C34 52 44 30 60 8" strokeWidth={1.4} />
      <path d="M44 80 C46 56 40 34 26 14" strokeWidth={1.2} />
      <path d="M150 80 C148 54 158 32 176 14" strokeWidth={1.4} />
      <path d="M164 80 C160 58 146 40 132 30" strokeWidth={1.2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${60 - i * 3} ${8 + i * 5} l${-6 + i} ${-4}`} strokeWidth={1} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={`r${i}`} d={`M${176 - i * 4} ${14 + i * 5} l${7 - i} ${-3}`} strokeWidth={1} />
      ))}
    </svg>
  );
}

/** Deterministic pseudo-random so server and client render the same scatter. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Mughal jali (pierced stone lattice) pattern */
export function JaliPattern({ opacity = 0.12 }: { opacity?: number }) {
  const id = useId();
  return (
    <svg className="pointer-events-none absolute inset-0 size-full text-inv-accent" aria-hidden focusable={false}>
      <defs>
        <pattern id={id} width="36" height="36" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth={0.9}>
            <path d="M18 2 C24 10 26 12 34 18 C26 24 24 26 18 34 C12 26 10 24 2 18 C10 12 12 10 18 2 Z" />
            <circle cx="18" cy="18" r="3.2" />
            <circle cx="0" cy="0" r="3.2" />
            <circle cx="36" cy="0" r="3.2" />
            <circle cx="0" cy="36" r="3.2" />
            <circle cx="36" cy="36" r="3.2" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  );
}

const dustRand = seeded(99);
const DUST = Array.from({ length: 34 }, () => ({
  left: dustRand() * 100,
  bottom: dustRand() * 30 - 10,
  size: 1.5 + dustRand() * 2.5,
  delay: dustRand() * 11,
  dur: 8 + dustRand() * 7,
}));

/** Slowly rising gold particles. Needs an @container parent for the travel distance. */
export function GoldDust({ animated = true }: { animated?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {DUST.map((d, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-inv-accent shadow-[0_0_6px] shadow-inv-accent ${animated ? "animate-dust" : ""}`}
          style={{
            left: `${d.left}%`,
            bottom: animated ? `${d.bottom}%` : `${(i * 37) % 100}%`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
            opacity: animated ? undefined : 0.5,
          }}
        />
      ))}
    </div>
  );
}
