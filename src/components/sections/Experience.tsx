import { useId, useState } from 'react'
import { Building2, ChevronDown, MapPin } from 'lucide-react'
import { experience, experienceLabels, sections } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { cn } from '@/lib/utils'

/** Bullets shown before the "Show more" button on phones. Tablet, desktop and print show all. */
const MOBILE_VISIBLE = 3

function BulletList({ bullets }: { bullets: string[] }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const extra = bullets.length - MOBILE_VISIBLE
  return (
    <>
      <ul id={id} className="mt-4 space-y-3 md:mt-5 md:space-y-3.5">
        {bullets.map((b, i) => (
          <li
            key={b}
            className={cn(
              'flex gap-3 text-[0.95rem] leading-relaxed text-body md:gap-4',
              !open && i >= MOBILE_VISIBLE && 'hidden md:flex print:flex',
            )}
          >
            <span className="mt-[0.7em] h-1 w-2.5 shrink-0 rounded-full bg-grad md:w-3" aria-hidden />
            <span className="min-w-0 max-w-prose [overflow-wrap:anywhere]">{b}</span>
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="no-print mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-medium text-heading md:hidden"
        >
          {open ? experienceLabels.showLess : experienceLabels.showAll(extra)}
          <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
        </button>
      )}
    </>
  )
}

export function Experience() {
  const s = sections.experience
  return (
    <section id={s.id} aria-labelledby="experience-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="experience-title" parts={s.heading} className="mt-6 max-w-4xl" />
        </Reveal>

        <ol className="relative mt-10 space-y-6 md:mt-16 md:space-y-10 md:pl-14">
          {/* gradient timeline line */}
          <span
            className="absolute bottom-2 left-[15px] top-2 hidden w-[2px] rounded-full bg-grad md:block"
            aria-hidden
          />
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className="absolute -left-14 top-8 ml-2 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--brand-3)] bg-bg md:flex"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-3)]" />
              </span>

              {/* tiny threshold: these cards can be many screens tall on a phone */}
              <Reveal amount={0.01}>
                <GlowCard as="article" className="p-5 sm:p-6 md:p-10">
                  <header className="flex flex-col-reverse gap-3 md:flex-row md:items-start md:justify-between md:gap-4">
                    <div className="min-w-0">
                      <h3 className="text-[1.35rem] font-bold leading-tight sm:text-2xl md:text-3xl">{job.role}</h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-base text-heading md:text-lg">
                        <span className="inline-flex items-baseline gap-2">
                          <Building2 className="h-4 w-4 shrink-0 translate-y-0.5 text-muted" aria-hidden />
                          {job.company}
                        </span>
                        {job.employmentType && (
                          <span className="whitespace-nowrap rounded-full border border-line px-2 py-0.5 font-mono text-xs text-muted">
                            {job.employmentType}
                          </span>
                        )}
                      </p>
                      {(job.location || job.client) && (
                        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                          {job.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5" aria-hidden />
                              {job.location}
                            </span>
                          )}
                          {job.client && <span>{job.client}</span>}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 md:shrink-0 md:flex-col md:items-end">
                      <span className="font-mono text-sm text-heading">{job.period}</span>
                      {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--success)_40%,transparent)] px-2.5 py-0.5 font-mono text-xs text-[var(--success)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" aria-hidden />
                          {job.currentLabel}
                        </span>
                      )}
                    </div>
                  </header>

                  {job.bullets.length > 0 && (
                    <div className="mt-6 border-t border-line pt-2 md:mt-8 md:border-t-0 md:pt-0">
                      <BulletList bullets={job.bullets} />
                    </div>
                  )}

                  {job.groups?.map((g, gi) => (
                    <div key={g.title} className={gi === 0 ? 'mt-6 border-t border-line pt-6 md:mt-8 md:border-t-0 md:pt-0' : 'mt-7 border-t border-dashed border-line pt-6 md:mt-10 md:pt-8'}>
                      <h4 className="flex items-start justify-between gap-3 font-sans text-base leading-snug md:items-center md:justify-start md:text-lg font-semibold tracking-normal text-heading">
                        {g.title}
                        <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] font-normal text-muted">
                          {g.status}
                        </span>
                      </h4>
                      <BulletList bullets={g.bullets} />
                    </div>
                  ))}

                  {job.earlierRoles && job.earlierRoles.length > 0 && (
                    <ul className="mt-7 flex flex-wrap gap-3 md:mt-8">
                      {job.earlierRoles.map((r) => (
                        <li
                          key={r.role}
                          className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-xl border border-line bg-card-hover px-3.5 py-2 text-sm"
                        >
                          <span className="font-mono text-xs text-muted">{experienceLabels.earlierLabel}</span>
                          <span className="font-medium text-heading">{r.role}</span>
                          <span className="font-mono text-xs text-muted">· {r.period}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-7 grid gap-2.5 border-t border-line pt-5 md:mt-10 md:grid-cols-[auto_1fr] md:gap-x-10 md:gap-y-6 md:pt-6">
                    {job.projectTags && job.projectTags.length > 0 && (
                      <>
                        <p className="mono-label pt-1 text-[0.65rem]">{experienceLabels.projectsLabel}</p>
                        <ul className="flex flex-wrap gap-2">
                          {job.projectTags.map((t) => (
                            <li key={t} className="rounded-lg bg-card-hover px-3 py-1 font-mono text-xs text-heading">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <p className="mono-label mt-3 pt-1 text-[0.65rem] md:mt-0">{experienceLabels.techLabel}</p>
                    <ul className="flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
