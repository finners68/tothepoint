import { promises } from '../content';

export default function Promises() {
  return (
    <section className="strip band" aria-label="Our promises">
      <ul className="wrap">
        {promises.map((p) => (
          <li key={p}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M4 12l5 5L20 6" />
            </svg>
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
