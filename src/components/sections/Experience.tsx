import { Building2, MapPin } from 'lucide-react'
import { experience, experienceLabels, sections } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'

export function Experience() {
  const s = sections.experience
  return (
    <section id={s.id} aria-labelledby="experience-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="experience-title" parts={s.heading} className="mt-6 max-w-4xl" />
        </Reveal>

        <ol className="relative mt-16 space-y-10 pl-8 md:pl-14">
          {/* gradient timeline line */}
          <span
            className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-grad md:left-[15px]"
            aria-hidden
          />
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className="absolute -left-8 top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--brand-3)] bg-bg md:-left-14 md:ml-2"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-3)]" />
              </span>

              <Reveal>
                <GlowCard as="article" className="p-6 md:p-10">
                  <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold md:text-3xl">{job.role}</h3>
                      <p className="mt-2 flex items-center gap-2 text-lg text-heading">
                        <Building2 className="h-4 w-4 text-muted" aria-hidden />
                        {job.company}
                        {job.employmentType && (
                          <span className="ml-1 rounded-full border border-line px-2 py-0.5 font-mono text-xs text-muted">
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
                    <div className="flex items-center gap-3 md:flex-col md:items-end">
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
                    <Reveal stagger as="ul" className="mt-8 space-y-4">
                      {job.bullets.map((b) => (
                        <RevealItem key={b} as="li" className="flex gap-4 text-body">
                          <span className="mt-[0.7em] h-1 w-3 shrink-0 rounded-full bg-grad" aria-hidden />
                          <span className="max-w-prose">{b}</span>
                        </RevealItem>
                      ))}
                    </Reveal>
                  )}

                  {job.groups?.map((g, gi) => (
                    <div key={g.title} className={gi === 0 ? 'mt-8' : 'mt-10 border-t border-dashed border-line pt-8'}>
                      <h4 className="flex flex-wrap items-center gap-3 font-sans text-lg font-semibold tracking-normal text-heading">
                        {g.title}
                        <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.7rem] font-normal text-muted">
                          {g.status}
                        </span>
                      </h4>
                      <Reveal stagger as="ul" className="mt-5 space-y-3.5">
                        {g.bullets.map((b) => (
                          <RevealItem key={b} as="li" className="flex gap-4 text-[0.95rem] text-body">
                            <span className="mt-[0.7em] h-1 w-3 shrink-0 rounded-full bg-grad" aria-hidden />
                            <span className="max-w-prose">{b}</span>
                          </RevealItem>
                        ))}
                      </Reveal>
                    </div>
                  ))}

                  {job.earlierRoles && job.earlierRoles.length > 0 && (
                    <ul className="mt-8 flex flex-wrap gap-3">
                      {job.earlierRoles.map((r) => (
                        <li
                          key={r.role}
                          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card-hover px-3.5 py-2 text-sm"
                        >
                          <span className="font-mono text-xs text-muted">{experienceLabels.earlierLabel}</span>
                          <span className="font-medium text-heading">{r.role}</span>
                          <span className="font-mono text-xs text-muted">· {r.period}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-10 grid gap-6 border-t border-line pt-6 md:grid-cols-[auto_1fr] md:gap-x-10">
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
                    <p className="mono-label pt-1 text-[0.65rem]">{experienceLabels.techLabel}</p>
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
