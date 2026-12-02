import type { CSSProperties, ReactNode } from 'react'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * A pinned, scroll-advanced sequence. In full mode the wrapper is tall and the
 * panel sticks while scroll progress (see scroll.ts) lights each step. In
 * lite/static modes it collapses to a normal list with every step visible.
 */
export function Sequence({
  id,
  phase,
  label,
  header,
  chips,
  steps,
  footer,
  swap = false,
}: {
  id: string
  phase: number
  label: string
  header: ReactNode
  chips?: string[]
  steps: ReactNode[]
  footer?: ReactNode
  /** Show one step at a time (true) or light steps cumulatively (false). */
  swap?: boolean
}) {
  return (
    <div id={id} className="pin" data-phase={phase} style={{ '--steps': steps.length } as CSSProperties}>
      <div className="pin__sticky">
        <div className="container pin__grid">
          <div className="pin__panel">
            {header}
            <div className="phase" aria-hidden="true">
              <p>
                {label} <span data-counter>01</span> of {pad(steps.length)}
                <span className="phase__hint"> · scroll to advance</span>
              </p>
              <div className="phase__track">
                <div data-bar />
              </div>
            </div>
            {chips && (
              <ol className="flow" aria-label="Sequence">
                {chips.map((c, i) => (
                  <li key={c} data-chip className={i === 0 ? 'is-current is-lit' : undefined}>
                    <span className="flow__num">{pad(i + 1)}</span> {c}
                  </li>
                ))}
              </ol>
            )}
            <ol className={`steps${swap ? ' steps--swap' : ''}`}>
              {steps.map((s, i) => (
                <li key={i} data-step className={i === 0 ? 'step is-current is-lit' : 'step'}>
                  {s}
                </li>
              ))}
            </ol>
            {footer}
          </div>
        </div>
      </div>
    </div>
  )
}
