export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="22" width="17" height="15" fill="#8f8a44" />
      <rect x="21" y="22" width="17" height="15" fill="#aaa560" />
      <rect x="10" y="5" width="20" height="15" fill="#c4bf82" />
      <path d="M20 9l3.5 7h-7z" fill="#d0563f" />
    </svg>
  );
}
