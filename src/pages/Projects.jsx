import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section className="page">
      <h1>My Projects</h1>

      <p>
        Here are some of my academic and practice projects.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="project-buttons">
              <Link
                to={`/projects/${project.id}`}
                className="btn btn-primary"
              >
                View Details
              </Link>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                View on GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}