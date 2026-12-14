import { useId, useMemo, type ReactElement } from 'react';

const W = 1600;
const tones = ['#b9aa8b', '#c8b994', '#a8987b', '#d3c5a3', '#b0a184', '#c2b28e'];
const SHADOW = '#5c5140';

/** Seeded random, so the drawing is identical on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildStones(): { path: ReactElement[]; wall: ReactElement[] } {
  const rnd = seeded(11);
  const tone = () => tones[Math.floor(rnd() * tones.length)];
  const path: ReactElement[] = [];
  const wall: ReactElement[] = [];

  // Flagstone path winding from the far lawn down to the wall.
  for (let r = 0; r < 8; r++) {
    const t = r / 7;
    const y = 520 + t * t * 120 + t * 40;
    const w = 60 + t * 200;
    const h = 10 + t * 22;
    const cx = W / 2 + Math.sin(t * 2.6) * 70 - 30 * t;
    for (let k = 0; k < 2; k++) {
      const sw = w / 2 - 6;
      const x = cx - w / 2 + k * (w / 2) + (rnd() - 0.5) * 10;
      path.push(
        <g key={`p${r}-${k}`}>
          <rect x={x} y={y + 4} width={sw} height={h} rx={h / 3} fill="#3d5a2e" opacity={0.45} />
          <rect x={x} y={y} width={sw} height={h} rx={h / 3} fill={tone()} />
        </g>,
      );
    }
  }

  // Wall courses, larger stones lower down. Light comes from the top left.
  const courses: [number, number][] = [[700, 34], [734, 38], [772, 42], [814, 46], [860, 50]];
  courses.forEach(([y, h], ri) => {
    let x = -30 + rnd() * 30;
    let i = 0;
    while (x < W) {
      const sw = 60 + rnd() * 80 + ri * 6;
      const sh = h - 3 - rnd() * 6;
      const rx = 8 + rnd() * 8;
      wall.push(
        <g key={`w${ri}-${i++}`}>
          <rect x={x} y={y} width={sw} height={sh} rx={rx} fill={SHADOW} />
          <rect x={x} y={y} width={sw - 4} height={sh - 4} rx={rx} fill={tone()} />
          <path d={`M${x + rx} ${y + 2} H${x + sw * 0.7}`} stroke="#efe5cf" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        </g>,
      );
      x += sw + 3 + rnd() * 4;
    }
  });

  // Upright cope stones along the top.
  let x = -10;
  let i = 0;
  while (x < W) {
    const cw = 22 + rnd() * 12;
    const ch = 32 + rnd() * 12;
    const y = 700 - ch + 6;
    wall.push(
      <g key={`c${i++}`}>
        <rect x={x} y={y} width={cw} height={ch} rx={6} fill={SHADOW} />
        <rect x={x} y={y} width={cw - 4} height={ch - 3} rx={6} fill={tone()} />
      </g>,
    );
    x += cw + 2;
  }

  return { path, wall };
}

function Tree({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="4" rx="70" ry="10" fill="#3f6130" opacity="0.6" />
      <path d="M-10 4 l8 -110 h14 l8 110z" fill="#5a4330" />
      <circle cx="0" cy="-150" r="80" fill="#4c7339" />
      <circle cx="-48" cy="-120" r="54" fill="#5d8645" />
      <circle cx="40" cy="-190" r="46" fill="#6e9752" />
    </g>
  );
}

function Shrub({ x, y, flowers }: { x: number; y: number; flowers: string[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="80" ry="40" fill="#47693a" />
      <ellipse cx="-20" cy="-12" rx="48" ry="24" fill="#5f8a49" />
      {flowers.map((c, i) => (
        <circle key={i} cx={-50 + i * 28} cy={-22 + (i % 2) * 14} r="7" fill={c} />
      ))}
    </g>
  );
}

export default function HeroScene() {
  const { path, wall } = useMemo(buildStones, []);
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox={`0 0 ${W} 900`} preserveAspectRatio="xMidYMax slice" role="img"
      aria-label="Illustration of a dry stone wall in front of a garden with a flagstone path">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fbcd4" />
          <stop offset="1" stopColor="#efe3c8" />
        </linearGradient>
        <linearGradient id={`lawn${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fa35a" />
          <stop offset="1" stopColor="#557a3c" />
        </linearGradient>
      </defs>
      <rect width={W} height="900" fill={`url(#sky${id})`} />
      <circle cx="1180" cy="170" r="60" fill="#fbeed0" />
      <path d="M0 400 C220 320 420 370 640 340 S1100 280 1600 350 V560 H0z" fill="#a9bf9b" />
      <path d="M0 450 C300 390 560 440 860 410 S1360 390 1600 430 V600 H0z" fill="#8aa874" />
      <path d="M0 500 C400 470 1000 478 1600 490 V900 H0z" fill={`url(#lawn${id})`} />

      <Tree x={300} y={540} s={1.1} />
      <Tree x={1320} y={520} s={1.2} />
      <Tree x={1010} y={500} s={0.55} />

      <g>{path}</g>

      <Shrub x={560} y={640} flowers={['#e7a3c0', '#f2d16b', '#e7a3c0', '#ffffff']} />
      <Shrub x={1060} y={646} flowers={['#f2d16b', '#ffffff', '#f2d16b', '#e7a3c0']} />
      <Shrub x={160} y={650} flowers={['#ffffff', '#e7a3c0', '#f2d16b']} />
      <Shrub x={1460} y={650} flowers={['#e7a3c0', '#f2d16b', '#ffffff']} />

      <rect x="0" y="706" width={W} height="194" fill="#6e6250" />
      <rect x="0" y="690" width={W} height="20" fill="#3d5a2e" opacity="0.35" />
      <g>{wall}</g>
    </svg>
  );
}
