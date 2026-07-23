import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, profile, type PageId } from '../data/profile'

interface HeaderProps {
  activePage: PageId
}

export function Header({ activePage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Volver al inicio" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            MH
          </span>
          <span>{profile.name}</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className="primary-navigation"
          data-open={isOpen}
          aria-label="Navegación principal"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
