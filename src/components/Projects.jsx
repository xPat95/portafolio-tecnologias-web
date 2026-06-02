import { featuredProjects } from '../data/projects'
import Section from './Section'

function ProjectScreenshot({ alt, fit, src }) {
  if (!src) {
    return (
      <div className="project-screenshot project-screenshot--placeholder">
        Captura del proyecto pendiente
      </div>
    )
  }

  return (
    <div className={`project-screenshot project-screenshot--${fit ?? 'cover'}`}>
      <img
        alt={alt}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.hidden = true
          event.currentTarget.nextElementSibling.hidden = false
        }}
        src={src}
      />
      <span className="project-screenshot-fallback" hidden>
        Captura del proyecto pendiente
      </span>
    </div>
  )
}

function Projects() {
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos destacados"
      title="Proyectos reales del curso"
    >
      <p className="section-copy">
        Los repositorios enlazados se muestran como evidencia técnica de los
        proyectos desarrollados durante el curso.
      </p>
      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <article className="project-card" key={project.name}>
            <ProjectScreenshot
              alt={project.screenshotAlt}
              fit={project.screenshotFit}
              src={project.screenshot}
            />
            <div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            <ul className="project-details">
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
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
