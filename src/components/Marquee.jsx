import styles from './Marquee.module.css';

const ITEMS = [
  'React', '◆', 'Next.js', '◆', 'Flutter', '◆', 'React Native', '◆',
  'Node.js', '◆', 'MongoDB', '◆', 'PostgreSQL', '◆', 'AWS', '◆',
  'Docker', '◆', 'TypeScript', '◆', 'GraphQL', '◆', 'Figma', '◆',
  'Firebase', '◆', 'Redis', '◆', 'FastAPI', '◆', 'Dart', '◆',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={item === '◆' ? styles.dot : styles.item}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
