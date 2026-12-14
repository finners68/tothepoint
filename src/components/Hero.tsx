import HeroScene from './HeroScene';

export default function Hero() {
  return (
    <section className="scene hero">
      <HeroScene />
      <div className="inner">
        <span className="label">New in town · now taking bookings</span>
        <h1 className="display">Stone walls, patios and gardens, built properly</h1>
        <p className="subhead">
          A new local stoneworks and landscaping team. Dry stone walling, paving, re-pointing and garden makeovers,
          done with care and finished cleanly.
        </p>
        <div className="cta">
          <a className="btn primary" href="#contact">Request a free quote</a>
          <a className="btn secondary" href="#services">Our services</a>
        </div>
      </div>
    </section>
  );
}
