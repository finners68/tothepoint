import { business } from '../business';
import { stats, team } from '../content';

export default function About() {
  return (
    <section className="band tint" id="about">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="label eyebrow">About us</span>
            <h2>Two local lads building something of our own</h2>
            <p className="body-lg">
              We're Tom and Fin, based in {business.area}. After working together over the last year, we decided to
              go our own way and start To The Point Stonework &amp; Landscaping.
            </p>
            <p className="body-lg">
              We're young, hardworking and proud of what we do, and we want every job to be one we can point to.
            </p>
          </div>
          <ul className="people">
            {team.map((p) => (
              <li key={p.name}>
                <h3 className="h-md">{p.name}</h3>
                <span className="label eyebrow">{p.role}</span>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
          ))}
        </ul>
        <div className="refer">
          <p className="body-lg">
            At this stage, you're helping us as much as we're helping you. Any recommendations, referrals or support
            would be massively appreciated.
          </p>
          <a className="btn primary" href="#contact">Talk to us about a job</a>
        </div>
      </div>
    </section>
  );
}
