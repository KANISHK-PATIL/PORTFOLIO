import './Journey.css';

const MILESTONES = [
  { num: '01', title: 'B.Tech Computer Science', detail: 'Started at Ramdeobaba University, Nagpur.' },
  { num: '02', title: 'Class Representative, Section A13', detail: 'Coordinating communication between faculty and peers.' },
  { num: '03', title: 'GeeksforGeeks Campus Body', detail: 'Joined the technical campus body and collaborated with builders.' },
  { num: '04', title: 'GFG Website', detail: 'Contributed full-stack development to the campus body website.' },
  { num: '05', title: 'Hackathons', detail: 'Built under pressure at Smart India Hackathon, Bharatiya Antariksh Hackathon 2026, and EchoSphere Hackathon.' },
  { num: '06', title: 'AI, Backend & Full-Stack Projects', detail: 'Exploring practical products across React, Node.js, FastAPI, LangGraph, and databases.' },
];

export function Journey() {
  return (
    <section id="journey" className="journey-scene" aria-labelledby="journey-heading">
      <div className="journey-container">
        <header className="journey-header">
          <span className="journey-chapter">04 / 14 // ACT 01</span>
          <h2 id="journey-heading" className="journey-title">MY JOURNEY</h2>
        </header>

        <ol className="journey-timeline">
          {MILESTONES.map((m) => (
            <li key={m.num} className="journey-item torn-paper">
              <span className="journey-stamp">{m.num}</span>
              <div className="journey-body">
                <h3>{m.title}</h3>
                <p>{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
