import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './ComicIntro.css';

interface ComicIntroProps {
  onComplete?: () => void;
}

export function ComicIntro({ onComplete }: ComicIntroProps) {
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const silRef = useRef<HTMLImageElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<HTMLDivElement>(null);
  const storyLineRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setDone(true);
          onComplete?.();
        },
      });

      // 0–2s: Black screen -> Red radial comic burst expands -> character silhouette appears
      if (burstRef.current) {
        tl.fromTo(
          burstRef.current,
          { scale: 0, opacity: 0, rotate: -14 },
          { scale: 1.25, opacity: 1, rotate: 0, duration: 1.5, ease: 'power3.out' },
          0.15
        );
      }
      if (silRef.current) {
        tl.fromTo(
          silRef.current,
          { opacity: 0, scale: 0.9, y: 26 },
          { opacity: 0.9, scale: 0.98, y: 0, duration: 1.2, ease: 'power2.out' },
          0.7
        );
      }

      // 2–4s: Animated ink-mask reveals actual uploaded comic portrait with cinematic zoom
      if (portraitWrapRef.current && portraitImgRef.current) {
        tl.fromTo(
          portraitWrapRef.current,
          { clipPath: 'circle(0% at 50% 42%)', opacity: 1 },
          {
            clipPath: 'circle(92% at 50% 42%)',
            duration: 1.45,
            ease: 'power3.inOut',
          },
          2.0
        );
        tl.fromTo(
          portraitImgRef.current,
          { scale: 1.0 },
          { scale: 1.07, duration: 2.0, ease: 'none' },
          2.0
        );
      }
      if (silRef.current) {
        tl.to(silRef.current, { opacity: 0, duration: 0.4 }, 2.9);
      }

      // 4–7s: Giant typography slams in + impact frame + subtle camera drift
      if (impactRef.current) {
        tl.fromTo(
          impactRef.current,
          { opacity: 0, scale: 1.08 },
          { opacity: 0.9, scale: 1, duration: 0.22, yoyo: true, repeat: 1, ease: 'power2.out' },
          4.0
        );
      }
      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { y: 40, opacity: 0, scale: 1.08 },
          { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.4)' },
          4.1
        );
        tl.to(titleRef.current, { y: -12, duration: 2.2, ease: 'none' }, 4.7);
      }
      if (burstRef.current) {
        tl.to(burstRef.current, { rotate: 16, scale: 1.35, duration: 4.5, ease: 'none' }, 2.5);
      }

      // 7–9s: Character advances slightly toward foreground + THE STORY BEGINS + Chapter 01 stamp
      if (portraitImgRef.current) {
        tl.to(portraitImgRef.current, { scale: 1.13, y: -6, duration: 2.0, ease: 'power2.out' }, 7.0);
      }
      if (titleRef.current) {
        tl.to(titleRef.current, { opacity: 0, y: -32, duration: 0.35, ease: 'power2.in' }, 6.9);
      }
      if (storyLineRef.current) {
        tl.fromTo(
          storyLineRef.current,
          { y: 24, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' },
          7.15
        );
      }

      // 9–10s: Full-screen animated ink splash wipes into the portfolio
      if (splashRef.current) {
        tl.fromTo(
          splashRef.current,
          { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
          { clipPath: 'circle(150% at 50% 50%)', duration: 0.65, ease: 'power3.in' },
          8.95
        );
      }
      if (rootRef.current) {
        tl.to(rootRef.current, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 9.6);
      }
    }, rootRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        document.body.style.overflow = '';
        setDone(true);
        onComplete?.();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [reducedMotion, onComplete]);

  const handleSkip = () => {
    document.body.style.overflow = '';
    setDone(true);
    onComplete?.();
  };

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="comic-intro"
      role="region"
      aria-label="Opening cinematic intro"
    >
      {/* 0–2s: Crimson radial comic burst */}
      <div ref={burstRef} className="comic-intro__burst" aria-hidden="true" />

      {/* Impact border frame flash */}
      <div ref={impactRef} className="comic-intro__impact" aria-hidden="true" />

      {/* Character focal stage (using exact uploaded comic portrait) */}
      <div className="comic-intro__stage">
        <img
          ref={silRef}
          src="/assets/about/kanishk-portrait.webp"
          alt=""
          className="comic-intro__silhouette"
          aria-hidden="true"
        />
        <div ref={portraitWrapRef} className="comic-intro__portrait-wrap">
          <img
            ref={portraitImgRef}
            src="/assets/about/kanishk-portrait.webp"
            alt="Kanishk illustrated comic portrait"
            className="comic-intro__portrait"
          />
        </div>
      </div>

      {/* 4–7s: Giant Typography */}
      <div ref={titleRef} className="comic-intro__title-block">
        <p className="comic-intro__name">KANISHK</p>
        <p className="comic-intro__role">DEVELOPER</p>
      </div>

      {/* 7–9s: Story Begins + Chapter 01 Stamp */}
      <div ref={storyLineRef} className="comic-intro__story-block torn-paper">
        <p className="comic-intro__story-line">THE STORY BEGINS.</p>
        <p className="comic-intro__chapter">CHAPTER 01: THE BEGINNING.</p>
      </div>

      {/* 9–10s: Full-screen ink splash transition */}
      <div ref={splashRef} className="comic-intro__splash" aria-hidden="true" />

      {/* Accessible Skip control */}
      <button type="button" className="comic-intro__skip" onClick={handleSkip}>
        Skip Intro →
      </button>
    </div>
  );
}
