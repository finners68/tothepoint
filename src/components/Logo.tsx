export default function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="22" width="17" height="15" rx="3" fill="#b6a98f" />
      <rect x="21" y="22" width="17" height="15" rx="3" fill="#cdbf9f" />
      <rect x="10" y="5" width="20" height="15" rx="3" fill="#e2d5b8" />
      <path d="M20 9l3 6h-6z" fill="#c15a24" />
    </svg>
  );
}
