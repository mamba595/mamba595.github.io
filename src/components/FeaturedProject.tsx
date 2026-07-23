import { CheckCircle2 } from 'lucide-react'
import type { FeaturedProject as FeaturedProjectData } from '../data/projects'
import { FitTechArchitecture } from './FitTechArchitecture'
import { ProjectLinks } from './ProjectLinks'

interface FeaturedProjectProps {
  project: FeaturedProjectData
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <article className="case-study" data-accent={project.accent} id={project.id}>
      <div className="case-study-main">
        <h3>{project.title}</h3>
        <p className="case-summary">{project.summary}</p>
        <ProjectLinks links={project.links} />

        {project.id === 'fittech' ? <FitTechArchitecture /> : null}

        <div className="case-detail-grid">
          <div>
            <p className="detail-label">El problema</p>
            <p>{project.challenge}</p>
          </div>
          <div>
            <p className="detail-label">Decisiones técnicas</p>
            <ul className="decision-list">
              {project.decisions.map((decision) => (
                <li key={decision}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="evidence-grid">
          <div className="evidence-block">
            <span className="evidence-mark" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="detail-label">Alcance</p>
              <p>{project.scope}</p>
            </div>
          </div>
          {project.learning ? (
            <div className="evidence-block learning">
              <span className="evidence-mark" aria-hidden="true">
                ↗
              </span>
              <div>
                <p className="detail-label">Aprendizaje</p>
                <p>{project.learning}</p>
              </div>
            </div>
          ) : null}
        </div>

        <ul className="technology-list" aria-label={`Tecnologías de ${project.title}`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
