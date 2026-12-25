import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CATEGORIES, getChapterLabel } from '../../../data/portfolioData';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './Fall.css';

gsap.registerPlugin(ScrollTrigger);

export function Fall() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const catRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (figureRef.current) {
        gsap.fromTo(
          figureRef.current,
          { y: -90, rotate: -18, scale: 0.92 },
          {
            y: 120,
            rotate: 16,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 20%',
              scrub: 0.55,
            },
          }
        );
      }

      if (linesRef.current) {
        gsap.fromTo(
          linesRef.current,
          { y: 50 },
          {
            y: -120,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      }

      catRefs.current.forEach((el, idx) => {
        if (!el) return;
        const fromX = idx % 2 === 0 ? -55 : 55;
        const depth = SKILL_CATEGORIES[idx]?.depth ?? 1;
        gsap.fromTo(
          el,
          { x: fromX, y: 40 * depth, opacity: 0 },
          {
            x: 0,
            y: -24 * depth,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 55%',
              scrub: 0.55,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="fall-scene"
      aria-labelledby="fall-heading"
    >
      {/* Dynamic manga speed lines & ink splashes */}
      <div ref={linesRef} className="fall-speed-lines" aria-hidden="true">
        <svg viewBox="0 0 1440 1200" preserveAspectRatio="none" className="fall-lines-svg">
          {[80, 175, 290, 410, 560, 690, 825, 960, 1085, 1210, 1345].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={i % 2 === 0 ? 0 : 90}
              x2={x + (i % 3 === 0 ? -12 : 8)}
              y2={1200}
              stroke="#0B0908"
              strokeWidth={i % 3 === 0 ? 4 : 2}
              opacity={i % 2 === 0 ? 0.18 : 0.11}
            />
          ))}
          <path d="M-10,120 Q85,150 40,210 Q120,250 -10,320 Z" fill="#0B0908" />
          <path d="M1450,360 Q1350,410 1390,480 Q1310,520 1450,620 Z" fill="#0B0908" />
          <circle cx="240" cy="240" r="8" fill="#0B0908" />
          <circle cx="1180" cy="180" r="11" fill="#0B0908" />
          <circle cx="1090" cy="860" r="9" fill="#D7140E" />
        </svg>
      </div>

      {/* Editorial Header */}
      <header className="fall-header">
        <span className="fall-chapter">{getChapterLabel('skills')} // THE TOOLBOX</span>
        <h2 id="fall-heading" className="fall-title">
          THE TOOLBOX
        </h2>
        <p className="fall-sub">
          Languages, frameworks, databases, AI integrations & daily tools
        </p>
      </header>

      {/* Categorized Toolbox Anchored Around the Tumbling Figure */}
      <div className="toolbox-layout">
        <div className="toolbox-col">
          {SKILL_CATEGORIES.slice(0, 3).map((cat, idx) => (
            <div
              key={cat.id}
              ref={(el) => {
                catRefs.current[idx] = el;
              }}
              className="toolbox-card torn-paper"
              style={{ transform: `rotate(${cat.rotate}deg)` }}
            >
              <h3 className="toolbox-card__title">{cat.title}</h3>
              <ul className="toolbox-card__list">
                {cat.items.map((item) => (
                  <li key={item} className="toolbox-stamp">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Visual Anchor: Tumbling Original Inked Figure */}
        <div ref={figureRef} className="fall-figure" aria-hidden="true">
          <svg viewBox="0 0 320 380" className="fall-figure-svg" fill="none">
            <defs>
              <pattern
                id="fall-hatch"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(42)"
              >
                <line x1="0" y1="0" x2="0" y2="6" stroke="#EFEAE0" strokeOpacity="0.3" strokeWidth="1.2" />
              </pattern>
            </defs>
            <line x1="88" y1="20" x2="122" y2="120" stroke="#0B0908" strokeWidth="2.5" strokeDasharray="10 8" />
            <line x1="210" y1="10" x2="195" y2="108" stroke="#0B0908" strokeWidth="2.5" strokeDasharray="12 6" />
            <line x1="150" y1="0" x2="155" y2="95" stroke="#D7140E" strokeWidth="2.2" />
            <path d="M138 190 L98 92 L124 82 L160 175 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="3" />
            <path d="M178 188 L212 72 L236 80 L200 198 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="3" />
            <path d="M94 92 L124 82 L116 64 L84 74 Z" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
            <path d="M210 72 L238 80 L246 62 L218 56 Z" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
            <path d="M124 182 L202 178 L218 272 L116 268 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="4" />
            <path d="M124 182 L202 178 L218 272 L116 268 Z" fill="url(#fall-hatch)" />
            <path d="M122 252 L42 296 L56 318 L134 274 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="3" />
            <path d="M212 254 L286 226 L296 248 L218 278 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="3" />
            <circle cx="44" cy="310" r="11" fill="#EFEAE0" stroke="#0B0908" strokeWidth="2.8" />
            <circle cx="294" cy="236" r="11" fill="#EFEAE0" stroke="#0B0908" strokeWidth="2.8" />
            <circle cx="166" cy="296" r="28" fill="#EFEAE0" stroke="#0B0908" strokeWidth="4" />
            <path d="M138 292 C142 328 190 330 194 294 L184 304 C172 318 158 318 148 304 Z" fill="#0B0908" />
            <path d="M150 268 C118 228 96 196 112 146" stroke="#D7140E" strokeWidth="9" strokeLinecap="round" />
            <path d="M150 268 C118 228 96 196 112 146" stroke="#0B0908" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="toolbox-col">
          {SKILL_CATEGORIES.slice(3).map((cat, idx) => (
            <div
              key={cat.id}
              ref={(el) => {
                catRefs.current[idx + 3] = el;
              }}
              className="toolbox-card torn-paper"
              style={{ transform: `rotate(${cat.rotate}deg)` }}
            >
              <h3 className="toolbox-card__title">{cat.title}</h3>
              <ul className="toolbox-card__list">
                {cat.items.map((item) => (
                  <li key={item} className="toolbox-stamp">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
