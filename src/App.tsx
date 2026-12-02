import { lazy, Suspense, useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { HeroIllustration } from './components/Illustrations'
import { About, Closing, Experience, Footer, Projects, Skills } from './components/Sections'
import { ThemeSwitcher } from './components/ThemeSwitcher'
import { SHOW_SWITCHER } from './themes'
import { detectMode, type Mode } from './story'
import { useHashOnLoad, useStoryScroll } from './scroll'

const World = lazy(() => import('./three/World'))

export default function App() {
  const [mode, setMode] = useState<Mode>(detectMode)

  useEffect(() => {
    document.documentElement.dataset.mode = mode
  }, [mode])

  // Re-evaluate if the user turns on reduced motion while the page is open.
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setMode(detectMode())
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useStoryScroll(mode)
  useHashOnLoad()

  const lost = () => setMode('static')
  const heroStage =
    mode === 'lite' ? (
      <Suspense fallback={<HeroIllustration />}>
        <World lite onLost={lost} />
      </Suspense>
    ) : mode === 'static' ? (
      <HeroIllustration />
    ) : null

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {mode === 'full' && (
        <div className="world" aria-hidden="true">
          <Suspense fallback={null}>
            <World lite={false} onLost={lost} />
          </Suspense>
          <div className="world__veil" />
        </div>
      )}
      <Nav />
      <main id="main">
        <Hero stage={heroStage} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Closing />
      </main>
      <Footer />
      {SHOW_SWITCHER && <ThemeSwitcher />}
    </>
  )
}
