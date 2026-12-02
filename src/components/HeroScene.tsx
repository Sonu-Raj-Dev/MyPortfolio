// Procedural "enterprise system in motion" scene. No models, textures or
// HDRs are downloaded — everything is built from primitives.
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Line, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const C = {
  blue: '#2448d8',
  blueLight: '#5b7cf0',
  sky: '#9fc8f5',
  teal: '#1f9e8f',
  coral: '#f2836b',
  shell: '#ece7de',
  base: '#f6f3ec',
  screen: '#ffffff',
  gray: '#aab3c5',
}

// Leave-portal countries from the resume, plus Mumbai (home base).
const COUNTRIES: [number, number][] = [
  [39.9, 116.4], // China
  [22.3, 114.2], // Hong Kong
  [1.35, 103.8], // Singapore
  [25.0, 121.5], // Taiwan
  [14.6, 121.0], // Philippines
]

function latLon(lat: number, lon: number, r: number) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lon + 180)
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta))
}

function Laptop() {
  const cursor = useRef<THREE.Mesh>(null)
  const bars = useMemo(
    () => [
      [0.0, 0.5, 0.9, C.blue],
      [0.15, 0.32, 1.3, C.gray],
      [0.15, 0.14, 0.7, C.teal],
      [0.3, -0.04, 1.1, C.gray],
      [0.15, -0.22, 1.45, C.coral],
      [0.0, -0.4, 0.6, C.blue],
    ] as const,
    [],
  )
  useFrame(({ clock }) => {
    if (!cursor.current) return
    const t = clock.elapsedTime
    cursor.current.position.y = 0.5 - (Math.floor(t * 1.2) % 6) * 0.18
    cursor.current.visible = Math.sin(t * 8) > -0.3
  })
  return (
    <group rotation={[0.18, -0.45, 0]}>
      <RoundedBox args={[2.6, 0.1, 1.75]} radius={0.05} position={[0, -0.05, 0.1]}>
        <meshStandardMaterial color={C.base} roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.005, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.9, 0.5]} />
        <meshStandardMaterial color={C.shell} roughness={0.8} />
      </mesh>
      <group position={[0, 0, -0.75]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[2.6, 1.7, 0.08]} radius={0.05} position={[0, 0.85, 0]}>
          <meshStandardMaterial color={C.shell} roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.85, 0.045]}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial color={C.screen} toneMapped={false} />
        </mesh>
        {bars.map(([x, y, w, c], i) => (
          <mesh key={i} position={[-0.95 + x + w / 2, 0.85 + y, 0.05]}>
            <planeGeometry args={[w, 0.07]} />
            <meshBasicMaterial color={c} toneMapped={false} />
          </mesh>
        ))}
        <mesh ref={cursor} position={[1.55 - 1.0, 0.5, 0.05]}>
          <planeGeometry args={[0.04, 0.11]} />
          <meshBasicMaterial color={C.blue} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function Database(props: { position: [number, number, number] }) {
  return (
    <group {...props}>
      {[0, 0.36, 0.72].map((y, i) => (
        <group key={y} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 0.28, 40]} />
            <meshStandardMaterial color={i === 2 ? C.blueLight : C.blue} roughness={0.35} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.145, 0]}>
            <torusGeometry args={[0.42, 0.012, 8, 48]} />
            <meshStandardMaterial color={C.sky} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Globe(props: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null)
  const dots = useMemo(() => COUNTRIES.map(([la, lo]) => latLon(la, lo, 0.62)), [])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.25
  })
  return (
    <group {...props}>
      <group ref={ref} rotation={[0.35, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.6, 40, 40]} />
          <meshStandardMaterial color="#ffffff" roughness={0.7} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.605, 18, 12]} />
          <meshBasicMaterial color={C.sky} wireframe transparent opacity={0.55} />
        </mesh>
        {dots.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color={i % 2 ? C.teal : C.blue} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Card(props: { position: [number, number, number]; color: string; rotation?: [number, number, number] }) {
  return (
    <group position={props.position} rotation={props.rotation}>
      <RoundedBox args={[1.05, 0.5, 0.05]} radius={0.06}>
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </RoundedBox>
      <mesh position={[-0.32, 0, 0.03]}>
        <circleGeometry args={[0.11, 32]} />
        <meshBasicMaterial color={props.color} toneMapped={false} />
      </mesh>
      <mesh position={[0.12, 0.06, 0.03]}>
        <planeGeometry args={[0.48, 0.06]} />
        <meshBasicMaterial color="#c9cfdb" />
      </mesh>
      <mesh position={[0.04, -0.07, 0.03]}>
        <planeGeometry args={[0.32, 0.06]} />
        <meshBasicMaterial color="#e2e6ee" />
      </mesh>
    </group>
  )
}

function Connection({ points, color = C.blueLight }: { points: [number, number, number][]; color?: string }) {
  const ref = useRef<{ material: { dashOffset: number } }>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.material.dashOffset -= dt * 0.6
  })
  return (
    <Line ref={ref as any} points={points} color={color} lineWidth={1.6} dashed dashSize={0.12} gapSize={0.1} />
  )
}

function Node({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.08, 24, 24]} />
      <meshStandardMaterial color="#ffffff" emissive={C.blue} emissiveIntensity={0.35} />
    </mesh>
  )
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ pointer }) => {
    if (!ref.current) return
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, pointer.x * 0.18, 0.05)
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.08, 0.05)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.3, 7.3], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <hemisphereLight args={['#ffffff', '#e8e2d6', 1.4]} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Rig>
        <group position={[0, -0.35, 0]}>
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
            <Laptop />
          </Float>
          <Float speed={1.5} floatIntensity={0.6}>
            <Database position={[-2.3, 0.2, -0.6]} />
          </Float>
          <Float speed={1} floatIntensity={0.5}>
            <Globe position={[1.8, 1.7, -0.8]} />
          </Float>
          <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.8}>
            <Card position={[1.95, 0.4, 0.6]} rotation={[0, -0.35, 0.04]} color={C.teal} />
          </Float>
          <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
            <Card position={[1.5, -0.4, 1.25]} rotation={[0, -0.25, -0.05]} color={C.coral} />
          </Float>
          <Node position={[-1.6, 1.5, -0.4]} />
          <Node position={[0.2, 2.15, -1]} />
          <Node position={[-1.2, -0.55, 1.1]} />
          <Connection points={[[-2.3, 1.15, -0.6], [-1.6, 1.5, -0.4], [-0.4, 1.3, -0.9]]} />
          <Connection points={[[0.4, 1.4, -1], [0.2, 2.15, -1], [1.25, 1.9, -0.8]]} />
          <Connection points={[[-2.1, 0.1, -0.4], [-1.2, -0.55, 1.1], [1.0, -0.4, 1.25]]} color={C.teal} />
          <ContactShadows position={[0, -0.75, 0]} opacity={0.22} scale={9} blur={2.6} far={3} resolution={512} frames={1} />
        </group>
      </Rig>
    </Canvas>
  )
}
