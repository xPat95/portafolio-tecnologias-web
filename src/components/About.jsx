import Section from './Section'

function About() {
  return (
    <Section id="sobre-mi" eyebrow="Sobre mí" title="Perfil profesional">
      <p className="section-copy">
        Soy estudiante de Ciencias de la Computación en la Universidad del Valle
        de Guatemala, con interés en desarrollo web full-stack. Durante el curso
        he trabajado en proyectos académicos construyendo interfaces, APIs,
        bases de datos y entornos con Docker.
      </p>
      <p className="section-copy">
        Me interesa aprender con criterio: entender el problema, elegir una
        solución razonable y mantener el código ordenado para que pueda crecer.
        Busco una oportunidad junior donde pueda aportar, recibir retroalimentación
        y seguir mejorando mis decisiones técnicas.
      </p>
    </Section>
  )
}

export default About
