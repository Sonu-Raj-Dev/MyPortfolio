import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { hero, profile } from '../content'
import { HeroIllustration } from './Illustrations'
import { DownloadIcon } from './Nav'

const HeroScene = lazy(() => import('./HeroScene'))

/** 3D only on capable, wide, motion-OK devices with WebGL. Everyone else gets the static illustration. */
function canRender3D() {
  const mq = (q: string) => window.matchMedia(q).matches
  if (mq('(prefers-reduced-motion: reduce)') || !mq('(min-width: 960px)')) return false
  const nav = navigator as Navigator & { deviceMemory?: number }
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <HeroIllustration /> : this.props.children
  }
}

function Stage() {
  const ref = useRef<HTMLDivElement>(null)
  const [use3D, setUse3D] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!canRender3D()) return
    // Wait for idle so the 3D chunk never competes with first paint.
    const start = () => setUse3D(true)
    const idle = typeof requestIdleCallback === 'function'
    const id = idle ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 600)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (ref.current) io.observe(ref.current)
    return () => {
      if (idle) cancelIdleCallback(id as number)
      else clearTimeout(id)
      io.disconnect()
    }
  }, [])

  return (
    <div className="hero__stage" ref={ref}>
      {use3D ? (
        <SceneBoundary>
          <Suspense fallback={<HeroIllustration />}>
            <HeroScene active={visible} />
          </Suspense>
        </SceneBoundary>
      ) : (
        <HeroIllustration />
      )}
      <p className="hero__stage-caption">
        <span className="dot" aria-hidden="true" /> Leave portal deployed across 5 countries
      </p>
    </div>
  )
}

export function Hero() {
  const [lead, accent, rest] = hero.headline
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero-in">
            <span className="eyebrow__name">{profile.name}</span>
            <span aria-hidden="true"> · </span>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero__title hero-in">
            {lead} <em>{accent}</em> {rest}
          </h1>
          <p className="hero__summary hero-in">{hero.summary}</p>
          <div className="hero__ctas hero-in">
            <a className="btn btn--primary btn--lg" href="#projects">
              Explore My Work
            </a>
            <a className="btn btn--ghost btn--lg" href={import.meta.env.BASE_URL + profile.resume} download>
              <DownloadIcon /> Download Resume
            </a>
          </div>
          <ul className="hero__meta hero-in" aria-label="At a glance">
            <li>
              <PinIcon /> {profile.location}
            </li>
            <li>
              <span className="status-dot" aria-hidden="true" /> {hero.status}
            </li>
          </ul>
        </div>
        <Stage />
      </div>
    </section>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}
