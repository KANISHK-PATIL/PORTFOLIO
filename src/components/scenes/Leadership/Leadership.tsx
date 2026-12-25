import './Leadership.css';

const ROLES = [
  {
    tag: 'CLASS REPRESENTATIVE',
    title: 'Section A13',
    body: 'Representing classmates at Ramdeobaba University, Nagpur and coordinating communication between faculty and peers.',
  },
  {
    tag: 'GFG CAMPUS BODY',
    title: 'GFG Website',
    body: 'Contributing full-stack development work to the GeeksforGeeks campus body website.',
  },
  {
    tag: 'TEAM LEADERSHIP',
    title: 'Team Lead',
    body: 'Leading team coordination and development direction across collaborative projects.',
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="lead-scene" aria-labelledby="lead-heading">
      <div className="lead-container">
        <header className="lead-header">
          <span className="lead-chapter">10 / 14 // ACT 03</span>
          <h2 id="lead-heading" className="lead-title">LEADERSHIP & COMMUNITY</h2>
        </header>

        <div className="lead-grid">
          {ROLES.map((r) => (
            <article key={r.title} className="lead-card torn-paper">
              <span className="lead-card__tag">{r.tag}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
