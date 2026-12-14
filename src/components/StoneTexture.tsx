import { useMemo, type ReactElement } from 'react';

const W = 1600;
const H = 900;
// Muted slate and gritstone tones: texture, not illustration.
const tones = ['#3b3934', '#44413b', '#4c4841', '#37352f', '#403d37', '#4f4a42'];

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function build(): ReactElement[] {
  const rnd = seeded(23);
  const out: ReactElement[] = [];
  let y = -10;
  let row = 0;
  while (y < H) {
    const h = 44 + rnd() * 30;
    let x = -60 + rnd() * 60;
    let i = 0;
    while (x < W) {
      const w = 70 + rnd() * 130;
      const sh = h - 4 - rnd() * 8;
      const dy = rnd() * 4;
      const rx = 6 + rnd() * 10;
      out.push(
        <g key={`${row}-${i++}`}>
          <rect x={x} y={y + dy} width={w} height={sh} rx={rx} fill="#2a2925" />
          <rect x={x} y={y + dy} width={w - 3} height={sh - 3} rx={rx} fill={tones[Math.floor(rnd() * tones.length)]} />
          <path d={`M${x + rx} ${y + dy + 1.5} H${x + w * (0.4 + rnd() * 0.4)}`} stroke="#ffffff" strokeOpacity={0.07} strokeWidth={2} strokeLinecap="round" />
        </g>,
      );
      x += w + 3 + rnd() * 3;
    }
    y += h;
    row++;
  }
  return out;
}

/** A full-bleed dry stone wall texture for image-led sections, until real photography is added. */
export default function StoneTexture() {
  const stones = useMemo(build, []);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width={W} height={H} fill="#24231f" />
      {stones}
    </svg>
  );
}
