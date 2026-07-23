import { AdditionalProjects } from './components/AdditionalProjects'
import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { FeaturedProjects } from './components/FeaturedProjects'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Profile } from './components/Profile'
import type { PageId } from './data/profile'

interface AppProps {
  page: PageId
}

function PageContent({ page }: AppProps) {
  switch (page) {
    case 'perfil':
      return <Profile />
    case 'proyectos':
      return (
        <>
          <FeaturedProjects />
          <AdditionalProjects />
        </>
      )
    case 'capacidades':
      return <Capabilities />
    case 'formacion':
      return <Education />
    case 'contacto':
      return <Contact />
    case 'home':
      return <Hero />
  }
}

export function App({ page }: AppProps) {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header activePage={page} />
      <main id="contenido" className="page-main" tabIndex={-1}>
        <PageContent page={page} />
      </main>
      <Footer />
    </>
  )
}
