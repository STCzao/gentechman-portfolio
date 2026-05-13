const projects = [
  {
    name: 'Fleeswap',
    desc: 'Plataforma para el intercambio y venta de objetos con historia. Autenticación completa, gestión de perfiles y publicaciones con imágenes.',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind', 'Cloudinary'],
    url: 'https://fleeswap.vercel.app/',
  },
  {
    name: 'Perdidos y Adopciones',
    desc: 'App en producción para encontrar y adoptar mascotas en Argentina. Cobertura en La Gaceta, televisión y streaming.',
    tags: ['React', 'Vite', 'Tailwind', 'Cloudinary', 'jsPDF'],
    url: 'https://perdidosyadopciones.com.ar/',
  },
  {
    name: 'Clínica Meridian',
    desc: 'Sistema de gestión de turnos médicos multi-rol: Admin, Secretaria, Médico y Paciente. Backend en .NET 10 con PostgreSQL.',
    tags: ['React', 'ASP.NET Core', 'PostgreSQL', 'JWT'],
    url: 'https://clinicameridian.vercel.app/',
  },
  {
    name: 'Reserva de hoteles',
    desc: 'Sistema de reservas hoteleras con gestión de habitaciones, disponibilidad en tiempo real y flujo completo de reserva.',
    tags: ['React', 'Node.js', 'MongoDB'],
    url: 'https://hotel-booking-s774.vercel.app/',
  },
  {
    name: 'Catálogo Apple',
    desc: 'Tienda online de productos Apple con catálogo completo, carrito de compras y experiencia de compra fluida.',
    tags: ['React', 'Vite', 'CSS'],
    url: 'https://e-commerce-apple.vercel.app/',
  },
  {
    name: 'UNSTA',
    desc: 'Aplicación web para la Universidad del Norte Santo Tomás de Aquino (UNSTA), Tucumán.',
    tags: ['React', 'Vite'],
    url: 'https://unsta-nu.vercel.app/',
  },
]

function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Proyectos</h2>
          <p className="section__subtitle">Ejemplos de aplicaciones que Gentechman construyó</p>
        </div>

        <div className="projects__grid">
          {projects.map(({ name, desc, tags, url }) => (
            <div key={name} className="glass-card project-card">
              <p className="project-card__name">{name}</p>
              <p className="project-card__desc">{desc}</p>
              <div className="project-card__tags">
                {tags.map(tag => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
              >
                Ver proyecto <ArrowIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
