import { useState } from 'react';
import './Arsenal.css';

const WORKFLOWS = [
  {
    id: 'frontend',
    label: 'Frontend Workflow',
    tools: 'HTML · CSS · React · Next.js · TypeScript',
    detail: 'Component-driven interfaces, responsive layouts, accessible markup, and scroll-linked motion.',
  },
  {
    id: 'backend',
    label: 'Backend Workflow',
    tools: 'Node.js · Express · FastAPI',
    detail: 'API routes, request handling, and service integration for full-stack and AI projects.',
  },
  {
    id: 'api',
    label: 'API & AI Integration',
    tools: 'LangGraph · Agora · Deepgram',
    detail: 'Connecting voice pipelines, retrieval layers, and agent workflows inside hackathon builds.',
  },
  {
    id: 'database',
    label: 'Database Work',
    tools: 'MongoDB · ChromaDB',
    detail: 'Document storage for full-stack web apps and vector retrieval for AI workflows.',
  },
  {
    id: 'git',
    label: 'Git & GitHub',
    tools: 'Git · GitHub',
    detail: 'Version control, branch collaboration, and team coordination across hackathon and club repos.',
  },
  {
    id: 'linux',
    label: 'Linux & Dev Tools',
    tools: 'Linux · VS Code',
    detail: 'Command-line workflow, local debugging, and daily editor environment.',
  },
];

export function Arsenal() {
  const [activeId, setActiveId] = useState(WORKFLOWS[0].id);
  const active = WORKFLOWS.find((w) => w.id === activeId) || WORKFLOWS[0];

  return (
    <section id="arsenal" className="arsenal-scene" aria-labelledby="arsenal-heading">
      <div className="arsenal-container">
        <header className="arsenal-header">
          <span className="arsenal-chapter">08 / 14 // ACT 02</span>
          <h2 id="arsenal-heading" className="arsenal-title">DEVELOPMENT ARSENAL</h2>
          <p className="arsenal-sub">Select a workstation module to inspect the workflow.</p>
        </header>

        <div className="arsenal-desk">
          <div className="arsenal-modules" role="tablist" aria-label="Developer workflows">
            {WORKFLOWS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={activeId === w.id}
                className={`arsenal-btn torn-paper ${activeId === w.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(w.id)}
                data-cursor="EXPLORE"
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="arsenal-screen torn-paper" role="tabpanel">
            <span className="arsenal-screen__tag">WORKSTATION // ACTIVE</span>
            <h3>{active.label}</h3>
            <p className="arsenal-screen__tools">{active.tools}</p>
            <p className="arsenal-screen__detail">{active.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
