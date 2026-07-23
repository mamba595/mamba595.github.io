import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
} from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="hero section" id="inicio" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">Backend, cloud y DevOps.</p>
          <p className="hero-intro">
            Portfolio de proyectos de backend, cloud y DevOps, con trabajos adicionales de
            ingeniería de datos, inteligencia artificial y fundamentos de programación.
          </p>
          <div className="hero-actions" aria-label="Enlaces principales">
            <a className="button button-primary" href="/proyectos/">
              Ver proyectos
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} aria-hidden="true" />
              GitHub
            </a>
            <a
              className="text-link hero-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={17} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
