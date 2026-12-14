import { steps } from '../content';

export default function Process() {
  return (
    <section className="band" id="how">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">How it works</span>
          <h2>A clear, straightforward process</h2>
          <p className="body-lg">You'll know the scope, the cost and the timing before any work begins.</p>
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
