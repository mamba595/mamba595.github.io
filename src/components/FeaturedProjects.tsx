import { featuredProjects } from '../data/projects'
import { FeaturedProject } from './FeaturedProject'
import { SectionHeading } from './SectionHeading'

export function FeaturedProjects() {
  return (
    <section className="section projects-section" id="proyectos" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          title="Proyectos"
        />
        <div className="case-study-list">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
