import type { Project } from '../content'
import { ProjectVisual } from './Illustrations'

const FRONT: Record<Project['id'], { label: string; tone: string }[]> = {
  leave: [
    { label: 'Document movement history', tone: 'blue' },
    { label: 'Audit log', tone: 'lav' },
  ],
  credit: [
    { label: 'React UI', tone: 'blue' },
    { label: '.NET Web API', tone: 'lav' },
  ],
  bid: [
    { label: 'Approve · Reject · Re-attempt', tone: 'teal' },
    { label: 'Workflow email', tone: 'blue' },
  ],
  expense: [
    { label: 'Form template', tone: 'blue' },
    { label: 'jQuery validation', tone: 'coral' },
  ],
}

/** Layered conceptual mockup; GSAP tilts `.mock__stage` with scroll. */
function Mock({ id }: { id: Project['id'] }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__stage">
        <div className="mock__back">
          <span className="mock__dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="mock__mid">
          <ProjectVisual id={id} />
        </div>
        {FRONT[id].map((f, i) => (
          <span key={f.label} className={`mock__front mock__front--${i} tone--${f.tone}`}>
            {f.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Showcase({ p, index }: { p: Project; index: number }) {
  return (
    <article className={`showcase showcase--${p.id}${index % 2 ? ' showcase--flip' : ''}`} aria-labelledby={`project-${p.id}`}>
      <div className="showcase__info">
        <p className="showcase__num">
          <span>{String(index + 1).padStart(2, '0')}</span> {p.metaphor}
        </p>
        <h3 id={`project-${p.id}`}>
          {p.name}
          {p.context && <span className="showcase__context"> — {p.context}</span>}
        </h3>
        {p.context && <p className="tag tag--teal">Project experience</p>}
        <p className="showcase__domain">{p.domain}</p>
        <h4>Documented work</h4>
        <ul className="showcase__work">
          {p.work.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <ul className="chips chips--mono" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <figure className="showcase__visual">
        <Mock id={p.id} />
        <figcaption>Conceptual representation — not a production screenshot</figcaption>
      </figure>
    </article>
  )
}
