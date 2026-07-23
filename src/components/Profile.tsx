import { SectionHeading } from './SectionHeading'

export function Profile() {
  return (
    <section className="section profile-section" id="perfil" aria-labelledby="profile-title">
      <div className="container">
        <SectionHeading
          id="profile-title"
          title="Perfil"
        />
        <div className="profile-copy">
          <p>
            Como estudiante de último curso de Ingeniería Informática en la Universidad de
            Granada, me interesa sobre todo el desarrollo backend, DevOps, cloud computing,
            los sistemas distribuidos y la ingeniería de plataformas.
          </p>
          <p>
            A lo largo del grado he desarrollado una base sólida en programación, bases de
            datos, sistemas operativos, redes, arquitectura de computadores e ingeniería
            del software. Entre las tecnologías con las que he trabajado, destacan C++, Java,
            Ruby, Linux, Git, Python para Machine Learning y desarrollo backend, Oracle SQL
            y PostgreSQL.
          </p>
          <p>
            Más allá del ámbito académico, he desarrollado proyectos personales que me han
            permitido aprender, mediante la práctica y el error, cómo se construye un
            proyecto de software serio desde cero. Gracias a ellos he ganado autonomía,
            criterio técnico y una visión más realista del desarrollo de software, y
            mantengo parte de este trabajo disponible públicamente en GitHub.
          </p>
          <p>
            De cara a los próximos meses, me gustaría incorporarme a un entorno profesional
            donde pueda aplicar mis conocimientos, aprender de proyectos reales y seguir
            desarrollándome como ingeniero informático.
          </p>
        </div>
      </div>
    </section>
  )
}
