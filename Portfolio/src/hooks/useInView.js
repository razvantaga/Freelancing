import { useEffect, useRef, useState } from 'react'

const supportsObserver = () => typeof window !== 'undefined' && 'IntersectionObserver' in window

export function useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null)
  // Without IntersectionObserver support, content is shown immediately
  const [isInView, setIsInView] = useState(() => !supportsObserver())

  useEffect(() => {
    const element = ref.current
    if (!element || !supportsObserver()) {
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) {
            observer.disconnect()
          }
        } else if (!once) {
          setIsInView(false)
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, isInView]
}
