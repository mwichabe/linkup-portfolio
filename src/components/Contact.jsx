import { useState } from 'react';
import { useInView } from '../hooks';
import styles from './Contact.module.css';

const BUDGETS = ['< $5k', '$5k–$15k', '$15k–$50k', '$50k+'];
const PROJECT_TYPES = ['Web App', 'Mobile App', 'E-Commerce', 'API / Backend', 'UI/UX Design', 'Other'];

export default function Contact() {
  const [ref, inView] = useInView(0.1);
  const [form, setForm] = useState({
    name: '', email: '', company: '', type: '', budget: '', message: '',
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Tell us about your project';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSent(true);
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.orb} />
      <div
        className={styles.inner}
        ref={ref}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(30px)',
          transition: 'opacity 0.9s, transform 0.9s',
        }}
      >
        {/* Left */}
        <div className={styles.left}>
          <span className={styles.tag}>Get In Touch</span>
          <h2 className={styles.title}>
            Let's Build Something<br />
            <span className={styles.accent}>Remarkable</span>
          </h2>
          <p className={styles.sub}>
            Have a project in mind? Drop us a message. We respond within 24 hours
            and will set up a free discovery call.
          </p>

          <div className={styles.contactList}>
            {[
              { icon: '◈', label: 'hello@linkup.io' },
              { icon: '◉', label: '+254 700 000 000' },
              { icon: '◎', label: 'Mombasa, Kenya' },
            ].map((c) => (
              <div key={c.label} className={styles.contactItem}>
                <span className={styles.contactIcon}>{c.icon}</span>
                <span>{c.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.socials}>
            {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
              <button key={s} className={styles.socialBtn} data-hover>{s} →</button>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <div className={styles.right}>
          {sent ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Message Sent!</h3>
              <p className={styles.successText}>
                Thanks for reaching out. We'll be in touch within 24 hours.
              </p>
              <button className={styles.resetBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', type: '', budget: '', message: '' }); }} data-hover>
                Send Another
              </button>
            </div>
          ) : (
            <div className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Name *</label>
                  <input
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={set('name')}
                    data-hover
                  />
                  {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder="jane@company.com"
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    data-hover
                  />
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Company</label>
                  <input className={styles.input} placeholder="Acme Corp" value={form.company} onChange={set('company')} data-hover />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Project Type</label>
                  <select className={styles.input} value={form.type} onChange={set('type')} data-hover>
                    <option value="">Select type...</option>
                    {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Budget Range</label>
                <div className={styles.budgetRow}>
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      className={`${styles.budgetBtn} ${form.budget === b ? styles.budgetActive : ''}`}
                      onClick={() => setForm((f) => ({ ...f, budget: b }))}
                      type="button"
                      data-hover
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Tell us about your project *</label>
                <textarea
                  className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder="We need a mobile app that allows customers to..."
                  value={form.message}
                  onChange={set('message')}
                  data-hover
                />
                {errors.message && <span className={styles.error}>{errors.message}</span>}
              </div>

              <button className={styles.submit} onClick={handleSubmit} data-hover>
                Send Message <span className={styles.submitArrow}>→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
