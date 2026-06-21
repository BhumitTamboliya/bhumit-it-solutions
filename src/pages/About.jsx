import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] },
});

const skills = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Next.js',
  'AI / LLM Integration', 'REST APIs', 'Socket.io', 'JWT Auth',
  'TypeScript', 'Python', 'Git & GitHub', 'Vercel', 'Render',
];

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <motion.span className="section-eyebrow" {...fadeUp(0)}>About</motion.span>
          <motion.h1 {...fadeUp(0.1)}>The person who builds your product</motion.h1>
          <motion.p className="about-hero__sub" {...fadeUp(0.2)}>
            Solo operation. Direct contact. No layers between you and the person writing your code.
          </motion.p>
        </div>
      </section>

      <section className="about-story">
        <div className="container about-story__inner">
          <motion.div className="about-story__avatar" {...fadeUp(0)}>
            <div className="avatar-placeholder">
              <span>BT</span>
            </div>
            <div className="about-story__badge">
              <strong>Bhumit Tamboliya</strong>
              <span>Full Stack Developer · Gujarat, India</span>
            </div>
          </motion.div>

          <motion.div className="about-story__text" {...fadeUp(0.12)}>
            <h2>BCA Graduate. MERN Specialist. AI Researcher.</h2>
            <p>
              I'm Bhumit Tamboliya — a full-stack developer and the founder behind Bhumit IT Solutions. I graduated with a BCA from Lovely Professional University in 2026, and have spent my time since building real, production-deployed applications using the MERN stack.
            </p>
            <p>
              Beyond web development, I work hands-on with AI integration — specifically Groq (Llama 3), Gemini API, and LLM-based tooling. My research on AI-assisted code review was accepted at IndiaCom-2026, which reflects genuine technical depth, not just surface-level API usage.
            </p>
            <p>
              I run Bhumit IT Solutions as a focused, solo practice. You work directly with me — not an account manager, not a junior assigned to your project after a sales call. That means faster decisions, honest conversations about what's possible, and delivery that reflects actual expertise.
            </p>

            <h3 style={{ marginTop: '2rem' }}>How I work</h3>
            <p>
              I believe the best client relationships are built on clarity, not salesmanship. I'll tell you what I can build well, what's outside scope, and what a realistic timeline looks like. No inflated promises.
            </p>
            <p>
              Projects start with a proper scoping conversation. Development happens in the open — you get updates, you can ask questions at any point, and nothing ships without your approval.
            </p>

            <Link to="/contact" className="btn-primary" style={{ marginTop: '2rem', width: 'fit-content', display: 'inline-flex' }}>
              Let's talk about your project <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="about-skills" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <motion.div {...fadeUp(0)}>
            <span className="section-eyebrow">Technical Skills</span>
            <h2 className="section-title">Stack snapshot</h2>
          </motion.div>
          <motion.div className="skills-grid" {...fadeUp(0.1)}>
            {skills.map(s => (
              <div key={s} className="skill-chip">{s}</div>
            ))}
          </motion.div>
        </div>
      </section>

      <style>{`
        .about-hero { padding: 4.5rem 0 3rem; }
        .about-hero h1 { font-size: clamp(2rem, 4vw, 3rem); margin: 0.5rem 0 1rem; }
        .about-hero__sub { color: var(--text-muted); font-size: 1.05rem; max-width: 520px; }

        .about-story__inner {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 4rem;
          align-items: start;
        }
        .about-story__avatar { display: flex; flex-direction: column; align-items: center; gap: 1.25rem; }
        .avatar-placeholder {
          width: 160px; height: 160px;
          background: linear-gradient(135deg, #2563EB, #0D9488);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-head);
          font-size: 2.5rem;
          font-weight: 700;
          color: #fff;
        }
        .about-story__badge {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 1rem 1.25rem;
          text-align: center;
          width: 100%;
        }
        .about-story__badge strong { display: block; font-family: var(--font-head); font-size: 0.95rem; margin-bottom: 0.25rem; }
        .about-story__badge span { font-size: 0.82rem; color: var(--text-muted); }

        .about-story__text h2 { font-size: 1.7rem; margin-bottom: 1.25rem; }
        .about-story__text h3 { font-size: 1.1rem; }
        .about-story__text p { color: var(--text-muted); margin-bottom: 1.1rem; line-height: 1.75; }

        .skills-grid { display: flex; flex-wrap: wrap; gap: 0.65rem; margin-top: 2rem; }
        .skill-chip {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 99px;
          padding: 0.45rem 1rem;
          font-size: 0.88rem;
          font-family: var(--font-head);
          font-weight: 500;
          color: var(--text-primary);
          transition: border-color var(--transition), color var(--transition), background var(--transition);
        }
        .skill-chip:hover { border-color: var(--accent); color: var(--accent); background: #eff6ff; }

        @media (max-width: 768px) {
          .about-story__inner { grid-template-columns: 1fr; gap: 2rem; }
          .about-story__avatar { flex-direction: row; align-items: center; }
          .avatar-placeholder { width: 80px; height: 80px; font-size: 1.5rem; flex-shrink: 0; }
          .about-story__badge { text-align: left; }
        }
      `}</style>
    </>
  );
}
