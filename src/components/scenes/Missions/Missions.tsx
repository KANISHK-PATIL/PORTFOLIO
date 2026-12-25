import './Missions.css';

const MISSIONS = [
  {
    code: 'MISSION 01',
    title: 'Bharatiya Antariksh Hackathon 2026',
    project: 'CLIMERS',
    challenge: 'Regional climate forecasting across 20 Maharashtra districts using multi-year data.',
    approach: 'BiLSTM sequence modeling with historical climate records (2019–2025).',
    role: 'Model flow, preprocessing, and hackathon implementation.',
  },
  {
    code: 'MISSION 02',
    title: 'EchoSphere Hackathon',
    project: 'EcoSphere · Team Winners4',
    challenge: 'Building a low-latency real-time voice AI sales agent.',
    approach: 'Orchestrated Agora, Deepgram, FastAPI, LangGraph, and ChromaDB.',
    role: 'Backend development and integration.',
  },
  {
    code: 'MISSION 03',
    title: 'Smart India Hackathon',
    project: 'Team NIMBUS · PS 26079',
    challenge: 'Forecast bust detection under Problem Statement 26079.',
    approach: 'Collaborative problem-solving and technical execution.',
    role: 'Team member contributing to technical problem-solving.',
  },
];

export function Missions() {
  return (
    <section id="missions" className="missions-scene" aria-labelledby="missions-heading">
      <div className="missions-container">
        <header className="missions-header">
          <span className="missions-chapter">09 / 14 // ACT 03</span>
          <h2 id="missions-heading" className="missions-title">HACKATHON MISSIONS</h2>
        </header>

        <div className="missions-grid">
          {MISSIONS.map((m) => (
            <article key={m.code} className="mission-card torn-paper">
              <div className="mission-card__top">
                <span className="mission-code">{m.code}</span>
                <span className="mission-proj">{m.project}</span>
              </div>
              <h3>{m.title}</h3>
              <dl className="mission-dl">
                <div><dt>Challenge</dt><dd>{m.challenge}</dd></div>
                <div><dt>Technical Approach</dt><dd>{m.approach}</dd></div>
                <div><dt>My Contribution</dt><dd>{m.role}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
