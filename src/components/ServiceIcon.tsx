import type { ReactNode } from 'react';
import type { ServiceId } from '../content';

// Line icons in the brand olive, so cards stay quiet and let the type lead.
const icons: Record<ServiceId, ReactNode> = {
  walls: <><path d="M8 50h48M8 40h48M8 30h48" /><path d="M20 50V40M36 50V40M50 50V40M14 40V30M28 40V30M44 40V30" /><path d="M8 30V50M56 30V50" /></>,
  cockhen: <><path d="M8 50h48M8 40h48" /><path d="M22 50V40M40 50V40" /><path d="M10 40V24M16 40V30M22 40V24M28 40V30M34 40V24M40 40V30M46 40V24M52 40V30" /></>,
  pillars: <><path d="M12 52V22h14v30M38 52V22h14v30" /><path d="M10 22h18M36 22h18M12 32h14M38 32h14M12 42h14M38 42h14" /><path d="M6 52h52" /><path d="M26 30c4-4 8-4 12 0" strokeDasharray="2 3" /></>,
  rendering: <><path d="M10 50V14h30v36z" /><path d="M10 26h30M10 38h30M22 14v12M30 26v12M18 38v12" opacity=".35" /><path d="M36 30l14-10 6 6-14 10z" /><path d="M42 34l-4 10" /></>,
  patios: <><path d="M8 48 20 20h24l12 28z" /><path d="M20 20l-4 28M32 20v28M44 20l4 28M14 34h36" /></>,
  blockpaving: <><path d="M8 18h48v32H8z" /><path d="M8 26h48M8 34h48M8 42h48" /><path d="M20 18v8M32 18v8M44 18v8M14 26v8M26 26v8M38 26v8M50 26v8M20 34v8M32 34v8M44 34v8M14 42v8M26 42v8M38 42v8M50 42v8" /></>,
  driveways: <><path d="M22 52 28 14h8l6 38" /><path d="M32 18v4M32 28v5M32 39v6" /><path d="M6 52h52" /><path d="M8 30h10v-8l-5-4-5 4z" /></>,
  firepits: <><ellipse cx="32" cy="46" rx="20" ry="6" /><path d="M12 46v-4c0-3 9-6 20-6s20 3 20 6v4" /><path d="M32 34c-6-4-6-10-1-16 1 5 6 6 6 11 0 3-2 5-5 5z" stroke="#d0563f" /></>,
  fencing: <><path d="M6 50h52" /><path d="M12 50V18l4-4 4 4v32M28 50V18l4-4 4 4v32M44 50V18l4-4 4 4v32" /><path d="M20 26h8M36 26h8M20 40h8M36 40h8M6 26h6M52 26h6M6 40h6M52 40h6" /></>,
  landscaping: <><path d="M6 50c10-8 42-8 52 0" /><path d="M32 46V26" /><circle cx="32" cy="20" r="10" /><path d="M16 46c0-6 4-9 6-9s6 3 6 9M38 46c0-7 4-10 7-10s7 3 7 10" /></>,
};

export default function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="#8f8a44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[id]}
    </svg>
  );
}
