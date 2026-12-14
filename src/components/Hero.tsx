import HeroScene from './HeroScene';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <span className="new">New in town · taking bookings now</span>
          <h1>Stone walls, patios and gardens, built properly</h1>
          <p>
            We're a new local stoneworks and landscaping team. Dry stone walling, paving, re-pointing and garden
            makeovers, done with care and finished cleanly. Every job gets our full attention.
          </p>
          <div className="cta">
            <a className="btn main" href="#contact">Get a free quote</a>
            <a className="btn ghost" href="#services">See what we do</a>
          </div>
        </div>
        <div className="art">
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
