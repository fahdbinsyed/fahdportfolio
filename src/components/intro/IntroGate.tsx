import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { intro, profile } from '@/data/data'
import { ParticleCanvas } from './ParticleCanvas'

interface Props {
  onEnter: () => void
}

/** Full-screen entry overlay. Click the button or press Enter to continue. */
export function IntroGate({ onEnter }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'
    buttonRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        onEnter()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = ''
    }
  }, [onEnter])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#08090C]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      data-print-hide
    >
      <ParticleCanvas className="absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(50% 50% at 50% 50%, transparent 0%, #08090C 85%)' }}
        aria-hidden
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-white/70"
        >
          {intro.kicker}
        </motion.p>
        <motion.h2
          id="intro-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-none tracking-tight text-[#F5F5F7]"
        >
          {profile.name}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 [@media(max-height:480px)]:mt-5"
        >
          {/* rotating gradient ring */}
          <span
            className="absolute -inset-[3px] animate-spin-slow rounded-full"
            style={{ background: 'conic-gradient(from 0deg, #970578, #233E91, #3562E9, #970578)' }}
            aria-hidden
          />
          <button
            ref={buttonRef}
            type="button"
            onClick={onEnter}
            className="relative flex h-40 w-40 flex-col [@media(max-height:480px)]:h-28 [@media(max-height:480px)]:w-28 items-center justify-center rounded-full bg-[#0B0C10] font-display text-lg font-bold text-[#F5F5F7] transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3562E9]"
          >
            <span className="max-w-[7rem] leading-tight">{intro.button}</span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 font-mono [@media(max-height:480px)]:mt-5 text-xs text-white/70"
        >
          {intro.hint}
        </motion.p>
      </div>
    </motion.div>
  )
}
