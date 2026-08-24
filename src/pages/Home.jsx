import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="avatar-blob">🌷</div>
        <span className="eyebrow">welcome to my corner of the internet</span>
        <h1>Hi, I'm Maye Dela Cruz</h1>
        <p>
          I'm a BS Computer Science student who loves building soft, friendly
          interfaces and learning how the web actually works under the hood.
          This little site is my portfolio — take a look around!
        </p>
        <Link to="/projects" className="btn">
          🎀 See my projects
        </Link>
      </section>
    </main>
  );
}
