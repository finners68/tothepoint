import { serviceGroups } from '../content';
import ServiceIcon from './ServiceIcon';

export default function Services() {
  return (
    <section className="band tint" id="services">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">What we do</span>
          <h2>Our services</h2>
          <p className="body-lg">
            If your project isn't listed, please get in touch. We're happy to discuss your requirements.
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
                  <a className="link" href="#contact">Enquire <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
