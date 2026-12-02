import { useEffect, useRef } from 'react'
import { setTheme, themes, useTheme } from '../themes'

/** Floating theme preview panel (evaluation tool — remove once a theme is chosen). */
export function ThemeSwitcher() {
  const current = useTheme()
  const ref = useRef<HTMLDetailsElement>(null)

  // Close on Escape or a click outside the panel.
  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current
      if (!d?.open) return
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.contains(e.target as Node)) {
        d.open = false
        if (e instanceof KeyboardEvent) d.querySelector('summary')?.focus()
      }
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [])

  return (
    <details className="theme-switch" ref={ref}>
      <summary>
        <span className="theme-switch__dots" aria-hidden="true">
          {current.swatches.slice(0, 2).map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </span>
        Theme<span className="sr-only">: {current.name}</span>
      </summary>
      <fieldset className="theme-switch__panel">
        <legend>Theme preview</legend>
        {themes.map((t) => (
          <label key={t.id} className="theme-switch__option">
            <input type="radio" name="theme" value={t.id} checked={t.id === current.id} onChange={() => setTheme(t.id)} />
            <span className="theme-switch__swatches" aria-hidden="true">
              {t.swatches.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            <span>{t.id === 'original' ? 'Original (restore)' : t.name}</span>
          </label>
        ))}
      </fieldset>
    </details>
  )
}
