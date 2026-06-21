import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import servicesData from '../data/servicesData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] },
});

const trustMarkers = [
  { title: 'Full Stack Expertise', desc: 'MERN stack from day one — MongoDB, Express, React, Node.js — deployed and production-tested.' },
  { title: 'AI-Powered Solutions', desc: 'Hands-on with Groq, Llama 3, and Gemini API. Research accepted at IndiaCom-2026.' },
  { title: 'Direct Communication', desc: 'You work with the founder, not an account manager. No handoffs, no guessing games.' },
  { title: 'Fast & Reliable Delivery', desc: 'Solo operation means lean, focused delivery without agency overhead or delays.' },
];

const projects = [
  {
    title: 'CodeSense AI',
    desc: 'AI-powered code review platform that detects bugs, security vulnerabilities, and quality issues using Groq AI (Llama 3.3 70B).',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Groq AI', 'JWT'],
    live: 'https://code-sense-ai-j4yk.vercel.app/',
    github: 'https://github.com/BhumitTamboliya/Codesense-Ai',
  },
  {
    title: 'Women Safety Emergency App',
    desc: 'Production-ready full-stack platform with real-time SOS alerts and live GPS location sharing via Socket.io and Leaflet Maps.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
    live: 'https://woman-safety-six.vercel.app',
    github: 'https://github.com/BhumitTamboliya/woman-safety',
  },
];


function NodeGraph() {
  return (
    <svg
      viewBox="0 0 720 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="hero-graph"
      style={{ width: '100%', maxWidth: '460px' }}
    >
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <filter id="blur1">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="blur2">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <style>{`
        .edge { stroke: #2563EB; stroke-opacity: 0.28; stroke-width: 1.8; }
        .spin { animation: spinOrbit 12s linear infinite; transform-box: fill-box; transform-origin: 370px 195px; }
        @keyframes spinOrbit { to { transform: rotate(360deg); } }
        .travel  { stroke-dasharray: 6 200; animation: travelDash 2.8s linear infinite; }
        .travel2 { stroke-dasharray: 6 200; animation: travelDash 2.8s linear infinite 0.9s; }
        .travel3 { stroke-dasharray: 6 200; animation: travelDash 2.8s linear infinite 1.8s; }
        @keyframes travelDash { to { stroke-dashoffset: -206; } }
        .pulse  { animation: pulseOut 3s ease-in-out infinite;       transform-box: fill-box; transform-origin: center; }
        .pulse2 { animation: pulseOut 3s ease-in-out infinite 0.5s;  transform-box: fill-box; transform-origin: center; }
        .pulse3 { animation: pulseOut 3s ease-in-out infinite 1s;    transform-box: fill-box; transform-origin: center; }
        .pulse4 { animation: pulseOut 3s ease-in-out infinite 1.5s;  transform-box: fill-box; transform-origin: center; }
        .pulse5 { animation: pulseOut 3s ease-in-out infinite 2s;    transform-box: fill-box; transform-origin: center; }
        .pulse6 { animation: pulseOut 3s ease-in-out infinite 2.5s;  transform-box: fill-box; transform-origin: center; }
        @keyframes pulseOut { 0% { r: 9; opacity: 0.4; } 60% { r: 24; opacity: 0; } 100% { r: 9; opacity: 0; } }
        .centerPulse { animation: centerBreath 2.5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        @keyframes centerBreath { 0%,100% { r: 42; opacity: 0.12; } 50% { r: 58; opacity: 0.22; } }
      `}</style>

      {/* Ambient glow */}
      <ellipse cx="370" cy="195" rx="240" ry="170" fill="url(#bgGlow)" />

      {/* Center breathing glow */}
      <circle cx="370" cy="195" r="42" fill="#2563EB" className="centerPulse" filter="url(#blur2)" />

      {/* Spinning orbit ring */}
      <ellipse cx="370" cy="195" rx="195" ry="155" stroke="#2563EB" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="4 8" className="spin" />

      {/* Outer ring edges */}
      <line x1="260" y1="95" x2="480" y2="80" className="edge" />
      <line x1="480" y1="80" x2="595" y2="195" className="edge" />
      <line x1="595" y1="195" x2="480" y2="310" className="edge" />
      <line x1="480" y1="310" x2="255" y2="300" className="edge" />
      <line x1="255" y1="300" x2="128" y2="195" className="edge" />
      <line x1="128" y1="195" x2="260" y2="95" className="edge" />

      {/* Spoke edges to center */}
      <line x1="260" y1="95" x2="370" y2="195" className="edge" />
      <line x1="480" y1="80" x2="370" y2="195" className="edge" />
      <line x1="595" y1="195" x2="370" y2="195" className="edge" />
      <line x1="480" y1="310" x2="370" y2="195" className="edge" />
      <line x1="255" y1="300" x2="370" y2="195" className="edge" />
      <line x1="128" y1="195" x2="370" y2="195" className="edge" />

      {/* Traveling dots */}
      <line x1="260" y1="95" x2="370" y2="195" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" className="travel" />
      <line x1="595" y1="195" x2="370" y2="195" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" className="travel2" />
      <line x1="255" y1="300" x2="370" y2="195" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" className="travel3" />

      {/* Outer nodes */}
      {[
        { cx: 260, cy: 95, cls: 'pulse' },
        { cx: 480, cy: 80, cls: 'pulse2' },
        { cx: 595, cy: 195, cls: 'pulse3' },
        { cx: 480, cy: 310, cls: 'pulse4' },
        { cx: 255, cy: 300, cls: 'pulse5' },
        { cx: 128, cy: 195, cls: 'pulse6' },
      ].map(({ cx, cy, cls }) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={9} fill="white" stroke="#2563EB" strokeWidth="2.5" strokeOpacity="0.75" />
          <circle cx={cx} cy={cy} r={9} fill="none" stroke="#2563EB" strokeWidth="1" className={cls} />
        </g>
      ))}

      {/* Center node */}
      <circle cx="370" cy="195" r="28" fill="#2563EB" opacity="0.3" filter="url(#blur1)" />
      <circle cx="370" cy="195" r="17" fill="#2563EB" />
      <circle cx="370" cy="195" r="22" fill="none" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="370" cy="195" r="28" fill="none" stroke="#2563EB" strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <motion.span className="section-eyebrow" {...fadeUp(0)}>IT Solutions & Freelance Development</motion.span>
            <motion.h1 className="hero__headline" {...fadeUp(0.1)}>
              Your Trusted Partner for Web & AI-Powered Solutions
            </motion.h1>
            <motion.p className="hero__sub" {...fadeUp(0.2)}>
              Full-stack development, AI integration, and custom software — built by a specialist, not managed by layers. Direct communication, real expertise, clean delivery.
            </motion.p>
            <motion.div className="hero__actions" {...fadeUp(0.3)}>
              <Link to="/contact" className="btn-primary">Start a Project <FiArrowRight /></Link>
              <Link to="/work" className="btn-outline">View Our Work</Link>
            </motion.div>
          </div>
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <NodeGraph />
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <motion.div className="section-header" {...fadeUp(0)}>
            <span className="section-eyebrow">What We Offer</span>
            <h2 className="section-title">Services built around your business</h2>
            <p className="section-subtitle">From landing pages to full-stack AI applications — each service is scoped to what you actually need.</p>
          </motion.div>
          <div className="services-grid">
            {servicesData.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.slug} {...fadeUp(i * 0.06)}>
                  <Link to={`/services/${s.slug}`} className="service-card">
                    <div className="service-card__icon"><Icon /></div>
                    <h3 className="service-card__title">{s.title}</h3>
                    <p className="service-card__desc">{s.tagline}</p>
                    <span className="service-card__cta">Learn more <FiArrowRight /></span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="container">
          <motion.div className="section-header" {...fadeUp(0)}>
            <span className="section-eyebrow">Why Work With Us</span>
            <h2 className="section-title">Built on trust, not on promises</h2>
          </motion.div>
          <div className="trust-grid">
            {trustMarkers.map((m, i) => (
              <motion.div key={m.title} className="trust-card" {...fadeUp(i * 0.1)}>
                <div className="trust-card__dot" />
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process">
        <div className="container">
          <motion.div className="section-header" {...fadeUp(0)}>
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">A simple, clear process</h2>
          </motion.div>
          <div className="process-steps">
            {['Discuss', 'Build', 'Deliver'].map((step, i) => (
              <motion.div key={step} className="process-step" {...fadeUp(i * 0.12)}>
                <div className="process-step__num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{step}</h3>
                <p>
                  {i === 0 && 'We talk through your project, your goals, and what a successful outcome looks like. No sales pitch — just a genuine conversation.'}
                  {i === 1 && 'Development happens in the open. You get regular updates, you can ask questions, and nothing goes to production without your sign-off.'}
                  {i === 2 && 'Clean deployment, documentation, and a handover you can actually use. Post-delivery support is available if you need it.'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="featured-work">
        <div className="container">
          <motion.div className="section-header" {...fadeUp(0)}>
            <span className="section-eyebrow">Featured Work</span>
            <h2 className="section-title">Projects built from scratch</h2>
          </motion.div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <motion.div key={p.title} className="project-card" {...fadeUp(i * 0.12)}>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tech">
                  {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
                <div className="project-card__links">
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">Live Demo <FiExternalLink /></a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-outline"><FiGithub /> GitHub</a>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/work" className="btn-outline">View All Work <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <motion.div className="cta-banner__inner" {...fadeUp(0)}>
            <h2>Have a project in mind?</h2>
            <p>Let's talk about what you need and figure out the best way to build it.</p>
            <Link to="/contact" className="btn-primary">Let's build it together <FiArrowRight /></Link>
          </motion.div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero { padding: 5rem 0 4rem; }
        .hero__headline { font-size: clamp(2rem, 4.5vw, 3.2rem); margin: 0.5rem 0 1.1rem; }
        .hero__sub { color: var(--text-muted); font-size: 1.05rem; max-width: 480px; margin-bottom: 2rem; }
        .hero__actions { display: flex; gap: 1rem; flex-wrap: wrap; }
        .hero__inner { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 2rem; }
.hero__visual { display: flex; justify-content: center; align-items: center; }
.hero-graph { width: 100%; max-width: 100%; }
        

        /* Services */
        .section-header { margin-bottom: 3rem; }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .service-card {
          display: flex; flex-direction: column;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          transition: box-shadow var(--transition), transform var(--transition), border-color var(--transition);
        }
        .service-card:hover { box-shadow: var(--shadow-md); transform: translateY(-3px); border-color: #bfdbfe; }
        .service-card__icon {
          width: 44px; height: 44px;
          background: #eff6ff;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: var(--accent); font-size: 1.3rem;
          margin-bottom: 1rem;
        }
        .service-card__title { font-size: 1rem; margin-bottom: 0.4rem; }
        .service-card__desc { color: var(--text-muted); font-size: 0.88rem; flex: 1; margin-bottom: 1rem; }
        .service-card__cta { display: flex; align-items: center; gap: 0.35rem; font-size: 0.85rem; font-weight: 600; color: var(--accent); font-family: var(--font-head); }

        /* Why Us */
        .why-us { background: var(--surface); }
        .trust-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 2rem; }
        .trust-card { padding: 1.75rem; background: var(--bg); border-radius: var(--radius-lg); border: 1px solid var(--border); }
        .trust-card__dot { width: 10px; height: 10px; background: var(--accent); border-radius: 50%; margin-bottom: 1rem; }
        .trust-card h3 { font-size: 1rem; margin-bottom: 0.5rem; }
        .trust-card p { color: var(--text-muted); font-size: 0.9rem; }

        /* Process */
        .process-steps { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 2rem; }
        .process-step { padding: 2rem; background: var(--surface); border-radius: var(--radius-lg); border: 1px solid var(--border); position: relative; overflow: hidden; }
        .process-step__num {
          font-family: var(--font-head); font-size: 3.5rem; font-weight: 700;
          color: #eff6ff; position: absolute; top: -0.5rem; right: 1rem; line-height: 1;
        }
        .process-step h3 { font-size: 1.15rem; margin-bottom: 0.6rem; position: relative; }
        .process-step p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.65; position: relative; }

        /* Work */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); gap: 1.5rem; }
        .project-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; transition: box-shadow var(--transition); }
        .project-card:hover { box-shadow: var(--shadow-md); }
        .project-card__title { font-size: 1.3rem; margin-bottom: 0.6rem; }
        .project-card__desc { color: var(--text-muted); margin-bottom: 1.25rem; font-size: 0.95rem; }
        .project-card__tech { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
        .tech-tag { font-size: 0.78rem; font-weight: 500; font-family: var(--font-head); background: #eff6ff; color: var(--accent); padding: 0.25rem 0.65rem; border-radius: 99px; }
        .project-card__links { display: flex; gap: 0.75rem; flex-wrap: wrap; }

        /* CTA Banner */
        .cta-banner { background: var(--accent); }
        .cta-banner__inner { text-align: center; padding: 1rem 0; }
        .cta-banner__inner h2 { color: #fff; font-size: clamp(1.6rem, 3vw, 2.2rem); margin-bottom: 0.75rem; }
        .cta-banner__inner p { color: rgba(255,255,255,0.8); font-size: 1.05rem; margin-bottom: 1.75rem; }
        .cta-banner .btn-primary { background: #fff; color: var(--accent); }
        .cta-banner .btn-primary:hover { background: #eff6ff; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }

        @media (max-width: 768px) {
          .hero__inner { grid-template-columns: 1fr; }
          .hero__visual { display: none; }
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
