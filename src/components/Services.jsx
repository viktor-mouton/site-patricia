import { useScrollReveal } from '../hooks/useScrollReveal'

const GALAXY_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4PPge1mbbAtq8-taQ4L-y5wc_rW1g2Rzke0rMOi4I73tYDHxOrnwQ_KHBmIm4TdgOI41apge5Js2qiBgmD_khmBozsFJ4Rg2xp-GwxAEQN7ZjE1hykifdORDsMwYp8gm5q0Zw1vGUBPjLLQ5RjB2ICDqbiqJj4V7gK2_mxKgOOEbM_fWhOwrzSs5VM0xunuewa-MnPJ-0NxU-ED2Xd3ti6in5L8fl_VXM67V0l51Uu8cpcka7ipbwj5X6q7CGs9oYFrtdYc3efDEU'

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#376757" strokeWidth="1.5" width="32" height="32">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
        <path d="M12 6v6l4 2"/>
        <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4"/>
      </svg>
    ),
    title: 'Naturopathie',
    desc: 'Rétablir l\'équilibre naturel de votre corps par l\'usage sacré des plantes, de la nutrition vivante et des cycles biologiques.',
    link: 'Explorer le soin',
    accent: '#376757',
    bg: 'rgba(255,255,255,0.9)',
    featured: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#cba72f" strokeWidth="1.5" width="32" height="32">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    title: 'Coaching de Vie',
    desc: 'Une guidance spirituelle pour aligner vos actions terrestres avec votre mission d\'âme et la clarté stellaire.',
    link: 'S\'aligner',
    accent: '#cba72f',
    bg: 'rgba(186,237,217,0.3)',
    featured: true,
    bgImage: GALAXY_IMG,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#376757" strokeWidth="1.5" width="32" height="32">
        <path d="M17 8C8 10 5.9 16.17 3.82 22"/>
        <path d="M9.11 11.07C9.82 11.02 10.5 11 11.18 11c4.03 0 5.59 1.45 5.59 1.45"/>
        <path d="M3 22c2-4 4-6 6-6"/>
        <path d="M21 8c-2 0-4 2-6 6"/>
      </svg>
    ),
    title: 'Retraites Nature',
    desc: 'Immersion profonde dans les forêts anciennes pour reconnecter vos sens à la pulsation originelle de la Terre Mère.',
    link: 'Rejoindre l\'immersion',
    accent: '#376757',
    bg: 'rgba(255,255,255,0.9)',
    featured: false,
  },
]

function ServiceCard({ s, index }) {
  const ref = useScrollReveal({ delay: index * 0.12, y: 40 })

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        padding: '2.5rem',
        borderRadius: '2rem',
        background: s.bg,
        border: `1px solid ${s.featured ? 'rgba(55,103,87,0.2)' : 'rgba(196,198,208,0.4)'}`,
        overflow: 'hidden',
        transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease',
        cursor: 'pointer',
        boxShadow: s.featured ? '0 0 60px rgba(55,103,87,0.12)' : '0 2px 20px rgba(0,0,0,0.04)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-10px)'
        e.currentTarget.style.boxShadow = s.featured
          ? '0 20px 60px rgba(55,103,87,0.2)'
          : '0 20px 50px rgba(0,0,0,0.08)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = s.featured ? '0 0 60px rgba(55,103,87,0.12)' : '0 2px 20px rgba(0,0,0,0.04)'
      }}
    >
      {/* Image de fond pour la carte vedette */}
      {s.bgImage && (
        <img
          src={s.bgImage}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', opacity: 0.06, mixBlendMode: 'multiply',
          }}
        />
      )}

      {/* Lueur d'accent */}
      <div style={{
        position: 'absolute', top: '-3rem', right: '-3rem',
        width: '10rem', height: '10rem',
        borderRadius: '9999px',
        background: `radial-gradient(circle, ${s.accent}22 0%, transparent 70%)`,
        filter: 'blur(20px)',
      }} />

      {/* Contenu */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ marginBottom: '2rem' }}>{s.icon}</div>
        <h3 style={{
          fontFamily: '"Noto Serif", serif',
          fontSize: '1.5rem',
          fontWeight: 700,
          color: '#171c1f',
          marginBottom: '1rem',
        }}>
          {s.title}
        </h3>
        <p style={{
          color: '#454652',
          fontWeight: 300,
          lineHeight: 1.75,
          fontSize: '0.95rem',
          marginBottom: '2rem',
        }}>
          {s.desc}
        </p>
        <a
          href="#contact"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            color: s.accent,
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            fontSize: '0.875rem',
            textDecoration: 'none',
            transition: 'gap 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.gap = '0.75rem'}
          onMouseLeave={e => e.currentTarget.style.gap = '0.5rem'}
        >
          {s.link}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
        </a>
      </div>
    </div>
  )
}

export default function Services() {
  const headRef = useScrollReveal({ delay: 0, y: 30 })
  const quoteRef = useScrollReveal({ delay: 0.15, y: 20 })

  return (
    <section id="services" style={{ padding: '8rem 0', background: '#f6fafe', position: 'relative' }}>
      {/* Lueur subtile de section */}
      <div style={{
        position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
        width: '60vw', height: '40vh',
        background: 'radial-gradient(ellipse, rgba(55,103,87,0.05) 0%, transparent 70%)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        {/* En-tête */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '5rem', gap: '2rem', flexWrap: 'wrap' }}>
          <div ref={headRef}>
            <h2 style={{
              fontFamily: '"Noto Serif", serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.75rem)',
              fontWeight: 300,
              color: '#171c1f',
              marginBottom: '1rem',
            }}>
              Mes Chemins de{' '}
              <em style={{ fontStyle: 'italic', color: '#376757' }}>Guérison</em>
            </h2>
            <div style={{ width: '5rem', height: '1px', background: 'linear-gradient(to right, #376757, transparent)', marginTop: '0.5rem' }} />
          </div>
          <p
            ref={quoteRef}
            style={{
              color: '#76767f',
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontSize: '0.95rem',
              lineHeight: 1.7,
              maxWidth: '22rem',
              textAlign: 'right',
            }}
          >
            "Là où les racines puisent la force,<br/>les branches touchent l'infini."
          </p>
        </div>

        {/* Grille de cartes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' }} className="services-grid">
          {services.map((s, i) => <ServiceCard key={s.title} s={s} index={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1200px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  )
}
