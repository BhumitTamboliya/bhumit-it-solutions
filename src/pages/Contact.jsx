import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import servicesData from '../data/servicesData';

const SERVICE_ID = 'service_fkm6ted';
const CONTACT_TEMPLATE_ID = 'template_b3k4eqi';
const AUTOREPLY_TEMPLATE_ID = 'template_eyd301m';
const PUBLIC_KEY = 'FAt8x6573-6WJ_tM_';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const faqs = [
  {
    q: 'How much does it cost?',
    a: "It depends on what you need — there's no one-size pricing. A landing page is very different from a full-stack app with a custom API and auth system. Reach out with what you have in mind and I'll give you a clear, honest estimate.",
  },
  {
    q: 'How long does a project take?',
    a: "A simple website might take 1–2 weeks. A full-stack web application with backend, auth, and admin panel is more likely 4–8 weeks. I'll give you a realistic timeline upfront — not a number designed to win the project.",
  },
  {
    q: 'Do you work with clients outside India?',
    a: "Yes. Most communication happens over email and video call, which works fine across timezones. I've worked async before and can accommodate timezone differences for calls.",
  },
  {
    q: 'What happens after delivery?',
    a: "I offer maintenance and support as a separate service if you want ongoing help. For one-off projects, I provide clean handover documentation so you're not dependent on me for basic updates.",
  },
  {
    q: 'Can you add AI features to an existing product?',
    a: "Yes — this is one of the more interesting things I do. If you have an existing web app and want to add LLM-powered features (search, automation, a smart assistant), I can integrate that without rebuilding everything from scratch.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setLoading(true);

    const templateParams = {
      from_name: form.name,
      reply_to: form.email,
      to_name: form.name,
      service: form.service || 'Not specified',
      message: form.message,
    };

    try {
      // Send inquiry to Bhumit
      await emailjs.send(SERVICE_ID, CONTACT_TEMPLATE_ID, templateParams, PUBLIC_KEY);
      // Send auto-reply to client
      await emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setSubmitted(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Something went wrong. Please try emailing directly at Tamboliyabhumit@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section style={{ padding: '4.5rem 0 3rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <motion.span className="section-eyebrow" {...fadeUp(0)}>Contact</motion.span>
          <motion.h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0.5rem 0 1rem' }} {...fadeUp(0.1)}>Let's Build Something</motion.h1>
          <motion.p style={{ color: 'var(--text-muted)', maxWidth: '500px', fontSize: '1.05rem' }} {...fadeUp(0.2)}>
            Tell me what you're working on. I'll reply within one business day.
          </motion.p>
        </div>
      </section>

      <section>
        <div className="container contact-inner">
          {/* Left: Contact Info */}
          <motion.div className="contact-info" {...fadeUp(0)}>
            <h2>Get in touch</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.95rem' }}>
              You're contacting Bhumit Tamboliya directly — the person who will work on your project.
            </p>

            <div className="contact-detail">
              <div className="contact-detail__icon"><FiMail /></div>
              <div>
                <div className="contact-detail__label">Email</div>
                <a href="mailto:Tamboliyabhumit@gmail.com" className="contact-detail__value">Tamboliyabhumit@gmail.com</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><FiPhone /></div>
              <div>
                <div className="contact-detail__label">Phone / WhatsApp</div>
                <a href="tel:+919875185951" className="contact-detail__value">+91 98751-85951</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon"><FiMapPin /></div>
              <div>
                <div className="contact-detail__label">Location</div>
                <span className="contact-detail__value">Jamnagar, Gujarat, India</span>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://linkedin.com/in/bhumit-tamboliya" target="_blank" rel="noreferrer" className="social-btn">
                <FiLinkedin /> LinkedIn
              </a>
              <a href="https://github.com/BhumitTamboliya" target="_blank" rel="noreferrer" className="social-btn">
                <FiGithub /> GitHub
              </a>
            </div>

            {/* Jamnagar Map */}
            <div className="contact-map">
              <iframe
                title="Jamnagar, Gujarat"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59270.44574519418!2d70.02923535!3d22.4707019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98e4e200001%3A0x7a1d70e6d56fd12f!2sJamnagar%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: 'var(--radius)', marginTop: '1.5rem' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div className="contact-form-wrap" {...fadeUp(0.12)}>
            {submitted ? (
              <div className="form-success">
                <div className="form-success__icon">✓</div>
                <h3>Message sent!</h3>
                <p>I'll get back to you within one business day.</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  Check your inbox — a confirmation email has been sent to you.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Raj Mehta" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="raj@example.com" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Interested In</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a service (optional)</option>
                    {servicesData.map(s => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Briefly describe your project or what you need help with..." />
                </div>

                {error && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius)', padding: '0.75rem 1rem', color: '#dc2626', fontSize: '0.88rem' }}>
                    {error}
                  </div>
                )}

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <motion.div {...fadeUp(0)}>
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Common questions</h2>
          </motion.div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <motion.div key={i} className={`faq-item${openFaq === i ? ' faq-item--open' : ''}`} {...fadeUp(i * 0.06)}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  {openFaq === i ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {openFaq === i && <div className="faq-answer"><p>{f.a}</p></div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .contact-inner {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 4rem;
          align-items: start;
          padding-top: 4rem;
          padding-bottom: 4rem;
        }
        .contact-info h2 { font-size: 1.5rem; margin-bottom: 0.5rem; }
        .contact-detail { display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 1.25rem; }
        .contact-detail__icon {
          width: 40px; height: 40px; background: #eff6ff; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: var(--accent); font-size: 1.1rem; flex-shrink: 0;
        }
        .contact-detail__label { font-size: 0.78rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; }
        .contact-detail__value { font-family: var(--font-head); font-weight: 500; color: var(--text-primary); transition: color var(--transition); display: block; }
        .contact-detail__value:hover { color: var(--accent); }
        .contact-socials { display: flex; gap: 0.75rem; margin-top: 1.5rem; }
        .social-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.55rem 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius);
          font-size: 0.88rem; font-family: var(--font-head); font-weight: 500;
          color: var(--text-primary);
          transition: all var(--transition);
        }
        .social-btn:hover { border-color: var(--accent); color: var(--accent); background: #eff6ff; }
        .contact-map iframe { display: block; }

        .contact-form-wrap {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 2.25rem;
        }
        .contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.45rem; }
        .form-group label { font-size: 0.87rem; font-weight: 600; font-family: var(--font-head); color: var(--text-primary); }
        .form-group input, .form-group select, .form-group textarea {
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 0.7rem 1rem;
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--text-primary);
          background: var(--bg);
          transition: border-color var(--transition), box-shadow var(--transition);
          outline: none;
          width: 100%;
          resize: vertical;
        }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
        }
        .form-group input::placeholder, .form-group textarea::placeholder { color: #cbd5e1; }
        button:disabled { opacity: 0.65; cursor: not-allowed; }

        .form-success { text-align: center; padding: 3rem 1rem; }
        .form-success__icon {
          width: 60px; height: 60px; background: #f0fdfa; border: 2px solid var(--teal);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; color: var(--teal); margin: 0 auto 1.25rem;
        }
        .form-success h3 { font-size: 1.3rem; margin-bottom: 0.5rem; }
        .form-success p { color: var(--text-muted); }

        .faq-list { display: flex; flex-direction: column; gap: 0; margin-top: 2rem; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
        .faq-item { border-bottom: 1px solid var(--border); }
        .faq-item:last-child { border-bottom: none; }
        .faq-question {
          width: 100%; display: flex; justify-content: space-between; align-items: center;
          padding: 1.25rem 1.5rem; font-family: var(--font-head); font-weight: 600; font-size: 0.95rem;
          background: var(--surface); border: none; cursor: pointer; text-align: left;
          color: var(--text-primary); transition: background var(--transition);
          gap: 1rem;
        }
        .faq-question:hover { background: var(--bg); }
        .faq-item--open .faq-question { color: var(--accent); background: #eff6ff; }
        .faq-answer { padding: 0 1.5rem 1.25rem; background: #eff6ff; }
        .faq-answer p { color: var(--text-muted); font-size: 0.93rem; line-height: 1.75; }

        @media (max-width: 768px) {
          .contact-inner { grid-template-columns: 1fr; gap: 2rem; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}