import { useEffect, useState } from 'react'
import { List, X } from '@phosphor-icons/react'

const links = [
  { href: '#recuerdos', label: 'Recuerdos', number: '01' },
  { href: '#galeria', label: 'Galería', number: '02' },
]

export default function JournalHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled || menuOpen ? ' is-scrolled' : ''}`}>
      <a className="brand" href="#inicio" aria-label="Dulce y Félix, volver al inicio">
        <span className="brand-initials">D <i>&</i> F</span>
        <span className="brand-caption">un diario de dos</span>
      </a>
      <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            <sup>{link.number}</sup>{link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          className="icon-button menu-button"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
