import { useState } from 'react';
import { useInView } from '../hooks';
import { SERVICES } from '../data';
import styles from './Services.module.css';

function ServiceCard({ service, index, parentInView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.card}
      style={{
        opacity: parentInView ? 1 : 0,
        transform: parentInView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ${index * 0.08 + 0.2}s, transform 0.7s ${index * 0.08 + 0.2}s`,
        '--accent': service.color,
        borderColor: hovered ? `${service.color}30` : undefined,
        background: hovered ? `${service.color}07` : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
    >
      <div className={styles.cardTop}>
        <span className={styles.cardId}>{service.id}</span>
        <span className={styles.cardIcon} style={{ color: service.color }}>{service.icon}</span>
      </div>
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.cardDesc}>{service.description}</p>
      <div className={styles.tags}>
        {service.tags.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>
      <div className={styles.cardLine} style={{ background: service.color, opacity: hovered ? 1 : 0 }} />
    </div>
  );
}

export default function Services() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="services" className={styles.section}>
      <div className={styles.header} ref={ref}>
        <span className={styles.tag}>What We Do</span>
        <h2
          className={styles.title}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.8s 0.1s, transform 0.8s 0.1s',
          }}
        >
          Our Services
        </h2>
        <p className={styles.desc}>
          End-to-end digital solutions tailored for forward-thinking businesses.
        </p>
      </div>
      <div className={styles.grid}>
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.id} service={s} index={i} parentInView={inView} />
        ))}
      </div>
    </section>
  );
}
