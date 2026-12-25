import './BeyondCoding.css';

const NOTES = [
  'Curiosity',
  'Learning',
  'Experimentation',
  'Creative Problem-Solving',
  'Exploring New Technologies',
  'Building Projects',
];

export function BeyondCoding() {
  return (
    <section id="beyond" className="beyond-scene" aria-labelledby="beyond-heading">
      <div className="beyond-grid">
        <div className="beyond-copy">
          <span className="beyond-chapter">12 / 14 // ACT 03</span>
          <h2 id="beyond-heading" className="beyond-title">BEYOND CODING</h2>
          <p className="beyond-lead">
            A quieter page between builds, driven by curiosity, constant
            learning, experimentation, and the urge to turn ideas into working
            software.
          </p>
          <ul className="beyond-list">
            {NOTES.map((n) => (
              <li key={n} className="beyond-pill torn-paper">{n}</li>
            ))}
          </ul>
        </div>

        <div className="beyond-art">
          <img
            src="/assets/about/kanishk-portrait.webp"
            alt="Kanishk illustrated comic portrait"
            className="beyond-portrait"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
