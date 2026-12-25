import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './TitleCard.css';

gsap.registerPlugin(ScrollTrigger);

export function TitleCard() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const leftPillarRef = useRef<HTMLDivElement>(null);
  const rightPillarRef = useRef<HTMLDivElement>(null);
  const debrisRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'bottom 25%',
          scrub: 0.65,
        },
      });

      if (leftPillarRef.current) {
        tl.to(
          leftPillarRef.current,
          { xPercent: -48, rotate: -6, ease: 'none' },
          0
        );
      }
      if (rightPillarRef.current) {
        tl.to(
          rightPillarRef.current,
          { xPercent: 48, rotate: 6, ease: 'none' },
          0
        );
      }
      if (debrisRef.current) {
        tl.fromTo(
          debrisRef.current.querySelectorAll('.stone-shard'),
          { y: 60, rotate: -20 },
          { y: -95, rotate: 38, stagger: 0.04, ease: 'none' },
          0
        );
      }
      if (titleWrapRef.current) {
        gsap.fromTo(
          titleWrapRef.current,
          { clipPath: 'inset(0 38% 0 38%)', scale: 0.94 },
          {
            clipPath: 'inset(0 0% 0 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'top 20%',
              scrub: 0.55,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="next-chapter"
      ref={sectionRef}
      className="title-card-scene"
      aria-labelledby="next-chapter-heading"
    >
      <div className="title-card__halftone" aria-hidden="true" />

      {/* Crumbling Left Column */}
      <div ref={leftPillarRef} className="crumble-pillar crumble-pillar--left" aria-hidden="true">
        <svg viewBox="0 0 180 600" preserveAspectRatio="none" className="crumble-svg">
          <polygon points="0,0 165,0 148,140 176,220 120,295 162,410 140,600 0,600" fill="#0B0908" />
          <polygon points="16,0 56,0 52,580 16,580" fill="#EFEAE0" fillOpacity="0.14" />
        </svg>
      </div>

      {/* Crumbling Right Column */}
      <div ref={rightPillarRef} className="crumble-pillar crumble-pillar--right" aria-hidden="true">
        <svg viewBox="0 0 180 600" preserveAspectRatio="none" className="crumble-svg">
          <polygon points="180,0 15,0 32,160 8,260 62,330 22,450 40,600 180,600" fill="#0B0908" />
          <polygon points="124,0 164,0 164,580 128,580" fill="#EFEAE0" fillOpacity="0.14" />
        </svg>
      </div>

      {/* Floating Stone Debris */}
      <div ref={debrisRef} className="debris-field" aria-hidden="true">
        <span className="stone-shard" style={{ top: '20%', left: '22%', width: 34, height: 26 }} />
        <span className="stone-shard" style={{ top: '34%', right: '20%', width: 46, height: 32 }} />
        <span className="stone-shard" style={{ top: '66%', left: '16%', width: 28, height: 22 }} />
        <span className="stone-shard" style={{ top: '72%', right: '24%', width: 40, height: 28 }} />
        <span className="stone-shard stone-shard--crimson" style={{ top: '50%', left: '34%', width: 22, height: 18 }} />
      </div>

      {/* Massive Masked Typography */}
      <div ref={titleWrapRef} className="title-card__center">
        <span className="title-card__kicker">13 / 14 // ACT 04</span>
        <h2 id="next-chapter-heading" className="title-card__title">
          THE NEXT
          <br />
          CHAPTER
        </h2>
        <p className="title-card__sub">Still learning. Still building. Still exploring.</p>
      </div>
    </section>
  );
}
