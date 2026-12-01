import { useEffect, useState } from 'react'

/** Returns the id of the section currently crossing the middle of the viewport. */
export function useActiveSection(ids: string[], ready = true): string {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join('|')

  useEffect(() => {
    if (!ready) return
    const list = key.split('|')
    const visible = new Map<string, boolean>()
    const observed = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting))
        const current = list.find((id) => visible.get(id))
        if (current) setActive(current)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    const observeAll = () => {
      list.forEach((id) => {
        const el = document.getElementById(id)
        if (el && !observed.has(el)) {
          observed.add(el)
          io.observe(el)
        }
      })
    }
    observeAll()
    // Lazy sections (e.g. Projects) mount later — observe them when they appear
    const mo = new MutationObserver(observeAll)
    const main = document.getElementById('main')
    if (main) mo.observe(main, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [key, ready])

  return active
}
