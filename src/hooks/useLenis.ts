import { useEffect } from 'react'
import Lenis from 'lenis'
import { cancelFrame, frame } from 'framer-motion'
import { useReducedMotion } from './useReducedMotion'

let lenisInstance: Lenis | null = null

export const getLenis = () => lenisInstance

/**
 * Smooth scrolling driven by Framer Motion's frame loop, so Lenis and Framer
 * animations share a single requestAnimationFrame. GSAP ScrollTrigger reads the
 * native scroll events Lenis produces, so it stays in sync too.
 * Disabled entirely for prefers-reduced-motion.
 */
export function useLenis(enabled: boolean) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!enabled || reduced) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisInstance = lenis
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp)
    frame.update(update, true)

    return () => {
      cancelFrame(update)
      lenis.destroy()
      lenisInstance = null
    }
  }, [enabled, reduced])
}
