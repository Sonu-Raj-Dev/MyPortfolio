import { useEffect, useRef, useState } from 'react'
import { nav, profile } from '../content'

export const resumeHref = import.meta.env.BASE_URL + profile.resume

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 960 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  // Scroll progress bar + current section (the one crossing the viewport centre).
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
      })
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const id = e.target.id
          setActive(id)
          // Keep the address bar in step with the visible section (no history entries).
          history.replaceState(history.state, '', id === 'home' ? location.pathname + location.search : `#${id}`)
        }),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    nav.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    })
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header className="nav">
      <div className="nav__inner container">
        <a href="#home" className="brand" aria-label={`${profile.name} — back to top`}>
          <img src={import.meta.env.BASE_URL + profile.logo} alt="" width="578" height="176" />
        </a>
        <nav aria-label="Primary">
          <ul id="nav-links" className={`nav__links${open ? ' is-open' : ''}`}>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'location' : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="nav__resume-mobile">
              <a className="btn btn--primary" href={resumeHref} download>
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
        <a className="btn btn--primary btn--sm nav__resume" href={resumeHref} download>
          <DownloadIcon /> Download Resume
        </a>
        <button type="button" className="nav__toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>
      <div className="nav__progress" aria-hidden="true">
        <div ref={bar} />
      </div>
    </header>
  )
}

export function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  )
}
