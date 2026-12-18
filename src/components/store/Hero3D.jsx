import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Lightformer, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { drawJarLabel } from '../../lib/art'

const VARIANTS = [
  { key: 'mango', title: 'Mango Pickle', sub: 'Aam ka Achaar', emoji: '🥭', accent: '#0f3d2e', fill: '#a8561a', tint: '#d98b2b' },
  { key: 'lemon', title: 'Lemon Pickle', sub: 'Nimbu Achaar', emoji: '🍋', accent: '#3e5a49', fill: '#c4a02a', tint: '#e6c64a' },
  { key: 'garlic', title: 'Garlic Pickle', sub: 'Lehsun Achaar', emoji: '🧄', accent: '#6b1d0e', fill: '#7a3b1e', tint: '#b8642f' },
]

function makeLabel(v, back = false) {
  const c = document.createElement('canvas'); c.width = 1100; c.height = 500
  drawJarLabel(c, back ? { title: 'Hand-made', sub: 'Since 1962', accent: v.accent, emoji: '🌶️' } : v)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

function Jar({ variant }) {
  const group = useRef()
  const [fontsReady, setFontsReady] = useState(false)
  useEffect(() => { (document.fonts?.ready ?? Promise.resolve()).then(() => setFontsReady(true)) }, [])
  const front = useMemo(() => makeLabel(variant), [variant, fontsReady])
  const back = useMemo(() => makeLabel(variant, true), [variant, fontsReady])
  useEffect(() => () => { front.dispose(); back.dispose() }, [front, back])

  const outer = useMemo(() => [[0.001, 0], [0.86, 0], [0.98, 0.1], [1, 0.25], [1, 1.55], [0.94, 1.72], [0.74, 1.86], [0.68, 1.95], [0.68, 2.08]].map(([x, y]) => new THREE.Vector2(x, y)), [])
  const inner = useMemo(() => [[0.001, 0.06], [0.82, 0.06], [0.93, 0.16], [0.94, 0.28], [0.94, 1.42], [0.9, 1.56], [0.7, 1.7], [0.001, 1.72]].map(([x, y]) => new THREE.Vector2(x, y)), [])

  useFrame((state, dt) => {
    if (!group.current) return
    const { x, y } = state.pointer
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.18, 4, dt)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -x * 0.08, 4, dt)
  })

  const arc = 2.3
  return (
    <group ref={group} position={[0, -1.15, 0]}>
      {/* pickle / spice mass inside the glass */}
      <mesh><latheGeometry args={[inner, 64]} /><meshStandardMaterial color={variant.fill} roughness={0.75} metalness={0} emissive={variant.tint} emissiveIntensity={0.12} /></mesh>
      {/* antique glass jar */}
      <mesh>
        <latheGeometry args={[outer, 96]} />
        <meshPhysicalMaterial color="#fff4dc" transmission={0.96} thickness={0.7} ior={1.46} roughness={0.04} attenuationColor={variant.tint} attenuationDistance={3.5}
          clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.6} side={THREE.FrontSide} transparent />
      </mesh>
      {/* paper labels */}
      <mesh position={[0, 0.88, 0]}><cylinderGeometry args={[1.014, 1.014, 1.1, 64, 1, true, -arc / 2, arc]} /><meshStandardMaterial map={front} roughness={0.85} /></mesh>
      <mesh position={[0, 0.88, 0]} rotation={[0, Math.PI, 0]}><cylinderGeometry args={[1.014, 1.014, 1.1, 64, 1, true, -arc / 2, arc]} /><meshStandardMaterial map={back} roughness={0.85} /></mesh>
      {/* brass collar + embossed lid */}
      <mesh position={[0, 2.0, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.7, 0.06, 16, 96]} /><meshStandardMaterial color="#8f7035" metalness={1} roughness={0.25} /></mesh>
      <mesh position={[0, 2.3, 0]}><cylinderGeometry args={[0.78, 0.8, 0.46, 72]} /><meshStandardMaterial color="#cbb27a" metalness={1} roughness={0.3} /></mesh>
      {[0.1, 0.23, 0.36].map((o) => (
        <mesh key={o} position={[0, 2.08 + o, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.795, 0.014, 8, 96]} /><meshStandardMaterial color="#5e4219" metalness={1} roughness={0.4} /></mesh>
      ))}
      <mesh position={[0, 2.55, 0]}><cylinderGeometry args={[0.7, 0.78, 0.07, 72]} /><meshStandardMaterial color="#d6ab3a" metalness={1} roughness={0.2} /></mesh>
      <mesh position={[0, 2.66, 0]}><sphereGeometry args={[0.12, 24, 16]} /><meshStandardMaterial color="#cbb27a" metalness={1} roughness={0.22} /></mesh>
    </group>
  )
}

function Star({ s = 1 }) {
  const shape = useMemo(() => {
    const sh = new THREE.Shape(); const n = 8
    for (let i = 0; i < n * 2; i++) { const r = i % 2 ? 0.1 : 0.24; const a = (i / (n * 2)) * Math.PI * 2; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r) }
    sh.closePath(); return sh
  }, [])
  return (
    <mesh scale={s}>
      <extrudeGeometry args={[shape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }]} />
      <meshStandardMaterial color="#6b3a1c" roughness={0.6} />
    </mesh>
  )
}

function Spices() {
  const items = useMemo(() => [
    { t: 'chilli', p: [-2.2, 1.2, 0.6], r: [0.4, 0.2, 1.1], s: 1, sp: 1.4 },
    { t: 'chilli', p: [2.1, 0.2, 0.9], r: [0.2, 0.9, -0.6], s: 0.85, sp: 1.1 },
    { t: 'star', p: [-1.9, -0.6, 1.1], r: [0.3, 0.4, 0.2], s: 1, sp: 1.8 },
    { t: 'star', p: [2.0, 1.6, -0.2], r: [0.8, 0.2, 0.6], s: 0.8, sp: 1.3 },
    { t: 'cinn', p: [1.6, -1.1, 1.3], r: [0.4, 0.2, 1.2], s: 1, sp: 1.5 },
    { t: 'cinn', p: [-1.5, 1.9, -0.4], r: [1.1, 0.3, 0.4], s: 0.8, sp: 1.2 },
    { t: 'cardamom', p: [-2.4, 0.2, -0.3], r: [0, 0, 0.4], s: 1, sp: 1.6 },
    { t: 'cardamom', p: [1.2, 2.0, 0.8], r: [0, 0, 0.9], s: 0.9, sp: 1.9 },
    ...Array.from({ length: 9 }, (_, i) => ({ t: 'pepper', p: [Math.sin(i * 2.1) * 2.6, ((i * 37) % 30) / 10 - 1.2, Math.cos(i * 1.7) * 1.2 + 0.4], r: [0, 0, 0], s: 1, sp: 1 + (i % 4) * 0.35 })),
  ], [])
  return items.map((it, i) => (
    <Float key={i} speed={it.sp} rotationIntensity={1.2} floatIntensity={1.4} floatingRange={[-0.15, 0.15]}>
      <group position={it.p} rotation={it.r} scale={it.s}>
        {it.t === 'chilli' && (<group><mesh><capsuleGeometry args={[0.07, 0.55, 8, 16]} /><meshStandardMaterial color="#b91c1c" roughness={0.35} metalness={0.1} /></mesh><mesh position={[0, 0.36, 0]}><cylinderGeometry args={[0.035, 0.05, 0.12, 8]} /><meshStandardMaterial color="#365314" /></mesh></group>)}
        {it.t === 'star' && <Star />}
        {it.t === 'cinn' && <mesh><cylinderGeometry args={[0.06, 0.06, 0.8, 16]} /><meshStandardMaterial color="#9a5b2e" roughness={0.8} /></mesh>}
        {it.t === 'cardamom' && <mesh scale={[1, 1.5, 1]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#84a057" roughness={0.6} /></mesh>}
        {it.t === 'pepper' && <mesh><sphereGeometry args={[0.055, 12, 12]} /><meshStandardMaterial color="#16201b" roughness={0.5} /></mesh>}
      </group>
    </Float>
  ))
}

function Scene({ variant, autoRotate }) {
  return (
    <>
      <ambientLight intensity={0.45} color="#FFF3D6" />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#FFF3D6" />
      <pointLight position={[-4, 2, -3]} intensity={35} color="#ffb15c" />
      <pointLight position={[3, -1, 3]} intensity={12} color="#ffd9a0" />
      <Suspense fallback={null}>
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3.5} color="#FFF3D6" position={[0, 4, 4]} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#ffd9a0" position={[-5, 1, 2]} scale={[2, 6, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#fff" position={[5, 0, -2]} scale={[2, 6, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffc27a" position={[0, -1, -5]} scale={6} />
        </Environment>
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
          <Jar variant={variant} />
        </Float>
        <Spices />
      </Suspense>
      <ContactShadows position={[0, -1.7, 0]} opacity={0.45} scale={8} blur={2.6} far={3.5} color="#16201b" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={autoRotate} autoRotateSpeed={1.4}
        minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} enableDamping />
    </>
  )
}

export default function Hero3D() {
  const [vi, setVi] = useState(0)
  const [interacting, setInteracting] = useState(false)
  const variant = VARIANTS[vi]
  return (
    <div className="relative h-full w-full select-none">
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0.5, 9.2], fov: 38 }} gl={{ antialias: true, powerPreference: 'high-performance' }}
        onPointerDown={() => setInteracting(true)} onPointerUp={() => setInteracting(false)} style={{ touchAction: 'pan-y' }}>
        <Scene variant={variant} autoRotate={!interacting} />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center gap-3">
        <div className="pointer-events-auto flex gap-1 rounded-full border border-gold-soft bg-cream/90 p-1 backdrop-blur shadow-sm">
          {VARIANTS.map((v, i) => (
            <button key={v.key} onClick={() => setVi(i)} aria-label={v.title} aria-pressed={i === vi}
              className={`px-3.5 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.14em] transition ${i === vi ? 'bg-maroon text-cream' : 'text-charcoal hover:bg-sand'}`}>
              {v.emoji} {v.title.split(' ')[0]}
            </button>
          ))}
        </div>
        <p className="font-hand text-xl text-maroon">drag to turn the jar — 360° ↻</p>
      </div>
    </div>
  )
}
