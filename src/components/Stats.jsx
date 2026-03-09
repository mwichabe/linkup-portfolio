import { useInView, useCounter } from '../hooks';
import { STATS } from '../data';
import styles from './Stats.module.css';

function StatItem({ stat }) {
  const [ref, inView] = useInView(0.5);
  const num = parseInt(stat.value.replace(/\D/g, ''));
  const count = useCounter(num, inView);
  const prefix = stat.value.startsWith('$') ? '$' : '';
  const suffix = stat.value.includes('%') ? '%' : stat.value.includes('+') ? '+' : '';

  return (
    <div ref={ref} className={styles.item}>
      <div className={styles.value}>
        {prefix}{count}{suffix}
      </div>
      <div className={styles.label}>{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {STATS.map((s, i) => <StatItem key={i} stat={s} />)}
      </div>
    </section>
  );
}
