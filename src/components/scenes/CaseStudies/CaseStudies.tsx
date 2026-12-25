import { PROJECTS } from '../../../data/portfolioData';
import './CaseStudies.css';

export function CaseStudies() {
  return (
    <section id="case-studies" className="cases-scene" aria-labelledby="cases-heading">
      <div className="cases-container">
        <header className="cases-header">
          <span className="cases-chapter">06 / 14 // ACT 02</span>
          <h2 id="cases-heading" className="cases-title">PROJECT CASE STUDIES</h2>
        </header>

        <div className="cases-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="case-card torn-paper"
              style={{ '--case-accent': project.accent } as React.CSSProperties}
            >
              <div className="case-card__bar" />
              <div className="case-card__top">
                <span className="case-card__idx">FILE {project.index}</span>
                {project.context && <span className="case-card__ctx">{project.context}</span>}
              </div>
              <h3 className="case-card__title">{project.title}</h3>
              <p className="case-card__sub">{project.subtitle}</p>
              <p className="case-card__summary">{project.summary}</p>

              <div className="case-card__meta">
                <div><strong>Role:</strong> {project.contribution}</div>
                <div><strong>Problem:</strong> {project.problem}</div>
                <div><strong>Objective:</strong> {project.objective}</div>
              </div>

              {project.workflow && (
                <div className="case-card__flow" aria-label={`${project.title} pipeline`}>
                  {project.workflow.map((n, i) => (
                    <span key={n.step} className="case-flow__step">
                      {n.step}
                      {i < project.workflow!.length - 1 ? ' → ' : ''}
                    </span>
                  ))}
                </div>
              )}

              <div className="case-card__tags">
                {project.techStack.map((t) => (
                  <span key={t} className="case-tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
