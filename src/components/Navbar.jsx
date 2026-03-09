import { useState } from 'react';
import { useScrollY } from '../hooks';
import { NAV_LINKS } from '../data';
import styles from './Navbar.module.css';

export default function Navbar({ onNav }) {
  const scrollY = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 60;

  const handleNav = (link) => {
    onNav(link);
    setMenuOpen(false);
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <button className={styles.logo} onClick={() => handleNav('hero')} data-hover>
          <span className={styles.logoDiamond}>◆</span>
          <span className={styles.logoText}>LinkUp</span>
        </button>

        {/* Desktop Links */}
        <div className={`${styles.links} hide-mobile`}>
          {NAV_LINKS.map((l) => (
            <button key={l} className={styles.link} onClick={() => handleNav(l)} data-hover>
              {l}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button className={`${styles.cta} hide-mobile`} onClick={() => handleNav('Contact')} data-hover>
          Start a Project <span className={styles.ctaArrow}>→</span>
        </button>

        {/* Burger */}
        <button
          className={`${styles.burger} show-mobile`}
          onClick={() => setMenuOpen(!menuOpen)}
          data-hover
          aria-label="Toggle menu"
        >
          <span className={`${styles.bl} ${menuOpen ? styles.bl1open : ''}`} />
          <span className={`${styles.bl} ${menuOpen ? styles.bl2open : ''}`} />
          <span className={`${styles.bl} ${menuOpen ? styles.bl3open : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <button key={l} className={styles.mobileLink} onClick={() => handleNav(l)} data-hover>
              {l}
            </button>
          ))}
          <button className={styles.mobileCta} onClick={() => handleNav('Contact')} data-hover>
            Start a Project →
          </button>
        </div>
      )}
    </nav>
  );
}
