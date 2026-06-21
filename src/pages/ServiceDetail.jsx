import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import servicesData from '../data/servicesData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = servicesData.find(s => s.slug === slug);

  if (!service) return <Navigate to="/services/web-development" replace />;

  const Icon = service.icon;

  return (
    <>
      <section className="svc-hero">
        <div className="container svc-hero__inner">
          <motion.div {...fadeUp(0)}>
            <Link to="/" className="breadcrumb">Home</Link>
            <span className="breadcrumb-sep"> / </span>
            <span className="breadcrumb-current">Services</span>
            <span className="breadcrumb-sep"> / </span>
            <span className="breadcrumb-current">{service.title}</span>
          </motion.div>
          <motion.div className="svc-hero__icon" {...fadeUp(0.05)}><Icon /></motion.div>
          <motion.h1 {...fadeUp(0.1)}>{service.title}</motion.h1>
          <motion.p className="svc-hero__tagline" {...fadeUp(0.15)}>{service.tagline}</motion.p>
        </div>
      </section>

      <section className="svc-body">
        <div className="container svc-body__inner">
          <motion.div className="svc-overview" {...fadeUp(0)}>
            <h2>Overview</h2>
            <p>{service.description}</p>
          </motion.div>

          <div className="svc-details">
            <motion.div className="svc-card" {...fadeUp(0.08)}>
              <h3>What this includes</h3>
              <ul className="svc-includes">
                {service.includes.map(item => (
                  <li key={item}>
                    <FiCheck className="check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="svc-card" {...fadeUp(0.12)}>
              <h3>Who this is for</h3>
              <p>{service.whoFor}</p>

              <h3 style={{ marginTop: '1.5rem' }}>Tools & technologies</h3>
              <div className="svc-tools">
                {service.tools.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div className="svc-cta" {...fadeUp(0.15)}>
            <h3>Ready to discuss your project?</h3>
            <p>Tell me what you're working on and we'll figure out the best approach together.</p>
            <Link to="/contact" className="btn-primary">Discuss Your Project <FiArrowRight /></Link>
          </motion.div>
        </div>
      </section>

      <style>{`
        .svc-hero { padding: 3.5rem 0 4rem; background: var(--surface); border-bottom: 1px solid var(--border); }
        .svc-hero__inner { max-width: 720px; }
        .breadcrumb { color: var(--text-muted); font-size: 0.85rem; }
        .breadcrumb:hover { color: var(--accent); }
        .breadcrumb-sep, .breadcrumb-current { color: var(--text-muted); font-size: 0.85rem; }
        .svc-hero__icon {
          width: 60px; height: 60px;
          background: #eff6ff;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          color: var(--accent); font-size: 1.6rem;
          margin: 1.25rem 0 1rem;
        }
        .svc-hero h1 { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 0.75rem; }
        .svc-hero__tagline { color: var(--text-muted); font-size: 1.1rem; }

        .svc-body { padding: 4rem 0 5rem; }
        .svc-body__inner { max-width: 860px; display: flex; flex-direction: column; gap: 2.5rem; }
        .svc-overview h2 { font-size: 1.35rem; margin-bottom: 0.75rem; }
        .svc-overview p { color: var(--text-muted); line-height: 1.75; font-size: 1rem; }

        .svc-details { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .svc-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; }
        .svc-card h3 { font-size: 1rem; margin-bottom: 1rem; color: var(--text-primary); }
        .svc-card p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.7; }

        .svc-includes { display: flex; flex-direction: column; gap: 0.75rem; }
        .svc-includes li { display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.92rem; color: var(--text-muted); }
        .check-icon { color: var(--teal); margin-top: 3px; flex-shrink: 0; }

        .svc-tools { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.75rem; }
        .tech-tag { font-size: 0.78rem; font-weight: 500; font-family: var(--font-head); background: #eff6ff; color: var(--accent); padding: 0.25rem 0.65rem; border-radius: 99px; }

        .svc-cta {
          background: linear-gradient(135deg, #eff6ff, #f0fdfa);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
        }
        .svc-cta h3 { font-size: 1.3rem; margin-bottom: 0.6rem; }
        .svc-cta p { color: var(--text-muted); margin-bottom: 1.5rem; }

        @media (max-width: 640px) {
          .svc-details { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
