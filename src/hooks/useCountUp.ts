import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

/** Counts 0 → end once `start` is true. Reduced motion shows the final value instantly. */
export function useCountUp(end: number, start: boolean, duration = 1600): number {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(reduced ? end : 0)

  useEffect(() => {
    if (reduced) {
      setValue(end)
      return
    }
    if (!start) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      setValue(Math.round(end * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, start, duration, reduced])

  return value
}
