export default function About() {
  return (
    <main className="page">
      <span className="eyebrow">about me</span>
      <h1>A little bit about Mika</h1>

      <div className="card" style={{ marginTop: 18 }}>
        <span className="sticker">bio ✨</span>
        <p>
          I'm a third-year Computer Science student who fell in love with
          front-end development after my first React lab. I care a lot about
          making interfaces feel warm and approachable — not just functional.
          When I'm not coding, I'm probably reorganizing my Notion or
          practicing lettering.
        </p>

        <h3>Skills</h3>
        <ul className="skills-list">
          <li>React</li>
          <li>JavaScript (ES6+)</li>
          <li>React Router</li>
          <li>HTML &amp; CSS</li>
          <li>Git &amp; GitHub</li>
          <li>Figma</li>
          <li>Node.js (basics)</li>
        </ul>
      </div>

      <div className="card" style={{ marginTop: 22 }}>
        <span className="sticker">timeline 🌸</span>
        <h3>Education &amp; Experience</h3>

        <div className="timeline-item">
          <strong>BS Computer Science</strong> — Sample University
          <br />
          <span style={{ color: 'var(--plum-muted)' }}>2023 – Present</span>
          <p>Coursework in web development, data structures, and databases.</p>
        </div>

        <div className="timeline-item">
          <strong>Front-End Intern</strong> — Sample Startup Studio
          <br />
          <span style={{ color: 'var(--plum-muted)' }}>Summer 2025</span>
          <p>
            Helped build and style internal dashboard components using React
            and REST APIs.
          </p>
        </div>

        <div className="timeline-item">
          <strong>Peer Tutor, Intro to Programming</strong> — Sample University
          <br />
          <span style={{ color: 'var(--plum-muted)' }}>2024 – 2025</span>
          <p>Held weekly sessions helping first-year students debug their code.</p>
        </div>
      </div>
    </main>
  );
}
