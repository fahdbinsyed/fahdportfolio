import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

type Tag = 'div' | 'ul' | 'ol' | 'section' | 'header' | 'article' | 'li'

interface RevealProps {
  children: ReactNode
  className?: string
  as?: Tag
  /** When true, direct <RevealItem> children animate in sequence (0.08s stagger). */
  stagger?: boolean
  amount?: number
  delay?: number
}

/** Fades + slides content up (y 40 → 0) when it enters the viewport. Only transform/opacity. */
export function Reveal({ children, className, as = 'div', stagger = false, amount = 0.05, delay = 0 }: RevealProps) {
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={stagger ? container : revealItem}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Tag }) {
  const Component = motion[as]
  return (
    <Component className={className} variants={revealItem}>
      {children}
    </Component>
  )
}
