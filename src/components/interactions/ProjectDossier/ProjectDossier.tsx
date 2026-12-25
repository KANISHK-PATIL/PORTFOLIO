import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { ProjectItem } from '../../../data/portfolioData';
import './ProjectDossier.css';

interface ProjectDossierProps {
  project: ProjectItem | null;
  onClose: () => void;
  reducedMotion: boolean;
}

export function ProjectDossier({
  project,
  onClose,
  reducedMotion,
}: ProjectDossierProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const scrollY = window.scrollY;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new Event('dossier:lock'));

    requestAnimationFrame(() => closeBtnRef.current?.focus());

    if (!reducedMotion && overlayRef.current && cardRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
      gsap.fromTo(
        cardRef.current,
        { y: 36, scale: 0.94, rotate: -1, opacity: 0 },
        {
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
        }
      );
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.dispatchEvent(new Event('dossier:unlock'));
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: 'auto' });
      }
    };
  }, [project, onClose, reducedMotion]);

  if (!project) return null;

  return (
    <div
      ref={overlayRef}
      className="dossier-backdrop"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby={`dossier-title-${project.id}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={cardRef}
        className="dossier-card torn-paper"
        data-lenis-prevent
        style={
          {
            '--project-accent': project.accent,
            '--project-accent-dark': project.accentDark,
          } as React.CSSProperties
        }
      >
        <div className="dossier-card__stripe" />

        <div className="dossier-card__header">
          <div className="dossier-card__meta">
            <span className="dossier-card__index">CASE STUDY // {project.index}</span>
            {project.context && (
              <span className="dossier-card__context">{project.context}</span>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="dossier-card__close"
            onClick={onClose}
            aria-label="Close case study"
          >
            ✕
          </button>
        </div>

        <div className={`dossier-card__body ${project.bottleSrc ? '' : 'is-archive'}`}>
          <div className="dossier-card__left">
            <p className="dossier-card__subtitle">{project.subtitle}</p>
            <h2 id={`dossier-title-${project.id}`} className="dossier-card__title">
              {project.title}
            </h2>
            <p className="dossier-card__summary">{project.summary}</p>

            {/* Structured Problem / Objective / Contribution */}
            <div className="dossier-case-grid">
              <div className="dossier-case-box">
                <h3>Problem</h3>
                <p>{project.problem}</p>
              </div>
              <div className="dossier-case-box">
                <h3>Objective</h3>
                <p>{project.objective}</p>
              </div>
              <div className="dossier-case-box dossier-case-box--wide">
                <h3>My Contribution</h3>
                <p>{project.contribution}</p>
              </div>
            </div>

            {/* Key Verified Specs */}
            <dl className="dossier-card__specs">
              {project.highlights.map((item) => (
                <div key={item.label} className="dossier-spec">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            {/* Comic-Inspired Technical Architecture / Explanatory Flow */}
            {project.workflow && (
              <div
                className="dossier-diagram"
                aria-label={`${project.title} architecture flow`}
              >
                <div className="dossier-diagram__heading">
                  <span>{project.workflowLabel || 'SYSTEM FLOW'}</span>
                </div>
                <div className="dossier-workflow-wrap">
                  {project.workflow.map((node, idx) => (
                    <div key={node.step} className="dossier-workflow__item">
                      <div className="dossier-workflow__box">
                        <strong>{node.step}</strong>
                      </div>
                      {idx < project.workflow!.length - 1 && (
                        <svg
                          className="dossier-workflow__arrow"
                          viewBox="0 0 24 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M1 7 H20 M15 2 L21 7 L15 12"
                            stroke="#0B0908"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Candidate Assessment Platform 3-stage visual */}
            {project.stages && (
              <div className="dossier-diagram" aria-label="Three-stage assessment structure">
                <div className="dossier-diagram__heading">
                  <span>THREE-STAGE ARCHITECTURE</span>
                </div>
                <div className="dossier-stages">
                  {project.stages.map((stage) => (
                    <div key={stage.number} className="dossier-stage">
                      <span className="dossier-stage__num">{stage.number}</span>
                      <span className="dossier-stage__label">{stage.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Implementation Notes */}
            <div className="dossier-notes">
              <h3>Implementation Notes</h3>
              <ul>
                {project.implementationNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div className="dossier-card__tags" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <span key={tech} className="dossier-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.bottleSrc && (
            <div className="dossier-card__right">
              <div className="dossier-bottle-showcase">
                <div className="dossier-bottle-showcase__halftone" aria-hidden="true" />
                <img
                  src={project.bottleSrc}
                  alt={project.bottleAlt || project.title}
                  className="dossier-bottle-showcase__img"
                />
              </div>
            </div>
          )}
        </div>

        <div className="dossier-card__footer">
          <span className="dossier-card__stamp">KANISHK // THE EXPERIMENTS</span>
          <button
            type="button"
            className="dossier-card__return"
            onClick={onClose}
          >
            ← Return to Shelf
          </button>
        </div>
      </div>
    </div>
  );
}
