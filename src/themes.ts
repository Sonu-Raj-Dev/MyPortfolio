// Central colour config. Every theme feeds both the CSS custom properties
// (applyCss) and the Three.js scene (theme.three, read by World.tsx).
// To add or tweak a theme, edit this file only.
import { useSyncExternalStore } from 'react'

export type ThreePalette = {
  threeDObject: string // main object fill (database, API ports, tiles)
  objectLight: string // lighter variant (top disk, core, wireframe)
  soft: string // halos, base paths
  softer: string // panel headers, idle timeline
  threeDHighlight: string // rings, glowing nodes
  highlightSoft: string // environment reflection tint
  secondary: string // approval badge
  ceramic: string // API gateway, milestone spheres
  field: string // form fields on panels
  gray: string // idle bars and lamps
  glass: string // core glass sphere
  tile2: string // React tile + skill group 2
  tile3: string // SQL tile
  slate: string // skill group 5
  threeDLighting: string // hemisphere ground tint
  particleColor: string // connection lines
  active: string // lit workflow path, packet, reached nodes
}

export type Theme = {
  id: string
  name: string
  swatches: string[]
  background: string
  glowA: string // page background glows
  glowB: string
  surface: string
  border: string
  text: string
  mutedText: string
  primary: string // dark brand colour: fills, icons, links
  primaryInk: string // hover / text-safe darker primary
  primarySoft: string
  secondary: string // light decorative tint
  accent: string // decorative only — never used as text on white
  accentInk: string // text-safe version of accent
  accentSoft: string
  altInk: string // "Project experience" tag, status dot
  altSoft: string
  warmInk: string
  warmSoft: string
  buttonBackground: string
  buttonText: string
  buttonHover: string
  onPrimary: string // text on solid primary panels
  three: ThreePalette
}

export const themes: Theme[] = [
  {
    id: 'original',
    name: 'Original',
    swatches: ['#2448d8', '#8f80ea', '#f7f5f0'],
    background: '#f7f5f0',
    glowA: '#9fc8f5',
    glowB: '#8f80ea',
    surface: '#ffffff',
    border: '#e4dfd5',
    text: '#14203a',
    mutedText: '#48536a',
    primary: '#2448d8',
    primaryInk: '#1d3bb8',
    primarySoft: '#e8edfc',
    secondary: '#9fc8f5',
    accent: '#8f80ea',
    accentInk: '#5b4bc4',
    accentSoft: '#eeebfd',
    altInk: '#0f6f64',
    altSoft: '#e3f4f1',
    warmInk: '#b4472e',
    warmSoft: '#fdf0eb',
    buttonBackground: '#2448d8',
    buttonText: '#ffffff',
    buttonHover: '#1d3bb8',
    onPrimary: '#ffffff',
    three: {
      threeDObject: '#2448d8',
      objectLight: '#5b7cf0',
      soft: '#9fc8f5',
      softer: '#dbe8fb',
      threeDHighlight: '#9d8ff0',
      highlightSoft: '#ddd8fb',
      secondary: '#1f9e8f',
      ceramic: '#f8f6f1',
      field: '#eef2fd',
      gray: '#b7bfce',
      glass: '#eaf0ff',
      tile2: '#3f8fe8',
      tile3: '#7b6ee6',
      slate: '#6b7a96',
      threeDLighting: '#e9e4f5',
      particleColor: '#5b7cf0',
      active: '#2448d8',
    },
  },
  {
    id: 'cyprus',
    name: 'Cyprus & Sand Dune',
    swatches: ['#004643', '#c99a5b', '#F0EDE5'],
    background: '#f0ede5',
    glowA: '#9cc7bb',
    glowB: '#d9c49b',
    surface: '#fffdf8',
    border: '#ddd6c6',
    text: '#0d3330',
    mutedText: '#4a5f5b',
    primary: '#004643',
    primaryInk: '#00332f',
    primarySoft: '#e0ece8',
    secondary: '#8cc2b5',
    accent: '#c99a5b',
    accentInk: '#7a5524',
    accentSoft: '#f3eadb',
    altInk: '#1e6b5c',
    altSoft: '#e2f0eb',
    warmInk: '#9a4a2a',
    warmSoft: '#f6e9df',
    buttonBackground: '#004643',
    buttonText: '#fffdf8',
    buttonHover: '#00332f',
    onPrimary: '#f0ede5',
    three: {
      threeDObject: '#0b5e58',
      objectLight: '#3f9a8c',
      soft: '#9fd0c4',
      softer: '#d6e8e2',
      threeDHighlight: '#d2a86a',
      highlightSoft: '#efe2cb',
      secondary: '#1f7a6c',
      ceramic: '#f7f3ea',
      field: '#e8efe9',
      gray: '#b9c3bd',
      glass: '#e3f2ed',
      tile2: '#2a7f74',
      tile3: '#8a6f45',
      slate: '#5b6e69',
      threeDLighting: '#ece3d2',
      particleColor: '#2e8c7f',
      active: '#0b5e58',
    },
  },
  {
    id: 'forest',
    name: 'Forest & Electric Lime',
    swatches: ['#01210A', '#A8FF00', '#f5f6ef'],
    background: '#f5f6ef',
    glowA: '#d4f78f',
    glowB: '#9fc9a6',
    surface: '#ffffff',
    border: '#dfe3d4',
    text: '#01210a',
    mutedText: '#45544a',
    primary: '#01210a',
    primaryInk: '#165a26',
    primarySoft: '#ecf6dc',
    secondary: '#b6e86a',
    accent: '#a8ff00',
    accentInk: '#3d6b00',
    accentSoft: '#effbd6',
    altInk: '#1f6b3a',
    altSoft: '#e3f3e6',
    warmInk: '#8a4b12',
    warmSoft: '#f8ecd9',
    buttonBackground: '#a8ff00',
    buttonText: '#01210a',
    buttonHover: '#97eb00',
    onPrimary: '#a8ff00',
    three: {
      threeDObject: '#0b3b18',
      objectLight: '#2f7a3e',
      soft: '#b6e86a',
      softer: '#e2f2cc',
      threeDHighlight: '#a8ff00',
      highlightSoft: '#e6ffb3',
      secondary: '#3d8b4a',
      ceramic: '#f6f7f0',
      field: '#eef5e2',
      gray: '#b8c2b0',
      glass: '#e4f3d4',
      tile2: '#1d5c2a',
      tile3: '#4b6b1f',
      slate: '#50604f',
      threeDLighting: '#e6f0d4',
      particleColor: '#7fc400',
      active: '#7fc400',
    },
  },
  {
    id: 'crimson',
    name: 'Crimson & Porcelain',
    swatches: ['#990011', '#f0b3ad', '#FCF6F5'],
    background: '#fcf6f5',
    glowA: '#f3c4c0',
    glowB: '#e8a0a8',
    surface: '#ffffff',
    border: '#eedcd9',
    text: '#3a0a10',
    mutedText: '#6b4b4f',
    primary: '#990011',
    primaryInk: '#7a000d',
    primarySoft: '#fbe6e6',
    secondary: '#f0b3ad',
    accent: '#d9485a',
    accentInk: '#a3243a',
    accentSoft: '#fbe8ea',
    altInk: '#5c3a46',
    altSoft: '#f2e8eb',
    warmInk: '#a3401f',
    warmSoft: '#fbeae3',
    buttonBackground: '#990011',
    buttonText: '#ffffff',
    buttonHover: '#7a000d',
    onPrimary: '#ffffff',
    three: {
      threeDObject: '#9e1424',
      objectLight: '#d64555',
      soft: '#f2b8b4',
      softer: '#f8dedc',
      threeDHighlight: '#ff4d5e',
      highlightSoft: '#fbd3d6',
      secondary: '#b8475a',
      ceramic: '#fdf7f5',
      field: '#fbecea',
      gray: '#cdbcbc',
      glass: '#fde6e6',
      tile2: '#c0303f',
      tile3: '#7d1a2a',
      slate: '#7a5a60',
      threeDLighting: '#f8e4e2',
      particleColor: '#d64555',
      active: '#c8102e',
    },
  },
  {
    id: 'navy',
    name: 'Royal Navy & Gold',
    swatches: ['#0A2472', '#FFBA08', '#fbf8f0'],
    background: '#fbf8f0',
    glowA: '#c9d4f2',
    glowB: '#ffd36b',
    surface: '#ffffff',
    border: '#e7e0cf',
    text: '#0a1a4a',
    mutedText: '#4a5370',
    primary: '#0a2472',
    primaryInk: '#071a55',
    primarySoft: '#e6eaf6',
    secondary: '#a9b9e6',
    accent: '#ffba08',
    accentInk: '#8a5a00',
    accentSoft: '#fff3d1',
    altInk: '#145e6b',
    altSoft: '#e2eff1',
    warmInk: '#9a4a12',
    warmSoft: '#fdeedd',
    buttonBackground: '#0a2472',
    buttonText: '#ffffff',
    buttonHover: '#071a55',
    onPrimary: '#ffba08',
    three: {
      threeDObject: '#0f2d8a',
      objectLight: '#3456b8',
      soft: '#b3c2ec',
      softer: '#dde4f6',
      threeDHighlight: '#ffba08',
      highlightSoft: '#ffe7a8',
      secondary: '#c9930a',
      ceramic: '#fbf9f3',
      field: '#edf0f8',
      gray: '#bcc2d2',
      glass: '#e8edfa',
      tile2: '#1d3f9e',
      tile3: '#b8860b',
      slate: '#5a6585',
      threeDLighting: '#f3e8cc',
      particleColor: '#e0a106',
      active: '#e0a106',
    },
  },
]

// Theme field → CSS custom property used in styles.css.
const CSS_VARS: [keyof Theme, string][] = [
  ['background', '--bg'],
  ['glowA', '--glow-a'],
  ['glowB', '--glow-b'],
  ['surface', '--surface'],
  ['border', '--border'],
  ['text', '--ink'],
  ['mutedText', '--ink-2'],
  ['primary', '--primary'],
  ['primaryInk', '--primary-ink'],
  ['primarySoft', '--primary-soft'],
  ['secondary', '--secondary'],
  ['accent', '--accent'],
  ['accentInk', '--accent-ink'],
  ['accentSoft', '--accent-soft'],
  ['altInk', '--alt-ink'],
  ['altSoft', '--alt-soft'],
  ['warmInk', '--warm-ink'],
  ['warmSoft', '--warm-soft'],
  ['buttonBackground', '--btn-bg'],
  ['buttonText', '--btn-ink'],
  ['buttonHover', '--btn-hover'],
  ['onPrimary', '--on-primary'],
]

/** The site's chosen theme. */
export const DEFAULT_THEME = 'navy'
/** Set true to bring back the floating theme preview switcher (and its saved choice). */
export const SHOW_SWITCHER = false

const KEY = 'portfolio-theme'
const byId = (id: string | null) => themes.find((t) => t.id === id)
let current: Theme = byId(DEFAULT_THEME)!
if (SHOW_SWITCHER) {
  try {
    current = byId(localStorage.getItem(KEY)) ?? current
  } catch {
    /* storage blocked: use default */
  }
}
const listeners = new Set<() => void>()

function applyCss(t: Theme) {
  const root = document.documentElement
  for (const [k, v] of CSS_VARS) root.style.setProperty(v, t[k] as string)
  root.dataset.theme = t.id
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.background)
}

// Register the colour variables as <color> so the browser can animate them
// on <html>; enable the transition only after the first paint so the stored
// theme doesn't fade in on load.
for (const [k, v] of CSS_VARS) {
  try {
    CSS.registerProperty({ name: v, syntax: '<color>', inherits: true, initialValue: themes[0][k] as string })
  } catch {
    /* already registered or unsupported: theme still switches, just without fading */
  }
}
applyCss(current)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      document.documentElement.style.transition = CSS_VARS.map(([, v]) => `${v} 450ms ease`).join(', ')
    }),
  )
}

export const getTheme = () => current

export function setTheme(id: string) {
  const t = byId(id)
  if (!t || t === current) return
  current = t
  applyCss(t)
  try {
    localStorage.setItem(KEY, id)
  } catch {
    /* not persisted */
  }
  listeners.forEach((l) => l())
}

export function useTheme() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    getTheme,
  )
}
