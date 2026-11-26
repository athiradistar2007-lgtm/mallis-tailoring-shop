import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import { SHOP, NAV_LINKS, waLink } from '../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label={SHOP.name}>
          <span className="brand-mark">M</span>
          <span className="brand-text">Malli&apos;s <small>Tailoring Shop</small></span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          <a href={waLink()} className="btn-luxe btn-gold nav-cta d-lg-none" target="_blank" rel="noreferrer">
            <FaWhatsapp /> WhatsApp
          </a>
        </nav>

        <a href={waLink()} className="btn-luxe btn-gold nav-cta d-none d-lg-inline-flex" target="_blank" rel="noreferrer">
          <FaWhatsapp /> WhatsApp
        </a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
