import { useState, useCallback } from 'react'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_RE  = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s'-]{2,80}$/

function validate(fields) {
  const errors = {}

  const name = fields.name?.trim() ?? ''
  if (!name) {
    errors.name = 'El nombre es obligatorio.'
  } else if (!NAME_RE.test(name)) {
    errors.name = 'Solo letras y espacios, entre 2 y 80 caracteres.'
  }

  const email = fields.email?.trim() ?? ''
  if (!email) {
    errors.email = 'El email es obligatorio.'
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Ingresá un email válido (ej: nombre@dominio.com).'
  }

  const message = fields.message?.trim() ?? ''
  if (!message) {
    errors.message = 'El mensaje es obligatorio.'
  } else if (message.length < 10) {
    errors.message = `Mínimo 10 caracteres (faltan ${10 - message.length}).`
  } else if (message.length > 2000) {
    errors.message = `Máximo 2000 caracteres (sobran ${message.length - 2000}).`
  }

  return errors
}

const socials = [
  {
    name: 'LinkedIn — Santiago Coronel',
    href: 'https://www.linkedin.com/in/santiago-ignacio-coronel-6468a4275',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="contact__social-icon">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram — @santicoronelok',
    href: 'https://www.instagram.com/santicoronelok',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="contact__social-icon">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'Instagram — @gentechman.soft',
    href: 'https://www.instagram.com/gentechman.soft',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="contact__social-icon">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'gentechmandev@gmail.com',
    href: 'mailto:gentechmandev@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact__social-icon">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 7l-10 7L2 7" />
      </svg>
    ),
  },
]

function FieldError({ msg }) {
  if (!msg) return null
  return <span className="form-field-error">{msg}</span>
}

export default function Contact() {
  const [status, setStatus]   = useState('idle')
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})
  const [values, setValues]   = useState({ name: '', email: '', message: '' })

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setValues(v => ({ ...v, [name]: value }))
    if (touched[name]) {
      setErrors(prev => ({ ...prev, ...validate({ ...values, [name]: value }) }))
    }
  }, [values, touched])

  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setTouched(t => ({ ...t, [name]: true }))
    setErrors(prev => ({ ...prev, ...validate(values) }))
  }, [values])

  const onSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus('loading')

    const formData = new FormData()
    formData.append('access_key', KEY)
    formData.append('name', values.name.trim())
    formData.append('email', values.email.trim())
    formData.append('message', values.message.trim())

    try {
      const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setValues({ name: '', email: '', message: '' })
        setTouched({})
        setErrors({})
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (name) =>
    `${touched[name] && errors[name] ? ' has-error' : ''}`

  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Contacto</h2>
          <p className="section__subtitle">¿Tenés un proyecto en mente? Escribinos y lo conversamos.</p>
        </div>

        <div className="contact__layout">
          <div className="contact__info">
            <h3>Trabajemos juntos</h3>
            <p>
              Gentechman está disponible para proyectos, colaboraciones o consultas. Dejanos tu mensaje y te respondemos a la brevedad.
            </p>
            <div className="contact__socials">
              {socials.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact__social-link"
                >
                  {icon}
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card contact__form-card">
            <form onSubmit={onSubmit} className="contact__form" noValidate>
              <div className="form-group">
                <label htmlFor="contact-name">Nombre</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tu nombre completo"
                  className={fieldClass('name')}
                  autoComplete="name"
                />
                <FieldError msg={touched.name && errors.name} />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="tu@email.com"
                  className={fieldClass('email')}
                  autoComplete="email"
                />
                <FieldError msg={touched.email && errors.email} />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Mensaje
                  <span className="form-char-count">
                    {values.message.length}/2000
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Contame sobre tu proyecto..."
                  className={fieldClass('message')}
                />
                <FieldError msg={touched.message && errors.message} />
              </div>

              {status === 'success' && (
                <p className="contact__status contact__status--success">
                  Mensaje enviado correctamente. ¡Gracias por escribir!
                </p>
              )}
              {status === 'error' && (
                <p className="contact__status contact__status--error">
                  Hubo un error al enviar. Intentá de nuevo o escribime directo al mail.
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
