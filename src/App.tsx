import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import { nav } from '@/data/data'
import { Nav } from '@/components/layout/Nav'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { GrainOverlay } from '@/components/layout/GrainOverlay'
import { Footer } from '@/components/layout/Footer'
import { Seo } from '@/components/layout/Seo'
import { IntroGate } from '@/components/intro/IntroGate'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { Education } from '@/components/sections/Education'
import { Contact } from '@/components/sections/Contact'
import { useLenis } from '@/hooks/useLenis'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'
import { safeStorage } from '@/lib/utils'

const Background3D = lazy(() => import('@/components/three/Background3D'))
const Projects = lazy(() => import('@/components/sections/Projects'))
const AskAIChat = lazy(() => import('@/components/ui/AskAIChat'))

const SECTION_IDS = ['home', 'about', 'services', 'experience', 'skills', 'education', 'projects', 'contact']
const DIM_SECTIONS = new Set(['about', 'experience', 'contact'])
const INTRO_KEY = 'intro-seen'

export default function App() {
  const { theme } = useTheme()
  const [entered, setEntered] = useState(() => safeStorage('session').get(INTRO_KEY) === '1')
  const [chatOpen, setChatOpen] = useState(false)

  useLenis(entered)
  const active = useActiveSection(SECTION_IDS, entered)
  const navActive = active === 'education' ? 'skills' : active

  const enter = useCallback(() => {
    safeStorage('session').set(INTRO_KEY, '1')
    setEntered(true)
  }, [])

  // Deep links (#projects) once the gate is gone
  useEffect(() => {
    if (!entered) return
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 400)
    return () => window.clearTimeout(t)
  }, [entered])

  return (
    <MotionConfig reducedMotion="user">
      <Seo />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-heading"
      >
        {nav.skipLink}
      </a>

      <Suspense fallback={<div className="static-scene fixed inset-0" style={{ zIndex: -1 }} aria-hidden />}>
        <Background3D dim={DIM_SECTIONS.has(active)} />
      </Suspense>
      <GrainOverlay />
      <ScrollProgress />

      <AnimatePresence>{!entered && <IntroGate key="intro" onEnter={enter} />}</AnimatePresence>

      <Nav active={navActive} />

      <main id="main" tabIndex={-1} className="outline-none" aria-hidden={!entered || undefined}>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Skills />
        <Education />
        <Suspense fallback={<section id="projects" className="min-h-screen" aria-busy="true" />}>
          <Projects />
        </Suspense>
        <Contact />
      </main>

      <Footer onOpenChat={() => setChatOpen(true)} />

      {entered && (
        <Suspense fallback={null}>
          <AskAIChat open={chatOpen} onOpenChange={setChatOpen} />
        </Suspense>
      )}

      <Toaster theme={theme} position="bottom-left" richColors closeButton />
    </MotionConfig>
  )
}
