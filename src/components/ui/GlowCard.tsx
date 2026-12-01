import { createElement, type HTMLAttributes, type PointerEvent } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLElement> & { as?: 'div' | 'article' | 'li' }

/** Card with a radial glow that follows the cursor (CSS vars --x / --y). */
export function GlowCard({ className, onPointerMove, as = 'div', children, ...rest }: Props) {
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
    onPointerMove?.(e)
  }
  return createElement(as, { className: cn('glow-card', className), onPointerMove: handleMove, ...rest }, children)
}
