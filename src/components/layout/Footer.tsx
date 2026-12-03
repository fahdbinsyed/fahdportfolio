import type { MouseEvent } from 'react'
import { ArrowUp } from 'lucide-react'
import { footer, marquee, nav, profile, socials } from '@/data/data'
import { Marquee } from '@/components/ui/Marquee'
import { BrandIcon } from '@/components/ui/Icon'
import { scrollToId } from '@/lib/utils'

export function Footer({ onOpenChat }: { onOpenChat: () => void }) {
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <footer className="relative border-t border-line pt-12">
      <Marquee items={marquee} duration={55} className="mb-12" />

      <div className="container grid gap-12 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a
            href="#home"
            onClick={(e) => go(e, 'home')}
            className="inline-flex items-center gap-3"
            aria-label={`${profile.name} — ${nav.homeLabel}`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad font-display text-sm font-extrabold text-white">
              {profile.initials}
            </span>
            <span className="font-display text-xl font-bold text-heading">{profile.name}</span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted">{footer.tagline}</p>
        </div>

        <nav aria-label={footer.quickLinksTitle}>
          <h2 className="mono-label mb-4 font-mono text-xs tracking-[0.18em]">{footer.quickLinksTitle}</h2>
          <ul className="text-sm">
            {footer.quickLinks.map((l) => (
              <li key={l.label}>
                {l.href === '#ask-ai' ? (
                  <button type="button" onClick={onOpenChat} className="inline-flex min-h-10 items-center text-body hover:text-heading">
                    {l.label}
                  </button>
                ) : (
                  <a
                    href={l.href}
                    className="inline-flex min-h-10 items-center text-body hover:text-heading"
                    {...(l.href.endsWith('.pdf') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={footer.sitemapTitle}>
          <h2 className="mono-label mb-4 font-mono text-xs tracking-[0.18em]">{footer.sitemapTitle}</h2>
          <ul className="grid grid-cols-2 gap-x-4 text-sm">
            {nav.items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={(e) => go(e, item.id)} className="inline-flex min-h-10 items-center text-body hover:text-heading">
                  {item.label}
                </a>
              </li>
            ))}
            {nav.blogUrl && (
              <li>
                <a href={nav.blogUrl} className="inline-flex min-h-10 items-center text-body hover:text-heading">
                  {nav.blogLabel}
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className="mono-label mb-4 font-mono text-xs tracking-[0.18em]">{footer.socialsTitle}</h2>
          <ul className="flex flex-wrap gap-2">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-body transition-colors hover:bg-card-hover hover:text-heading"
                  >
                    <BrandIcon name={s.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-body transition-colors hover:bg-card-hover hover:text-heading"
              >
                <BrandIcon name="mail" className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container flex flex-col items-start justify-between gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>{footer.copyright}</p>
        <a
          href="#home"
          onClick={(e) => go(e, 'home')}
          className="no-print inline-flex min-h-10 items-center gap-2 text-body hover:text-heading"
        >
          {footer.backToTop}
          <ArrowUp className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </footer>
  )
}
