import wordmark from '../assets/0a386f9c-a41d-4d95-b5cc-a152488129de.png'

const links = [
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#skills', label: 'Skills' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#medios', label: 'En los medios' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a href="#inicio" className="footer__logo">
          <img src={wordmark} alt="Gentechman" />
        </a>
        <ul className="footer__links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="footer__copy">
          © 2026 Gentechman · Santiago Coronel · Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}
