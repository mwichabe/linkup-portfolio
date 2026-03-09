import { useInView } from '../hooks';
import { TEAM, TECH_STACK } from '../data';
import styles from './About.module.css';

export default function About() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="about" className={styles.section}>
      <div className={styles.grid} ref={ref}>
        {/* Left */}
        <div
          className={styles.left}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateX(-30px)',
            transition: 'opacity 0.9s 0.1s, transform 0.9s 0.1s',
          }}
        >
          <span className={styles.tag}>About LinkUp</span>
          <h2 className={styles.title}>
            A Studio That Ships<br />
            <span className={styles.accent}>What Matters</span>
          </h2>
          <p className={styles.body}>
            Founded in Mombasa, Kenya, LinkUp was built by developers who believed
            world-class software should be accessible to every business — not just
            Silicon Valley giants. We fuse technical rigour with genuine design craft
            to create digital products that move the needle.
          </p>
          <p className={styles.body}>
            From fintech dashboards to cross-platform mobile apps, we've partnered
            with clients across East Africa, Europe, and North America — always with
            the same obsessive attention to quality and delivery.
          </p>

          <div className={styles.stackSection}>
            <h4 className={styles.stackLabel}>Our Stack</h4>
            <div className={styles.stack}>
              {TECH_STACK.map((t) => (
                <span key={t} className={styles.stackTag}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Team */}
        <div className={styles.right}>
          <h4 className={styles.teamLabel}>Meet the Team</h4>
          <div className={styles.teamGrid}>
            {TEAM.map((m, i) => (
              <div
                key={i}
                className={styles.teamCard}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(24px)',
                  transition: `opacity 0.7s ${0.3 + i * 0.1}s, transform 0.7s ${0.3 + i * 0.1}s`,
                }}
              >
                <div
                  className={styles.avatar}
                  style={{ background: m.color, color: '#04040C' }}
                >
                  {m.initials}
                </div>
                <div className={styles.memberName}>{m.name}</div>
                <div className={styles.memberRole}>{m.role}</div>
              </div>
            ))}
          </div>

          {/* Values */}
          <div
            className={styles.values}
            style={{
              opacity: inView ? 1 : 0,
              transition: 'opacity 0.8s 0.7s',
            }}
          >
            {[
              { icon: '◈', label: 'Quality-first' },
              { icon: '◉', label: 'Ship on time' },
              { icon: '◎', label: 'Transparent' },
            ].map((v) => (
              <div key={v.label} className={styles.valueItem}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <span className={styles.valueLabel}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
