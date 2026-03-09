import { useState, useEffect } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [outer, setOuter] = useState({ x: -100, y: -100 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let outerX = -100, outerY = -100;
    let rafId;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      const lerp = (a, b, t) => a + (b - a) * t;
      const animate = () => {
        outerX = lerp(outerX, e.clientX, 0.12);
        outerY = lerp(outerY, e.clientY, 0.12);
        setOuter({ x: outerX, y: outerY });
        rafId = requestAnimationFrame(animate);
      };
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(animate);
    };

    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    const checkHover = (e) => {
      const el = e.target;
      const isInteractive = el.matches('button, a, [data-hover], input, textarea, select');
      setHovered(isInteractive);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousemove', checkHover);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousemove', checkHover);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        className={`${styles.dot} ${clicked ? styles.clicked : ''} ${hovered ? styles.hovered : ''}`}
        style={{ transform: `translate(${pos.x - 6}px, ${pos.y - 6}px)` }}
      />
      <div
        className={`${styles.ring} ${hovered ? styles.ringHovered : ''}`}
        style={{ transform: `translate(${outer.x - 20}px, ${outer.y - 20}px)` }}
      />
    </>
  );
}
