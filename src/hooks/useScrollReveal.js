import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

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
      { threshold: options.threshold ?? 0.12, rootMargin: options.rootMargin ?? '0px' }
    )

    el.style.opacity = '0'
    el.style.transform = `translateY(${options.y ?? 36}px) scale(${options.scale ?? 1})`
    el.style.transition = `opacity ${options.duration ?? 0.85}s cubic-bezier(0.22,1,0.36,1) ${options.delay ?? 0}s, transform ${options.duration ?? 0.85}s cubic-bezier(0.22,1,0.36,1) ${options.delay ?? 0}s`

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
