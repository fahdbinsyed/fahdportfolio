import { useLayoutEffect, useRef, type FocusEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Lock, Star } from 'lucide-react'
import { projectLabels, projects, sections, type Project } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal } from '@/components/ui/Reveal'
import { BrandIcon } from '@/components/ui/Icon'
import { getLenis } from '@/hooks/useLenis'

gsap.registerPlugin(ScrollTrigger)

/* Generated "screenshot" used when a project has no image in data.ts */
function ProjectMock({ project }: { project: Project }) {
  const [a, b] = project.accent
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)` }}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-x-[8%] bottom-0 top-[14%] rounded-t-xl border border-white/20 bg-[#0B0C10]/85 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 h-2 w-28 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-[28%_1fr] gap-4 p-4">
          <div className="space-y-2.5">
            {[70, 55, 80, 45, 60].map((wv, i) => (
              <span key={i} className="block h-2 rounded-full bg-white/10" style={{ width: `${wv}%` }} />
            ))}
          </div>
          <div className="min-w-0">
            <p className="font-display text-[clamp(0.8rem,4vw,1.1rem)] lg:text-[clamp(1rem,1.65vw,1.5rem)] font-extrabold leading-none text-white">
              {project.mockLabel ?? project.subtitle ?? project.title}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-12 rounded-lg"
                  style={{ background: `linear-gradient(135deg, ${a}55, ${b}55)` }}
                />
              ))}
            </div>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[40, 65, 35, 80, 55, 90, 60, 75].map((hv, i) => (
                <span key={i} className="flex-1 rounded-t bg-white/15" style={{ height: `${hv}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasLinks = Boolean(project.liveUrl || project.sourceUrl)
  return (
    <article
      className="glow-card group flex h-full w-full flex-col lg:min-h-[360px] pin:h-[min(440px,calc(100vh-300px))] lg:flex-row"
      aria-labelledby={`project-${project.slug}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-line lg:aspect-auto lg:w-[52%] lg:border-b-0 lg:border-r">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
            <ProjectMock project={project} />
          </div>
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B0C10]/80 px-2.5 py-1 font-mono text-[0.7rem] text-white backdrop-blur">
              <Star className="h-3 w-3" aria-hidden />
              {projectLabels.featured}
            </span>
          )}
          {project.status && (
            <span className="rounded-full bg-[#0B0C10]/80 px-2.5 py-1 font-mono text-[0.7rem] text-white backdrop-blur">
              {project.status}
            </span>
          )}
        </div>
        <span className="absolute right-4 top-4 font-mono text-xs text-white/90" aria-hidden>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6 md:p-8">
        <p className="mono-label text-[0.65rem]">{project.category}</p>
        <h3 id={`project-${project.slug}`} className="mt-3 text-2xl font-bold md:text-3xl">
          {project.title}
          {project.subtitle && (
            <span className="mt-1 block font-sans text-xl font-medium text-muted">
              {project.subtitle}
            </span>
          )}
        </h3>
        <p className="mt-3 text-[0.95rem] text-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.tags.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-grad min-h-11 px-4 py-2 text-sm font-medium text-white"
            >
              {projectLabels.live}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong min-h-11 px-4 py-2 text-sm font-medium text-heading hover:bg-card-hover"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              {projectLabels.source}
            </a>
          )}
          {!hasLinks && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden />
              {projectLabels.nda}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/**
 * Desktop (≥1024×680px, motion allowed): section pins and cards scroll horizontally (GSAP ScrollTrigger).
 * Mobile, short screens / reduced motion: swipeable snap carousel.
 */
export default function Projects() {
  const s = sections.projects
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth)
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
      stRef.current = tween.scrollTrigger ?? null
      return () => {
        stRef.current = null
      }
    })

    // Re-measure once fonts/images settle
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => undefined)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])

  // Keyboard users: when a card receives focus inside the pinned track, scroll so it's visible
  const onFocusCapture = (e: FocusEvent<HTMLUListElement>) => {
    const st = stRef.current
    const track = trackRef.current
    if (!st || !track) return
    const li = (e.target as HTMLElement).closest('li[data-card]') as HTMLElement | null
    if (!li) return
    const max = track.scrollWidth - track.clientWidth
    if (max <= 0) return
    const progress = Math.min(1, Math.max(0, (li.offsetLeft - 32) / max))
    const y = st.start + (st.end - st.start) * progress
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y, { immediate: true })
    else window.scrollTo({ top: y })
  }

  return (
    <section
      ref={sectionRef}
      id={s.id}
      aria-labelledby="projects-title"
      className="relative flex flex-col justify-center overflow-hidden py-16 md:py-24 pin:h-screen pin:py-10"
    >
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel index={s.index} label={s.label} />
            <GradientHeading id="projects-title" parts={s.heading} className="mt-5" />
          </div>
          {s.intro && <p className="font-mono text-sm text-muted">{s.intro}</p>}
        </Reveal>
      </div>

      <ul
        ref={trackRef}
        aria-label={projectLabels.carouselLabel}
        onFocusCapture={onFocusCapture}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 scroll-px-5 sm:scroll-px-6 sm:px-6 lg:scroll-px-10 lg:gap-6 lg:px-10 pin:mt-12 pin:snap-none pin:overflow-visible pin:pb-0 xl:px-[max(2.5rem,calc((100vw-var(--nav-width)-1280px)/2+2.5rem))]"
        data-print-keep
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            data-card
            className="w-[86vw] shrink-0 snap-start sm:w-[70vw] md:w-[62vw] lg:w-[min(74vw,920px)]"
          >
            <ProjectCard project={p} index={i} />
          </li>
        ))}
        <li aria-hidden className="w-1 shrink-0 lg:w-4" />
      </ul>
    </section>
  )
}
