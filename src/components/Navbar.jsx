import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import servicesData from '../data/servicesData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          Bhumit IT Solutions
        </Link>

        <nav className="navbar__links" aria-label="Main navigation">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} end>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              className="nav-link nav-dropdown__trigger"
              onClick={() => setServicesOpen(v => !v)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services <FiChevronDown className={`chevron${servicesOpen ? ' chevron--open' : ''}`} />
            </button>
            {servicesOpen && (
              <div className="nav-dropdown__menu" role="menu">
                {servicesData.map(s => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="nav-dropdown__item" role="menuitem">
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/work" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Work</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </nav>

        <Link to="/contact" className="btn-primary navbar__cta">Get a Quote</Link>

        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          <NavLink to="/" className="mobile-link" end>Home</NavLink>
          <NavLink to="/about" className="mobile-link">About</NavLink>
          <div className="mobile-section-label">Services</div>
          {servicesData.map(s => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="mobile-link mobile-link--sub">{s.title}</Link>
          ))}
          <NavLink to="/work" className="mobile-link">Work</NavLink>
          <NavLink to="/contact" className="mobile-link">Contact</NavLink>
          <Link to="/contact" className="btn-primary mobile-cta">Get a Quote</Link>
        </div>
      )}

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(250,250,248,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid transparent;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .navbar--scrolled {
          border-bottom-color: var(--border);
          box-shadow: var(--shadow-sm);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          height: 68px;
          gap: 2rem;
        }
        .navbar__logo {
          font-family: var(--font-head);
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text-primary);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .navbar__links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-left: auto;
        }
        .nav-link {
          font-family: var(--font-head);
          font-weight: 500;
          font-size: 0.92rem;
          color: var(--text-muted);
          padding: 0.45rem 0.75rem;
          border-radius: 6px;
          border: none;
          background: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          transition: color var(--transition), background var(--transition);
        }
        .nav-link:hover, .nav-link.active { color: var(--accent); background: #eff6ff; }
        .chevron { transition: transform 0.2s; font-size: 0.85em; }
        .chevron--open { transform: rotate(180deg); }
        .nav-dropdown { position: relative; }
        .nav-dropdown__menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          box-shadow: var(--shadow-md);
          min-width: 240px;
          padding: 0.4rem;
          display: grid;
          gap: 1px;
        }
        .nav-dropdown__item {
          display: block;
          padding: 0.55rem 0.85rem;
          font-size: 0.9rem;
          color: var(--text-primary);
          border-radius: 6px;
          transition: background var(--transition), color var(--transition);
        }
        .nav-dropdown__item:hover { background: #eff6ff; color: var(--accent); }
        .navbar__cta { font-size: 0.88rem; padding: 0.6rem 1.2rem; }
        .navbar__hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          padding: 0.25rem;
          margin-left: auto;
        }
        .navbar__mobile {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 1rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .mobile-link {
          display: block;
          padding: 0.65rem 0.5rem;
          font-family: var(--font-head);
          font-weight: 500;
          font-size: 1rem;
          color: var(--text-primary);
          border-radius: 6px;
          transition: background var(--transition), color var(--transition);
        }
        .mobile-link:hover { background: #eff6ff; color: var(--accent); }
        .mobile-link--sub { font-size: 0.9rem; color: var(--text-muted); padding-left: 1rem; }
        .mobile-section-label {
          font-family: var(--font-head);
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          padding: 0.75rem 0.5rem 0.2rem;
          margin-top: 0.25rem;
        }
        .mobile-cta { margin-top: 1rem; text-align: center; justify-content: center; }
        @media (max-width: 820px) {
          .navbar__links, .navbar__cta { display: none; }
          .navbar__hamburger { display: flex; }
        }
      `}</style>
    </header>
  );
}
