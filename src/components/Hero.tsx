import { business } from '../business';
import StoneTexture from './StoneTexture';

export default function Hero() {
  return (
    <section className="scene hero">
      <StoneTexture />
      <div className="inner">
        <span className="label">Stonework &amp; Landscaping · {business.area}</span>
        <h1 className="display">Expert stonework and landscaping across {business.area}</h1>
        <p className="subhead">
          Stone walls, patios, driveways and landscaping, built to a high standard by a team with over nine years'
          combined experience.
        </p>
        <div className="cta">
          <a className="btn primary" href="#contact">Request a free quote</a>
          <a className="btn secondary" href={`tel:${business.phone.dial}`}>Call {business.phone.display}</a>
        </div>
      </div>
    </section>
  );
}
