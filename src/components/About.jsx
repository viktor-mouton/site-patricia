import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const PATRICIA_IMG = 'https://lh3.googleusercontent.com/aida/ADBb0uh8J7LZXKx1aTtfUlJXsmJQHLkWDjuEbhffXe9i-PWm0w4KJZXZUYFiG9GMbyKPu5SN8GsFYMXbWDcrxtnWS3Bai-DLp1tooX0TpDhMVgWt-Sx3kDB_-AsYJsDp_h3NMLerjDkh9iIMgDs7GkIrY13btIQx3fdacMY2l2uk-kfHH8wrgxjfojxVw83H5EENU83QDkoh_m188HLKqcHbu52ip790bzaB7ErIvMSeIvB5qZQ2QaajGir_NXU4X_ZNWX6Mg5ReyG-KWOQ'

export default function About() {
  const imgRef = useScrollReveal({ delay: 0, y: 50, scale: 0.95 })
  const textRef = useScrollReveal({ delay: 0.2, y: 40 })

  return (
    <section
      id="about"
      style={{
        padding: '9rem 0',
        background: 'linear-gradient(180deg, #f6fafe 0%, #eaeef2 50%, #f6fafe 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Orbes de fond */}
      <div style={{
        position: 'absolute', top: '20%', right: '-15%',
        width: '50vw', height: '50vw',
        borderRadius: '9999px',
        background: 'radial-gradient(circle, rgba(186,237,217,0.2) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '-10%',
        width: '40vw', height: '40vw',
        borderRadius: '9999px',
        background: 'radial-gradient(circle, rgba(255,222,165,0.15) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }} className="about-grid">

          {/* Image */}
          <div ref={imgRef} style={{ position: 'relative' }}>
            {/* Lueur verte derrière */}
            <div style={{
              position: 'absolute', top: '-3rem', left: '-3rem',
              width: '18rem', height: '18rem', borderRadius: '9999px',
              background: 'radial-gradient(circle, rgba(186,237,217,0.35) 0%, transparent 70%)',
              filter: 'blur(40px)',
            }} />

            {/* Portrait avec forme organique */}
            <div
              className="animate-float-slow"
              style={{
                position: 'relative', zIndex: 2,
                borderRadius: '55% 45% 50% 50% / 50% 50% 55% 45%',
                overflow: 'hidden',
                aspectRatio: '4/5',
                boxShadow: '0 40px 80px rgba(0,0,0,0.1), 0 0 0 1px rgba(196,198,208,0.3)',
              }}
            >
              <img
                src={PATRICIA_IMG}
                alt="Patricia Luce Lamia — guide holistique"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 60%, rgba(246,250,254,0.3) 100%)',
              }} />
            </div>

            {/* Badge certification */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', bottom: '-1.5rem', right: '-2rem',
                padding: '1.25rem 1.5rem',
                borderRadius: '1.5rem',
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(196,198,208,0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
                zIndex: 10,
              }}
            >
              <p style={{ color: '#376757', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Certification</p>
              <p style={{ color: '#171c1f', fontFamily: '"Noto Serif", serif', fontStyle: 'italic', fontSize: '0.8rem', lineHeight: 1.5, maxWidth: '170px' }}>Maître Praticien en Arts Holistiques</p>
            </motion.div>

            {/* Anneau orbital doré */}
            <div
              className="animate-rotate-slow-sm"
              style={{
                position: 'absolute', zIndex: 1,
                top: '50%', left: '50%',
                width: '360px', height: '360px',
                marginTop: '-180px', marginLeft: '-180px',
                borderRadius: '9999px',
                border: '1px dashed rgba(203,167,47,0.25)',
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: '50%',
                width: '6px', height: '6px',
                borderRadius: '9999px',
                background: '#cba72f',
                boxShadow: '0 0 10px rgba(203,167,47,0.8)',
                transform: 'translate(-50%, -50%)',
              }} />
            </div>
          </div>

          {/* Texte */}
          <div ref={textRef}>
            <span style={{
              display: 'block',
              color: '#376757',
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}>
              Le Pont entre deux mondes
            </span>

            <h2 style={{
              fontFamily: '"Noto Serif", serif',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 300,
              color: '#171c1f',
              lineHeight: 1.25,
              marginBottom: '2.5rem',
            }}>
              Je suis Patricia,<br />
              une guide pour votre{' '}
              <em style={{ fontStyle: 'italic', color: '#376757' }}>voyage intérieur</em>.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              {[
                'Depuis mon plus jeune âge, j\'ai ressenti que nous n\'étions pas seulement faits de chair et d\'os, mais aussi de poussière d\'étoiles et de sève primordiale. Mon parcours de naturopathe a été une quête pour retrouver ce lien rompu.',
                'En tant que votre guide, je ne propose pas de solutions toutes faites. Je vous aide à défricher votre propre forêt intérieure, à écouter le murmure de vos cellules et à regarder vers le haut pour trouver votre direction.',
              ].map((p, i) => (
                <p key={i} style={{ color: '#454652', fontWeight: 300, lineHeight: 1.8, fontSize: '1rem' }}>{p}</p>
              ))}
            </div>

            {/* Citation */}
            <blockquote style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontSize: '1.1rem',
              color: '#376757',
              padding: '1.25rem 0 1.25rem 1.5rem',
              borderLeft: '2px solid rgba(55,103,87,0.3)',
              marginBottom: '2.5rem',
            }}>
              "Nous sommes le jardinier et le jardin à la fois."
            </blockquote>

            <a
              href="#contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.875rem 2rem',
                borderRadius: '9999px',
                background: 'transparent',
                border: '1px solid rgba(55,103,87,0.3)',
                color: '#376757',
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 600,
                fontSize: '0.9rem',
                textDecoration: 'none',
                transition: 'background 0.3s, border-color 0.3s, transform 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(55,103,87,0.08)'
                e.currentTarget.style.borderColor = 'rgba(55,103,87,0.5)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(55,103,87,0.3)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Mon Histoire Complète
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 4rem !important; }
        }
        @keyframes rotate-slow-sm { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-rotate-slow-sm { animation: rotate-slow-sm 18s linear infinite; }
        @keyframes float-slow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
      `}</style>
    </section>
  )
}
