import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <main className="page">
      <span className="eyebrow">my work</span>
      <h1>Projects</h1>
      <p style={{ color: 'var(--plum-muted)' }}>
        A few things I've built this term. Click any card to see the full
        details.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="card project-card"
          >
            <h3>{project.title}</h3>
            <p>{project.tagline}</p>
            <span className="chip">{project.stack[0]}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
