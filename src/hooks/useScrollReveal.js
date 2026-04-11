import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const {
    threshold = 0.12,
    rootMargin = '0px',
    y = 36,
    scale = 1,
    duration = 0.85,
    delay = 0,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0) scale(1)'
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin }
    )

    el.style.opacity = '0'
    el.style.transform = `translateY(${y}px) scale(${scale})`
    el.style.transition = `opacity ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s`

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, y, scale, duration, delay])

  return ref
}
