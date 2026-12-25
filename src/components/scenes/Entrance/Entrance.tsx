import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OWNER } from '../../../data/portfolioData';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useIsTouch } from '../../../hooks/useIsTouch';
import './Entrance.css';

gsap.registerPlugin(ScrollTrigger);

interface EntranceProps {
  onSkipToProjects: () => void;
}

export function Entrance({ onSkipToProjects }: EntranceProps) {
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  const sectionRef = useRef<HTMLElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const backColsRef = useRef<HTMLDivElement>(null);
  const midColsRef = useRef<HTMLDivElement>(null);
  const fgColsRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: isTouch ? '+=80%' : '+=145%',
          pin: !isTouch,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Layer 1: distant crimson counter scales slightly forward
      if (farRef.current) {
        tl.to(farRef.current, { scale: 1.24, y: -14, ease: 'none' }, 0);
      }
      // Layer 2: back colonnade arches push outward
      if (backColsRef.current) {
        tl.to(backColsRef.current, { scale: 1.42, ease: 'none' }, 0);
      }
      // Layer 3: mid-ground columns part wider
      if (midColsRef.current) {
        tl.to(midColsRef.current, { scale: 1.78, opacity: 0.9, ease: 'none' }, 0);
      }
      // Layer 4: massive foreground columns rush past the camera
      if (fgColsRef.current) {
        tl.to(
          fgColsRef.current.querySelector('.entrance-col--left'),
          { xPercent: -58, scale: 1.55, ease: 'none' },
          0
        );
        tl.to(
          fgColsRef.current.querySelector('.entrance-col--right'),
          { xPercent: 58, scale: 1.55, ease: 'none' },
          0
        );
      }
      // Caption plate lifts dramatically into perspective
      if (captionRef.current) {
        tl.to(
          captionRef.current,
          { y: -42, opacity: 0.15, scale: 0.94, ease: 'none' },
          0.15
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isTouch]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="entrance-scene"
      aria-labelledby="entrance-title"
    >
      {/* Shared SVG hatching patterns */}
      <svg width="0" height="0" className="sr-only" aria-hidden="true">
        <defs>
          <pattern
            id="col-hatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(32)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="#0B0908" strokeWidth="1.6" />
          </pattern>
          <pattern
            id="col-hatch-dense"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-40)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#0B0908" strokeWidth="1.8" />
          </pattern>
        </defs>
      </svg>

      {/* Layer 1: Far Crimson Corridor Wall + Distant Counter */}
      <div ref={farRef} className="entrance-layer entrance-layer--far" aria-hidden="true">
        <div className="entrance-halftone" />
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="entrance-svg">
          {/* Ceiling & floor vanishing perspective lines */}
          <polygon points="0,0 1440,0 910,330 530,330" fill="#7A0805" opacity="0.55" />
          <polygon points="0,900 1440,900 940,560 500,560" fill="#0B0908" opacity="0.88" />
          <line x1="0" y1="0" x2="530" y2="330" stroke="#0B0908" strokeWidth="4" />
          <line x1="1440" y1="0" x2="910" y2="330" stroke="#0B0908" strokeWidth="4" />
          <line x1="0" y1="900" x2="500" y2="560" stroke="#0B0908" strokeWidth="4" />
          <line x1="1440" y1="900" x2="940" y2="560" stroke="#0B0908" strokeWidth="4" />

          {/* Perspective stone floor tiles */}
          <line x1="240" y1="900" x2="585" y2="560" stroke="#EFEAE0" strokeOpacity="0.16" strokeWidth="2" />
          <line x1="480" y1="900" x2="650" y2="560" stroke="#EFEAE0" strokeOpacity="0.16" strokeWidth="2" />
          <line x1="720" y1="900" x2="720" y2="560" stroke="#EFEAE0" strokeOpacity="0.2" strokeWidth="2" />
          <line x1="960" y1="900" x2="790" y2="560" stroke="#EFEAE0" strokeOpacity="0.16" strokeWidth="2" />
          <line x1="1200" y1="900" x2="855" y2="560" stroke="#EFEAE0" strokeOpacity="0.16" strokeWidth="2" />
          <line x1="420" y1="640" x2="1020" y2="640" stroke="#EFEAE0" strokeOpacity="0.12" strokeWidth="2" />
          <line x1="320" y1="735" x2="1120" y2="735" stroke="#EFEAE0" strokeOpacity="0.1" strokeWidth="2" />

          {/* Glowing paper archway focal point */}
          <rect x="530" y="330" width="380" height="230" fill="#A80E09" stroke="#0B0908" strokeWidth="5" />
          <rect x="556" y="352" width="328" height="208" fill="#EFEAE0" fillOpacity="0.12" stroke="#0B0908" strokeWidth="3" />

          {/* Distant counter silhouette at the end of the corridor */}
          <rect x="585" y="486" width="270" height="74" fill="#0B0908" stroke="#EFEAE0" strokeOpacity="0.3" strokeWidth="2" />
          <rect x="576" y="478" width="288" height="14" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
          {/* Tiny silhouette of the three bottles waiting on the distant counter */}
          <rect x="676" y="446" width="12" height="32" rx="2" fill="#0B0908" />
          <circle cx="718" cy="458" r="14" fill="#0B0908" />
          <rect x="708" y="442" width="20" height="10" fill="#0B0908" />
          <rect x="750" y="448" width="16" height="30" rx="1" fill="#0B0908" />
        </svg>
      </div>

      {/* Layer 2: Back Colonnade Columns */}
      <div ref={backColsRef} className="entrance-layer entrance-layer--back" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="entrance-svg">
          {/* Left back column */}
          <rect x="370" y="175" width="90" height="535" fill="#9E0B07" stroke="#0B0908" strokeWidth="4" />
          <rect x="415" y="175" width="45" height="535" fill="url(#col-hatch)" opacity="0.65" />
          <rect x="358" y="160" width="114" height="22" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
          <rect x="358" y="700" width="114" height="22" fill="#0B0908" />
          {/* Right back column */}
          <rect x="980" y="175" width="90" height="535" fill="#9E0B07" stroke="#0B0908" strokeWidth="4" />
          <rect x="980" y="175" width="45" height="535" fill="url(#col-hatch)" opacity="0.65" />
          <rect x="968" y="160" width="114" height="22" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
          <rect x="968" y="700" width="114" height="22" fill="#0B0908" />
        </svg>
      </div>

      {/* Layer 3: Midground Tall Hand-Inked Pillars */}
      <div ref={midColsRef} className="entrance-layer entrance-layer--mid" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="entrance-svg">
          {/* Left mid column */}
          <rect x="195" y="55" width="128" height="775" fill="#B80F0A" stroke="#0B0908" strokeWidth="5" />
          <rect x="268" y="55" width="55" height="775" fill="url(#col-hatch-dense)" opacity="0.82" />
          <line x1="215" y1="75" x2="215" y2="810" stroke="#EFEAE0" strokeOpacity="0.32" strokeWidth="3" />
          <rect x="178" y="38" width="162" height="30" fill="#EFEAE0" stroke="#0B0908" strokeWidth="4" />
          <rect x="178" y="814" width="162" height="30" fill="#0B0908" />

          {/* Right mid column */}
          <rect x="1117" y="55" width="128" height="775" fill="#B80F0A" stroke="#0B0908" strokeWidth="5" />
          <rect x="1117" y="55" width="55" height="775" fill="url(#col-hatch-dense)" opacity="0.82" />
          <line x1="1225" y1="75" x2="1225" y2="810" stroke="#EFEAE0" strokeOpacity="0.32" strokeWidth="3" />
          <rect x="1100" y="38" width="162" height="30" fill="#EFEAE0" stroke="#0B0908" strokeWidth="4" />
          <rect x="1100" y="814" width="162" height="30" fill="#0B0908" />
        </svg>
      </div>

      {/* Layer 4: Massive Foreground Framing Columns */}
      <div ref={fgColsRef} className="entrance-layer entrance-layer--fg" aria-hidden="true">
        <div className="entrance-col entrance-col--left">
          <div className="entrance-col__highlight" />
          <div className="entrance-col__hatch" />
        </div>
        <div className="entrance-col entrance-col--right">
          <div className="entrance-col__hatch" />
          <div className="entrance-col__highlight" />
        </div>
      </div>

      {/* Layer 5: Torn-Paper Asymmetric Title Caption (100% HTML Text) */}
      <div ref={captionRef} className="entrance-caption torn-paper">
        <div className="entrance-caption__eyebrow">
          <span>02 / 14</span>
          <span className="entrance-caption__sep">•</span>
          <span>THE BEGINNING</span>
        </div>
        <p className="entrance-caption__story">{OWNER.storyTitle}</p>
        <h1 id="entrance-title" className="entrance-caption__name">
          {OWNER.name}
        </h1>
        <p className="entrance-caption__role">{OWNER.subtitle}</p>
        <p className="entrance-caption__note">
          Every journey begins with curiosity.
        </p>

        <div className="entrance-caption__actions">
          <button
            type="button"
            className="entrance-skip-btn"
            onClick={onSkipToProjects}
            data-cursor="POUR"
            data-cursor-accent="#2AA9E0"
          >
            Skip to Projects →
          </button>
          <span className="entrance-scroll-cue">Scroll to Enter ↓</span>
        </div>
      </div>

      {/* Ink-bordered page frame */}
      <div className="entrance-frame" aria-hidden="true" />
    </section>
  );
}
