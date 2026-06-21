import { Link } from 'react-router-dom';
import { FiLinkedin, FiGithub, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import servicesData from '../data/servicesData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">Bhumit IT Solutions</Link>
          <p className="footer__tagline">Full-stack development, AI integration, and custom software for businesses that need things built properly.</p>
          <div className="footer__socials">
            <a href="https://linkedin.com/in/bhumit-tamboliya" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="https://github.com/BhumitTamboliya" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href="mailto:Tamboliyabhumit@gmail.com" aria-label="Email"><FiMail /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/work">Our Work</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            {servicesData.map(s => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            <li><FiMail /> <a href="mailto:Tamboliyabhumit@gmail.com">Tamboliyabhumit@gmail.com</a></li>
            <li><FiPhone /> <a href="tel:+919875185951">+91 98751-85951</a></li>
            <li><FiMapPin /> Gujarat, India</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Bhumit IT Solutions. Sole proprietorship operated by Bhumit Tamboliya.</span>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--text-primary);
          color: rgba(255,255,255,0.75);
          padding-top: 4rem;
          margin-top: auto;
        }
        .footer__inner {
          display: grid;
          grid-template-columns: 2fr 1fr 1.4fr 1.4fr;
          gap: 3rem;
          padding-bottom: 3rem;
        }
        .footer__logo {
          font-family: var(--font-head);
          font-weight: 700;
          font-size: 1.1rem;
          color: #fff;
          display: block;
          margin-bottom: 0.75rem;
        }
        .footer__tagline { font-size: 0.9rem; line-height: 1.65; margin-bottom: 1.25rem; }
        .footer__socials { display: flex; gap: 0.75rem; }
        .footer__socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px; height: 36px;
          border-radius: 8px;
          background: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.75);
          font-size: 1.1rem;
          transition: background var(--transition), color var(--transition);
        }
        .footer__socials a:hover { background: var(--accent); color: #fff; }
        .footer__col h4 {
          font-family: var(--font-head);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          margin-bottom: 1rem;
        }
        .footer__col ul { display: flex; flex-direction: column; gap: 0.5rem; }
        .footer__col ul li a {
          font-size: 0.9rem;
          color: rgba(255,255,255,0.7);
          transition: color var(--transition);
        }
        .footer__col ul li a:hover { color: #fff; }
        .footer__contact { gap: 0.75rem !important; }
        .footer__contact li {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.9rem;
          color: rgba(255,255,255,0.7);
        }
        .footer__contact li svg { margin-top: 3px; flex-shrink: 0; }
        .footer__contact li a { color: rgba(255,255,255,0.7); transition: color var(--transition); }
        .footer__contact li a:hover { color: #fff; }
        .footer__bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding: 1.25rem 0;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.4);
        }
        @media (max-width: 900px) {
          .footer__inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
          .footer__brand { grid-column: 1 / -1; }
        }
        @media (max-width: 500px) {
          .footer__inner { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
