import Section from './Section'

function About() {
  return (
    <Section id="sobre-mi" eyebrow="Sobre mi" title="Perfil profesional">
      <p className="section-copy">
        Soy estudiante de Ciencias de la Computacion en la Universidad del Valle
        de Guatemala, con interes en desarrollo web full-stack. Durante el curso
        he trabajado en proyectos academicos construyendo interfaces, APIs,
        bases de datos y entornos con Docker.
      </p>
      <p className="section-copy">
        Me interesa aprender con criterio: entender el problema, elegir una
        solucion razonable y mantener el codigo ordenado para que pueda crecer.
        Busco una oportunidad junior donde pueda aportar, recibir retroalimentacion
        y seguir mejorando mis decisiones tecnicas.
      </p>
    </Section>
  )
}

export default About
