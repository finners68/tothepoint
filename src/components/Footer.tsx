import { business, fullName } from '../business';
import { services } from '../content';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <a className="logo" href="#top" aria-label={`${business.name}, back to top`}>
              <Logo />
              <span><b>{business.name}</b><small>{business.tagline}</small></span>
            </a>
            <p style={{ marginTop: 20 }}>
              Stonework and landscaping across {business.area}. Free, no-obligation quotes on all projects.
            </p>
          </div>
          <div>
            <h4 className="label">Services</h4>
            <ul className="two">{services.map((s) => <li key={s.id}><a href="#services">{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="label">Contact</h4>
            <ul>
              <li><a href={`tel:${business.phone.dial}`}>{business.phone.display}</a></li>
              {business.email && <li><a href={`mailto:${business.email}`}>{business.email}</a></li>}
              {business.facebook && <li><a href={business.facebook} target="_blank" rel="noreferrer">Facebook</a></li>}
              <li>{business.area}</li>
            </ul>
          </div>
        </div>
        <div className="base">
          <span>© {new Date().getFullYear()} {fullName}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
