import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS, SHELF_PROJECTS, getChapterLabel, type ProjectItem } from '../../../data/portfolioData';
import { useIsTouch } from '../../../hooks/useIsTouch';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { InkedHandSvg } from '../../interactions/BottleInteraction/InkedHandSvg';
import { ProjectDossier } from '../../interactions/ProjectDossier/ProjectDossier';
import './ProjectShelf.css';

export function ProjectShelf() {
  const isTouch = useIsTouch();
  const reducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const tumblerRef = useRef<HTMLDivElement>(null);
  const bottleRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const handRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<SVGPathElement>(null);
  const streamHighlightRef = useRef<SVGPathElement>(null);
  const glassFillRectRef = useRef<SVGRectElement>(null);
  const glassWaveRef = useRef<SVGPathElement>(null);
  const splashRef = useRef<SVGGElement>(null);
  const splashMaskRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pouringId, setPouringId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [pourAccent, setPourAccent] = useState<string>('#2AA9E0');

  // Subtle pointer-driven depth parallax on desktop
  useEffect(() => {
    if (isTouch || reducedMotion || !bgRef.current || !stageRef.current) return;
    const bg = bgRef.current;
    const xTo = gsap.quickTo(bg, 'x', { duration: 0.7, ease: 'power2.out' });
    const yTo = gsap.quickTo(bg, 'y', { duration: 0.7, ease: 'power2.out' });

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xTo(-nx * 18);
      yTo(-ny * 10);
    };

    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [isTouch, reducedMotion]);

  // Reset bottle / hand / liquid cleanly when closing the dossier
  const handleCloseDossier = useCallback(() => {
    const closingId = activeProject?.id || pouringId;
    setActiveProject(null);

    if (activeTlRef.current) {
      activeTlRef.current.kill();
      activeTlRef.current = null;
    }

    const bottleEl = closingId ? bottleRefs.current[closingId] : null;
    if (reducedMotion) {
      setPouringId(null);
      return;
    }

    const resetTl = gsap.timeline({
      onComplete: () => {
        setPouringId(null);
      },
    });

    if (splashMaskRef.current) {
      resetTl.to(splashMaskRef.current, { opacity: 0, duration: 0.22 }, 0);
    }
    if (streamRef.current && streamHighlightRef.current) {
      resetTl.to([streamRef.current, streamHighlightRef.current], {
        opacity: 0,
        duration: 0.15,
      }, 0);
    }
    if (glassFillRectRef.current) {
      resetTl.to(glassFillRectRef.current, {
        attr: { y: 185, height: 0 },
        duration: 0.35,
        ease: 'power2.inOut',
      }, 0.05);
    }
    if (glassWaveRef.current) {
      resetTl.to(glassWaveRef.current, {
        opacity: 0,
        duration: 0.2,
      }, 0.05);
    }
    if (handRef.current) {
      resetTl.to(handRef.current, {
        x: '110%',
        y: -40,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      }, 0);
    }
    if (bottleEl) {
      resetTl.to(bottleEl, {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        zIndex: 30,
        duration: 0.45,
        ease: 'power3.out',
      }, 0.08);
    }
    // Restore other bottles opacity
    PROJECTS.forEach((p) => {
      const el = bottleRefs.current[p.id];
      if (el) {
        resetTl.to(el, { opacity: 1, duration: 0.3 }, 0.1);
      }
    });
  }, [activeProject, pouringId, reducedMotion]);

  // Core hover lift & subtle tilt (desktop only)
  const handleHoverStart = (id: string) => {
    if (isTouch || pouringId || activeProject || reducedMotion) return;
    setHoveredId(id);
    const el = bottleRefs.current[id];
    if (!el) return;
    gsap.to(el, {
      y: -14,
      rotate: -4.5,
      scale: 1.03,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleHoverEnd = (id: string) => {
    if (isTouch || pouringId || activeProject) return;
    setHoveredId((prev) => (prev === id ? null : prev));
    const el = bottleRefs.current[id];
    if (!el) return;
    gsap.to(el, {
      y: 0,
      rotate: 0,
      scale: 1,
      duration: 0.32,
      ease: 'power2.out',
    });
  };

  // Click / Tap -> Hand enters -> Bottle glides & tilts -> SVG Liquid pours -> Tumbler fills -> Ink Splash -> Dossier
  const handlePour = (project: ProjectItem) => {
    if (pouringId || activeProject) return;

    setHoveredId(null);
    setPourAccent(project.accent);

    if (reducedMotion) {
      setActiveProject(project);
      return;
    }

    const bottleEl = bottleRefs.current[project.id];
    const tumblerEl = tumblerRef.current;
    const stageEl = stageRef.current;
    const handEl = handRef.current;
    const streamEl = streamRef.current;
    const streamHlEl = streamHighlightRef.current;
    const fillRectEl = glassFillRectRef.current;
    const waveEl = glassWaveRef.current;
    const splashEl = splashRef.current;
    const splashMaskEl = splashMaskRef.current;

    if (!bottleEl || !tumblerEl || !stageEl || !handEl || !streamEl || !streamHlEl || !fillRectEl || !waveEl) {
      setActiveProject(project);
      return;
    }

    setPouringId(project.id);

    const stageRect = stageEl.getBoundingClientRect();
    const bottleRect = bottleEl.getBoundingClientRect();
    const tumblerRect = tumblerEl.getBoundingClientRect();

    // Compute exact delta so the tilted bottle mouth hovers slightly left-above the tumbler rim
    const isNarrow = stageRect.width < 680;
    const targetBottleCenterX = tumblerRect.left + tumblerRect.width * 0.5 - (isNarrow ? 46 : 95);
    const targetBottleCenterY = tumblerRect.top - (isNarrow ? 65 : 112);

    const currentBottleCenterX = bottleRect.left + bottleRect.width / 2;
    const currentBottleCenterY = bottleRect.top + bottleRect.height / 2;

    const deltaX = targetBottleCenterX - currentBottleCenterX;
    const deltaY = targetBottleCenterY - currentBottleCenterY;

    // Position SVG hand target near the tilted bottle neck
    const handTargetX = targetBottleCenterX - stageRect.left - (isNarrow ? 12 : 24);
    const handTargetY = targetBottleCenterY - stageRect.top - (isNarrow ? 58 : 78);

    // Build dynamic SVG pour stream path from tilted mouth to tumbler interior center
    const mouthX = ((tumblerRect.left - stageRect.left + tumblerRect.width * 0.22) / stageRect.width) * 1000;
    const mouthY = ((tumblerRect.top - stageRect.top - (isNarrow ? 34 : 58)) / stageRect.height) * 560;
    const glassCenterX = ((tumblerRect.left - stageRect.left + tumblerRect.width * 0.52) / stageRect.width) * 1000;
    const glassRimY = ((tumblerRect.top - stageRect.top + tumblerRect.height * 0.14) / stageRect.height) * 560;
    const glassBottomY = ((tumblerRect.top - stageRect.top + tumblerRect.height * 0.78) / stageRect.height) * 560;

    const pourD = `M ${mouthX.toFixed(1)} ${mouthY.toFixed(1)} Q ${(mouthX + 18).toFixed(1)} ${(mouthY + 14).toFixed(1)} ${glassCenterX.toFixed(1)} ${glassBottomY.toFixed(1)}`;
    streamEl.setAttribute('d', pourD);
    streamHlEl.setAttribute('d', pourD);
    const pathLen = streamEl.getTotalLength();

    // Update splash group transform to center on the tumbler rim
    if (splashEl) {
      splashEl.setAttribute('transform', `translate(${glassCenterX.toFixed(1)} ${glassRimY.toFixed(1)})`);
    }

    gsap.set(streamEl, {
      strokeDasharray: pathLen,
      strokeDashoffset: pathLen,
      opacity: 1,
    });
    gsap.set(streamHlEl, {
      strokeDasharray: pathLen,
      strokeDashoffset: pathLen,
      opacity: 0.9,
    });
    gsap.set(fillRectEl, { attr: { y: 185, height: 0 } });
    gsap.set(waveEl, { opacity: 0, y: 0 });
    gsap.set(handEl, {
      left: handTargetX,
      top: handTargetY,
      x: 240,
      y: -30,
      rotate: -10,
      opacity: 0,
    });
    if (splashEl) {
      gsap.set(splashEl, { scale: 0, opacity: 0, transformOrigin: 'center center' });
    }
    if (splashMaskEl) {
      gsap.set(splashMaskEl, { opacity: 0 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveProject(project);
      },
    });
    activeTlRef.current = tl;

    // Step 1: Dim unselected bottles slightly for cinematic focus
    PROJECTS.forEach((p) => {
      if (p.id !== project.id && bottleRefs.current[p.id]) {
        tl.to(bottleRefs.current[p.id], { opacity: 0.35, duration: 0.3, ease: 'power2.out' }, 0);
      }
    });

    // Step 2: Hand enters from the right edge
    tl.to(
      handEl,
      {
        x: 0,
        y: 0,
        rotate: -4,
        opacity: 1,
        duration: 0.42,
        ease: 'power3.out',
      },
      0.04
    );

    // Step 3: Bottle lifts, glides over tumbler & tilts naturally to pour
    tl.set(bottleEl, { zIndex: 42 }, 0.12);
    tl.to(
      bottleEl,
      {
        x: deltaX,
        y: deltaY,
        rotate: 68,
        scale: isNarrow ? 0.96 : 1.02,
        duration: 0.62,
        ease: 'power3.inOut',
      },
      0.16
    );
    // Hand follows bottle tilt subtly
    tl.to(
      handEl,
      {
        rotate: 22,
        x: -6,
        y: 12,
        duration: 0.42,
        ease: 'power2.inOut',
      },
      0.34
    );

    // Step 4: Animated SVG liquid stream shoots from tilted bottle neck into tumbler
    tl.to(
      [streamEl, streamHlEl],
      {
        strokeDashoffset: 0,
        duration: 0.32,
        ease: 'power2.in',
      },
      0.72
    );

    // Step 5: Liquid rises smoothly inside faceted glass tumbler + animated meniscus wave
    tl.to(waveEl, { opacity: 1, duration: 0.15 }, 0.88);
    tl.to(
      fillRectEl,
      {
        attr: { y: 58, height: 127 },
        duration: 0.82,
        ease: 'power2.out',
      },
      0.88
    );
    tl.fromTo(
      waveEl,
      { y: 124 },
      {
        y: 0,
        duration: 0.82,
        ease: 'power2.out',
      },
      0.88
    );

    // Subtle tumbler impact bounce + ink splash droplets
    tl.to(
      tumblerEl,
      {
        y: 3,
        duration: 0.08,
        yoyo: true,
        repeat: 1,
        ease: 'power1.inOut',
      },
      0.92
    );
    if (splashEl) {
      tl.to(
        splashEl,
        {
          scale: 1.15,
          opacity: 1,
          duration: 0.25,
          ease: 'back.out(2)',
        },
        0.95
      );
      tl.to(
        splashEl,
        {
          scale: 1.5,
          opacity: 0,
          duration: 0.28,
          ease: 'power2.out',
        },
        1.22
      );
    }

    // Step 6: Finish pour stream & slight upright ease
    tl.to(
      [streamEl, streamHlEl],
      {
        opacity: 0,
        duration: 0.18,
      },
      1.56
    );
    tl.to(
      bottleEl,
      {
        rotate: 48,
        y: deltaY - 10,
        duration: 0.22,
        ease: 'power2.out',
      },
      1.58
    );

    // Step 7: Brief dramatic ink wash transition right before opening torn-paper dossier
    if (splashMaskEl) {
      tl.to(
        splashMaskEl,
        {
          opacity: 0.35,
          duration: 0.22,
          ease: 'power2.in',
        },
        1.64
      );
    }
  };

  return (
    <section
      id="projects"
      className="shelf-scene"
      aria-labelledby="shelf-heading"
    >
      {/* Edge-to-edge cross-hatched crimson paneled wall background */}
      <div className="shelf-scene__bg-wrap" aria-hidden="true">
        <img
          ref={bgRef}
          src="/assets/projects/shelf-bg.webp"
          alt=""
          className="shelf-scene__bg"
        />
        <div className="shelf-scene__vignette" />
      </div>

      {/* Subtle torn-paper outer frame matching the comic book page language */}
      <div className="shelf-scene__paper-frame" aria-hidden="true" />

      {/* Editorial Scene Header (100% HTML text) */}
      <header className="shelf-scene__header">
        <div className="shelf-scene__chapter torn-paper">
          <span>{getChapterLabel('projects')} // THE EXPERIMENTS</span>
        </div>
        <h2 id="shelf-heading" className="shelf-scene__title">
          THE PROJECT SHELF
        </h2>
        <p className="shelf-scene__hint">
          {isTouch
            ? 'Tap any bottle to pour its story'
            : 'Hover to inspect · Click any bottle to pour'}
        </p>
      </header>

      {/* Main Interactive Shelf Stage */}
      <div ref={stageRef} className="shelf-stage">
        {/* Global SVG Overlay for Pouring Liquid Stream & Ink Splash Droplets */}
        <svg
          className="shelf-pour-svg"
          viewBox="0 0 1000 560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Ink-outlined liquid stream */}
          <path
            ref={streamRef}
            className="pour-stream"
            stroke={pourAccent}
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            opacity="0"
          />
          <path
            ref={streamHighlightRef}
            className="pour-stream-hl"
            stroke="#EFEAE0"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0"
          />
          {/* Comic splash crown bursting at tumbler rim */}
          <g ref={splashRef} opacity="0">
            <path
              d="M -28 -6 C -18 -24 -10 -12 -6 -30 C 0 -10 8 -28 16 -14 C 24 -22 30 -8 34 -4"
              fill="none"
              stroke={pourAccent}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="-30" cy="-22" r="3.5" fill={pourAccent} stroke="#0B0908" strokeWidth="1.5" />
            <circle cx="0" cy="-38" r="4" fill={pourAccent} stroke="#0B0908" strokeWidth="1.5" />
            <circle cx="32" cy="-24" r="3.2" fill={pourAccent} stroke="#0B0908" strokeWidth="1.5" />
            <circle cx="-16" cy="-34" r="2.2" fill="#EFEAE0" />
            <circle cx="18" cy="-30" r="2.2" fill="#EFEAE0" />
          </g>
        </svg>

        {/* Hand-inked Wooden Apothecary Shelf */}
        <div className="shelf-wood-wrap" aria-hidden="true">
          <img
            src="/assets/projects/shelf-wood.webp"
            alt=""
            className="shelf-wood-img"
          />
        </div>

        {/* Three Distinct Interactive Bottles */}
        <div className="shelf-bottles" role="list" aria-label="Featured projects">
          {SHELF_PROJECTS.map((project) => {
            const isHovered = hoveredId === project.id;
            const isPouring = pouringId === project.id;
            return (
              <div
                key={project.id}
                role="listitem"
                className={`bottle-slot bottle-slot--${project.id}`}
              >
                {/* Floating Editorial Title Tag on Hover */}
                <div
                  className={`bottle-caption torn-paper ${
                    isHovered ? 'is-visible' : ''
                  }`}
                  style={{ '--tag-accent': project.accent } as React.CSSProperties}
                  aria-hidden="true"
                >
                  <span className="bottle-caption__idx">{project.index}</span>
                  <span className="bottle-caption__name">{project.title}</span>
                </div>

                <button
                  ref={(el) => {
                    bottleRefs.current[project.id] = el;
                  }}
                  type="button"
                  className={`bottle-btn bottle-btn--${project.id} ${
                    isPouring ? 'is-pouring' : ''
                  }`}
                  onMouseEnter={() => handleHoverStart(project.id)}
                  onMouseLeave={() => handleHoverEnd(project.id)}
                  onFocus={() => handleHoverStart(project.id)}
                  onBlur={() => handleHoverEnd(project.id)}
                  onClick={() => handlePour(project)}
                  aria-label={`Pour ${project.title}: ${project.subtitle}`}
                  aria-expanded={activeProject?.id === project.id}
                  data-cursor="POUR"
                  data-cursor-accent={project.accent}
                >
                  <span className="bottle-shadow" aria-hidden="true" />
                  <span className="bottle-visual">
                    <img
                      src={project.bottleSrc}
                      alt={project.bottleAlt}
                      className="bottle-img"
                      draggable={false}
                    />
                    {/* Crisp HTML overlay printed seamlessly onto each bottle's blank paper label */}
                    {project.labelBox && (
                      <span
                        className="bottle-html-label"
                        style={{
                          top: project.labelBox.top,
                          left: project.labelBox.left,
                          width: project.labelBox.width,
                          height: project.labelBox.height,
                          transform: project.labelBox.rotate
                            ? `rotate(${project.labelBox.rotate})`
                            : undefined,
                        }}
                        aria-hidden="true"
                      >
                        <span className="bottle-html-label__num">{project.index}</span>
                        <span className="bottle-html-label__name">{project.labelShort}</span>
                      </span>
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Empty Faceted Glass Tumbler + SVG Liquid Fill Mask */}
        <div ref={tumblerRef} className="shelf-tumbler" aria-hidden="true">
          <div className="tumbler-shadow" />
          {/* Clipped animated liquid layer inside tumbler */}
          <svg
            className="tumbler-liquid-svg"
            viewBox="0 0 175 216"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <clipPath id="tumbler-inner-clip">
                <path d="M 24 44 L 154 44 L 141 182 Q 89 194 37 182 Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#tumbler-inner-clip)">
              <rect
                ref={glassFillRectRef}
                x="18"
                y="185"
                width="142"
                height="0"
                fill={pourAccent}
                opacity="0.86"
              />
              {/* Animated curved meniscus surface wave */}
              <path
                ref={glassWaveRef}
                d="M 18 58 Q 52 50 88 58 T 160 58 L 160 72 L 18 72 Z"
                fill={pourAccent}
                stroke="#EFEAE0"
                strokeWidth="2.5"
                opacity="0"
              />
            </g>
          </svg>
          <img
            src="/assets/projects/glass-tumbler.webp"
            alt=""
            className="tumbler-img"
            draggable={false}
          />
        </div>

        {/* Entering Hand-Inked Illustration */}
        <div ref={handRef} className="shelf-hand" aria-hidden="true">
          <InkedHandSvg />
        </div>

        {/* Project Index strip discovering all 6 projects */}
        <div className="shelf-quick-strip" aria-label="Complete project index">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              className="shelf-quick-btn"
              style={{ '--quick-accent': project.accent } as React.CSSProperties}
              onClick={() =>
                project.onShelf ? handlePour(project) : setActiveProject(project)
              }
              data-cursor={project.onShelf ? 'POUR' : undefined}
              data-cursor-accent={project.accent}
            >
              <span className="shelf-quick-btn__dot" />
              <span>
                {project.index} · {project.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Subtle ink splash tint before dossier opens */}
      <div
        ref={splashMaskRef}
        className="shelf-ink-flash"
        style={{ backgroundColor: pourAccent }}
        aria-hidden="true"
      />

      {/* Project Dossier Modal */}
      <ProjectDossier
        project={activeProject}
        onClose={handleCloseDossier}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}
