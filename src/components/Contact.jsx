import Section from './Section'

function Contact() {
  return (
    <Section id="contacto" eyebrow="Contacto" title="Enlaces finales">
      <p className="section-copy">
        Disponible para conversar sobre proyectos web, oportunidades junior y
        aprendizaje practico en equipos de desarrollo.
      </p>
      <div className="contact-actions">
        <a href="mailto:pabloatoledog95@gmail.com">pabloatoledog95@gmail.com</a>
        <a
          className="primary-link"
          href="https://github.com/xPat95"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        {/* Espacio reservado para agregar el repositorio del portafolio. */}
      </div>
    </Section>
  )
}

export default Contact
