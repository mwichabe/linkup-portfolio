import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

const WORDS = ['Web Apps', 'Mobile Apps', 'SaaS Platforms', 'API Systems', 'Digital Products'];

export default function Hero({ onNav }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % WORDS.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(cycle);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Background */}
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
        <div className={styles.vignette} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Software Studio · Est. 2018 · Mombasa, Kenya
        </div>

        <h1 className={styles.title}>
          We Build<br />
          <span className={styles.rotator}>
            <span className={`${styles.word} ${visible ? styles.wordIn : styles.wordOut}`}>
              {WORDS[wordIndex]}
            </span>
          </span>
          <br />
          <span className={styles.titleAccent}>That Ship</span>
        </h1>

        <p className={styles.subtitle}>
          LinkUp is a software company delivering world-class web and mobile solutions
          for ambitious businesses — from lean startups to enterprise teams.
        </p>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={() => onNav('Work')} data-hover>
            View Our Work
          </button>
          <button className={styles.btnSecondary} onClick={() => onNav('Contact')} data-hover>
            <span>Start a Project</span>
            <span className={styles.btnArrow}>→</span>
          </button>
        </div>

        {/* Floating cards */}
        <div className={styles.floatA}>
          <span>⚡</span>
          <div>
            <div className={styles.floatTitle}>Fast Delivery</div>
            <div className={styles.floatSub}>Avg 6-week MVP</div>
          </div>
        </div>
        <div className={styles.floatB}>
          <span>🏆</span>
          <div>
            <div className={styles.floatTitle}>98% Satisfaction</div>
            <div className={styles.floatSub}>120+ projects</div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className={styles.scrollCue}>
        <div className={styles.scrollBar} />
        <span className={styles.scrollLabel}>Scroll</span>
      </div>
    </section>
  );
}
