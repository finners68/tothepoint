import { values } from '../content';

export default function About() {
  return (
    <section className="band tint" id="about">
      <div className="wrap split">
        <div>
          <span className="label eyebrow">About us</span>
          <h2>A new business that wants to earn your recommendation</h2>
          <p className="body-lg">
            We've just started out, so every job is a chance to show what we can do. We'd rather do one job
            brilliantly than rush three, and small repairs get the same care as big builds.
          </p>
          <p className="body-lg">
            Being local, we're never far away, and we'll be walking past your wall for years to come, so we build it
            to last.
          </p>
          <a className="btn primary" href="#contact">Talk to us about your project</a>
        </div>
        <ul className="values">
          {values.map((v) => (
            <li key={v.title}>
              <b>{v.title}</b>
              <span>{v.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
