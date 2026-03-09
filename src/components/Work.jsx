import { useState } from 'react';
import { useInView } from '../hooks';
import { PROJECTS } from '../data';
import styles from './Work.module.css';

export default function Work() {
  const [hovered, setHovered] = useState(null);
  const [ref, inView] = useInView(0.1);

  return (
    <section id="work" className={styles.section}>
      <div className={styles.header} ref={ref}>
        <span className={styles.tag}>Portfolio</span>
        <h2
          className={styles.title}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.8s 0.1s, transform 0.8s 0.1s',
          }}
        >
          Selected Work
        </h2>
        <p className={styles.desc}>A selection of recent projects we're proud of.</p>
      </div>

      <div className={styles.list}>
        {PROJECTS.map((p, i) => (
          <div
            key={i}
            className={styles.row}
            style={{
              borderTopColor: hovered === i ? p.accent : undefined,
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(20px)',
              transition: `opacity 0.6s ${i * 0.07 + 0.3}s, transform 0.6s ${i * 0.07 + 0.3}s, border-top-color 0.3s`,
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            data-hover
          >
            <span className={styles.rowNum}>{p.num}</span>

            <div className={styles.rowInfo}>
              <h3
                className={styles.rowTitle}
                style={{ color: hovered === i ? p.accent : undefined }}
              >
                {p.title}
              </h3>
              <span className={styles.rowCat}>{p.category}</span>
            </div>

            <p className={styles.rowDesc}>{p.description}</p>

            <div className={styles.rowRight}>
              <div className={styles.metrics}>
                {p.metrics.map((m) => (
                  <span key={m} className={styles.metric}>{m}</span>
                ))}
              </div>
              <div className={styles.rowMeta}>
                <span className={styles.rowYear}>{p.year}</span>
                <span
                  className={styles.rowArrow}
                  style={{ color: p.accent, opacity: hovered === i ? 1 : 0.25 }}
                >
                  →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
