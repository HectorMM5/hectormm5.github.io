import type { Project } from "../types/profile";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="page-width section-gap projects-section">
      <h2 className="section-title">Projects</h2>
      <ul className="card-list">
        {projects.map((project) => (
          <li key={project.name} className="card">
            <h3>{project.name}</h3>
            <h4>{project.about}</h4>
            <p className="meta-text">{project.stack}</p>
            <ul className="bullet-list">
              {project.highlights.map((highlight) => (
                <li key={`${project.name}-${highlight}`}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
