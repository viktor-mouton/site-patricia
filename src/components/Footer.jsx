export default function Footer() {
  return (
    <footer style={{
      background: '#eaeef2',
      padding: '4rem 3rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ligne supérieure subtile */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(196,198,208,0.6), transparent)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem', textAlign: 'center' }}>
        {/* Marque */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ color: '#cba72f', fontSize: '0.9rem' }}>✦</span>
          <span style={{ fontFamily: '"Noto Serif", serif', fontSize: '1.15rem', fontWeight: 300, color: '#171c1f', letterSpacing: '0.03em' }}>
            Celestial Arbor
          </span>
          <span style={{ color: '#cba72f', fontSize: '0.9rem' }}>✦</span>
        </div>

        {/* Liens */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2.5rem' }}>
          {['Racines Ancestrales', 'Science Moderne', 'Confidentialité', 'Conditions d\'utilisation'].map(l => (
            <a
              key={l}
              href="#"
              style={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#76767f',
                textDecoration: 'none',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = '#376757'}
              onMouseLeave={e => e.target.style.color = '#76767f'}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Icônes sociales */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {[
            { label: 'Email', path: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm16 0L12 13 4 6' },
            { label: 'Instagram', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
          ].map(s => (
            <a
              key={s.label}
              href="#"
              aria-label={s.label}
              style={{
                width: '2.5rem', height: '2.5rem',
                borderRadius: '9999px',
                background: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(196,198,208,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.3s, border-color 0.3s',
                textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(55,103,87,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(196,198,208,0.5)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#376757" strokeWidth="2"><path d={s.path}/></svg>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p style={{
          color: '#c4c6d0',
          fontFamily: '"Manrope", sans-serif',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          © 2026 Celestial Arbor — Ancrée dans la Sagesse, Tournée vers les Étoiles
        </p>
      </div>
    </footer>
  )
}
