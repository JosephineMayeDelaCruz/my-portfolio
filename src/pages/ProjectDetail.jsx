import { Link, useParams } from 'react-router-dom';
 import { projects } from "../data";;

export default function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find(
    (project) => project.id === Number(id)
  );

  if (!project) {
    return (
      <section className="page">
        <h1>Project Not Found</h1>

        <p>
          Sorry, we could not find a project with the ID "{id}".
        </p>

        <Link to="/projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <p className="eyebrow">Project Details</p>

      <h1>{project.title}</h1>

      <p className="project-description">
        {project.description}
      </p>

      <div className="card">
        <h2>About This Project</h2>

        <p>{project.details}</p>

        <h3>Technologies Used</h3>

        <div className="skills">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="project-buttons">
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          View on GitHub ↗
        </a>

        <Link to="/projects" className="btn btn-outline">
          Back to Projects
        </Link>
      </div>
    </section>
  );
}