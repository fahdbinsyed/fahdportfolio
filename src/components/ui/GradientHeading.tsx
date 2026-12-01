import type { HeadingParts } from '@/data/data'
import { cn } from '@/lib/utils'

interface Props {
  parts: HeadingParts
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
}

/** Large heading with exactly ONE gradient-highlighted word (always ≥ 24px bold).
 *  Scales with the viewport on phones so long words ("Foundations") fit a 320px screen. */
export function GradientHeading({ parts, as: Tag = 'h2', className, id }: Props) {
  return (
    <Tag id={id} className={cn('text-[clamp(1.625rem,8vw,2.25rem)] font-extrabold md:text-[clamp(2.25rem,4vw,3.5rem)]', className)}>
      {parts.pre}
      <span className="text-gradient">{parts.highlight}</span>
      {parts.post}
    </Tag>
  )
}
