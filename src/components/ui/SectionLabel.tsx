import { cn } from '@/lib/utils'

/** Mono section label, e.g. "01 — About" */
export function SectionLabel({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <p className={cn('mono-label flex items-center gap-3', className)}>
      <span className="h-px w-8 bg-grad" aria-hidden />
      <span>
        {index} — {label}
      </span>
    </p>
  )
}
