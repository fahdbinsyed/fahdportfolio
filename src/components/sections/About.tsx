import { Fragment, type ReactNode } from 'react'
import { about, sections } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { Icon } from '@/components/ui/Icon'

/** Renders **bold** phrases from data.ts as <strong>. */
function withBold(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-heading">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

/* Syntax colours (light / dark), all ≥ 4.5:1 on the card */
const SYN = {
  keyword: 'text-[#9D1C8A] dark:text-[#E29BF0]',
  string: 'text-[#15803D] dark:text-[#86EFAC]',
  bool: 'text-[#B45309] dark:text-[#FCD34D]',
  key: 'text-[#1D4ED8] dark:text-[#93B4FF]',
  punct: 'text-muted',
}

function CodeValue({ value }: { value: string | string[] | boolean }) {
  if (typeof value === 'boolean') return <span className={SYN.bool}>{String(value)}</span>
  if (Array.isArray(value)) {
    return (
      <>
        <span className={SYN.punct}>[</span>
        {value.map((v, i) => (
          <Fragment key={v}>
            <span className={SYN.string}>&apos;{v}&apos;</span>
            {i < value.length - 1 && <span className={SYN.punct}>, </span>}
          </Fragment>
        ))}
        <span className={SYN.punct}>]</span>
      </>
    )
  }
  return <span className={SYN.string}>&apos;{value}&apos;</span>
}

function CodeCard() {
  const { codeCard, codeLine } = about
  const lines: ReactNode[] = [
    <>
      <span className={SYN.keyword}>const</span> <span className="text-heading">{codeCard.variable}</span>{' '}
      <span className={SYN.punct}>= {'{'}</span>
    </>,
    ...codeCard.fields.map((f) => (
      <span className="pl-5 sm:pl-6">
        <span className={SYN.key}>{f.key}</span>
        <span className={SYN.punct}>: </span>
        <CodeValue value={f.value} />
        <span className={SYN.punct}>,</span>
      </span>
    )),
    <span className={SYN.punct}>{'}'}</span>,
    <span>&nbsp;</span>,
    <>
      <span className={SYN.keyword}>{codeLine.keyword}</span> <span className="text-heading">{codeLine.name}</span>{' '}
      <span className={SYN.punct}>=</span> <span className={SYN.string}>{codeLine.value}</span>
      <span className={SYN.punct}>;</span>
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-[var(--brand-3)]" aria-hidden />
    </>,
  ]

  return (
    <figure className="overflow-hidden rounded-[24px] border border-line-strong bg-card shadow-[0_30px_80px_-40px_rgba(8,9,12,0.6)]">
      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden />
        <span className="ml-3 font-mono text-xs text-muted">{codeCard.fileName}</span>
      </figcaption>
      <pre className="overflow-x-auto py-5 font-mono text-[0.8rem] leading-7 sm:text-sm">
        <code className="block">
          {lines.map((line, i) => (
            <span key={i} className="flex">
              <span className="w-10 shrink-0 select-none pr-4 text-right text-subtle" aria-hidden>
                {i + 1}
              </span>
              <span className="whitespace-pre-wrap pr-5">{line}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

export function About() {
  const s = sections.about
  return (
    <section id={s.id} aria-labelledby="about-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="about-title" parts={s.heading} className="mt-6 max-w-4xl" />
        </Reveal>

        <div className="mt-10 grid md:mt-16 items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-24">
            <CodeCard />
          </Reveal>

          <div>
            <Reveal stagger className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <RevealItem key={i}>
                  <p className={i === 0 ? 'text-xl leading-relaxed text-body' : 'text-body'}>{withBold(p)}</p>
                </RevealItem>
              ))}
            </Reveal>

            <Reveal stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2">
              {about.cards.map((c) => (
                <RevealItem key={c.label} as="li">
                  <GlowCard className="flex h-full items-start gap-4 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-heading">
                      <Icon name={c.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <p className="mono-label text-[0.65rem]">{c.label}</p>
                      <p className="mt-1 font-medium text-heading">{c.value}</p>
                    </div>
                  </GlowCard>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
