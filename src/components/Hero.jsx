import tieIcon from '../assets/Logo invertido.png'

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-label="Gentechman — inicio">
      <img src={tieIcon} alt="" className="hero__bg-icon" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__eyebrow">Empresa de Software · Tucumán, Argentina</p>

        <h1 className="hero__brand">Gentechman</h1>

        <p className="hero__subtitle">
          Construimos productos digitales que generan impacto real — aplicaciones en producción,
          sistemas complejos y plataformas que escalan. Desde Tucumán para el mundo.
        </p>

        <ul className="hero__pillars" aria-label="Nuestros valores">
          <li>Código limpio</li>
          <li>Arquitectura sólida</li>
          <li>Entrega comprometida</li>
        </ul>

        <div className="hero__ctas">
          <a href="#proyectos" className="btn btn--primary">Ver proyectos</a>
          <a href="#contacto" className="btn btn--outline">Trabajemos juntos</a>
        </div>
      </div>
    </section>
  )
}
