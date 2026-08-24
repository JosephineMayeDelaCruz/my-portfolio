import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Hello, I'm</p>

        <h1>Maye dela Cruz</h1>

        <h2>Computer Science Student & Aspiring Developer</h2>

        <p className="hero-text">
          Welcome to my personal portfolio. I am a student interested in
          web development, software development, and emerging technologies.
          This website showcases some of my projects and skills.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">
            View My Projects
          </Link>

          <Link to="/about" className="btn btn-outline">
            About Me
          </Link>
        </div>
      </div>
    </section>
  );
}