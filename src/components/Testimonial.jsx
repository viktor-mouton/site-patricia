import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Testimonial() {
  const ref = useScrollReveal({ delay: 0, y: 40, scale: 0.96 })

  return (
    <section id="testimonials" style={{ padding: '9rem 0', background: '#edf1f5', position: 'relative', overflow: 'hidden' }}>
      {/* Lueur ambiante */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: '70vw', height: '50vh',
        background: 'radial-gradient(ellipse, rgba(55,103,87,0.06) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 3rem', textAlign: 'center' }}>
        {/* Icône de citation */}
        <div ref={ref} style={{ marginBottom: '2rem' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" style={{ margin: '0 auto 2rem', opacity: 0.2 }}>
            <path fill="#376757" d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
          </svg>

          <p style={{
            fontFamily: '"Noto Serif", serif',
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 3vw, 2.2rem)',
            fontWeight: 300,
            color: '#171c1f',
            lineHeight: 1.55,
            marginBottom: '2.5rem',
          }}>
            "Patricia a une capacité rare à voir au-delà du visible. Ses séances de coaching m'ont permis de traverser une période de transition avec une sérénité que je ne pensais pas possible."
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ height: '1px', width: '2.5rem', background: 'rgba(196,198,208,0.8)' }} />
            <span style={{
              color: '#376757',
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}>
              Hélène V., Artiste
            </span>
            <div style={{ height: '1px', width: '2.5rem', background: 'rgba(196,198,208,0.8)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
