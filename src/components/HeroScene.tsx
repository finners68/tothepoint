import { useMemo, type ReactElement } from 'react';

const tones = ['#b9aa8b', '#c8b994', '#a8987b', '#d3c5a3', '#b0a184', '#c2b28e'];
const SHADOW = '#5c5140';

/** Seeded random, so the drawing is identical on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildStones(): { path: ReactElement[]; wall: ReactElement[] } {
  const rnd = seeded(7);
  const tone = () => tones[Math.floor(rnd() * tones.length)];
  const path: ReactElement[] = [];
  const wall: ReactElement[] = [];

  // Flagstone path: pairs of slabs that widen as they come towards the wall.
  for (let r = 0; r < 6; r++) {
    const t = r / 5;
    const y = 284 + t * t * 52 + t * 14;
    const w = 34 + t * 90;
    const h = 7 + t * 12;
    const cx = 300 + Math.sin(t * 2.4) * 34 - 16 * t;
    for (let k = 0; k < 2; k++) {
      const sw = w / 2 - 4;
      const x = cx - w / 2 + k * (w / 2) + (rnd() - 0.5) * 6;
      path.push(
        <g key={`p${r}-${k}`}>
          <rect x={x} y={y + 3} width={sw} height={h} rx={h / 3} fill="#3d5a2e" opacity={0.45} />
          <rect x={x} y={y} width={sw} height={h} rx={h / 3} fill={tone()} />
        </g>,
      );
    }
  }

  // Wall courses, larger stones lower down. Light comes from the top left.
  const courses: [number, number][] = [[366, 22], [388, 24], [412, 26], [438, 28], [466, 34]];
  courses.forEach(([y, h], ri) => {
    let x = -20 + rnd() * 20;
    let i = 0;
    while (x < 600) {
      const sw = 34 + rnd() * 46 + ri * 4;
      const sh = h - 2 - rnd() * 4;
      const rx = 5 + rnd() * 5;
      wall.push(
        <g key={`w${ri}-${i++}`}>
          <rect x={x} y={y} width={sw} height={sh} rx={rx} fill={SHADOW} />
          <rect x={x} y={y} width={sw - 3} height={sh - 3} rx={rx} fill={tone()} />
          <path d={`M${x + rx} ${y + 1.5} H${x + sw * 0.7}`} stroke="#efe5cf" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
        </g>,
      );
      x += sw + 2 + rnd() * 3;
    }
  });

  // Upright cope stones along the top.
  let x = -10;
  let i = 0;
  while (x < 600) {
    const cw = 14 + rnd() * 8;
    const ch = 20 + rnd() * 8;
    const y = 366 - ch + 4;
    wall.push(
      <g key={`c${i++}`}>
        <rect x={x} y={y} width={cw} height={ch} rx={4} fill={SHADOW} />
        <rect x={x} y={y} width={cw - 3} height={ch - 2} rx={4} fill={tone()} />
      </g>,
    );
    x += cw + 1.5;
  }

  return { path, wall };
}

export default function HeroScene() {
  const { path, wall } = useMemo(buildStones, []);
  return (
    <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label="Illustration of a dry stone wall in front of a garden with a flagstone path">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fbcd4" />
          <stop offset="1" stopColor="#e8dcc3" />
        </linearGradient>
        <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fa35a" />
          <stop offset="1" stopColor="#557a3c" />
        </linearGradient>
      </defs>
      <rect width="600" height="500" fill="url(#sky)" />
      <circle cx="110" cy="90" r="38" fill="#fbeed0" />
      <path d="M0 230 C90 175 170 200 250 185 S430 150 600 195 V300 H0z" fill="#a9bf9b" />
      <path d="M0 260 C120 220 220 250 330 228 S520 215 600 240 V320 H0z" fill="#8aa874" />
      <path d="M0 280 C160 255 380 262 600 270 V500 H0z" fill="url(#lawn)" />

      <path d="M468 285 l8 -70 h10 l6 70z" fill="#5a4330" />
      <circle cx="482" cy="190" r="52" fill="#4c7339" />
      <circle cx="452" cy="210" r="36" fill="#5d8645" />
      <circle cx="508" cy="168" r="30" fill="#6e9752" />
      <ellipse cx="490" cy="288" rx="46" ry="7" fill="#3f6130" opacity="0.6" />

      <g>{path}</g>

      <ellipse cx="120" cy="318" rx="44" ry="26" fill="#47693a" />
      <ellipse cx="108" cy="310" rx="26" ry="16" fill="#5f8a49" />
      <circle cx="98" cy="300" r="5" fill="#e7a3c0" />
      <circle cx="125" cy="296" r="5" fill="#f2d16b" />
      <circle cx="140" cy="308" r="5" fill="#e7a3c0" />
      <ellipse cx="410" cy="322" rx="52" ry="24" fill="#47693a" />
      <ellipse cx="396" cy="314" rx="30" ry="14" fill="#6b9552" />
      <circle cx="388" cy="306" r="5" fill="#f2d16b" />
      <circle cx="420" cy="303" r="5" fill="#ffffff" />
      <circle cx="432" cy="314" r="5" fill="#f2d16b" />

      <rect x="0" y="372" width="600" height="128" fill="#6e6250" />
      <rect x="0" y="360" width="600" height="16" fill="#3d5a2e" opacity="0.35" />
      <g>{wall}</g>
    </svg>
  );
}
