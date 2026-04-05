import { useMemo } from 'react'

const rand = (min, max) => Math.random() * (max - min) + min

export default function StarField({ count = 120 }) {
  const stars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    x: rand(0, 100),
    y: rand(0, 100),
    size: rand(1, 3),
    delay: rand(0, 8),
    duration: rand(2.5, 6),
    opacity: rand(0.1, 0.7),
  })), [count])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {stars.map(s => (
        <span
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '9999px',
            backgroundColor: s.size > 2 ? '#e9c349' : '#b7c8de',
            opacity: s.opacity,
            animation: `twinkle ${s.duration}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
