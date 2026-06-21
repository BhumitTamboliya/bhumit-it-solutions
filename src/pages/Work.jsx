import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay },
});

const projects = [
  {
    title: 'CodeSense AI',
    type: 'Full Stack · AI Integration',
    problem: 'Code review in small teams is slow and inconsistent — bugs get missed, security vulnerabilities go unnoticed, and there\'s no structured way to track quality over time.',
    approach: 'Built a full-stack platform that lets developers paste or upload code and receive AI-powered analysis using Groq\'s Llama 3.3 70B model. The platform includes side-by-side file comparison, a quality scoring system, and categorised issue detection (bugs, security, performance, style).',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Groq AI (Llama 3.3 70B)', 'JWT', 'REST API', 'Vite'],
    live: 'https://code-sense-ai-j4yk.vercel.app/',
    github: 'https://github.com/BhumitTamboliya/Codesense-Ai',
    highlight: 'Research on this project accepted at IndiaCom-2026.',
  },
  {
    title: 'Women Safety Emergency Web App',
    type: 'Full Stack · Real-Time · Socket.io',
    problem: 'Emergency situations require fast, reliable communication — but most safety tools are either too complex or don\'t work well in real network conditions.',
    approach: 'Built a production-ready platform with three user roles (user, volunteer, admin) and real-time bidirectional communication via Socket.io. The SOS system sends live GPS coordinates, triggers email alerts via Nodemailer, and displays all active cases on an admin dashboard with Leaflet Maps.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Leaflet Maps', 'Nodemailer', 'JWT'],
    live: 'https://woman-safety-six.vercel.app',
    github: 'https://github.com/BhumitTamboliya/woman-safety',
    highlight: 'BCA capstone project. Deployed and publicly accessible.',
  },
];

export default function Work() {
  return (
    <>
      <section style={{ padding: '4.5rem 0 3rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <motion.span className="section-eyebrow" {...fadeUp(0)}>Portfolio</motion.span>
          <motion.h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0.5rem 0 1rem' }} {...fadeUp(0.1)}>Our Work</motion.h1>
          <motion.p style={{ color: 'var(--text-muted)', maxWidth: '520px', fontSize: '1.05rem' }} {...fadeUp(0.2)}>
            Two production-deployed projects built from scratch, each solving a real problem with a real backend.
          </motion.p>
        </div>
      </section>

      <section>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {projects.map((p, i) => (
            <motion.article key={p.title} className="work-card" {...fadeUp(i * 0.1)}>
              <div className="work-card__header">
                <div>
                  <span className="work-type">{p.type}</span>
                  <h2 className="work-card__title">{p.title}</h2>
                  {p.highlight && <div className="work-highlight">{p.highlight}</div>}
                </div>
                <div className="work-card__links">
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
                    Live Demo <FiExternalLink />
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-outline">
                    <FiGithub /> GitHub
                  </a>
                </div>
              </div>

              <div className="work-card__body">
                <div className="work-section">
                  <h4>The Problem</h4>
                  <p>{p.problem}</p>
                </div>
                <div className="work-section">
                  <h4>The Approach</h4>
                  <p>{p.approach}</p>
                </div>
              </div>

              <div className="work-card__footer">
                <h4 style={{ marginBottom: '0.75rem', fontSize: '0.85rem' }}>Tech Stack</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <style>{`
        .work-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .work-card__header {
          padding: 2rem 2rem 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .work-type { font-size: 0.78rem; font-weight: 600; font-family: var(--font-head); color: var(--accent); letter-spacing: 0.06em; text-transform: uppercase; }
        .work-card__title { font-size: clamp(1.5rem, 3vw, 2rem); margin: 0.3rem 0 0.5rem; }
        .work-highlight {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--teal);
          background: #f0fdfa;
          border: 1px solid #99f6e4;
          border-radius: 99px;
          padding: 0.2rem 0.75rem;
        }
        .work-card__links { display: flex; gap: 0.75rem; flex-shrink: 0; }
        .work-card__body {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          border-top: 1px solid var(--border);
          margin-top: 1.5rem;
        }
        .work-section h4 { font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 0.6rem; }
        .work-section p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.75; }
        .work-card__footer { padding: 1.5rem 2rem; background: var(--bg); border-top: 1px solid var(--border); }
        .tech-tag { font-size: 0.78rem; font-weight: 500; font-family: var(--font-head); background: #eff6ff; color: var(--accent); padding: 0.25rem 0.65rem; border-radius: 99px; }

        @media (max-width: 640px) {
          .work-card__body { grid-template-columns: 1fr; gap: 1.25rem; }
          .work-card__header { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
