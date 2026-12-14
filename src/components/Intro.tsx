import { promises } from '../content';

export default function Intro() {
  return (
    <section className="band center">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <span className="label eyebrow">Stoneworks &amp; landscaping</span>
        <h2>Craftsmanship you'll notice every time you step outside</h2>
        <p className="body-lg">
          We're a new local team, and every customer matters to us. From a single garden step to a full back-garden
          rebuild, we handle the digging, the stone and the planting, so you deal with one team from start to finish.
        </p>
        <ul className="chips" aria-label="Our promises">
          {promises.map((p) => <li className="chip" key={p}>{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
