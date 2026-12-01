import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { safeStorage } from '@/lib/utils'

export type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  setTheme: (t: Theme) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const THEME_COLORS: Record<Theme, string> = { dark: '#08090C', light: '#F7F7F9' }

function readInitial(): Theme {
  if (typeof document === 'undefined') return 'dark'
  // index.html's inline script already applied the saved / default theme before React loaded
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitial)

  const setTheme = useCallback((t: Theme) => {
    const root = document.documentElement
    root.classList.add('theme-transitioning')
    root.classList.remove('dark', 'light')
    root.classList.add(t)
    root.style.colorScheme = t
    window.setTimeout(() => root.classList.remove('theme-transitioning'), 350)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[t])
    safeStorage('local').set('theme', t)
    setThemeState(t)
  }, [])

  const toggle = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme])

  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
