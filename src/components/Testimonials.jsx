import { useState } from 'react';
import { useInView } from '../hooks';
import { TESTIMONIALS } from '../data';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView(0.2);

  const t = TESTIMONIALS[active];

  return (
    <section className={styles.section} ref={ref}>
      <div
        className={styles.inner}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(24px)',
          transition: 'opacity 0.8s, transform 0.8s',
        }}
      >
        <span className={styles.tag}>Client Feedback</span>

        <div className={styles.quoteWrap}>
          <div className={styles.quoteIcon}>"</div>
          <p className={styles.quote} key={active}>
            {t.quote}
          </p>
          <div className={styles.author}>
            <div
              className={styles.authorAvatar}
              style={{ background: t.color, color: '#04040C' }}
            >
              {t.initial}
            </div>
            <div>
              <div className={styles.authorName}>{t.name}</div>
              <div className={styles.authorRole}>{t.role}</div>
            </div>
          </div>
        </div>

        <div className={styles.dots}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => setActive(i)}
              data-hover
            />
          ))}
        </div>
      </div>
    </section>
  );
}
