import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { nav, profile, socials } from '@/data/data'
import { cn, scrollToId } from '@/lib/utils'
import { getLenis } from '@/hooks/useLenis'
import { ThemeToggle } from './ThemeToggle'
import { BrandIcon } from '@/components/ui/Icon'

const visibleSocials = socials.filter((s) => s.href)

function useNavClick(onDone?: () => void) {
  return (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    onDone?.()
    // Let the mobile menu close (and unlock scroll) before scrolling
    window.setTimeout(() => scrollToId(id), onDone ? 260 : 0)
  }
}

/* ---------------------------- Desktop top nav ---------------------------- */

function DesktopNav({ active }: { active: string }) {
  const onNav = useNavClick()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Hide while scrolling down, reveal on scroll up; solid glass once past the top
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > prev && y > 320)
  })

  const items = nav.items.filter((i) => i.id !== 'home')

  return (
    <motion.header
      className="no-print fixed inset-x-0 top-0 z-50 hidden lg:block"
      data-print-hide
      initial={false}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="container pt-4">
        <div
          className={cn(
            'flex h-16 items-center justify-between gap-6 rounded-2xl border px-4 transition-[background-color,border-color,box-shadow] duration-300',
            scrolled
              ? 'border-line bg-[var(--glass)] shadow-[0_12px_40px_-20px_rgba(8,9,12,0.5)] backdrop-blur-xl'
              : 'border-transparent bg-transparent',
          )}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => onNav(e, 'home')}
            className="flex shrink-0 items-center gap-3"
            aria-label={`${profile.name} — ${nav.homeLabel}`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-grad font-display text-xs font-extrabold text-white">
              {profile.initials}
            </span>
            <span className="hidden flex-col leading-tight xl:flex">
              <span className="font-display text-sm font-bold text-heading">{profile.name}</span>
              <span className="font-mono text-[0.65rem] text-muted">{profile.stack}</span>
            </span>
          </a>

          {/* Links with index numbers and a sliding gradient underline */}
          <nav aria-label="Primary">
            <ul className="flex items-center gap-1">
              {items.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => onNav(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative flex items-baseline gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200',
                        isActive ? 'text-heading' : 'text-muted hover:text-heading',
                      )}
                    >
                      <span className="hidden font-mono text-[0.65rem] text-subtle xl:inline" aria-hidden>
                        {item.index}
                      </span>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-grad"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden
                        />
                      )}
                    </a>
                  </li>
                )
              })}
              {nav.blogUrl && (
                <li>
                  <a
                    href={nav.blogUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-heading"
                  >
                    {nav.blogLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              )}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {visibleSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="hidden h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-heading xl:flex"
              >
                <BrandIcon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
            <ThemeToggle />
            <a
              href="#contact"
              onClick={(e) => onNav(e, 'contact')}
              className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-grad px-5 text-sm font-medium text-white shadow-[0_10px_30px_-12px_rgba(53,98,233,0.7)] transition-transform hover:-translate-y-0.5"
            >
              {nav.ctaLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

/* ---------------------------- Mobile top bar + menu ---------------------------- */

function MobileNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const onNav = useNavClick(() => setOpen(false))

  useEffect(() => {
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
      panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 lg:hidden" data-print-hide>
      <div className="flex h-16 items-center justify-between border-b border-line bg-[var(--glass)] px-4 backdrop-blur-xl">
        <a
          href="#home"
          onClick={(e) => onNav(e, 'home')}
          className="flex items-center gap-2.5"
          aria-label={`${profile.name} — ${nav.homeLabel}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-grad font-display text-xs font-extrabold text-white">
            {profile.initials}
          </span>
          <span className="font-display text-base font-bold text-heading">{profile.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeLabel : nav.menuLabel}
            className="relative z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-heading"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            aria-label={nav.menuLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-50 flex flex-col justify-between overflow-y-auto bg-bg px-6 pb-10 pt-8"
          >
            <nav aria-label="Mobile">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
                className="flex flex-col gap-1"
              >
                {nav.items.map((item) => (
                  <motion.li
                    key={item.id}
                    variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => onNav(e, item.id)}
                      aria-current={active === item.id ? 'location' : undefined}
                      className="flex items-baseline gap-4 py-2"
                    >
                      <span className="font-mono text-xs text-muted">{item.index}</span>
                      <span
                        className={cn(
                          'font-display text-[clamp(1.6rem,8vw,2.25rem)] font-extrabold tracking-tight',
                          active === item.id ? 'text-heading' : 'text-muted',
                        )}
                      >
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
                {nav.blogUrl && (
                  <motion.li variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
                    <a href={nav.blogUrl} target="_blank" rel="noreferrer" className="flex items-baseline gap-4 py-2">
                      <span className="font-mono text-xs text-muted">↗</span>
                      <span className="font-display text-[clamp(1.6rem,8vw,2.25rem)] font-extrabold text-muted">{nav.blogLabel}</span>
                    </a>
                  </motion.li>
                )}
              </motion.ul>
            </nav>
            <div className="mt-10 flex items-center gap-3">
              {visibleSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-heading"
                >
                  <BrandIcon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Nav({ active }: { active: string }) {
  return (
    <>
      <DesktopNav active={active} />
      <MobileNav active={active} />
    </>
  )
}
