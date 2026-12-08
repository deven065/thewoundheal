import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { navLinks, phones, site } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label={`${site.name} home`}>
          <img src={site.logo} alt={site.name} width="102" height="54" />
        </a>

        <nav className={`main-nav${open ? ' open' : ''}`} id="main-nav" aria-label="Main">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-cta">
          <a href={`tel:${phones.nursing.tel}`} className="btn btn-outline">
            <Icon name="phone" />{phones.nursing.display.replace('+91 ', '')}
          </a>
          <a href="#book" className="btn btn-primary">Book a Home Visit</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
