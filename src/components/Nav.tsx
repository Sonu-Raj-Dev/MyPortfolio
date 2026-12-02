import { useEffect, useState } from 'react'
import { nav, profile } from '../content'

const resumeHref = import.meta.env.BASE_URL + profile.resume

export function Nav() {
  const [open, setOpen] = useState(false)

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

  return (
    <header className="nav">
      <div className="nav__inner container">
        <a href="#home" className="monogram" aria-label={`${profile.name} — back to top`}>
          <span aria-hidden="true">{profile.initials}</span>
        </a>
        <nav aria-label="Primary">
          <ul id="nav-links" className={`nav__links${open ? ' is-open' : ''}`}>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)}>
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
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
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
