import { useRef } from 'react'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/** Skill row whose bar animates 0 → value (scaleX, transform only) when it enters view. */
export function SkillBar({ name, value }: { name: string; value: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { threshold: 0.5 })
  const reduced = useReducedMotion()
  const n = useCountUp(value, inView, 1300)
  const show = inView || reduced

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-body">{name}</span>
        <span className="font-mono text-xs tabular-nums text-muted" aria-hidden>
          {n}%
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]"
        role="progressbar"
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className="h-full origin-left rounded-full bg-grad"
          data-print-keep
          style={{
            transform: `scaleX(${show ? value / 100 : 0})`,
            transition: reduced ? 'none' : 'transform 1.3s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>
    </div>
  )
}
