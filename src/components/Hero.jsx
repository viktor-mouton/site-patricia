import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const PATRICIA_IMG = 'https://lh3.googleusercontent.com/aida/ADBb0uh8J7LZXKx1aTtfUlJXsmJQHLkWDjuEbhffXe9i-PWm0w4KJZXZUYFiG9GMbyKPu5SN8GsFYMXbWDcrxtnWS3Bai-DLp1tooX0TpDhMVgWt-Sx3kDB_-AsYJsDp_h3NMLerjDkh9iIMgDs7GkIrY13btIQx3fdacMY2l2uk-kfHH8wrgxjfojxVw83H5EENU83QDkoh_m188HLKqcHbu52ip790bzaB7ErIvMSeIvB5qZQ2QaajGir_NXU4X_ZNWX6Mg5ReyG-KWOQ'

const NEBULA_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_s3JjGg2WeqbrO2PqDx4Btv3MMa7nBOAS9vCqN5iMd4fWXaSYpnIzsMnRger6GrpoIHRrp4wDXKtwoSW3LkUX_1c3JPQi_MSaZbYlO2C5ro6ZSGN2Yrh6Tr2tAg6h7RP-qbBDAN55MTLF59H6DAZDLmD0c2rKQniiTKD3s06pKtI5LwNBLQDvzoOE3vvMRyMb3c11R1sZLwKsr6e8dWe0evAubeD9iHWorgiSqmXUvcuiWhIBqWd-Fk5F6APg7ml65ACY5SE7dA6B'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 48 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const parallaxRef = useRef(null)

  useEffect(() => {
    const img = parallaxRef.current
    if (!img) return
    const onScroll = () => {
      const y = window.scrollY * 0.35
      img.style.transform = `scale(1.1) translateY(${y}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '76px',
        background: '#f6fafe',
      }}
    >
      {/* Background nebula image avec parallax */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <img
          ref={parallaxRef}
          src={NEBULA_IMG}
          alt=""
          aria-hidden="true"
          style={{
            width: '100%', height: '110%', objectFit: 'cover',
            transform: 'scale(1.1)',
            transition: 'transform 0.1s linear',
            opacity: 0.1,
          }}
        />
        {/* Fondu vers le fond clair */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(246,250,254,0.5) 0%, rgba(246,250,254,0.25) 40%, rgba(246,250,254,0.88) 80%, #f6fafe 100%)',
        }} />
        {/* Lueur verte gauche */}
        <div style={{
          position: 'absolute', top: '20%', left: '-10%',
          width: '55vw', height: '55vw',
          borderRadius: '9999px',
          background: 'radial-gradient(circle, rgba(55,103,87,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
        {/* Accent crème */}
        <div style={{
          position: 'absolute', bottom: '10%', right: '5%',
          width: '30vw', height: '30vw',
          borderRadius: '9999px',
          background: 'radial-gradient(circle, rgba(255,222,165,0.18) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }} />
      </div>

      {/* Contenu */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1440px', margin: '0 auto', padding: '4rem 3rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Gauche : Texte */}
          <div>
            <motion.span
              {...fadeUp(0.2)}
              style={{
                display: 'inline-block',
                padding: '0.35rem 1.1rem',
                borderRadius: '9999px',
                background: 'rgba(55,103,87,0.08)',
                border: '1px solid rgba(55,103,87,0.2)',
                color: '#376757',
                fontFamily: '"Manrope", sans-serif',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom: '1.75rem',
              }}
            >
              ✦ La Racine Céleste
            </motion.span>

            <motion.h1
              {...fadeUp(0.35)}
              style={{
                fontFamily: '"Noto Serif", serif',
                fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                fontWeight: 300,
                lineHeight: 1.08,
                color: '#171c1f',
                marginBottom: '1.75rem',
                letterSpacing: '-0.02em',
              }}
            >
              Harmoniser votre être{' '}
              <br />
              <span style={{
                fontWeight: 700,
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #376757 0%, #4d6c5a 45%, #5b4300 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer-text 6s linear infinite',
              }}>
                au rythme du cosmos
              </span>
              <br />
              et de la terre.
            </motion.h1>

            <motion.p
              {...fadeUp(0.5)}
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
                color: '#454652',
                fontWeight: 300,
                lineHeight: 1.75,
                maxWidth: '38rem',
                marginBottom: '2.5rem',
              }}
            >
              Accompagnement holistique fusionnant la sagesse ancestrale des plantes
              et l'énergie vibratoire des étoiles pour une guérison profonde.
            </motion.p>

            <motion.div
              {...fadeUp(0.65)}
              style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}
            >
              <a
                href="#services"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '1rem 2.25rem',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #376757 0%, #2d5247 100%)',
                  color: '#ffffff',
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  letterSpacing: '0.02em',
                  boxShadow: '0 0 30px rgba(55,103,87,0.2)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(55,103,87,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(55,103,87,0.2)' }}
              >
                Découvrir mes chemins
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
              </a>

              <a
                href="#contact"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '1rem 2.25rem',
                  borderRadius: '9999px',
                  background: 'rgba(55,103,87,0.06)',
                  border: '1px solid rgba(55,103,87,0.2)',
                  color: '#376757',
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  backdropFilter: 'blur(12px)',
                  transition: 'background 0.3s, border-color 0.3s, transform 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(55,103,87,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(55,103,87,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                Prendre Rendez-vous
              </a>
            </motion.div>

            {/* Coordonnées */}
            <motion.div
              {...fadeUp(0.8)}
              style={{
                marginTop: '3.5rem',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                color: 'rgba(69,70,82,0.5)',
                fontFamily: '"Noto Serif", serif',
                fontStyle: 'italic',
                fontSize: '0.78rem',
                letterSpacing: '0.06em',
              }}
            >
              <span style={{ width: '24px', height: '1px', background: 'rgba(69,70,82,0.3)' }} />
              45.4215° N, 75.6972° W — Alignement céleste : Ascendant
            </motion.div>
          </div>

          {/* Droite : Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            className="hero-portrait"
          >
            {/* Anneau orbital */}
            <div
              className="animate-rotate-slow"
              style={{
                position: 'absolute',
                width: '520px', height: '520px',
                borderRadius: '9999px',
                border: '1px solid rgba(55,103,87,0.15)',
              }}
            >
              <div style={{
                position: 'absolute',
                top: '50%', left: '50%',
                width: '8px', height: '8px',
                borderRadius: '9999px',
                background: '#cba72f',
                boxShadow: '0 0 12px rgba(203,167,47,0.8)',
                transform: 'translate(-50%, -280px)',
              }} />
            </div>

            {/* Lueur or */}
            <div style={{
              position: 'absolute',
              width: '440px', height: '440px',
              borderRadius: '9999px',
              background: 'radial-gradient(circle, rgba(255,222,165,0.35) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }} />

            {/* Lueur verte */}
            <div style={{
              position: 'absolute',
              width: '400px', height: '400px',
              borderRadius: '9999px',
              background: 'radial-gradient(circle, rgba(186,237,217,0.35) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }} />

            {/* Image – forme organique */}
            <div
              className="animate-float"
              style={{
                position: 'relative',
                width: '380px', height: '460px',
                borderRadius: '60% 40% 55% 45% / 55% 45% 60% 40%',
                overflow: 'hidden',
                boxShadow: '0 0 60px rgba(55,103,87,0.15), 0 0 120px rgba(186,237,217,0.2)',
              }}
            >
              <img
                src={PATRICIA_IMG}
                alt="Patricia Luce Lamia"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(186,237,217,0.1) 0%, transparent 50%, rgba(255,222,165,0.06) 100%)',
              }} />
            </div>

            {/* Badge flottant */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', bottom: '2rem', right: '-2rem',
                padding: '1.25rem 1.5rem',
                borderRadius: '1.25rem',
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(196,198,208,0.5)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              }}
            >
              <p style={{ color: '#376757', fontFamily: '"Manrope"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Certification</p>
              <p style={{ color: '#171c1f', fontFamily: '"Noto Serif", serif', fontStyle: 'italic', fontSize: '0.85rem', lineHeight: 1.4, maxWidth: '160px' }}>Maître Praticien en Arts Holistiques</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-portrait { display: none !important; }
        }
        @keyframes rotate-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-rotate-slow { animation: rotate-slow 25s linear infinite; }
        @keyframes shimmer-text {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  )
}
