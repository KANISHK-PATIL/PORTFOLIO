import { useRef, useState } from 'react';
import gsap from 'gsap';
import { CONTACT_LINKS } from '../../../data/portfolioData';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import './Contact.css';

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const splashCircleRef = useRef<SVGCircleElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const handleTouch = () => {
    if (revealed) return;
    setRevealed(true);

    if (reducedMotion) return;

    if (splashCircleRef.current) {
      gsap.fromTo(
        splashCircleRef.current,
        { attr: { r: 12 }, opacity: 1 },
        {
          attr: { r: 920 },
          opacity: 0.16,
          duration: 0.75,
          ease: 'power3.out',
        }
      );
    }

    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.querySelectorAll('.contact-card'),
        { y: 28, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          duration: 0.45,
          delay: 0.18,
          ease: 'power3.out',
        }
      );
    }
  };

  return (
    <section
      id="contact"
      className="contact-scene"
      aria-labelledby="contact-heading"
    >
      {/* Subtle dark crimson wood-grain texture */}
      <div className="contact-woodgrain" aria-hidden="true" />

      {/* Expanding ink splash SVG triggered by clicking fingertip dot */}
      <svg className="contact-splash-svg" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle
          ref={splashCircleRef}
          cx="820"
          cy="355"
          r="0"
          fill="#EFEAE0"
          opacity="0"
        />
      </svg>

      <div className="contact-layout">
        <div className="contact-left">
          <span className="contact-chapter">14 / 14 // CONTACT</span>
          <h2 id="contact-heading" className="contact-title">
            THE STORY DOESN&apos;T
            <br />
            END HERE.
          </h2>
          <p className="contact-prompt">
            <strong>LET&apos;S BUILD SOMETHING.</strong>
            <br />
            {revealed
              ? 'Select any torn panel below to connect.'
              : 'Touch the glowing point at the fingertip to reveal contact channels.'}
          </p>

          {/* Revealed Torn-Paper Contact Panels */}
          <div
            ref={cardsRef}
            className={`contact-cards ${revealed ? 'is-revealed' : ''}`}
            aria-hidden={!revealed}
          >
            {CONTACT_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.external && item.href !== '#contact' ? '_blank' : undefined}
                rel={item.external && item.href !== '#contact' ? 'noreferrer noopener' : undefined}
                className="contact-card torn-paper"
                tabIndex={revealed ? 0 : -1}
                data-cursor="VIEW"
                data-cursor-accent="#EFEAE0"
              >
                <span className="contact-card__label">{item.label}</span>
                <span className="contact-card__value">{item.value}</span>
                {item.placeholderNote && (
                  <span className="contact-card__note">{item.placeholderNote}</span>
                )}
              </a>
            ))}
          </div>

          {!revealed && (
            <button
              type="button"
              className="contact-fallback-btn"
              onClick={handleTouch}
              data-cursor="TOUCH"
              data-cursor-accent="#EFEAE0"
            >
              Touch to Reveal Contact →
            </button>
          )}
        </div>

        {/* Large Hand-Inked Illustrated Hand Reaching In From the Right */}
        <div className="contact-hand-wrap">
          <svg
            viewBox="0 0 540 280"
            className="contact-hand-svg"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="contact-hatch"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-32)"
              >
                <line x1="0" y1="0" x2="0" y2="7" stroke="#0B0908" strokeWidth="1.4" />
              </pattern>
            </defs>

            {/* Dark shadow arm */}
            <path
              d="M548 112 L340 120 C290 122 232 108 176 118 C132 126 88 128 56 132 C42 134 42 152 58 154 C92 158 134 156 176 154 C194 176 232 184 282 178 L548 190 Z"
              fill="#0B0908"
              opacity="0.45"
              transform="translate(8, 16)"
            />

            {/* Reaching forearm & extended index finger */}
            <path
              d="M548 98 L352 104 C306 106 254 96 202 104 C156 112 100 116 64 120 C44 122 44 142 64 144 C104 148 154 146 196 144 C184 156 194 172 216 172 C236 172 260 168 286 164 C304 178 332 180 356 172 L548 178 Z"
              fill="#EFEAE0"
              stroke="#0B0908"
              strokeWidth="4.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {/* Cross-hatched shading */}
            <path
              d="M352 138 C294 142 236 144 196 144 C184 156 194 172 216 172 C248 172 282 164 318 168 C338 174 352 172 356 172 Z"
              fill="url(#contact-hatch)"
              opacity="0.68"
            />
            {/* Ink knuckles & folded fingers */}
            <path d="M228 116 C224 124 224 132 228 138" stroke="#0B0908" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M196 144 C228 144 256 150 284 162" stroke="#0B0908" strokeWidth="3" strokeLinecap="round" />
            <path d="M268 122 C284 118 302 118 318 122" stroke="#0B0908" strokeWidth="2.2" strokeLinecap="round" />
            {/* Dark jacket cuff */}
            <path d="M388 86 L548 80 L548 192 L388 186 Z" fill="#0B0908" stroke="#0B0908" strokeWidth="4" />
            <line x1="396" y1="88" x2="396" y2="184" stroke="#EFEAE0" strokeWidth="4" />
          </svg>

          {/* Interactive Fingertip Dot */}
          <button
            type="button"
            className={`fingertip-dot ${revealed ? 'is-active' : ''}`}
            onClick={handleTouch}
            aria-label="Touch fingertip to reveal contact information"
            data-cursor="TOUCH"
            data-cursor-accent="#EFEAE0"
          >
            <span className="fingertip-dot__ring" aria-hidden="true" />
            <span className="fingertip-dot__core" aria-hidden="true" />
          </button>
        </div>
      </div>

      <footer className="contact-footer">
        <span>KANISHK · SECOND YEAR B.TECH CSE · RAMDEOBABA UNIVERSITY, NAGPUR</span>
        <span>END OF ISSUE 01</span>
      </footer>
    </section>
  );
}
