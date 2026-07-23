import { ArrowUpRight } from 'lucide-react'
import type { ProjectLink } from '../data/projects'

interface ProjectLinksProps {
  links: ProjectLink[]
}

export function ProjectLinks({ links }: ProjectLinksProps) {
  return (
    <div className="project-links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
