import { steps } from '../content';

export default function Process() {
  return (
    <section className="band" id="how">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">How it works</span>
          <h2>A clear process, with no surprises</h2>
          <p className="body-lg">You'll know what we're doing, what it costs and when we'll be there before a single stone moves.</p>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
