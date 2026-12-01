import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { getLenis } from '@/hooks/useLenis'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Smooth-scroll to a section id, using Lenis when active. Moves focus for keyboard/AT users. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = getLenis()
  const focusTarget = () => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: 1.2, onComplete: focusTarget })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    focusTarget()
  }
  try {
    history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
  } catch {
    /* ignore */
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(ta)
      return ok
    } catch {
      return false
    }
  }
}

function getStore(kind: 'local' | 'session'): Storage | null {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage
  } catch {
    return null
  }
}

/** localStorage / sessionStorage wrapped in try/catch (private mode, blocked storage). */
export function safeStorage(kind: 'local' | 'session') {
  return {
    get(key: string): string | null {
      try {
        return getStore(kind)?.getItem(key) ?? null
      } catch {
        return null
      }
    },
    set(key: string, value: string) {
      try {
        getStore(kind)?.setItem(key, value)
      } catch {
        /* storage unavailable */
      }
    },
  }
}

export function formatPhone(phone: string): string {
  const m = phone.match(/^\+91(\d{5})(\d{5})$/)
  return m ? `+91 ${m[1]} ${m[2]}` : phone
}
