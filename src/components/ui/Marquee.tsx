import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

interface Props {
  items: string[]
  className?: string
  duration?: number
  label?: string
}

/** Infinite marquee of pills. Pauses on hover/focus; static, scrollable row when reduced motion. */
export function Marquee({ items, className, duration = 40, label = 'Technologies' }: Props) {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <ul aria-label={label} className={cn('flex flex-wrap justify-center gap-3', className)}>
        {items.map((t) => (
          <li key={t} className="chip text-sm">
            {t}
          </li>
        ))}
      </ul>
    )
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label}>
      {items.map((t) => (
        <li
          key={t}
          className="whitespace-nowrap rounded-full border border-line bg-card px-4 py-2 font-mono text-sm text-body"
        >
          {t}
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={cn(
        'group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]',
        className,
      )}
    >
      <div
        className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
        data-print-keep
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
