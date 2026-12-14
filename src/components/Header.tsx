import { business } from '../business';
import Logo from './Logo';

const links = [
  ['#services', 'Services'],
  ['#how', 'How it works'],
  ['#about', 'About'],
  ['#faq', 'FAQ'],
] as const;

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label={`${business.name}, home`}>
          <Logo />
          <span>
            {business.name}
            <small>{business.tagline}</small>
          </span>
        </a>
        <nav aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="btn main" href="#contact">Free quote</a>
      </div>
    </header>
  );
}
