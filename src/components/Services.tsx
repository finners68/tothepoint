import { services } from '../content';
import ServiceIcon from './ServiceIcon';

export default function Services() {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <div className="intro">
          <h2>Stonework and landscaping, start to finish</h2>
          <p>
            From a single garden step to a full back-garden rebuild, we handle the digging, the stone and the
            planting, so you deal with one team.
          </p>
        </div>
        <div className="grid">
          {services.map((s) => (
            <article className="svc" key={s.id}>
              <ServiceIcon id={s.id} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
