import { useRef } from 'react'
import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

interface Props {
  value: number
  suffix?: string
  label: string
  className?: string
  valueClassName?: string
}

/** Count-up number that starts when scrolled into view. */
export function Counter({ value, suffix = '', label, className, valueClassName }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { threshold: 0.1, rootMargin: '0px' })
  const n = useCountUp(value, inView)
  return (
    <div ref={ref} className={cn('flex flex-col', className)}>
      <span className={cn('font-mono text-3xl font-medium tabular-nums text-heading md:text-4xl', valueClassName)}>
        <span aria-hidden>
          {n}
          {suffix}
        </span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
      </span>
      <span className="mt-1 text-sm text-muted">{label}</span>
    </div>
  )
}
