import { sections, services } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { Icon } from '@/components/ui/Icon'

export function Services() {
  const s = sections.services
  return (
    <section id={s.id} aria-labelledby="services-title" className="section">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index={s.index} label={s.label} />
            <GradientHeading id="services-title" parts={s.heading} className="mt-6 max-w-3xl" />
          </div>
          {s.intro && <p className="max-w-md text-muted">{s.intro}</p>}
        </Reveal>

        <Reveal stagger as="ul" className="mt-10 grid md:mt-16 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <RevealItem key={svc.index} as="li">
              <GlowCard className="group flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-card-hover text-heading transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon name={svc.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm text-muted">{svc.index}</span>
                </div>
                <h3 className="mt-6 text-xl sm:mt-10 sm:text-2xl font-bold">{svc.title}</h3>
                <p className="mt-3 text-[0.95rem] text-muted">{svc.description}</p>
              </GlowCard>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
