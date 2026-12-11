import projects from "../data/projects.js";
import "../styles/projects.css";

export default function Projects() {
  return (
    <section className="projects-content">
      <div className="projects-header" data-aos="fade-up">
        <span className="projects-eyebrow">&lt;projetos /&gt;</span>
        <h2>Projetos</h2>
        <p>Uma seleção dos meus repositórios mais relevantes no GitHub.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            className="project-card-wrap"
            key={project.name}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100}
          >
            <article className="project-card">
              <div className="project-card-top">
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{project.name}</h3>
              </div>
              <p>{project.description}</p>
              <ul className="project-tags">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.repo} target="_blank" rel="noreferrer">
                  Código
                  <img src="/assets/github.svg" alt="" />
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Demo
                    <img src="/assets/Shape.svg" alt="" />
                  </a>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>

      <a
        className="projects-all"
        href="https://github.com/ArielRBarros"
        target="_blank"
        rel="noreferrer"
      >
        Ver todos no GitHub
        <img src="/assets/github.svg" alt="" />
      </a>
    </section>
  );
}
