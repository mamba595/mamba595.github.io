import { Code2 } from 'lucide-react'
import { additionalProjects } from '../data/projects'
import { ProjectLinks } from './ProjectLinks'

export function AdditionalProjects() {
  return (
    <section className="additional-projects" aria-labelledby="additional-title">
      <div className="container">
        <div className="additional-heading">
          <h2 id="additional-title">Otros proyectos</h2>
          <Code2 size={28} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="additional-list">
          {additionalProjects.map((project) => (
            <article className="additional-project" key={project.id}>
              <div>
                <h3>{project.title}</h3>
              </div>
              <p>{project.summary}</p>
              <ul className="compact-tech-list" aria-label={`Tecnologías de ${project.title}`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <ProjectLinks links={project.links} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
