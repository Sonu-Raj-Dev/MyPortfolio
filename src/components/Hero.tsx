import type { ReactNode } from 'react'
import { hero, metrics, metricsNote, profile } from '../content'
import { DownloadIcon, resumeHref } from './Nav'

/** `stage` is the in-flow visual for lite/static modes; in full mode the fixed 3D world shows through. */
export function Hero({ stage }: { stage: ReactNode }) {
  const [lead, accent, rest] = hero.headline
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__name">{profile.name}</span>
            <span className="eyebrow__role">{hero.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="hero__title">
            {lead} <em>{accent}</em> {rest}
          </h1>
          <p className="hero__summary">{hero.summary}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary btn--lg" href="#projects">
              Explore Projects
            </a>
            <a className="btn btn--ghost btn--lg" href="#contact">
              Contact Me
            </a>
            <a className="btn btn--text btn--lg" href={resumeHref} download>
              <DownloadIcon /> Download Resume
            </a>
          </div>
          <dl className="metrics">
            {metrics.map((m) => (
              <div key={m.label} className="metric">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <p className="metrics__note">{metricsNote}</p>
        </div>

        <div className="hero__visual">
          {stage && <div className="hero__stage">{stage}</div>}
          <figure className="portrait">
            <img
              src={import.meta.env.BASE_URL + profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width="1278"
              height="1230"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <strong>{profile.shortName}</strong>
              <span>
                {profile.role} · {profile.location}
              </span>
            </figcaption>
          </figure>
          <p className="hero__status">
            <span className="status-dot" aria-hidden="true" /> {hero.status}
          </p>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span>
        <span className="scroll-cue__line" aria-hidden="true" />
      </a>
    </section>
  )
}
