import { GraduationCap } from 'lucide-react'
import { education, sections, workingStyles } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { Icon } from '@/components/ui/Icon'
import { Counter } from '@/components/ui/Counter'

export function Education() {
  const s = sections.education
  return (
    <section id={s.id} aria-labelledby="education-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="education-title" parts={s.heading} className="mt-6 max-w-4xl" />
        </Reveal>

        {/* Degrees */}
        <h3 className="mono-label mt-12 md:mt-16 font-mono text-xs tracking-[0.18em]">{education.degreesTitle}</h3>
        <Reveal stagger as="ul" className="mt-5 grid gap-4 md:grid-cols-2">
          {education.degrees.map((d) => (
            <RevealItem key={d.degree} as="li">
              <GlowCard as="article" className="flex h-full flex-col p-6 sm:p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad text-white">
                    <GraduationCap className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-sm text-muted">{d.period}</span>
                </div>
                <p className="mt-8 font-display text-4xl font-extrabold text-heading">{d.degree}</p>
                <p className="mt-1 text-muted">{d.field}</p>
                <p className="mt-4 text-lg font-medium text-heading">{d.school}</p>
                <p className="mt-6 inline-flex w-fit items-center gap-2 rounded-2xl border border-line px-3 py-1 font-mono text-xs text-body">
                  {education.gradeLabel} · {d.grade}
                </p>
              </GlowCard>
            </RevealItem>
          ))}
        </Reveal>

        {/* Ways of working */}
        <h3 className="mono-label mt-12 md:mt-16 font-mono text-xs tracking-[0.18em]">{education.stylesTitle}</h3>
        <Reveal stagger as="ul" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workingStyles.map((w) => (
            <RevealItem key={w.title} as="li">
              <GlowCard className="h-full p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-heading">
                  <Icon name={w.icon} className="h-[18px] w-[18px]" />
                </span>
                <h4 className="mt-6 font-sans text-base font-semibold tracking-normal">{w.title}</h4>
                <p className="mt-2 text-sm text-muted">{w.description}</p>
              </GlowCard>
            </RevealItem>
          ))}
        </Reveal>

        {/* Counters */}
        <h3 className="sr-only">{education.countersTitle}</h3>
        <Reveal className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 rounded-2xl border border-line bg-card p-6 sm:p-8 md:mt-16 md:grid-cols-4 md:p-10">
          {education.counters.map((c) => (
            <Counter
              key={c.label}
              value={c.value}
              suffix={c.suffix}
              label={c.label}
              valueClassName="font-display text-4xl sm:text-5xl font-extrabold md:text-6xl"
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
