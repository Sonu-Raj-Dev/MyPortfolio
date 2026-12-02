// Shared, mutable scroll state. GSAP writes it; the 3D world reads it every
// frame. Deliberately not React state — it changes on every scroll tick.

export const story = {
  /** 0 hero · 1 workflow · 2 experience · 3 projects · 4 skills · 5 closing. Continuous. */
  phase: 0,
  /** 0..1 through the pinned workflow sequence. */
  workflow: 0,
  /** 0..1 through the pinned experience sequence. */
  experience: 0,
  /** Index of the project panel in view. */
  project: 0,
  /** Skill group hovered/focused in the HTML list, -1 for none. */
  skillFocus: -1,
}

export type Mode = 'full' | 'lite' | 'static'

/**
 * full   — desktop with WebGL: fixed 3D world + pinned scroll sequences.
 * lite   — narrow or portrait screens with WebGL: simple hero-only scene, no pinning.
 * static — reduced motion, no WebGL or low-power device: no canvas, same content.
 */
export function detectMode(): Mode {
  const mq = (q: string) => window.matchMedia(q).matches
  if (mq('(prefers-reduced-motion: reduce)')) return 'static'
  try {
    const c = document.createElement('canvas')
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return 'static'
  } catch {
    return 'static'
  }
  const nav = navigator as Navigator & { deviceMemory?: number }
  if ((nav.deviceMemory ?? 8) < 2) return 'static'
  if (!mq('(min-width: 960px) and (orientation: landscape)') || (nav.hardwareConcurrency ?? 8) < 4) return 'lite'
  return 'full'
}
