// "Enterprise Systems Orbit" — one procedural scene whose layout is driven by
// scroll (story.phase). Modules move between layouts:
//   0 hero orbit → 1 workflow pipeline → 2 experience timeline →
//   3 project focus → 4 skills constellation → 5 calm closing orbit.
// No models, textures or HDR files are downloaded.
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { story } from '../story'
import { prioritySkills, skills } from '../content'
import { getTheme, useTheme, type ThreePalette } from '../themes'

// ---------- Theme palette ----------
// One shared THREE.Color per palette key. Materials point at these objects
// (material.color = P.key), so easing P toward the active theme recolours the
// whole scene in place — nothing is rebuilt when the theme changes.
type PKey = keyof ThreePalette
const P = Object.fromEntries(Object.entries(getTheme().three).map(([k, v]) => [k, new THREE.Color(v)])) as Record<PKey, THREE.Color>
const tmpColor = new THREE.Color()
function easePalette(dt: number) {
  const target = getTheme().three
  const a = 1 - Math.exp(-5 * dt)
  for (const k in P) P[k as PKey].lerp(tmpColor.set(target[k as PKey]), a)
}
/** Bind a material's colour (and optionally emissive) to a palette key. */
function tone<M extends THREE.Material & { color: THREE.Color }>(m: M, k: PKey, emissive = false): M {
  m.color = P[k]
  if (emissive && 'emissive' in m) (m as unknown as THREE.MeshStandardMaterial).emissive = P[k]
  return m
}
const flatCache: Partial<Record<PKey, THREE.MeshBasicMaterial>> = {}
/** Shared unlit material for small flat details (bars, glyph strokes). */
const flat = (k: PKey) => (flatCache[k] ??= tone(new THREE.MeshBasicMaterial({ toneMapped: false }), k))

type V3 = [number, number, number]
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  x = clamp01(x)
  return x * x * (3 - 2 * x)
}
/** 1 at phase p, fading to 0 one phase away. */
const near = (phase: number, p: number) => smooth(1 - Math.abs(phase - p))
const damp = (cur: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(cur, target, 1 - Math.exp(-lambda * dt))

/** Blend a per-phase value between the two phases around `phase`. */
function blend(phase: number, at: (k: number) => V3, out: THREE.Vector3) {
  const p = Math.min(Math.max(phase, 0), 5)
  const k = Math.min(Math.floor(p), 4)
  const t = smooth(p - k)
  const a = at(k)
  const b = at(k + 1)
  return out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)
}
const blend1 = (phase: number, arr: number[]) => {
  const p = Math.min(Math.max(phase, 0), 5)
  const k = Math.min(Math.floor(p), 4)
  return THREE.MathUtils.lerp(arr[k], arr[k + 1], smooth(p - k))
}

// ---------- Frame state, computed once per frame by <Director/> ----------
const F = {
  lite: false,
  t: 0,
  intro: 0,
  phase: 0,
  wp: 0, // workflow progress, damped
  packet: 0, // 0..1 along the pipeline
  stage: 0, // active workflow stage 0..4
  ep: 0, // experience progress, damped
  milestone: 0,
  project: 0,
  core: new THREE.Vector3(),
  coreScale: 1,
}

const N_MODULES = 9
const STATION_X = [-4.4, -2.2, 0, 2.2, 4.4]
const station = (s: number): V3 => [STATION_X[s], 0.55 - 0.045 * STATION_X[s] * STATION_X[s], 0]
const TIMELINE_X = 2.6
const MILESTONES = 6
const milestoneY = (i: number) => 3 - i * 1.2

const CORE_POS: V3[] = [
  [0, 0, 0],
  [0, -0.1, -3.2],
  [7, 1, -9],
  [2.6, 0, -1],
  [2.6, 0, 0],
  [2.4, 0, -1.2],
]
const CORE_SCALE = [0.85, 0.55, 0.5, 0.75, 0.55, 0.85]
const CANVAS_OPACITY = [1, 1, 1, 0.55, 1, 0.22]

function orbit(i: number, center: V3, r: number, speed: number): V3 {
  const a = (i / N_MODULES) * Math.PI * 2 + F.t * speed
  return [center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r * 0.3 + (i % 2 ? 0.28 : -0.28), center[2] + Math.sin(a) * r * 0.55]
}

// Where each module sits in the workflow layout (5 stations + supporting pieces).
const WORKFLOW_POS: V3[] = [
  station(0),
  station(1),
  station(2),
  [station(3)[0], station(3)[1] - 0.15, 0],
  station(4),
  [0, 2.1, -1.6], // code panel behind the API
  [0.95, -1.35, -0.8], // .NET
  [-4.4, 1.85, -1.2], // React (UI side)
  [2.2, -1.35, -0.9], // SQL
]

// Which modules light up for each project (see content.ts order).
const PROJECT_MODULES = [
  [0, 1, 4], // leave: request, approval, audit
  [5, 7, 2], // credit society: code, React, API
  [1, 4, 2], // bid: approval, notification, API
  [0, 1, 3], // expense: form, approval, database
]

function modulePos(i: number, k: number): V3 {
  switch (k) {
    case 0:
      return orbit(i, [0, 0, 0], 2.9, 0.12)
    case 1:
      return WORKFLOW_POS[i]
    case 2:
      return orbit(i, [4, 1, -14], 6, 0.04)
    case 3:
      return orbit(i, [2.6, 0, -1], 3.1, 0.08)
    case 4:
      return orbit(i, [3, 1, -16], 7, 0.04)
    default:
      return orbit(i, [2.4, 0, -1.2], 2.9, 0.08)
  }
}
const MODULE_SCALE = [0.6, 0.78, 0.45, 0.6, 0.38, 0.62]

function moduleHighlight(i: number): number {
  const hero = 0.3 + 0.7 * clamp01(1 - Math.abs(F.intro * 1.9 - 0.25 - i * 0.11) * 4)
  const wf = i < 5 ? (i === F.stage ? 1 : i < F.stage ? 0.55 : 0.12) : 0.2
  const pr = PROJECT_MODULES[F.project]?.includes(i) ? 1 : 0.12
  const ws = [near(F.phase, 0), near(F.phase, 1), near(F.phase, 3)]
  const rest = Math.max(0, 1 - ws[0] - ws[1] - ws[2])
  return hero * ws[0] + wf * ws[1] + pr * ws[2] + 0.2 * rest
}

// ---------- Director: damps scroll values, drives core + camera ----------
function Director() {
  const { camera, gl } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  const pos = useMemo(() => new THREE.Vector3(), [])
  const ptr = useRef({ x: 0, y: 0 })

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.1)
    easePalette(dt)
    F.t = state.clock.elapsedTime
    F.intro = 1 - Math.pow(1 - clamp01(F.t / 2.6), 3)
    if (F.lite) {
      F.phase = 0
    } else {
      F.phase = damp(F.phase, story.phase, 4, dt)
      F.wp = damp(F.wp, story.workflow, 6, dt)
      F.ep = damp(F.ep, story.experience, 6, dt)
      F.project = story.project
    }
    F.stage = Math.min(4, Math.floor(F.wp * 5))
    F.packet = clamp01((F.wp * 5 - 0.5) / 4)
    F.milestone = Math.min(MILESTONES - 1, Math.floor(F.ep * MILESTONES))

    blend(F.phase, (k) => CORE_POS[k], F.core)
    F.coreScale = blend1(F.phase, CORE_SCALE)

    // Camera keyframes per phase.
    const camAt = (k: number): [V3, V3] => {
      if (F.lite) return [[0, 0.4, 9.6], [0, -0.1, 0]]
      switch (k) {
        case 0:
          return [[-2.7, 0.6, 11.2], [-2.7, -0.75, 0]]
        case 1: {
          const tx = THREE.MathUtils.lerp(-4.4, 4.4, F.packet) - 1.3
          return [[tx - 1.1, 1.5, 7.7], [tx, 0.15, 0]]
        }
        case 2: {
          const ty = THREE.MathUtils.lerp(milestoneY(0), milestoneY(MILESTONES - 1), smooth(F.ep))
          return [[0.1, ty + 0.7, 8.3], [0.4, ty, 0]]
        }
        case 3:
          return [[-0.7, 0.9, 10.2], [0.3, 0, 0]]
        case 4:
          return [[-0.3, 0.35, 8.6], [0.4, 0, 0]]
        default:
          return [[0.6, 1.6, 12.5], [1.4, 0, -1]]
      }
    }
    blend(F.phase, (k) => camAt(k)[0], pos)
    blend(F.phase, (k) => camAt(k)[1], look)

    // Intro: the camera glides in from further back.
    const introOff = (1 - F.intro) * near(F.phase, 0)
    pos.y += introOff * 2.6
    pos.z += introOff * 7

    // Gentle pointer parallax (desktop only).
    if (!F.lite) {
      ptr.current.x = damp(ptr.current.x, state.pointer.x, 2.5, dt)
      ptr.current.y = damp(ptr.current.y, state.pointer.y, 2.5, dt)
      pos.x += ptr.current.x * 0.45
      pos.y += ptr.current.y * 0.25
    }
    camera.position.copy(pos)
    camera.lookAt(look)

    gl.domElement.style.opacity = String(F.lite ? 1 : blend1(F.phase, CANVAS_OPACITY))
  })
  return null
}

// ---------- Shared materials ----------
function useMaterials() {
  return useMemo(
    () => ({
      ceramic: tone(new THREE.MeshPhysicalMaterial({ roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 }), 'ceramic'),
      white: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45 }),
      glass: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.1, transparent: true, opacity: 0.82, clearcoat: 1 }),
      blue: tone(new THREE.MeshStandardMaterial({ roughness: 0.3 }), 'threeDObject'),
      blueLight: tone(new THREE.MeshStandardMaterial({ roughness: 0.3 }), 'objectLight'),
      teal: tone(new THREE.MeshStandardMaterial({ roughness: 0.35 }), 'secondary'),
      lavRing: tone(new THREE.MeshStandardMaterial({ roughness: 0.3, emissiveIntensity: 0.25 }), 'threeDHighlight', true),
      skyRing: tone(new THREE.MeshStandardMaterial({ roughness: 0.3 }), 'soft'),
    }),
    [],
  )
}
type Mats = ReturnType<typeof useMaterials>

function Bar({ w, h = 0.055, x = 0, y = 0, z = 0.04, color }: { w: number; h?: number; x?: number; y?: number; z?: number; color: PKey }) {
  return (
    <mesh position={[x + w / 2, y, z]} material={flat(color)}>
      <planeGeometry args={[w, h]} />
    </mesh>
  )
}

// ---------- Module visuals (local space, facing +z) ----------
function RequestCard({ m }: { m: Mats }) {
  return (
    <group>
      <RoundedBox args={[1.0, 1.3, 0.06]} radius={0.05} material={m.white} />
      {[0.38, 0.06].map((y) => (
        <group key={y}>
          <Bar x={-0.4} y={y + 0.1} w={0.3} color='gray' h={0.045} />
          <Bar x={-0.4} y={y - 0.04} w={0.8} h={0.15} color='field' />
        </group>
      ))}
      <Bar x={-0.4} y={-0.25} w={0.8} h={0.15} color='field' />
      <Bar x={-0.4} y={-0.48} w={0.38} h={0.14} color='threeDObject' />
    </group>
  )
}

function ApprovalBadge({ m }: { m: Mats }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.teal}>
        <cylinderGeometry args={[0.45, 0.45, 0.14, 48]} />
      </mesh>
      <mesh position={[-0.09, -0.04, 0.09]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.07, 0.24, 0.02]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.08, 0.04, 0.09]} rotation={[0, 0, -Math.PI / 5]}>
        <boxGeometry args={[0.07, 0.44, 0.02]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh material={m.lavRing}>
        <torusGeometry args={[0.6, 0.018, 12, 64]} />
      </mesh>
    </group>
  )
}

function ApiGateway({ m }: { m: Mats }) {
  return (
    <group>
      <RoundedBox args={[1.25, 0.78, 0.46]} radius={0.08} material={m.ceramic} />
      {[-0.34, 0, 0.34].map((x) => (
        <RoundedBox key={x} args={[0.2, 0.34, 0.06]} radius={0.03} position={[x, -0.04, 0.23]} material={m.blue} />
      ))}
      <Bar x={-0.45} y={0.27} z={0.235} w={0.9} h={0.05} color='soft' />
    </group>
  )
}

function Database({ m }: { m: Mats }) {
  return (
    <group>
      {[-0.32, 0, 0.32].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <mesh material={i === 2 ? m.blueLight : m.blue}>
            <cylinderGeometry args={[0.42, 0.42, 0.27, 40]} />
          </mesh>
          <mesh position={[0, 0.137, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.skyRing}>
            <torusGeometry args={[0.42, 0.012, 8, 48]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function NotifyAudit({ m }: { m: Mats }) {
  return (
    <group>
      <RoundedBox args={[1.0, 0.66, 0.06]} radius={0.05} material={m.white} />
      <mesh position={[-0.24, 0.12, 0.04]} rotation={[0, 0, -0.58]} material={flat('threeDObject')}>
        <planeGeometry args={[0.6, 0.05]} />
      </mesh>
      <mesh position={[0.24, 0.12, 0.04]} rotation={[0, 0, 0.58]} material={flat('threeDObject')}>
        <planeGeometry args={[0.6, 0.05]} />
      </mesh>
      <group position={[0.72, -0.05, -0.05]}>
        <RoundedBox args={[0.5, 0.62, 0.04]} radius={0.04} material={m.white} />
        {[0.18, 0.04, -0.1, -0.24].map((y, i) => (
          <Bar key={y} x={-0.17} y={y} z={0.03} w={i % 2 ? 0.22 : 0.32} h={0.04} color={i === 0 ? 'threeDHighlight' : 'gray'} />
        ))}
      </group>
    </group>
  )
}

function CodePanel({ m }: { m: Mats }) {
  const bars: [number, number, number, PKey][] = [
    [0, 0.25, 0.55, 'threeDObject'],
    [0.12, 0.12, 0.8, 'gray'],
    [0.12, -0.01, 0.45, 'secondary'],
    [0.24, -0.14, 0.62, 'gray'],
    [0.12, -0.27, 0.9, 'threeDHighlight'],
    [0, -0.4, 0.35, 'threeDObject'],
  ]
  return (
    <group>
      <RoundedBox args={[1.7, 1.08, 0.05]} radius={0.05} material={m.glass} />
      <Bar x={-0.85} y={0.47} w={1.7} h={0.1} color='softer' z={0.03} />
      {bars.map(([x, y, w, c], i) => (
        <Bar key={i} x={-0.7 + x} y={y} w={w} color={c} z={0.03} />
      ))}
    </group>
  )
}

function makeTileTexture(kind: 'net' | 'react' | 'sql') {
  const s = 256
  const cv = document.createElement('canvas')
  cv.width = cv.height = s
  const g = cv.getContext('2d')!
  g.fillStyle = '#ffffff'
  g.strokeStyle = '#ffffff'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  if (kind === 'net') {
    g.font = '700 84px "Segoe UI", Arial, sans-serif'
    g.fillText('.NET', s / 2, s / 2 + 4)
  } else if (kind === 'react') {
    g.lineWidth = 9
    for (let i = 0; i < 3; i++) {
      g.save()
      g.translate(s / 2, s / 2)
      g.rotate((i * Math.PI) / 3)
      g.beginPath()
      g.ellipse(0, 0, 92, 34, 0, 0, Math.PI * 2)
      g.stroke()
      g.restore()
    }
    g.beginPath()
    g.arc(s / 2, s / 2, 16, 0, Math.PI * 2)
    g.fill()
  } else {
    g.lineWidth = 9
    g.beginPath()
    g.ellipse(s / 2, 70, 58, 18, 0, 0, Math.PI * 2)
    g.moveTo(s / 2 - 58, 70)
    g.lineTo(s / 2 - 58, 140)
    g.ellipse(s / 2, 140, 58, 18, 0, Math.PI, 0, true)
    g.lineTo(s / 2 + 58, 70)
    g.stroke()
    g.font = '700 54px "Segoe UI", Arial, sans-serif'
    g.fillText('SQL', s / 2, 205)
  }
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function TechTile({ kind }: { kind: 'net' | 'react' | 'sql' }) {
  const tex = useMemo(() => makeTileTexture(kind), [kind])
  const body = useMemo(
    () => tone(new THREE.MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 1 }), kind === 'net' ? 'threeDObject' : kind === 'react' ? 'tile2' : 'tile3'),
    [kind],
  )
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <group>
      <RoundedBox args={[0.66, 0.66, 0.14]} radius={0.09} material={body} />
      <mesh position={[0, 0, 0.072]}>
        <planeGeometry args={[0.52, 0.52]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}

/** Positions, scales and lights one module every frame. */
function Module({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const halo = useMemo(() => tone(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 'soft'), [])
  const lamp = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const { camera } = useThree()

  useFrame(() => {
    const g = ref.current
    if (!g) return
    blend(F.phase, (k) => modulePos(index, k), tmp)
    // During the intro, modules spiral in from wider out.
    const spread = 1 + (1 - F.intro) * 0.9 * near(F.phase, 0)
    g.position.set(tmp.x * spread, tmp.y + Math.sin(F.t * 0.9 + index) * 0.07, tmp.z * spread)
    const h = moduleHighlight(index)
    const s = blend1(F.phase, MODULE_SCALE) * (1 + 0.12 * h * near(F.phase, 1)) * (0.4 + 0.6 * F.intro)
    g.scale.setScalar(s)
    g.lookAt(camera.position)
    g.rotateY(Math.sin(F.t * 0.5 + index * 1.3) * 0.22)
    halo.opacity = h * 0.42
    lamp.color.copy(P.gray).lerp(P.active, h)
  })

  return (
    <group ref={ref}>
      <mesh position={[0, 0, -0.3]} material={halo}>
        <circleGeometry args={[1.05, 48]} />
      </mesh>
      <mesh position={[0.55, 0.6, 0.1]} material={lamp}>
        <sphereGeometry args={[0.055, 16, 16]} />
      </mesh>
      {children}
    </group>
  )
}

function Core({ m }: { m: Mats }) {
  const ref = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const innerMat = useMemo(
    () => {
      const mat = tone(new THREE.MeshStandardMaterial({ emissiveIntensity: 0, roughness: 0.4, wireframe: true }), 'objectLight')
      mat.emissive = P.threeDObject
      return mat
    },
    [],
  )
  const shell = useMemo(
    () => tone(new THREE.MeshPhysicalMaterial({ roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false }), 'glass'),
    [],
  )
  const orbit = useMemo(() => tone(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6 }), 'objectLight'), [])
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.position.copy(F.core)
    ref.current.scale.setScalar(F.coreScale * (0.6 + 0.4 * F.intro))
    innerMat.emissiveIntensity = 0.2 + 0.9 * F.intro + Math.sin(F.t * 1.6) * 0.1
    if (inner.current) inner.current.rotation.y += dt * 0.25
    if (ringA.current) ringA.current.rotation.z += dt * 0.18
    if (ringB.current) ringB.current.rotation.x += dt * 0.12
  })
  return (
    <group ref={ref}>
      <mesh material={shell}>
        <sphereGeometry args={[1.0, 64, 64]} />
      </mesh>
      <mesh ref={inner} material={innerMat}>
        <icosahedronGeometry args={[0.55, 1]} />
      </mesh>
      <mesh material={flat('objectLight')}>
        <sphereGeometry args={[0.32, 32, 32]} />
      </mesh>
      <mesh ref={ringA} rotation={[1.2, 0.3, 0]} material={m.lavRing}>
        <torusGeometry args={[1.35, 0.014, 12, 128]} />
      </mesh>
      <mesh ref={ringB} rotation={[0.3, 1.1, 0]} material={orbit}>
        <torusGeometry args={[1.55, 0.01, 12, 128]} />
      </mesh>
      <pointLight ref={(l) => void (l && (l.color = P.objectLight))} intensity={4} distance={6} />
    </group>
  )
}

/** Thin lines from the core to each module while they orbit. */
function CoreLinks({ modules }: { modules: RefObject<THREE.Group | null> }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_MODULES * 6), 3))
    return g
  }, [])
  const mat = useMemo(() => tone(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5 }), 'particleColor'), [])
  useFrame(() => {
    const kids = modules.current?.children
    if (!kids) return
    const a = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < N_MODULES; i++) {
      const p = kids[i]?.position
      if (!p) continue
      a.setXYZ(i * 2, F.core.x, F.core.y, F.core.z)
      a.setXYZ(i * 2 + 1, p.x, p.y, p.z)
    }
    a.needsUpdate = true
    mat.opacity = 0.45 * F.intro * (near(F.phase, 0) + near(F.phase, 3) + near(F.phase, 5))
  })
  return <lineSegments geometry={geo} material={mat} frustumCulled={false} />
}

/** Scene 2: the conceptual request → approval → API → DB → audit pipeline. */
function WorkflowPath() {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3([[-5.6, 0.2, 0.4], ...STATION_X.map((_, s) => station(s)), [5.6, 0.2, 0.4]].map((p) => new THREE.Vector3(...(p as V3)))),
    [],
  )
  const SEG = 240
  const tube = useMemo(() => new THREE.TubeGeometry(curve, SEG, 0.028, 8, false), [curve])
  const base = useMemo(() => tone(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5 }), 'soft'), [])
  const litMat = useMemo(() => tone(new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }), 'active'), [])
  const lit = useMemo(() => tube.clone(), [tube])
  const packet = useRef<THREE.Group>(null)
  const rings = useRef<(THREE.Mesh | null)[]>([])
  const ringMats = useMemo(() => STATION_X.map(() => new THREE.MeshBasicMaterial({ transparent: true })), [])
  const glow = useMemo(() => tone(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.35, depthWrite: false }), 'soft'), [])
  const group = useRef<THREE.Group>(null)

  // Curve parameter of each station (curve has one extra point at each end).
  const stationT = (s: number) => (s + 1) / 6
  useFrame(() => {
    const w = near(F.phase, 1)
    if (!group.current) return
    group.current.visible = w > 0.01
    if (!group.current.visible) return
    base.opacity = 0.5 * w
    litMat.opacity = w
    const along = THREE.MathUtils.lerp(stationT(0), stationT(4), F.packet)
    lit.setDrawRange(0, Math.floor(along * SEG) * 8 * 6)
    if (packet.current) {
      packet.current.position.copy(curve.getPointAt(along))
      packet.current.scale.setScalar(w * (1 + Math.sin(F.t * 6) * 0.12))
    }
    ringMats.forEach((m, s) => {
      const reached = s <= F.stage
      m.color.copy(reached ? P.active : P.soft)
      m.opacity = w * (s === F.stage ? 1 : reached ? 0.7 : 0.35)
      const r = rings.current[s]
      if (r) r.scale.setScalar(s === F.stage ? 1.15 + Math.sin(F.t * 3) * 0.05 : 1)
    })
  })

  return (
    <group ref={group}>
      <mesh geometry={tube} material={base} />
      <mesh geometry={lit} material={litMat} />
      <group ref={packet}>
        <mesh material={flat('active')}>
          <sphereGeometry args={[0.12, 24, 24]} />
        </mesh>
        <mesh material={glow}>
          <sphereGeometry args={[0.24, 24, 24]} />
        </mesh>
      </group>
      {STATION_X.map((_, s) => {
        const p = station(s)
        return (
          <mesh
            key={s}
            ref={(el) => {
              rings.current[s] = el
            }}
            position={[p[0], p[1] - 0.95, p[2]]}
            rotation={[Math.PI / 2, 0, 0]}
            material={ringMats[s]}
          >
            <torusGeometry args={[0.6, 0.02, 10, 64]} />
          </mesh>
        )
      })}
    </group>
  )
}

/** Scene 3: vertical milestone timeline. */
function Timeline({ m }: { m: Mats }) {
  const group = useRef<THREE.Group>(null)
  const SEG = 120
  const curve = useMemo(() => new THREE.LineCurve3(new THREE.Vector3(0, milestoneY(0) + 0.4, 0), new THREE.Vector3(0, milestoneY(MILESTONES - 1) - 0.4, 0)), [])
  const tube = useMemo(() => new THREE.TubeGeometry(curve, SEG, 0.022, 8, false), [curve])
  const lit = useMemo(() => tube.clone(), [tube])
  const baseMat = useMemo(() => tone(new THREE.MeshBasicMaterial(), 'softer'), [])
  const litMat = useMemo(() => tone(new THREE.MeshBasicMaterial({ toneMapped: false }), 'active'), [])
  const nodeMats = useMemo(() => Array.from({ length: MILESTONES }, () => new THREE.MeshBasicMaterial({ toneMapped: false })), [])
  const cards = useRef<(THREE.Group | null)[]>([])

  useFrame(() => {
    const w = near(F.phase, 2)
    const g = group.current
    if (!g) return
    g.visible = w > 0.01
    if (!g.visible) return
    g.scale.setScalar(0.4 + 0.6 * w)
    g.position.set(TIMELINE_X, 0, -5 * (1 - w))
    const fill = clamp01((F.ep * MILESTONES) / (MILESTONES - 0.5))
    lit.setDrawRange(0, Math.floor(fill * SEG) * 8 * 6)
    nodeMats.forEach((mat, i) => mat.color.copy(i <= F.milestone ? P.active : P.softer))
    cards.current.forEach((c, i) => {
      if (!c) return
      const on = i <= F.milestone ? 1 : 0
      c.position.x = damp(c.position.x, 0.75 + on * 0.25, 6, 1 / 60)
      c.rotation.y = damp(c.rotation.y, on ? -0.15 : -0.6, 6, 1 / 60)
      c.scale.setScalar(damp(c.scale.x, i === F.milestone ? 1.15 : on ? 1 : 0.85, 6, 1 / 60))
    })
  })

  return (
    <group ref={group}>
      <mesh geometry={tube} material={baseMat} />
      <mesh geometry={lit} material={litMat} />
      {Array.from({ length: MILESTONES }, (_, i) => (
        <group key={i} position={[0, milestoneY(i), 0]}>
          <mesh material={m.ceramic}>
            <sphereGeometry args={[0.2, 32, 32]} />
          </mesh>
          <mesh material={nodeMats[i]}>
            <torusGeometry args={[0.3, 0.035, 12, 48]} />
          </mesh>
          <group
            ref={(el) => {
              cards.current[i] = el
            }}
            position={[0.75, 0, 0]}
          >
            <RoundedBox args={[1.25, 0.46, 0.05]} radius={0.05} position={[0.62, 0, 0]} material={m.white} />
            <mesh position={[0.2, 0.07, 0.03]} material={nodeMats[i]}>
              <planeGeometry args={[0.28, 0.06]} />
            </mesh>
            <Bar x={0.06} y={-0.07} z={0.03} w={0.9} h={0.05} color='gray' />
          </group>
        </group>
      ))}
    </group>
  )
}

const GROUP_COLORS: PKey[] = ['threeDObject', 'tile2', 'secondary', 'threeDHighlight', 'slate']

/** Scene 5: technology constellation, grouped by resume category. */
function Constellation() {
  const group = useRef<THREE.Group>(null)
  const clusters = useRef<(THREE.Group | null)[]>([])
  const layout = useMemo(() => {
    const lines: number[] = []
    const items = skills.map((s, k) => {
      const a = Math.PI / 2 + (k * Math.PI * 2) / skills.length
      const c: V3 = [Math.cos(a) * 2.2, Math.sin(a) * 1.9, Math.sin(k * 1.7) * 0.4]
      lines.push(0, 0, 0, ...c)
      const kids = s.items.map((name, j) => {
        const b = a + ((j - (s.items.length - 1) / 2) * 0.9)
        const p: V3 = [Math.cos(b) * 0.62, Math.sin(b) * 0.62, Math.cos(j * 2.1) * 0.2]
        lines.push(...c, c[0] + p[0], c[1] + p[1], c[2] + p[2])
        return { name, p, big: prioritySkills.includes(name) }
      })
      return { c, kids }
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3))
    return { items, geo }
  }, [])
  const mats = useMemo(() => GROUP_COLORS.map((k) => tone(new THREE.MeshStandardMaterial({ roughness: 0.3, transparent: true }), k)), [])
  const lineMat = useMemo(() => tone(new THREE.LineBasicMaterial({ transparent: true, opacity: 0.4 }), 'particleColor'), [])

  useFrame(() => {
    const w = near(F.phase, 4)
    const g = group.current
    if (!g) return
    g.visible = w > 0.01
    if (!g.visible) return
    g.position.set(2.6, 0, -4 * (1 - w))
    g.scale.setScalar(0.3 + 0.7 * w)
    g.rotation.set(Math.sin(F.t * 0.2) * 0.12, Math.sin(F.t * 0.15) * 0.18, F.t * 0.03)
    lineMat.opacity = 0.4 * w
    const focus = story.skillFocus
    mats.forEach((m, k) => (m.opacity = w * (focus < 0 || focus === k ? 1 : 0.3)))
    clusters.current.forEach((c, k) => {
      if (c) c.scale.setScalar(damp(c.scale.x, focus === k ? 1.3 : 1, 8, 1 / 60))
    })
  })

  return (
    <group ref={group}>
      <lineSegments geometry={layout.geo} material={lineMat} />
      {layout.items.map((it, k) => (
        <group
          key={k}
          position={it.c}
          ref={(el) => {
            clusters.current[k] = el
          }}
        >
          <mesh material={mats[k]}>
            <sphereGeometry args={[0.2, 32, 32]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mats[k]}>
            <torusGeometry args={[0.32, 0.012, 8, 48]} />
          </mesh>
          {it.kids.map((kid) => (
            <mesh key={kid.name} position={kid.p} material={mats[k]}>
              <sphereGeometry args={[kid.big ? 0.12 : 0.075, 24, 24]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Scene({ lite }: { lite: boolean }) {
  const m = useMaterials()
  const modules = useRef<THREE.Group>(null)
  const theme = useTheme() // only re-keys the reflection environment
  F.lite = lite

  useEffect(() => {
    modules.current?.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) o.castShadow = true
    })
  }, [])

  return (
    <>
      <Director />
      <hemisphereLight args={['#ffffff', '#ffffff', 1.25]} ref={(l) => void (l && (l.groundColor = P.threeDLighting))} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={1.5}
        castShadow={!lite}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-radius={6}
      />
      {!lite && (
        <Environment key={theme.id} resolution={128} frames={1}>
          <Lightformer intensity={2} position={[0, 4, 4]} scale={[10, 3, 1]} />
          <Lightformer intensity={1} color={theme.three.soft} position={[-5, 1, 2]} scale={[3, 6, 1]} />
          <Lightformer intensity={1} color={theme.three.highlightSoft} position={[5, -1, 2]} scale={[3, 6, 1]} />
        </Environment>
      )}
      <Core m={m} />
      <group ref={modules}>
        <Module index={0}>
          <RequestCard m={m} />
        </Module>
        <Module index={1}>
          <ApprovalBadge m={m} />
        </Module>
        <Module index={2}>
          <ApiGateway m={m} />
        </Module>
        <Module index={3}>
          <Database m={m} />
        </Module>
        <Module index={4}>
          <NotifyAudit m={m} />
        </Module>
        <Module index={5}>
          <CodePanel m={m} />
        </Module>
        <Module index={6}>
          <TechTile kind="net" />
        </Module>
        <Module index={7}>
          <TechTile kind="react" />
        </Module>
        <Module index={8}>
          <TechTile kind="sql" />
        </Module>
      </group>
      <CoreLinks modules={modules} />
      {!lite && (
        <>
          <WorkflowPath />
          <Timeline m={m} />
          <Constellation />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, 0]} receiveShadow>
            <planeGeometry args={[40, 40]} />
            <shadowMaterial opacity={0.07} />
          </mesh>
        </>
      )}
    </>
  )
}

export default function World({ lite, onLost }: { lite: boolean; onLost: () => void }) {
  return (
    <Canvas
      className="world-canvas"
      shadows={lite ? false : 'percentage'}
      dpr={lite ? 1 : [1, 1.5]}
      camera={{ position: [-2.4, 3, 16], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: lite ? 'low-power' : 'high-performance' }}
      aria-hidden="true"
      // The full-screen canvas sits behind the page with pointer-events off;
      // listen on the document so parallax still follows the mouse.
      eventSource={lite ? undefined : document.body}
      eventPrefix={lite ? 'offset' : 'client'}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          onLost()
        })
      }}
    >
      <Scene lite={lite} />
    </Canvas>
  )
}
