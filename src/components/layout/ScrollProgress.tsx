import { motion, useScroll, useSpring } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/** 2px gradient scroll-progress bar fixed to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      data-print-hide
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-grad"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  )
}
