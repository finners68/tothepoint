import { faqs } from '../content';

export default function Faq() {
  return (
    <section className="band" id="faq">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">Questions</span>
          <h2>Common questions</h2>
          <p className="body-lg">Can't see yours? Just ask, we're happy to help.</p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
