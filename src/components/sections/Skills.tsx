import { marquee, sections, skillLabels, skills } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { SkillBar } from '@/components/ui/SkillBar'
import { Icon } from '@/components/ui/Icon'
import { Marquee } from '@/components/ui/Marquee'

export function Skills() {
  const s = sections.skills
  return (
    <section id={s.id} aria-labelledby="skills-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="skills-title" parts={s.heading} className="mt-6 max-w-4xl" />
        </Reveal>

        <Reveal stagger as="ul" className="mt-10 grid gap-4 md:mt-16 md:grid-cols-2">
          {skills.map((cat) => (
            <RevealItem key={cat.title} as="li" className="md:last:odd:col-span-2">
              <GlowCard className="h-full p-5 sm:p-7 md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-heading">
                    <Icon name={cat.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                  <span className="ml-auto font-mono text-xs text-muted">
                    {String(cat.skills.length + (cat.also?.length ?? 0)).padStart(2, '0')}
                  </span>
                </div>
                {cat.skills.length > 0 && (
                  <div className="mb-7 space-y-5">
                    {cat.skills.map((sk) => (
                      <SkillBar key={sk.name} name={sk.name} value={sk.value} />
                    ))}
                  </div>
                )}
                {cat.also && (
                  <>
                    {cat.skills.length > 0 && <p className="mono-label mb-3 text-[0.65rem]">{skillLabels.also}</p>}
                    <ul className="flex flex-wrap gap-2">
                      {cat.also.map((name) => (
                        <li key={name} className="chip">
                          {name}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </GlowCard>
            </RevealItem>
          ))}
        </Reveal>
      </div>

      <Reveal className="mt-10 md:mt-16">
        <Marquee items={marquee} />
      </Reveal>
    </section>
  )
}
