import { steps } from '../content';

export default function Process() {
  return (
    <section className="band process" id="how">
      <div className="wrap">
        <div className="intro">
          <h2>How a job works</h2>
          <p>No surprises. You'll know what we're doing, what it costs and when we'll be there before a single stone moves.</p>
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
