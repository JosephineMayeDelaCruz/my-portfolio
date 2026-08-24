import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  // useParams() reads the dynamic segment defined in the route
  // "/projects/:id" — id always arrives as a string, e.g. "3", even
  // though our data uses numeric ids, so we convert before comparing.
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <main className="page">
        <div className="card" style={{ textAlign: 'center' }}>
          <h1>🥺 Project not found</h1>
          <p>We couldn't find a project with id "{id}".</p>
          <Link to="/projects" className="btn" style={{ marginTop: 12 }}>
            ← Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <Link to="/projects" style={{ fontWeight: 700 }}>
        ← Back to Projects
      </Link>

      <div className="card" style={{ marginTop: 18 }}>
        <span className="sticker">project #{project.id}</span>
        <h1>{project.title}</h1>
        <p style={{ color: 'var(--plum-muted)' }}>{project.tagline}</p>
        <p>{project.description}</p>

        <div style={{ margin: '16px 0' }}>
          {project.stack.map((tech) => (
            <span key={tech} className="chip" style={{ marginRight: 8 }}>
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
        >
          View on GitHub ↗
        </a>
      </div>
    </main>
  );
}
