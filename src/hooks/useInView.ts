import { useEffect, useState, type RefObject } from 'react'

interface Options {
  once?: boolean
  rootMargin?: string
  threshold?: number
}

export function useInView<T extends Element>(
  ref: RefObject<T>,
  { once = true, rootMargin = '0px 0px -10% 0px', threshold = 0.2 }: Options = {},
): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once, rootMargin, threshold])
  return inView
}
