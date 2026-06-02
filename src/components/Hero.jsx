function Hero() {
  return (
    <section className="hero" id="inicio">
      <p className="eyebrow">Postulacion Full-Stack Junior</p>
      <h1>Pablo Toledo</h1>
      <p className="hero-lead">
        Estudiante de Ciencias de la Computacion con enfoque en desarrollo web
        full-stack junior.
      </p>
      <p className="hero-copy">
        Portafolio de Tecnologias Web desarrollado como postulacion simulada,
        con proyectos academicos orientados a interfaces, APIs, bases de datos
        y entornos reproducibles.
      </p>
      <div className="hero-actions">
        <a className="primary-link" href="#proyectos">
          Ver proyectos
        </a>
        <a
          className="secondary-link"
          href="https://github.com/xPat95"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  )
}

export default Hero
