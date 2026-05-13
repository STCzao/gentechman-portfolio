import gacetaImg from '../assets/IMG_3773.PNG'
import tvImg from '../assets/IMG_3714.PNG'
import streamingImg from '../assets/7376b24c-9a32-4cfc-959e-02ab59254e58.jpg'
import rollingCodeImg from '../assets/IMG_3772.PNG'

const mediaItems = [
  {
    source: 'La Gaceta · 29 de abril de 2026',
    title: 'Primera base de datos de animales perdidos y en adopción de la provincia',
    desc: 'Gentechman desarrolló la primera plataforma de animales perdidos y en adopción de Tucumán. La Gaceta, el diario más importante de la provincia, cubrió el impacto de la iniciativa en la comunidad.',
    url: 'https://www.lagaceta.com.ar/nota/1134693/sociedad/tucumana-creo-primera-base-datos-animales-perdidos-adopcion-provincia.html',
    img: gacetaImg,
  },
  {
    source: 'Canal 10 Tucumán',
    title: 'Entrevista en vivo — perdidosyadopciones.com.ar',
    desc: 'Gentechman presentó en vivo perdidosyadopciones.com.ar en Canal 10 Tucumán, mostrando de primera mano el alcance y el impacto real de la plataforma en la comunidad.',
    img: tvImg,
  },
  {
    source: 'CCC · Las chicas de la mañana',
    title: 'Gentechman en streaming',
    desc: 'Gentechman fue invitado a "Las chicas de la mañana" en CCC, llevando la plataforma a nuevas audiencias y comunidades interesadas en tecnología y bienestar animal.',
    img: streamingImg,
  },
  {
    source: 'Rolling Code School',
    title: 'Caso de éxito — Programa Full Stack',
    desc: 'Rolling Code School reconoció el trabajo de Gentechman como referencia de su programa Full Stack, destacando la trayectoria y los proyectos llevados a producción.',
    img: rollingCodeImg,
  },
]

export default function Media() {
  return (
    <section id="medios" className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">En los medios</h2>
          <p className="section__subtitle">
            Del código a los medios: proyectos que generan impacto real
          </p>
        </div>

        <div className="media__grid">
          {mediaItems.map(({ source, title, desc, img, url }) => (
            <div key={source} className="glass-card media-card">
              <div className="media-card__img-wrapper">
                <img src={img} alt={title} />
              </div>
              <div className="media-card__body">
                <p className="media-card__source">{source}</p>
                <p className="media-card__title">{title}</p>
                <p className="media-card__desc">{desc}</p>
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="media-card__link"
                  >
                    Leer nota
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
