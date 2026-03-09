import { NAV_LINKS } from '../data';
import styles from './Footer.module.css';

export default function Footer({ onNav }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoDot}>◆</span>
            <span className={styles.logoText}>LinkUp</span>
          </div>
          <p className={styles.tagline}>
            Web & Mobile Solutions for<br />Forward-Thinking Businesses
          </p>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Available for new projects
          </div>
        </div>

        <div className={styles.linksCol}>
          <h5 className={styles.colTitle}>Navigation</h5>
          {NAV_LINKS.map((l) => (
            <button key={l} className={styles.link} onClick={() => onNav(l)} data-hover>{l}</button>
          ))}
        </div>

        <div className={styles.linksCol}>
          <h5 className={styles.colTitle}>Services</h5>
          {['Web Development', 'Mobile Apps', 'UI/UX Design', 'API & Backend', 'Cloud & DevOps'].map((s) => (
            <button key={s} className={styles.link} onClick={() => onNav('Services')} data-hover>{s}</button>
          ))}
        </div>

        <div className={styles.linksCol}>
          <h5 className={styles.colTitle}>Contact</h5>
          <p className={styles.contactLine}>hello@linkup.io</p>
          <p className={styles.contactLine}>+254 700 000 000</p>
          <p className={styles.contactLine}>Mombasa, Kenya</p>
          <div className={styles.socials}>
            {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
              <button key={s} className={styles.socialBtn} data-hover>{s[0]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© 2025 LinkUp. All rights reserved.</span>
        <span>Built with ❤ in Mombasa, Kenya</span>
      </div>
    </footer>
  );
}
