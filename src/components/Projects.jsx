import { featuredProjects } from '../data/portfolio'
import Section from './Section'

function Projects() {
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos destacados"
      title="Trabajos preparados para documentar"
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
            <div className="project-actions" aria-label="Enlaces pendientes">
              <span>Repositorio pendiente</span>
              <span>Demo pendiente</span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Projects
