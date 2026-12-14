import type { ReactNode } from 'react';
import type { ServiceId } from '../content';

// Line icons in the brand olive, so cards stay quiet and let the type lead.
const icons: Record<ServiceId, ReactNode> = {
  walling: <><path d="M10 48h44M10 38h44M14 28h36M20 18h24" /><path d="M24 48V38M40 48V38M18 38V28M32 38V28M46 38V28M26 28V18M38 28V18" /></>,
  patios: <><path d="M8 48 20 20h24l12 28z" /><path d="M20 20l-4 28M32 20v28M44 20l4 28M14 34h36" /></>,
  pointing: <><path d="M10 18h44v30H10z" /><path d="M10 28h44M10 38h44M28 18v10M20 28v10M38 28v10M30 38v10" /><path d="M36 33h20" stroke="#d0563f" strokeWidth="3" /></>,
  landscaping: <><path d="M6 50c10-8 42-8 52 0" /><path d="M32 46V26" /><circle cx="32" cy="20" r="10" /><path d="M16 46c0-6 4-9 6-9s6 3 6 9M38 46c0-7 4-10 7-10s7 3 7 10" /></>,
  steps: <path d="M8 50h48M8 50V42h12v-8h12v-8h12v-8h12v32" />,
  planting: <><path d="M10 50h44l-4-10H14z" /><path d="M24 40V26M40 40V24" /><circle cx="24" cy="21" r="5" /><circle cx="40" cy="19" r="5" /><path d="M24 33c-4 0-7-3-7-6 4 0 7 3 7 6M40 31c4 0 7-3 7-6-4 0-7 3-7 6" /></>,
};

export default function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="#8f8a44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[id]}
    </svg>
  );
}
