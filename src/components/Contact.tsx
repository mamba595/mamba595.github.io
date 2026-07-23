import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section className="contact-section" id="contacto" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <h1 id="contact-title">Contacto</h1>
        </div>
        <div className="contact-copy">
          <p>Si quieres contactar conmigo, puedes hacerlo a través de LinkedIn.</p>
          <div className="contact-actions">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={18} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
