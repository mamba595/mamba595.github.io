import { technologies } from '../data/projects'
import { SectionHeading } from './SectionHeading'

export function Capabilities() {
  return (
    <section
      className="section capabilities-section"
      id="capacidades"
      aria-labelledby="capabilities-title"
    >
      <div className="container">
        <SectionHeading
          id="capabilities-title"
          title="Tecnologías utilizadas"
        />
        <ul className="technology-catalog" aria-label="Tecnologías presentes en los proyectos">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
