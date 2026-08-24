export default function About() {
    return (
      <section className="page">
        <h1>About Me</h1>
  
        <p>
          Hello! My name is Maye. I am a student who is passionate about
          technology and software development. I enjoy creating websites,
          learning programming languages, and exploring new technologies.
        </p>
  
        <h2>Skills</h2>
  
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Node.js</span>
        </div>
  
        <h2>Education</h2>
  
        <div className="card">
          <h3>Bachelor's Degree in Computer Science</h3>
          <p>PNC</p>
          <p>2022 - Present</p>
        </div>
  
        <h2>Experience</h2>
  
        <div className="card">
          <h3>Student Developer</h3>
          <p>
            Developed academic projects involving web development,
            application development, databases, and modern technologies.
          </p>
        </div>
      </section>
    );
  }