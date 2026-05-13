import profilePhoto from '../assets/Diseño sin título.png'

export default function About() {
  return (
    <section id="nosotros" className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Sobre Nosotros</h2>
          <p className="section__subtitle">Una empresa de software con identidad propia y proyectos que hablan por sí solos</p>
        </div>

        <div className="about__grid">
          <div className="glass-card about__text">
            <h3>Software con propósito y calidad</h3>
            <p>
              Gentechman nació para construir productos digitales que funcionen de verdad. No prototipos, no demos — aplicaciones en producción que resuelven problemas reales y generan impacto medible.
            </p>
            <p>
              Trabajamos con el stack MERN y .NET, desarrollando desde plataformas con cobertura mediática hasta sistemas de gestión empresarial complejos. Cada entrega es un compromiso: código limpio, arquitectura que escala y resultados concretos.
            </p>

            <div className="about__ceo">
              <div className="about__ceo-photo">
                <img src={profilePhoto} alt="Santiago Coronel" />
              </div>
              <div className="about__ceo-info">
                <p className="about__ceo-name">Santiago Coronel</p>
                <p className="about__ceo-role">CEO &amp; Fundador · Full Stack Developer</p>
                <p className="about__ceo-desc">Especializado en MERN Stack y .NET. Tucumán, Argentina.</p>
              </div>
            </div>
          </div>

          <div className="about__visual">
            <div className="glass-card about__service">
              <svg className="about__service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
              </svg>
              <p className="about__service-name">Aplicaciones Web Full Stack</p>
              <p className="about__service-desc">Del diseño al deploy, de punta a punta</p>
            </div>
            <div className="glass-card about__service">
              <svg className="about__service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
              </svg>
              <p className="about__service-name">APIs &amp; Backends</p>
              <p className="about__service-desc">REST, JWT, bases de datos relacionales y NoSQL</p>
            </div>
            <div className="glass-card about__service">
              <svg className="about__service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              <p className="about__service-name">Sistemas de Gestión</p>
              <p className="about__service-desc">Multi-rol, dashboards, CRMs y ERPs</p>
            </div>
            <div className="glass-card about__service">
              <svg className="about__service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p className="about__service-name">E-Commerce &amp; Marketplaces</p>
              <p className="about__service-desc">Tiendas online, catálogos e intercambio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
