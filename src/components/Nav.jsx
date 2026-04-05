import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const links = [
  { label: 'Offres', href: '#services' },
  { label: 'À propos', href: '#about' },
  { label: 'Témoignages', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.5s ease, box-shadow 0.5s ease',
        background: scrolled ? 'rgba(246,250,254,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(55,103,87,0.08)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
        {/* Logo */}
        <a href="#" style={{ fontFamily: '"Noto Serif", serif', fontSize: '1.25rem', fontWeight: 300, letterSpacing: '-0.02em', color: '#171c1f', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: '#cba72f', fontSize: '1rem' }}>✦</span>
          Celestial Arbor
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }} className="hidden-mobile">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.6 }}
              style={{
                fontFamily: '"Noto Serif", serif',
                fontStyle: 'italic',
                fontSize: '1rem',
                color: '#454652',
                textDecoration: 'none',
                letterSpacing: '0.04em',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = '#376757'}
              onMouseLeave={e => e.target.style.color = '#454652'}
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            padding: '0.625rem 1.75rem',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #376757 0%, #2d5247 100%)',
            color: '#ffffff',
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            fontSize: '0.875rem',
            letterSpacing: '0.04em',
            textDecoration: 'none',
            transition: 'opacity 0.3s, transform 0.3s, box-shadow 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(55,103,87,0.3)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
        >
          Contacter
        </motion.a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </motion.nav>
  )
}
