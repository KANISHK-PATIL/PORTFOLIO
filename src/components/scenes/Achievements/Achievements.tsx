import './Achievements.css';

const RECORDS = [
  { stamp: 'ACADEMIC', title: '8.76 CGPA', detail: 'Second-year B.Tech Computer Science at Ramdeobaba University, Nagpur.' },
  { stamp: 'HACKATHON', title: 'Bharatiya Antariksh Hackathon 2026', detail: 'Built CLIMERS: BiLSTM climate prediction covering 20 Maharashtra districts (2019–2025).' },
  { stamp: 'HACKATHON', title: 'EchoSphere Hackathon', detail: 'Backend development and integration for EcoSphere (Team Winners4).' },
  { stamp: 'HACKATHON', title: 'Smart India Hackathon', detail: 'Team NIMBUS: Forecast bust detection under Problem Statement 26079.' },
  { stamp: 'CAMPUS BODY', title: 'GFG Website Contribution', detail: 'Full-stack work on the GeeksforGeeks campus body website.' },
  { stamp: 'LEADERSHIP', title: 'Class Representative, Section A13', detail: 'Coordinating communication and team leadership across campus initiatives.' },
];

export function Achievements() {
  return (
    <section id="achievements" className="ach-scene" aria-labelledby="ach-heading">
      <div className="ach-container">
        <header className="ach-header">
          <span className="ach-chapter">11 / 14 // ACT 03</span>
          <h2 id="ach-heading" className="ach-title">ACHIEVEMENTS & MILESTONES</h2>
          <p className="ach-sub">Verified participation, leadership, and academic records only.</p>
        </header>

        <div className="ach-grid">
          {RECORDS.map((r) => (
            <article key={r.title} className="ach-card torn-paper">
              <span className="ach-stamp">{r.stamp}</span>
              <h3>{r.title}</h3>
              <p>{r.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
