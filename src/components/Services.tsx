import { services } from '../content';
import ServiceIcon from './ServiceIcon';

export default function Services() {
  return (
    <section className="band tint" id="services">
      <div className="wrap">
        <div className="head">
          <span className="label eyebrow">What we do</span>
          <h2>Stonework and landscaping, start to finish</h2>
          <p className="body-lg">Traditional skills, good materials and a tidy finish, whatever the size of the job.</p>
        </div>
        <div className="grid">
          {services.map((s) => (
            <article className="card" key={s.id}>
              <ServiceIcon id={s.id} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a className="link" href="#contact">Ask about this <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
