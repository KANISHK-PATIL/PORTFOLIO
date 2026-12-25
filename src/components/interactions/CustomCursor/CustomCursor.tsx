import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useIsTouch } from '../../../hooks/useIsTouch';
import './CustomCursor.css';

export function CustomCursor() {
  const isTouch = useIsTouch();
  const dotRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isTouch) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');
    const dot = dotRef.current;
    const tag = tagRef.current;
    if (!dot || !tag) return;

    const xTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const txTo = gsap.quickTo(tag, 'x', { duration: 0.14, ease: 'power3.out' });
    const tyTo = gsap.quickTo(tag, 'y', { duration: 0.14, ease: 'power3.out' });

    const handleMove = (e: PointerEvent) => {
      dot.classList.add('is-visible');
      xTo(e.clientX);
      yTo(e.clientY);
      txTo(e.clientX + 14);
      tyTo(e.clientY + 14);

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor]'
      );
      const interactive = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor]'
      );
      dot.classList.toggle('is-hover', Boolean(interactive));

      if (target?.dataset.cursor && (target.dataset.cursor === 'POUR' || target.dataset.cursor === 'TOUCH')) {
        tag.textContent = target.dataset.cursor;
        tag.style.setProperty('--tag-accent', target.dataset.cursorAccent || '#EFEAE0');
        tag.classList.add('is-visible');
      } else {
        tag.classList.remove('is-visible');
      }
    };

    const handleDown = () => dot.classList.add('is-pressed');
    const handleUp = () => dot.classList.remove('is-pressed');
    const handleLeave = () => {
      dot.classList.remove('is-visible');
      tag.classList.remove('is-visible');
    };
    const handleEnter = () => dot.classList.add('is-visible');

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerenter', handleEnter);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div ref={dotRef} className="comic-cursor-dot" aria-hidden="true" />
      <span ref={tagRef} className="comic-cursor-tag" aria-hidden="true" />
    </>
  );
}
