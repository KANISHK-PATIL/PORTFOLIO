import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getChapterLabel } from '../../../data/portfolioData';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './ComicPanels.css';

gsap.registerPlugin(ScrollTrigger);

export function ComicPanels() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const topLidRef = useRef<SVGRectElement>(null);
  const botLidRef = useRef<SVGRectElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (topLidRef.current && botLidRef.current) {
        gsap.to(topLidRef.current, {
          y: -54,
          ease: 'none',
          scrollTrigger: {
            trigger: '.panel-eyes',
            start: 'top 80%',
            end: 'bottom 35%',
            scrub: 0.55,
          },
        });
        gsap.to(botLidRef.current, {
          y: 54,
          ease: 'none',
          scrollTrigger: {
            trigger: '.panel-eyes',
            start: 'top 80%',
            end: 'bottom 35%',
            scrub: 0.55,
          },
        });
      }

      panelRefs.current.forEach((el, idx) => {
        if (!el) return;
        const fromX = idx % 2 === 0 ? -55 : 55;
        gsap.fromTo(
          el,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'top 48%',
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
      id="experience"
      ref={sectionRef}
      className="panels-scene"
      aria-labelledby="panels-heading"
    >
      <div className="panels-container">
        <header className="panels-header">
          <span className="panels-chapter">{getChapterLabel('missions')} // THE CHALLENGES</span>
          <h2 id="panels-heading" className="panels-title">
            HACKATHONS & LEADERSHIP
          </h2>
        </header>

        {/* Close-up Manga Panel: Eyes opening wide on scroll */}
        <article className="comic-panel panel-eyes" aria-label="Focus visual panel">
          <div className="panel-eyes__caption torn-paper">
            <span>FOCUS. OBSERVE. SOLVE.</span>
          </div>
          <svg
            viewBox="0 0 1120 220"
            preserveAspectRatio="xMidYMid slice"
            className="panel-eyes__svg"
            aria-hidden="true"
          >
            <rect width="1120" height="220" fill="#0B0908" />
            {[60, 140, 220, 320, 780, 880, 960, 1060].map((x) => (
              <line
                key={x}
                x1={x}
                y1="0"
                x2={x > 560 ? x - 110 : x + 110}
                y2="220"
                stroke="#EFEAE0"
                strokeOpacity="0.12"
                strokeWidth="3"
              />
            ))}
            <path d="M170 110 Q320 42 470 112 Q320 176 170 110 Z" fill="#EFEAE0" stroke="#0B0908" strokeWidth="6" />
            <circle cx="328" cy="110" r="38" fill="#0B0908" />
            <circle cx="328" cy="110" r="24" fill="#D7140E" />
            <circle cx="328" cy="110" r="12" fill="#0B0908" />
            <circle cx="314" cy="96" r="8" fill="#EFEAE0" />
            <path d="M650 112 Q800 42 950 110 Q800 176 650 112 Z" fill="#EFEAE0" stroke="#0B0908" strokeWidth="6" />
            <circle cx="792" cy="110" r="38" fill="#0B0908" />
            <circle cx="792" cy="110" r="24" fill="#D7140E" />
            <circle cx="792" cy="110" r="12" fill="#0B0908" />
            <circle cx="778" cy="96" r="8" fill="#EFEAE0" />
            <rect ref={topLidRef} x="0" y="0" width="1120" height="92" fill="#0B0908" />
            <rect ref={botLidRef} x="0" y="128" width="1120" height="92" fill="#0B0908" />
            <path d="M160 66 L480 86" stroke="#EFEAE0" strokeOpacity="0.82" strokeWidth="4" strokeLinecap="round" />
            <path d="M960 66 L640 86" stroke="#EFEAE0" strokeOpacity="0.82" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </article>

        {/* 4-Panel Manga Grid */}
        <div className="panels-row">
          {/* STORY A — Smart India Hackathon */}
          <article
            ref={(el) => { panelRefs.current[0] = el; }}
            className="comic-panel story-panel story-panel--crimson"
          >
            <div className="story-panel__top">
              <span className="story-panel__tag">PANEL 01 // HACKATHON</span>
              <span className="story-panel__code">PS 26079</span>
            </div>
            <h3 className="story-panel__heading">SMART INDIA HACKATHON</h3>
            <div className="story-panel__callout torn-paper">
              <strong>TEAM NIMBUS</strong>
              <span>Forecast Bust Detection</span>
            </div>
            <p className="story-panel__copy">
              Focused on Problem Statement <strong>26079</strong> — forecast bust
              detection through collaborative problem-solving and technical
              execution.
            </p>
            <div className="story-panel__art" aria-hidden="true">
              <svg viewBox="0 0 360 100" className="story-art-svg" fill="none">
                <rect width="360" height="100" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
                <path d="M12 66 L58 62 L98 70 L138 56 L176 20 L206 82 L244 58 L290 60 L348 52" stroke="#0B0908" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="176" cy="20" r="7" fill="#D7140E" stroke="#0B0908" strokeWidth="2.5" />
                <line x1="176" y1="20" x2="176" y2="96" stroke="#D7140E" strokeDasharray="4 4" strokeWidth="2" />
              </svg>
            </div>
          </article>

          {/* STORY B — Bharatiya Antariksh Hackathon */}
          <article
            ref={(el) => { panelRefs.current[1] = el; }}
            className="comic-panel story-panel story-panel--paper"
          >
            <div className="story-panel__top">
              <span className="story-panel__tag">PANEL 02 // HACKATHON</span>
              <span className="story-panel__code">2019–2025</span>
            </div>
            <h3 className="story-panel__heading">BHARATIYA ANTARIKSH HACKATHON</h3>
            <div className="story-panel__callout torn-paper story-panel__callout--dark">
              <strong>CLIMERS</strong>
              <span>Climate Prediction · 20 Maharashtra Districts</span>
            </div>
            <p className="story-panel__copy">
              Built a BiLSTM-based climate prediction model covering 20 districts
              of Maharashtra with historical data spanning 2019–2025.
            </p>
            <div className="story-panel__art" aria-hidden="true">
              <svg viewBox="0 0 360 100" className="story-art-svg" fill="none">
                <rect width="360" height="100" fill="#0B0908" />
                {[28, 72, 116, 160, 204, 248, 292, 332].map((x, i) => (
                  <rect
                    key={x}
                    x={x - 10}
                    y={82 - (i % 4 + 2) * 12}
                    width="20"
                    height={(i % 4 + 2) * 12}
                    fill={i === 5 ? '#2AA9E0' : '#EFEAE0'}
                  />
                ))}
              </svg>
            </div>
          </article>

          {/* STORY C — GFG Campus Involvement */}
          <article
            ref={(el) => { panelRefs.current[2] = el; }}
            className="comic-panel story-panel story-panel--paper"
          >
            <div className="story-panel__top">
              <span className="story-panel__tag">PANEL 03 // CAMPUS BODY</span>
              <span className="story-panel__code">FULL STACK</span>
            </div>
            <h3 className="story-panel__heading">GFG CAMPUS INVOLVEMENT</h3>
            <div className="story-panel__callout torn-paper story-panel__callout--dark">
              <strong>GEEKSFORGEEKS CAMPUS BODY</strong>
              <span>GFG Website Contribution</span>
            </div>
            <p className="story-panel__copy">
              Active member contributing Full Stack development work to the
              GeeksforGeeks campus body website.
            </p>
            <div className="story-panel__art" aria-hidden="true">
              <svg viewBox="0 0 360 100" className="story-art-svg" fill="none">
                <rect width="360" height="100" fill="#0B0908" />
                <rect x="20" y="18" width="320" height="64" fill="#EFEAE0" stroke="#0B0908" strokeWidth="3" />
                <line x1="20" y1="34" x2="340" y2="34" stroke="#0B0908" strokeWidth="2.5" />
                <circle cx="34" cy="26" r="3" fill="#D7140E" />
                <circle cx="46" cy="26" r="3" fill="#0B0908" />
                <rect x="36" y="46" width="90" height="24" fill="#D7140E" stroke="#0B0908" strokeWidth="2" />
                <rect x="142" y="46" width="180" height="8" fill="#0B0908" />
                <rect x="142" y="62" width="130" height="8" fill="#4E463F" />
              </svg>
            </div>
          </article>

          {/* STORY D — Leadership */}
          <article
            ref={(el) => { panelRefs.current[3] = el; }}
            className="comic-panel story-panel story-panel--crimson"
          >
            <div className="story-panel__top">
              <span className="story-panel__tag">PANEL 04 // LEADERSHIP</span>
              <span className="story-panel__code">CLASS REPRESENTATIVE</span>
            </div>
            <h3 className="story-panel__heading">LEADING & COORDINATING</h3>
            <div className="story-panel__callout torn-paper">
              <strong>CLASS REPRESENTATIVE · TEAM LEAD</strong>
              <span>CLASS REPRESENTATIVE · Chitra Saathi</span>
            </div>
            <p className="story-panel__copy">
              Serving as Class Representative at Ramdeobaba
              University, Nagpur, and as Team Lead for Chitra Saathi.
            </p>
            <div className="story-panel__art" aria-hidden="true">
              <svg viewBox="0 0 360 100" className="story-art-svg" fill="none">
                <rect width="360" height="100" fill="#0B0908" />
                {[54, 108, 180, 252, 306].map((cx, idx) => {
                  const isLead = idx === 2;
                  return (
                    <g key={cx}>
                      <circle
                        cx={cx}
                        cy={isLead ? 34 : 44}
                        r={isLead ? 15 : 11}
                        fill={isLead ? '#D7140E' : '#EFEAE0'}
                      />
                      <path
                        d={`M${cx - (isLead ? 24 : 17)} 100 Q${cx} ${isLead ? 52 : 60} ${cx + (isLead ? 24 : 17)} 100 Z`}
                        fill={isLead ? '#EFEAE0' : '#4E463F'}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
