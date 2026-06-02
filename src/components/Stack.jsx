import { stackGroups } from '../data/portfolio'
import Section from './Section'

function Stack() {
  return (
    <Section id="stack" eyebrow="Stack tecnico" title="Tecnologias y herramientas">
      <div className="stack-grid">
        {stackGroups.map((group) => (
          <article className="stack-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Stack
