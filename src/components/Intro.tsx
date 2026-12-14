import { promises } from '../content';

export default function Intro() {
  return (
    <section className="band center">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <span className="label eyebrow">A new local business</span>
        <h2>Building our reputation one job at a time</h2>
        <p className="body-lg">
          After working together over the last year, we've gone our own way and started To The Point. We want to
          build up our name locally with quality workmanship at reasonable prices, regardless of how big or small the
          job is.
        </p>
        <ul className="chips" aria-label="What you can expect">
          {promises.map((p) => <li className="chip" key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
