import { business } from '../business';
import { stats, team } from '../content';

export default function About() {
  return (
    <section className="band tint" id="about">
      <div className="wrap">
        <div className="split">
          <div>
            <span className="label eyebrow">About us</span>
            <h2>Experienced craftsmen, based in {business.area}</h2>
            <p className="body-lg">
              To The Point Stonework &amp; Landscaping is run by Tom and Fin, who worked together for a year before
              establishing the business. Between them they bring over nine years of hands-on experience in stonework
              and landscaping.
            </p>
            <p className="body-lg">
              Our aim is simple: workmanship you can rely on, at a fair price, on every project we take on.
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
      </div>
    </section>
  );
}
