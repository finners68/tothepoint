import type { ReactNode } from 'react';
import type { ServiceId } from '../content';

const Stone = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={3} fill={c} />
);

const A = '#a89a80', B = '#c9b994', C = '#b5a688', D = '#d8cba9';

const icons: Record<ServiceId, ReactNode> = {
  walling: (
    <>
      <Stone x={12} y={36} w={14} h={10} c={A} /><Stone x={27} y={36} w={13} h={10} c={B} />
      <Stone x={41} y={36} w={12} h={10} c={C} /><Stone x={16} y={25} w={16} h={10} c={B} />
      <Stone x={33} y={25} w={15} h={10} c={A} /><Stone x={21} y={15} w={20} h={9} c={D} />
    </>
  ),
  patios: (
    <>
      <path d="M10 44 L22 22 H42 L54 44z" fill={B} />
      <path d="M22 22 L18 44 M32 22 V44 M42 22 L46 44 M16 33 H48" stroke="var(--bg)" strokeWidth={2} />
    </>
  ),
  pointing: (
    <>
      <Stone x={12} y={18} w={18} h={10} c={C} /><Stone x={32} y={18} w={20} h={10} c={B} />
      <Stone x={12} y={30} w={10} h={10} c={B} /><Stone x={24} y={30} w={28} h={10} c={A} />
      <Stone x={12} y={42} w={24} h={8} c={A} /><Stone x={38} y={42} w={14} h={8} c={C} />
      <path d="M30 29 H54" stroke="#c15a24" strokeWidth={3} strokeLinecap="round" />
    </>
  ),
  landscaping: (
    <>
      <path d="M8 46 Q32 34 56 46 V50 H8z" fill="#5d8645" />
      <path d="M32 44 V24" stroke="#5a4330" strokeWidth={3} />
      <circle cx={32} cy={22} r={11} fill="#4c7339" />
      <circle cx={19} cy={40} r={5} fill="#6e9752" />
      <circle cx={46} cy={40} r={6} fill="#6e9752" />
    </>
  ),
  steps: (
    <>
      <Stone x={10} y={42} w={44} h={8} c={A} /><Stone x={18} y={33} w={36} h={8} c={C} />
      <Stone x={26} y={24} w={28} h={8} c={B} /><Stone x={34} y={15} w={20} h={8} c={D} />
    </>
  ),
  planting: (
    <>
      <rect x={10} y={40} width={44} height={10} rx={3} fill="#7a5a3e" />
      <path d="M14 40 l2-8 2 8 2-7 2 7 2-9 2 9 2-7 2 7 2-8 2 8 2-7 2 7 2-9 2 9 2-7 2 7 2-8 2 8" fill="#6e9752" />
      <circle cx={24} cy={22} r={5} fill="#e7a3c0" /><circle cx={40} cy={20} r={5} fill="#f2d16b" />
      <path d="M24 27 V34 M40 25 V34" stroke="#4c7339" strokeWidth={2} />
    </>
  ),
};

export default function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx={32} cy={32} r={32} fill="var(--bg)" />
      {icons[id]}
    </svg>
  );
}
