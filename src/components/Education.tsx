import { Cloud, GraduationCap, Languages } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const relevantSubjects = [
  'Ingeniería de Sistemas de Información',
  'Transmisión de Datos y Redes de Computadores',
  'Aprendizaje Automático',
  'Diseño y Desarrollo de Sistemas de Información',
  'Sistemas Concurrentes y Distribuidos',
  'Sistemas Operativos',
  'Fundamentos de Bases de Datos',
  'Fundamentos de Ingeniería del Software',
  'Fundamentos de Redes',
  'Ingeniería de Servidores',
  'Inteligencia Artificial',
] as const

export function Education() {
  return (
    <section className="section education-section" id="formacion" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          title="Formación"
        />
        <div className="education-grid">
          <article>
            <GraduationCap size={24} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="detail-label">Formación universitaria</p>
              <h3>Grado en Ingeniería Informática</h3>
              <p>Universidad de Granada · Último curso.</p>
            </div>
          </article>
          <section className="subjects-panel" aria-labelledby="subjects-title">
            <h2 id="subjects-title">Asignaturas relacionadas con los proyectos</h2>
            <ul className="subject-list">
              {relevantSubjects.map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>
          </section>
        </div>
        <div className="credentials-grid">
          <article>
            <Languages size={24} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="detail-label">Cambridge English</p>
              <h3>B2 First · Score 182</h3>
            </div>
          </article>
          <article>
            <Cloud size={24} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="detail-label">Google Cloud Skills Boost</p>
              <h3>Google Cloud Engineering Certificate</h3>
              <p>Expedición: noviembre de 2025 · Cloud Computing · Cloud Deployment</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
