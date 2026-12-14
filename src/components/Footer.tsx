import { fullName } from '../business';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} {fullName}</span>
        <span>Dry stone walls · Patios · Re-pointing · Gardens</span>
      </div>
    </footer>
  );
}
