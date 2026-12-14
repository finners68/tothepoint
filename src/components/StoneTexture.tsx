import { useMemo, type ReactElement } from 'react';

const W = 1600;
const H = 900;
// Weathered gritstone and slate, with the odd lichen-tinted stone.
const tones = ['#6b665b', '#5e5a50', '#7d776a', '#55524a', '#6e6555', '#5d5f50', '#858072', '#4f4c45', '#736a5c', '#62645a', '#8a8374'];

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Pt = [number, number];
const pts = (p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

/** An irregular, roughly rectangular stone: cut corners and uneven faces, as dressed by hammer. */
function stoneShape(rnd: () => number, x: number, y: number, w: number, h: number): Pt[] {
  const j = (n: number) => (rnd() - 0.5) * 2 * n;
  const c = () => 6 + rnd() * Math.min(22, h * 0.38);
  const [c1, c2, c3, c4] = [c(), c(), c(), c()];
  return [
    [x + c1, y + j(3)],
    [x + w * (0.25 + rnd() * 0.3), y + j(9)],
    [x + w - c2, y + j(3)],
    [x + w + j(3), y + c2],
    [x + w + j(9), y + h * (0.3 + rnd() * 0.4)],
    [x + w + j(3), y + h - c3],
    [x + w - c3, y + h + j(3)],
    [x + w * (0.35 + rnd() * 0.3), y + h + j(8)],
    [x + c4, y + h + j(3)],
    [x + j(3), y + h - c4],
    [x + j(9), y + h * (0.3 + rnd() * 0.4)],
    [x + j(3), y + c1],
  ];
}

function build(): ReactElement[] {
  const rnd = seeded(41);
  const tone = () => tones[Math.floor(rnd() * tones.length)];
  const out: ReactElement[] = [];
  let key = 0;

  const stone = (x: number, y: number, w: number, h: number) => {
    const shape = stoneShape(rnd, x, y, w, h);
    const shadow = shape.map(([px, py]) => [px + 3, py + 4] as Pt);
    // Light from the top left: a pale lip along the upper face.
    const lip = shape.slice(0, 3);
    out.push(
      <g key={key++}>
        <polygon points={pts(shadow)} fill="#12110f" opacity={0.7} />
        <polygon points={pts(shape)} fill={tone()} />
        <polygon points={pts(shape)} fill="url(#facet)" />
        <polyline points={pts(lip)} fill="none" stroke="#ffffff" strokeOpacity={0.12} strokeWidth={2} strokeLinecap="round" />
      </g>,
    );
  };

  let rowY = -30;
  let row = 0;
  while (rowY < H + 20) {
    const rowH = 64 + rnd() * 52;
    let x = -80 + rnd() * 80;
    while (x < W + 40) {
      // Mostly chunky blocks, with the occasional long through-stone.
      const w = rowH * (rnd() < 0.15 ? 2.2 + rnd() * 0.8 : 0.8 + rnd() * 1.2);
      const h = rowH * (0.62 + rnd() * 0.36);
      // Courses wander slightly, as they do in a real wall.
      const drift = Math.sin(x / 380 + row * 1.7) * 6;
      const y = rowY + (rowH - h) * rnd() + drift;
      stone(x, y, w, h);
      const gap = 6 + rnd() * 10;
      // Small pinning stones wedged into some of the joints.
      if (rnd() < 0.55) {
        const ph = 12 + rnd() * 16;
        stone(x + w - 4, y + h * (0.15 + rnd() * 0.6), gap + 10 + rnd() * 8, ph);
      }
      // And in some of the hollows left between courses.
      if (rnd() < 0.35) {
        stone(x + w * (0.2 + rnd() * 0.5), y + h - 4, 18 + rnd() * 22, 10 + rnd() * 8);
      }
      x += w + gap;
    }
    rowY += rowH + 2;
    row++;
  }
  return out;
}

/** A full-bleed dry stone wall face for image-led sections, until real photography is added. */
export default function StoneTexture() {
  const stones = useMemo(build, []);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="facet" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#191815" />
      {stones}
    </svg>
  );
}
