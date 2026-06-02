import { featuredProjects } from '../data/projects'
import Section from './Section'

function Projects() {
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos destacados"
      title="Proyectos reales del curso"
    >
      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <article className="project-card" key={project.name}>
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <ul className="tag-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            {project.note && <p className="project-note">{project.note}</p>}
            <div className="project-actions" aria-label={`Enlaces de ${project.name}`}>
              {project.links.map((link) => (
                <a
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Projects
