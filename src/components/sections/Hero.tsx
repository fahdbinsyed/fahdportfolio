import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, BadgeCheck, FileText } from 'lucide-react'
import type { PointerEvent } from 'react'
import { hero, profile, stats } from '@/data/data'
import { Button } from '@/components/ui/button'
import { Counter } from '@/components/ui/Counter'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { scrollToId } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

function IdCard() {
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 160, damping: 18 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const rows = [
    { k: hero.idCard.baseLabel, v: profile.city.split(',')[0] ?? profile.city },
    { k: hero.idCard.stackLabel, v: '.NET' },
    { k: hero.idCard.sinceLabel, v: profile.since },
  ]

  return (
    // Static card; only a subtle 3D tilt follows the pointer on hover
    <div className="flex flex-col items-center">
      <div className="[perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
        <motion.div
          style={reduced ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
          className="relative w-[min(320px,80vw)] rounded-[28px] border border-line-strong bg-glass p-6 shadow-[0_30px_80px_-30px_rgba(8,9,12,0.55)] backdrop-blur-2xl"
        >
          {/* top accent line */}
          <span className="absolute inset-x-8 top-0 h-px bg-grad" aria-hidden />

          <div className="flex items-center justify-between">
            <span className="mono-label text-[0.65rem]">{hero.idCard.title}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] text-muted">
              <BadgeCheck className="h-3 w-3 text-[var(--success)]" aria-hidden />
              {hero.idCard.verified}
            </span>
          </div>

          {/* Monogram instead of a photo */}
          <div className="mt-6 flex flex-col items-center text-center" style={{ transform: 'translateZ(30px)' }}>
            <div className="relative">
              <div className="rounded-full bg-grad p-[2px]">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-card">
                  <span className="text-gradient font-display text-3xl font-extrabold tracking-tight">{profile.initials}</span>
                </div>
              </div>
              <span className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full border-[3px] border-[var(--card)] bg-[#22C55E]" aria-hidden />
            </div>
            <p className="mt-4 font-display text-2xl font-bold leading-tight text-heading">{profile.name}</p>
            <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">{profile.role}</p>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-5 text-center">
            {rows.map((r) => (
              <div key={r.k}>
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">{r.k}</dt>
                <dd className="mt-1 text-xs font-semibold text-heading min-[360px]:text-sm">{r.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex items-end justify-between border-t border-dashed border-line pt-4">
            <span className="font-mono text-xs text-heading">
              {hero.idCard.devIdLabel} · {profile.devId}
            </span>
            <span className="flex h-6 items-end gap-[2px]" aria-hidden>
              {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2].map((wv, i) => (
                <span key={i} className="h-full bg-[var(--subtle)]" style={{ width: wv }} />
              ))}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-[100svh] items-center pb-24 pt-28">
      <div className="container grid items-center gap-14 lg:grid-cols-[1.35fr_0.65fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/0 px-3.5 py-1.5 text-sm text-body backdrop-blur"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-[#22C55E]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            {hero.badge}
          </motion.div>

          <h1 className="mt-6 whitespace-nowrap font-display text-[clamp(2.25rem,11vw,4rem)] lg:text-[clamp(4rem,6.5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
            >
              {profile.firstName}
            </motion.span>{' '}
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.16 }}
            >
              <span className="text-gradient">{profile.lastName}</span>
            </motion.span>
            <span className="sr-only"> — {profile.role}</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.24 }}
            className="mt-6 font-mono text-sm text-muted md:text-base"
            aria-hidden
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.32 }}
            className="mt-5 max-w-[56ch] text-base sm:text-lg leading-relaxed text-body"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button size="lg" onClick={() => scrollToId('projects')}>
              {hero.primaryCta}
              <ArrowRight aria-hidden />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <FileText aria-hidden />
                {hero.secondaryCta}
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-6 sm:mt-12 sm:gap-x-12"
          >
            {stats.map((s) => (
              <Counter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="flex justify-center lg:justify-end"
        >
          <IdCard />
        </motion.div>
      </div>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('about')
        }}
        className="no-print absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-heading md:flex"
        data-print-hide
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-line-strong pt-2" aria-hidden>
          <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-current" />
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em]">{hero.scrollLabel}</span>
      </a>
    </section>
  )
}
