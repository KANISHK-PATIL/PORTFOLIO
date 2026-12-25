import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './AutoScroll.css';

/**
 * Gentle automatic story scroll toggle.
 * Advances smoothly down the comic while allowing the user to take over anytime
 * via mouse wheel, touch, or keyboard.
 */
export function AutoScroll() {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(true);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!active || reducedMotion) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(64, now - lastTimeRef.current);
      lastTimeRef.current = now;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setActive(false);
        return;
      }

      // Gentle ~58 px/s reading pace
      window.scrollBy({ top: (dt / 1000) * 58, behavior: 'auto' });
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    // Pause immediately when user scrolls manually
    const stopForManual = () => setActive(false);
    window.addEventListener('wheel', stopForManual, { passive: true });
    window.addEventListener('touchstart', stopForManual, { passive: true });

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener('wheel', stopForManual);
      window.removeEventListener('touchstart', stopForManual);
    };
  }, [active, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <button
      type="button"
      className={`auto-scroll-btn ${active ? 'is-active' : ''}`}
      onClick={() => setActive((v) => !v)}
      aria-pressed={active}
      aria-label={active ? 'Pause auto scroll' : 'Start auto scroll'}
      title={active ? 'Pause auto scroll (or scroll manually)' : 'Auto-scroll through the story'}
    >
      <span className="auto-scroll-btn__icon" aria-hidden="true">
        {active ? '⏸' : '↓'}
      </span>
      <span>{active ? 'AUTO ON' : 'AUTO SCROLL'}</span>
    </button>
  );
}
