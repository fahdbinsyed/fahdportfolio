/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2.5rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        'card-hover': 'var(--card-hover)',
        line: 'var(--border)',
        'line-strong': 'var(--border-strong)',
        body: 'var(--text)',
        heading: 'var(--heading)',
        muted: 'var(--muted)',
        subtle: 'var(--subtle)',
        glass: 'var(--glass)',
        brand: { 1: '#970578', 2: '#233E91', 3: '#3562E9' },
        success: 'var(--success)',
        danger: 'var(--danger)',
        // shadcn/ui aliases
        background: 'var(--bg)',
        foreground: 'var(--text)',
        border: 'var(--border)',
        input: 'var(--border-strong)',
        ring: 'var(--ring)',
        primary: { DEFAULT: 'var(--brand-3)', foreground: '#FFFFFF' },
        'muted-foreground': 'var(--muted)',
      },
      fontFamily: {
        display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        grad: 'var(--grad)',
      },
      maxWidth: {
        prose: '65ch',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '100%': { transform: 'scale(2.6)', opacity: '0' },
        },
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '30%': { opacity: '1' },
          '100%': { transform: 'translateY(14px)', opacity: '0' },
        },
        'typing': {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '40%': { transform: 'translateY(-4px)', opacity: '1' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0,0,0.2,1) infinite',
        'scroll-dot': 'scroll-dot 1.8s ease-in-out infinite',
        typing: 'typing 1.2s ease-in-out infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
      },
    },
  },
  plugins: [
    // Must match the gsap.matchMedia query in Projects.tsx
    ({ addVariant }) => addVariant('pin', '@media (min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)'),
  ],
}
