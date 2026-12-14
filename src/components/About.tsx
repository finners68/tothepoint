import { values } from '../content';

export default function About() {
  return (
    <section className="band about" id="about">
      <div className="wrap">
        <div>
          <h2>A new business that wants to earn your recommendation</h2>
          <p>
            We've just started out, which means every customer matters to us. We'd rather do one job brilliantly than
            rush three. Small repairs get the same care as big builds.
          </p>
          <p>
            Being local, we're never far away, and we'll be walking past your wall for years to come, so we build it
            to last.
          </p>
          <a className="btn main" href="#contact">Talk to us about your project</a>
        </div>
        <ul>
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
