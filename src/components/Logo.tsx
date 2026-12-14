export default function Logo({ size = 40, light = false }: { size?: number; light?: boolean }) {
  const line = light ? '#ffffff' : '#8f8a44';
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" stroke={line} strokeWidth="1.5" />
      <path d="M7 31h26M7 25h26" stroke={line} strokeWidth="1.5" />
      <path d="M15 31v-6M25 31v-6M20 25v-4" stroke={line} strokeWidth="1.5" />
      <path d="M20 8l6 11H14z" fill="#d0563f" />
    </svg>
  );
}
