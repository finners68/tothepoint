import { serviceGroups } from '../content';
import ServiceIcon from './ServiceIcon';

export default function Services() {
  return (
    <section className="band tint" id="services">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">What we do</span>
          <h2>Stonework and landscaping services</h2>
          <p className="body-lg">
            Some of the work we cover. If your job isn't listed, ask anyway: there's a good chance we can help.
          </p>
        </div>
        {serviceGroups.map((g) => (
          <div className="group" key={g.title}>
            <div className="group-head">
              <h3 className="h-md">{g.title}</h3>
              <p>{g.intro}</p>
            </div>
            <div className={`grid g${g.items.length % 4 === 0 ? 4 : 3}`}>
              {g.items.map((s) => (
                <article className="card" key={s.id}>
                  <ServiceIcon id={s.id} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a className="link" href="#contact">Ask about this <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
