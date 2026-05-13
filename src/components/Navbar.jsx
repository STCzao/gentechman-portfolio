import { useState, useEffect } from 'react'
import navLogo from '../assets/794936fa-a707-4729-a376-db313463b80e.png'

const links = [
  {
    href: '#nosotros', label: 'Nosotros',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  },
  {
    href: '#skills', label: 'Skills',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  },
  {
    href: '#proyectos', label: 'Proyectos',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    href: '#medios', label: 'Medios',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>,
  },
  {
    href: '#contacto', label: 'Contacto',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>,
  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top bar — logo */}
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <a href="#inicio" className="navbar__logo">
          <img src={navLogo} alt="Gentechman" />
        </a>
        <nav aria-label="Navegación principal">
          <ul className="navbar__links">
            {links.map(({ href, label }) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Bottom bar — mobile only */}
      <nav className="navbar-bottom" aria-label="Navegación mobile">
        <ul className="navbar-bottom__list">
          {links.map(({ href, label, icon }) => (
            <li key={href}>
              <a href={href} className="navbar-bottom__link">
                <span className="navbar-bottom__icon" aria-hidden="true">{icon}</span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
