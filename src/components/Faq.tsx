import { faqs } from '../content';

export default function Faq() {
  return (
    <section className="band faq" id="faq">
      <div className="wrap">
        <div>
          <h2>Common questions</h2>
          <p className="soft">Can't see yours? Just ask, we're happy to help.</p>
        </div>
        <div>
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
