import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OWNER, getChapterLabel } from '../../../data/portfolioData';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const leftCaptionRef = useRef<HTMLDivElement>(null);
  const rightCaptionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (characterRef.current) {
        gsap.fromTo(
          characterRef.current,
          { y: 40, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 25%',
              scrub: 0.6,
            },
          }
        );
      }
      if (leftCaptionRef.current) {
        gsap.fromTo(
          leftCaptionRef.current,
          { x: -70, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'top 30%',
              scrub: 0.6,
            },
          }
        );
      }
      if (rightCaptionRef.current) {
        gsap.fromTo(
          rightCaptionRef.current,
          { x: 70, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 62%',
              end: 'top 22%',
              scrub: 0.6,
            },
          }
        );
      }
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 52%',
              end: 'top 15%',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-scene"
      aria-labelledby="about-heading"
    >
      <div className="about-scene__halftone" aria-hidden="true" />

      <div className="about-grid">
        {/* Left: Editorial Narrative Captions */}
        <div className="about-narrative">
          <div className="about-chapter torn-paper">
            <span>{getChapterLabel('about')} // THE PERSON BEHIND THE CODE</span>
          </div>

          <div ref={leftCaptionRef} className="about-lead-box torn-paper">
            <h2 id="about-heading" className="about-lead-quote">
              {OWNER.intro}
            </h2>
          </div>

          <div ref={rightCaptionRef} className="about-detail-box torn-paper">
            <p>
              <strong>{OWNER.name}</strong>, {OWNER.degree} at{' '}
              <strong>{OWNER.university}</strong>.
            </p>
            <p>
              {OWNER.role}. Active in technical clubs and hackathons, building
              across software development, AI integration, frontend, and backend
              systems.
            </p>
          </div>

          {/* Animated Fact Labels */}
          <div ref={statsRef} className="about-stats">
            {OWNER.facts.map((fact) => (
              <div key={fact.label} className="about-stat">
                <span className="about-stat__val">{fact.num}</span>
                <span className="about-stat__lbl">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: User-Uploaded Illustrated Portrait at the Counter */}
        <div ref={characterRef} className="about-visual">
          <img
            src="/assets/about/kanishk-portrait.webp"
            alt="Illustrated graphic-novel portrait of Kanishk standing behind a counter"
            className="about-portrait-img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
