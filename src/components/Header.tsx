import { useState } from 'react';
import { business } from '../business';
import Logo from './Logo';

const links = [
  ['#services', 'Services'],
  ['#how', 'How it works'],
  ['#about', 'About'],
  ['#faq', 'FAQ'],
  ['#contact', 'Contact'],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#top" aria-label={`${business.name}, home`}>
          <Logo />
          <span>
            <b>{business.name}</b>
            <small>{business.tagline}</small>
          </span>
        </a>
        <nav id="main-nav" aria-label="Main" className={open ? 'open' : undefined}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn primary" href="#contact">Free quote</a>
        <button className="menu" type="button" aria-expanded={open} aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
