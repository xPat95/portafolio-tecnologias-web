import { processSteps } from '../data/portfolio'
import Section from './Section'

function Process() {
  return (
    <Section id="proceso" eyebrow="Proceso técnico" title="Cómo trabajo">
      <ol className="process-list">
        {processSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </Section>
  )
}

export default Process
