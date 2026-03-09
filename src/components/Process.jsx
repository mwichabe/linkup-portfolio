import { useInView } from '../hooks';
import { PROCESS } from '../data';
import styles from './Process.module.css';

function ProcessCard({ item, index }) {
  const [ref, inView] = useInView(0.2);

  return (
    <div
      ref={ref}
      className={styles.card}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(28px)',
        transition: `opacity 0.7s ${index * 0.12}s, transform 0.7s ${index * 0.12}s`,
      }}
    >
      <div className={styles.stepNum}>{item.step}</div>
      <div className={styles.accent} />
      <h3 className={styles.stepTitle}>{item.title}</h3>
      <p className={styles.stepDesc}>{item.description}</p>
    </div>
  );
}

export default function Process() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="process" className={styles.section}>
      <div className={styles.header} ref={ref}>
        <span className={styles.tag}>How We Work</span>
        <h2
          className={styles.title}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.8s 0.15s, transform 0.8s 0.15s',
          }}
        >
          Our Process
        </h2>
        <p className={styles.desc}>No ambiguity. No surprises. Just clear, structured delivery.</p>
      </div>

      <div className={styles.grid}>
        {PROCESS.map((p, i) => (
          <ProcessCard key={i} item={p} index={i} />
        ))}
      </div>
    </section>
  );
}
