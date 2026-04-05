import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function CTA() {
  const headerRef = useScrollReveal({ delay: 0, y: 30 })
  const formRef = useScrollReveal({ delay: 0.15, y: 40 })

  const [form, setForm] = useState({ prenom: '', nom: '', contact: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1.25rem',
    borderRadius: '0.875rem',
    background: 'rgba(255,255,255,0.8)',
    border: '1px solid rgba(196,198,208,0.6)',
    color: '#171c1f',
    fontFamily: '"Manrope", sans-serif',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
  }

  const labelStyle = {
    display: 'block',
    color: '#376757',
    fontFamily: '"Manrope", sans-serif',
    fontWeight: 600,
    fontSize: '0.75rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  }

  return (
    <section id="contact" style={{ padding: '8rem 3rem', background: '#f6fafe' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* En-tête */}
        <div ref={headerRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.35rem 1rem',
            borderRadius: '9999px',
            background: 'rgba(203,167,47,0.1)',
            border: '1px solid rgba(203,167,47,0.25)',
            color: '#5b4300',
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}>
            ✦ Session Découverte Gratuite
          </span>

          <h2 style={{
            fontFamily: '"Noto Serif", serif',
            fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
            fontWeight: 300,
            color: '#171c1f',
            lineHeight: 1.2,
            marginBottom: '1rem',
          }}>
            Prêt·e à entamer votre{' '}
            <strong style={{ fontWeight: 700, fontStyle: 'italic', color: '#376757' }}>transformation&nbsp;?</strong>
          </h2>

          <p style={{
            color: '#76767f',
            fontWeight: 300,
            lineHeight: 1.75,
            fontSize: '1rem',
            maxWidth: '32rem',
            margin: '0 auto',
          }}>
            Écrivez-moi pour une session découverte de 20 minutes afin de définir ensemble votre premier pas vers la lumière.
          </p>
        </div>

        {/* Formulaire */}
        <div
          ref={formRef}
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            background: 'rgba(255,255,255,0.85)',
            border: '1px solid rgba(196,198,208,0.5)',
            borderRadius: '2rem',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            boxShadow: '0 10px 60px rgba(55,103,87,0.07)',
          }}
        >
          {sent ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✦</div>
              <h3 style={{ fontFamily: '"Noto Serif", serif', fontSize: '1.5rem', color: '#376757', marginBottom: '0.75rem' }}>
                Message envoyé !
              </h3>
              <p style={{ color: '#76767f', lineHeight: 1.7 }}>
                Merci pour votre message. Je vous répondrai dans les plus brefs délais.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Prénom + Nom */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-row">
                <div>
                  <label style={labelStyle}>Prénom</label>
                  <input
                    name="prenom"
                    type="text"
                    required
                    placeholder="Votre prénom"
                    value={form.prenom}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'rgba(55,103,87,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(55,103,87,0.08)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(196,198,208,0.6)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Nom</label>
                  <input
                    name="nom"
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={form.nom}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'rgba(55,103,87,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(55,103,87,0.08)' }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(196,198,208,0.6)'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
              </div>

              {/* Email ou téléphone */}
              <div>
                <label style={labelStyle}>Courriel ou téléphone</label>
                <input
                  name="contact"
                  type="text"
                  required
                  placeholder="votre@email.com ou 514 000-0000"
                  value={form.contact}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = 'rgba(55,103,87,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(55,103,87,0.08)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(196,198,208,0.6)'; e.target.style.boxShadow = 'none' }}
                />
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle}>Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Partagez ce qui vous amène, vos besoins ou vos questions…"
                  value={form.message}
                  onChange={handleChange}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '130px' }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(55,103,87,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(55,103,87,0.08)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(196,198,208,0.6)'; e.target.style.boxShadow = 'none' }}
                />
              </div>

              {/* Bouton */}
              <button
                type="submit"
                className="animate-pulse-teal"
                style={{
                  width: '100%',
                  padding: '1.1rem 2.5rem',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #376757 0%, #2d5247 100%)',
                  color: '#ffffff',
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  letterSpacing: '0.04em',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  boxShadow: '0 0 30px rgba(55,103,87,0.2)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.02)'
                  e.currentTarget.style.boxShadow = '0 0 50px rgba(55,103,87,0.4)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)'
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(55,103,87,0.2)'
                }}
              >
                Envoyer mon message
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
