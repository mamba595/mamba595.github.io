import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a
          className="footer-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <BriefcaseBusiness size={17} aria-hidden="true" />
          LinkedIn
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
