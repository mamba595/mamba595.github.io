export const profile = {
  name: 'Mohamed Habbat',
  github: 'https://github.com/mamba595',
  linkedin: 'https://www.linkedin.com/in/mohamed-habbat-m/',
} as const

export type PageId =
  | 'home'
  | 'perfil'
  | 'proyectos'
  | 'capacidades'
  | 'formacion'
  | 'contacto'

export const navigation = [
  { id: 'perfil', label: 'Perfil', href: '/perfil/' },
  { id: 'proyectos', label: 'Proyectos', href: '/proyectos/' },
  { id: 'capacidades', label: 'Capacidades', href: '/capacidades/' },
  { id: 'formacion', label: 'Formación', href: '/formacion/' },
  { id: 'contacto', label: 'Contacto', href: '/contacto/' },
] as const
