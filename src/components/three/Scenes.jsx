import { Suspense, useRef } from 'react'
import Boundary from './Boundary'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls, Sparkles } from '@react-three/drei'
import { useInView, useIsMobile } from '../../hooks/useMisc'
import { Studio, Watch } from './Watch'

/** Respect the OS reduced-motion setting: render on demand instead of every frame */
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LazyCanvas({ children, fallback = null, className = '', camera, ...rest }) {
  const [ref, inView] = useInView({ rootMargin: '300px' })
  const mounted = useRef(false)
  if (inView) mounted.current = true
  return (
    <div ref={ref} className={className}>
      {mounted.current && (
        <Boundary fallback={fallback}>
          <Canvas frameloop={!inView ? 'never' : REDUCED ? 'demand' : 'always'} dpr={[1, 1.75]} camera={camera} gl={{ antialias: true, alpha: true }} {...rest}>
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </Boundary>
      )}
    </div>
  )
}

const val = (v) => (typeof v === 'number' ? v : v?.get ? v.get() : 0)

/* Hero: the watch turns with scroll and leans toward the cursor */
function HeroRig({ config, progress }) {
  const g = useRef()
  const mobile = useIsMobile()
  useFrame((s, dt) => {
    const p = val(progress)
    const k = 1 - Math.pow(0.002, dt)
    const ty = -0.35 + p * 2.2 + s.pointer.x * 0.25
    const tx = 0.15 - p * 0.35 - s.pointer.y * 0.18
    g.current.rotation.y += (ty - g.current.rotation.y) * k
    g.current.rotation.x += (tx - g.current.rotation.x) * k
    g.current.position.y += ((mobile ? -0.85 : 0) + p * 0.6 - g.current.position.y) * k
    g.current.position.x += ((mobile ? 0 : 1.7) - p * (mobile ? 0 : 2.9) - g.current.position.x) * k
  })
  return (
    <group ref={g} scale={mobile ? 0.6 : 0.78}>
      <Watch config={config} />
    </group>
  )
}

export function HeroScene({ config, progress }) {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, 6.2], fov: 36 }}>
      <Studio />
      <HeroRig config={config} progress={progress} />
      <Sparkles count={60} scale={[10, 6, 4]} size={1.6} speed={0.25} color="#c8a96a" opacity={0.5} />
    </LazyCanvas>
  )
}

/* Product / configurator viewer */
export function ViewerScene({ config, className = 'h-full w-full' }) {
  return (
    <LazyCanvas className={className} camera={{ position: [0, 0.4, 5.8], fov: 38 }}>
      <Studio />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <group rotation={[0.1, -0.35, 0]}>
          <Watch config={config} />
        </group>
      </Float>
      <ContactShadows position={[0, -2.1, 0]} opacity={0.45} scale={8} blur={2.6} far={3} />
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.6} maxPolarAngle={2.3} />
    </LazyCanvas>
  )
}

/* Exploded movement, driven by scroll */
function ExplodeRig({ config, progress }) {
  const g = useRef()
  useFrame((s, dt) => {
    const p = val(progress)
    const k = 1 - Math.pow(0.002, dt)
    const ty = -0.9 + p * 0.5 + s.pointer.x * 0.15
    g.current.rotation.y += (ty - g.current.rotation.y) * k
    g.current.rotation.x += (-0.35 - s.pointer.y * 0.1 - g.current.rotation.x) * k
  })
  const mobile = useIsMobile()
  return (
    <group ref={g} position={[mobile ? 0 : 1.1, mobile ? -0.3 : -0.1, 0]}>
      <Watch config={config} explode={progress} strap={false} />
    </group>
  )
}

export function ExplodeScene({ config, progress }) {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, mobile ? 9 : 7.2], fov: 38 }}>
      <Studio />
      <ExplodeRig config={config} progress={progress} />
    </LazyCanvas>
  )
}
