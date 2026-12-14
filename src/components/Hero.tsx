import { business } from '../business';
import HeroScene from './HeroScene';

export default function Hero() {
  return (
    <section className="scene hero">
      <HeroScene />
      <div className="inner">
        <span className="label">Stonework &amp; landscaping · {business.area}</span>
        <h1 className="display">Quality stonework and landscaping, whatever the size of the job</h1>
        <p className="subhead">
          We're Tom and Fin, two local lads with over 9 years of combined experience. Stone walls, patios, driveways,
          fencing and more, done properly at reasonable prices.
        </p>
        <div className="cta">
          <a className="btn primary" href="#contact">Get a free quote</a>
          <a className="btn secondary" href={`tel:${business.phone.dial}`}>Ring {business.phone.contact} · {business.phone.display}</a>
        </div>
      </div>
    </section>
  );
}
