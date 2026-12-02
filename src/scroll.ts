// Scroll choreography. Native scrolling + CSS `position: sticky` does the
// pinning (so anchors, keyboard and browser scrolling keep working); GSAP
// ScrollTrigger turns scroll position into story progress, both directions.
import { useEffect } from 'react'
import { story, type Mode } from './story'

const setActive = (els: NodeListOf<HTMLElement> | HTMLElement[], current: number, cumulative = false) =>
  els.forEach((el, i) => {
    el.classList.toggle('is-current', i === current)
    if (cumulative) el.classList.toggle('is-lit', i <= current)
  })

function sequence(pin: HTMLElement, count: number, onProgress: (p: number) => void) {
  const items = pin.querySelectorAll<HTMLElement>('[data-step]')
  const chips = pin.querySelectorAll<HTMLElement>('[data-chip]')
  const counter = pin.querySelector<HTMLElement>('[data-counter]')
  const bar = pin.querySelector<HTMLElement>('[data-bar]')
  let last = -1
  return (p: number) => {
    onProgress(p)
    const i = Math.min(count - 1, Math.floor(p * count))
    if (bar) bar.style.transform = `scaleX(${p})`
    if (i === last) return
    last = i
    setActive(items, i, true)
    setActive(chips, i, true)
    if (counter) counter.textContent = String(i + 1).padStart(2, '0')
  }
}

export function useStoryScroll(mode: Mode) {
  useEffect(() => {
    if (mode === 'static') return
    let revert: (() => void) | undefined
    let cancelled = false

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const ctx = gsap.context(() => {
        if (mode === 'full') {
          // Continuous phase = sum of each story section's entry progress.
          const phaseEls = gsap.utils.toArray<HTMLElement>('[data-phase]')
          const prog = phaseEls.map(() => 0)
          phaseEls.forEach((el, i) =>
            ScrollTrigger.create({
              trigger: el,
              start: 'top bottom',
              end: 'top top',
              onUpdate: (s) => {
                prog[i] = s.progress
                story.phase = prog.reduce((a, b) => a + b, 0)
              },
            }),
          )

          const wf = document.getElementById('workflow')
          if (wf) {
            const step = sequence(wf, 5, (p) => (story.workflow = p))
            ScrollTrigger.create({ trigger: wf, start: 'top top', end: 'bottom bottom', onUpdate: (s) => step(s.progress), onRefresh: (s) => step(s.progress) })
          }
          const xp = document.getElementById('experience')
          if (xp) {
            const step = sequence(xp, 6, (p) => (story.experience = p))
            ScrollTrigger.create({ trigger: xp, start: 'top top', end: 'bottom bottom', onUpdate: (s) => step(s.progress), onRefresh: (s) => step(s.progress) })
          }
        }

        // Projects: the panel nearest the centre drives the 3D focus; mockups tilt with scroll.
        gsap.utils.toArray<HTMLElement>('.showcase').forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            start: 'top center',
            end: 'bottom center',
            onToggle: (s) => s.isActive && (story.project = i),
          })
          const stage = panel.querySelector('.mock__stage')
          if (!stage) return
          const dir = i % 2 ? -1 : 1
          gsap.fromTo(
            stage,
            { rotateY: -16 * dir, rotateX: 9 },
            { rotateY: 12 * dir, rotateX: -6, ease: 'none', scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
          gsap.fromTo(
            panel.querySelectorAll('.mock__front'),
            { z: 20, y: 30 },
            { z: 90, y: -30, ease: 'none', scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
      revert = () => ctx.revert()
    })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [mode])
}

/** Content renders after load, so the browser can't jump to #hash itself. */
export function useHashOnLoad() {
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
    go()
    Promise.resolve(document.fonts?.ready).then(() => requestAnimationFrame(() => requestAnimationFrame(go)))
  }, [])
}
