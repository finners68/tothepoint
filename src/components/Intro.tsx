import { promises } from '../content';

export default function Intro() {
  return (
    <section className="band center">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <span className="label eyebrow">Our approach</span>
        <h2>Quality workmanship, fairly priced</h2>
        <p className="body-lg">
          To The Point Stonework &amp; Landscaping takes on projects of every size, from a single repair to a complete
          landscaping scheme. Each one receives the same care, attention to detail and clear communication from first
          visit to final finish.
        </p>
        <ul className="chips" aria-label="What you can expect">
          {promises.map((p) => <li className="chip" key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
