import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { CASES, DIALS, HANDS, STRAPS, byId } from '../../data/watches'

const val = (v) => (typeof v === 'number' ? v : v?.get ? v.get() : 0)

/** Studio lighting: local lightformers only, so metal reflects without a network HDR */
export function Studio({ intensity = 1 }) {
  return (
    <>
      <ambientLight intensity={0.25 * intensity} />
      <directionalLight position={[3, 5, 6]} intensity={1.6 * intensity} color="#fff4e0" />
      <directionalLight position={[-5, -2, 3]} intensity={0.6 * intensity} color="#c8a96a" />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#0b0a08']} />
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} scale={[10, 2, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 3]} scale={[2, 8, 1]} rotation={[0, Math.PI / 2, 0]} color="#ffe6bf" />
        <Lightformer form="rect" intensity={1.5} position={[5, -1, 2]} scale={[2, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={1.1} position={[0, 0, 9]} scale={[14, 14, 1]} color="#fff4e6" />
        <Lightformer form="ring" intensity={2.5} position={[2, 2, 7]} scale={2} color="#fff" />
      </Environment>
    </>
  )
}

/* ── dial texture ── */
function useDialTexture(dial, line) {
  return useMemo(() => {
    const S = 1024
    const c = document.createElement('canvas')
    c.width = c.height = S
    const g = c.getContext('2d')
    const cx = S / 2
    g.fillStyle = dial.color
    g.fillRect(0, 0, S, S)
    // sunburst
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2
      g.strokeStyle = i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'
      g.lineWidth = 6
      g.beginPath()
      g.moveTo(cx, cx)
      g.lineTo(cx + Math.cos(a) * S, cx + Math.sin(a) * S)
      g.stroke()
    }
    const rg = g.createRadialGradient(cx, cx * 0.8, 20, cx, cx, cx)
    rg.addColorStop(0, 'rgba(255,255,255,0.12)')
    rg.addColorStop(1, 'rgba(0,0,0,0.25)')
    g.fillStyle = rg
    g.fillRect(0, 0, S, S)
    // minute track
    g.strokeStyle = dial.ink
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2
      const r1 = cx * 0.95
      const r2 = cx * (i % 5 ? 0.91 : 0.88)
      g.lineWidth = i % 5 ? 3 : 6
      g.globalAlpha = i % 5 ? 0.55 : 0.9
      g.beginPath()
      g.moveTo(cx + Math.sin(a) * r1, cx - Math.cos(a) * r1)
      g.lineTo(cx + Math.sin(a) * r2, cx - Math.cos(a) * r2)
      g.stroke()
    }
    g.globalAlpha = 1
    g.fillStyle = dial.ink
    g.textAlign = 'center'
    g.font = '600 54px "Cormorant Garamond", Georgia, serif'
    g.fillText('HALDEN', cx, cx - 150)
    g.font = '500 22px Manrope, sans-serif'
    g.globalAlpha = 0.7
    g.fillText(line === 'atlas' ? 'GMT · AUTOMATIC' : line === 'tide' ? 'DIVER 300M' : 'AUTOMATIC', cx, cx - 110)
    g.fillText('SWISS MADE', cx, cx + 410)
    g.globalAlpha = 1
    if (line === 'atlas') {
      g.font = '600 26px Manrope, sans-serif'
      for (let i = 0; i < 24; i += 2) {
        const a = (i / 24) * Math.PI * 2
        g.fillText(String(i || 24), cx + Math.sin(a) * cx * 0.8, cx - Math.cos(a) * cx * 0.8 + 9)
      }
    }
    if (line === 'lune') {
      // moonphase window at 6
      g.fillStyle = '#0d1630'
      g.beginPath()
      g.arc(cx, cx + 210, 110, Math.PI, 0)
      g.fill()
      g.fillStyle = '#e8d9a8'
      g.beginPath()
      g.arc(cx - 30, cx + 180, 44, 0, Math.PI * 2)
      g.fill()
      for (let i = 0; i < 14; i++) {
        g.fillRect(cx - 90 + ((i * 53) % 180), cx + 120 + ((i * 37) % 80), 4, 4)
      }
    } else {
      // date window at 3
      g.fillStyle = '#f4f1ea'
      g.fillRect(cx + 300, cx - 28, 76, 56)
      g.fillStyle = '#111'
      g.font = '600 36px Manrope, sans-serif'
      g.fillText(String(new Date().getDate()), cx + 338, cx + 13)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [dial, line])
}

function bezelTexture(insert) {
  const S = 1024
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')
  g.fillStyle = insert
  g.fillRect(0, 0, S, S)
  g.fillStyle = '#e8e2d2'
  g.textAlign = 'center'
  g.font = '600 70px Manrope, sans-serif'
  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * Math.PI * 2
    const x = S / 2 + Math.sin(a) * S * 0.44
    const y = S / 2 - Math.cos(a) * S * 0.44
    g.save()
    g.translate(x, y)
    g.rotate(a)
    if (i === 0) {
      g.beginPath()
      g.moveTo(0, -30)
      g.lineTo(-26, 16)
      g.lineTo(26, 16)
      g.fill()
    } else if (i % 10 === 0) g.fillText(String(i), 0, 24)
    else if (i % 5 === 0) g.fillRect(-6, -22, 12, 44)
    else if (i < 15) g.fillRect(-3, -14, 6, 28)
    g.restore()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

/* ── strap geometry: a box bent around the wrist ── */
function bentBox(w, len, th, R, seg = 48) {
  const geo = new THREE.BoxGeometry(w, len, th, 1, seg, 1)
  geo.translate(0, len / 2, 0)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i)
    const z = p.getZ(i)
    const a = y / R
    const r = R + z
    p.setY(i, r * Math.sin(a))
    p.setZ(i, r * Math.cos(a) - R)
  }
  geo.computeVertexNormals()
  return geo
}

function Strap({ strap, caseMat, flip = false }) {
  const R = 1.25
  const len = 2.7
  const geo = useMemo(() => bentBox(0.84, len, 0.09, R), [])
  const links = useMemo(() => {
    const out = []
    const n = 15
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) * (len / n)
      const a = s / R
      out.push({ pos: [0, R * Math.sin(a), R * Math.cos(a) - R], rot: [-a, 0, 0], w: i % 2 ? 0.5 : 0.84 })
    }
    return out
  }, [])
  return (
    <group position={[0, flip ? -1.18 : 1.18, -0.12]} rotation={[0, 0, flip ? Math.PI : 0]}>
      {strap.type === 'bracelet' ? (
        links.map((l, i) => (
          <group key={i} position={l.pos} rotation={l.rot}>
            <RoundedBox args={[l.w, len / 15 - 0.015, 0.11]} radius={0.03} smoothness={3} material={caseMat} />
            {i % 2 === 1 && (
              <>
                <RoundedBox args={[0.16, len / 15 - 0.015, 0.1]} radius={0.03} position={[-0.34, 0, 0]} material={caseMat} />
                <RoundedBox args={[0.16, len / 15 - 0.015, 0.1]} radius={0.03} position={[0.34, 0, 0]} material={caseMat} />
              </>
            )}
          </group>
        ))
      ) : (
        <mesh geometry={geo}>
          <meshStandardMaterial color={strap.color} roughness={strap.type === 'rubber' ? 0.55 : 0.75} metalness={0} />
        </mesh>
      )}
    </group>
  )
}

/* ── gear shape for the movement ── */
function gearGeometry(r, teeth, depth = 0.03) {
  const s = new THREE.Shape()
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2
    const rr = i % 2 ? r : r * 0.86
    const a2 = ((i + 1) / (teeth * 2)) * Math.PI * 2
    if (i === 0) s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr)
    else s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
    s.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr)
  }
  const hole = new THREE.Path()
  hole.absarc(0, 0, r * 0.25, 0, Math.PI * 2, true)
  s.holes.push(hole)
  for (let k = 0; k < 4; k++) {
    const h = new THREE.Path()
    const a = (k / 4) * Math.PI * 2 + 0.4
    h.absarc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.17, 0, Math.PI * 2, true)
    s.holes.push(h)
  }
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 6 })
}

function Movement() {
  const gears = useMemo(
    () => [
      { geo: gearGeometry(0.32, 24), pos: [-0.2, 0.2, 0], speed: 0.6, color: '#c8a96a' },
      { geo: gearGeometry(0.22, 18), pos: [0.3, 0.32, 0.03], speed: -0.9, color: '#d6d8db' },
      { geo: gearGeometry(0.26, 20), pos: [0.25, -0.28, 0], speed: 0.75, color: '#c8a96a' },
      { geo: gearGeometry(0.16, 14), pos: [-0.35, -0.3, 0.03], speed: -1.4, color: '#d6d8db' },
      { geo: gearGeometry(0.12, 12), pos: [-0.05, -0.05, 0.06], speed: 2.2, color: '#b84c3a' },
    ],
    [],
  )
  const refs = useRef([])
  const balance = useRef()
  useFrame((s) => {
    const t = s.clock.elapsedTime
    refs.current.forEach((m, i) => m && (m.rotation.z = t * gears[i].speed))
    if (balance.current) balance.current.rotation.z = Math.sin(t * 18) * 0.9
  })
  return (
    <group>
      <mesh position={[0, 0, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.04, 64]} />
        <meshStandardMaterial color="#9aa0a6" metalness={1} roughness={0.35} />
      </mesh>
      {gears.map((g, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m)} geometry={g.geo} position={g.pos}>
          <meshStandardMaterial color={g.color} metalness={1} roughness={0.28} />
        </mesh>
      ))}
      <group ref={balance} position={[0.45, -0.05, 0.08]}>
        <mesh>
          <torusGeometry args={[0.15, 0.015, 8, 40]} />
          <meshStandardMaterial color="#c8a96a" metalness={1} roughness={0.2} />
        </mesh>
        <mesh rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.3, 0.015, 0.01]} />
          <meshStandardMaterial color="#c8a96a" metalness={1} roughness={0.2} />
        </mesh>
      </group>
      {[
        [0.55, 0.45],
        [-0.55, 0.4],
        [0.05, -0.6],
        [0.6, -0.4],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.03, 16]} />
          <meshStandardMaterial color="#b0153a" roughness={0.1} metalness={0.2} emissive="#3a0010" />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Procedural watch. Face points +Z.
 * config: { case, dial, strap, hands, line, bezel }
 * explode: number | MotionValue (0..1) pulls the layers apart
 */
export function Watch({ config, explode = 0, strap: showStrap = true, frozen = false }) {
  const kase = byId(CASES, config.case)
  const dial = byId(DIALS, config.dial)
  const strap = byId(STRAPS, config.strap)
  const hands = byId(HANDS, config.hands)
  const dialTex = useDialTexture(dial, config.line)
  const bezelTex = useMemo(() => bezelTexture(config.case === 'gold' ? '#14233f' : '#111214'), [config.case])

  const caseMat = useMemo(() => new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.2 }), [])
  const handMat = useMemo(() => new THREE.MeshStandardMaterial({ metalness: 0.75, roughness: 0.3 }), [])
  useEffect(() => {
    caseMat.color.set(kase.color)
    caseMat.roughness = config.case === 'black' ? 0.45 : 0.2
    handMat.color.set(hands.color)
  }, [kase, hands, caseMat, handMat, config.case])

  const caseGeo = useMemo(() => {
    const pts = [
      [0, -0.3],
      [0.78, -0.3],
      [0.9, -0.24],
      [1.0, -0.14],
      [1.04, 0],
      [1.02, 0.12],
      [0.97, 0.19],
      [0.88, 0.21],
      [0.86, 0.12],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const g = new THREE.LatheGeometry(pts, 96)
    g.rotateX(Math.PI / 2)
    return g
  }, [])

  const h = useRef()
  const m = useRef()
  const s = useRef()
  const layers = { crystal: useRef(), bezel: useRef(), handsG: useRef(), dialG: useRef(), back: useRef(), strapG: useRef() }

  useFrame((_, dt) => {
    if (!frozen) {
      const d = new Date()
      const sec = d.getSeconds() + d.getMilliseconds() / 1000
      const min = d.getMinutes() + sec / 60
      const hr = (d.getHours() % 12) + min / 60
      h.current.rotation.z = -(hr / 12) * Math.PI * 2
      m.current.rotation.z = -(min / 60) * Math.PI * 2
      s.current.rotation.z = -(sec / 60) * Math.PI * 2
    }
    const e = val(explode)
    const L = layers
    const k = 1 - Math.pow(0.001, dt)
    const lerp = (ref, z) => ref.current && (ref.current.position.z += (z - ref.current.position.z) * k)
    lerp(L.crystal, 0.22 + e * 1.6)
    lerp(L.bezel, e * 1.2)
    lerp(L.handsG, 0.15 + e * 0.95)
    lerp(L.dialG, 0.11 + e * 0.6)
    lerp(L.back, -e * 0.7)
    if (L.strapG.current) L.strapG.current.visible = e < 0.15
  })

  return (
    <group>
      {/* case */}
      <mesh geometry={caseGeo} material={caseMat} />
      {/* caseback */}
      <group ref={layers.back}>
        <mesh position={[0, 0, -0.31]} rotation={[Math.PI / 2, 0, 0]} material={caseMat}>
          <cylinderGeometry args={[0.72, 0.78, 0.04, 64]} />
        </mesh>
      </group>
      {/* lugs */}
      {[
        [-0.5, 1],
        [0.5, 1],
        [-0.5, -1],
        [0.5, -1],
      ].map(([x, y], i) => (
        <RoundedBox key={i} args={[0.14, 0.46, 0.22]} radius={0.05} position={[x, y * 1.02, -0.06]} rotation={[y * 0.18, 0, 0]} material={caseMat} />
      ))}
      {/* crown */}
      <group position={[1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh material={caseMat}>
          <cylinderGeometry args={[0.1, 0.1, 0.16, 24]} />
        </mesh>
        <mesh position={[0, -0.09, 0]} material={caseMat}>
          <cylinderGeometry args={[0.05, 0.05, 0.06, 16]} />
        </mesh>
      </group>
      {/* bezel */}
      <group ref={layers.bezel}>
        {config.bezel ? (
          <mesh position={[0, 0, 0.215]}>
            <ringGeometry args={[0.8, 0.97, 96]} />
            <meshStandardMaterial map={bezelTex} metalness={0.3} roughness={0.35} />
          </mesh>
        ) : (
          <mesh position={[0, 0, 0.2]} material={caseMat}>
            <torusGeometry args={[0.9, 0.035, 16, 96]} />
          </mesh>
        )}
      </group>
      {/* movement (visible when exploded) */}
      <group position={[0, 0, -0.08]}>
        <Movement />
      </group>
      {/* dial + applied indices */}
      <group ref={layers.dialG} position={[0, 0, 0.11]}>
        <mesh>
          <circleGeometry args={[0.86, 96]} />
          <meshStandardMaterial map={dialTex} roughness={0.45} metalness={0.25} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2
          const skip = (config.line !== 'lune' && i === 3) || (config.line === 'lune' && i === 6)
          if (skip) return null
          const big = i % 3 === 0
          return (
            <mesh key={i} position={[Math.sin(a) * 0.66, Math.cos(a) * 0.66, 0.015]} rotation={[0, 0, -a]} material={handMat}>
              <boxGeometry args={[big ? 0.05 : 0.032, big ? 0.15 : 0.1, 0.025]} />
            </mesh>
          )
        })}
      </group>
      {/* hands */}
      <group ref={layers.handsG} position={[0, 0, 0.15]}>
        <group ref={h}>
          <mesh position={[0, 0.2, 0]} material={handMat}>
            <boxGeometry args={[0.055, 0.46, 0.012]} />
          </mesh>
        </group>
        <group ref={m}>
          <mesh position={[0, 0.3, 0.015]} material={handMat}>
            <boxGeometry args={[0.038, 0.68, 0.012]} />
          </mesh>
        </group>
        <group ref={s}>
          <mesh position={[0, 0.28, 0.03]}>
            <boxGeometry args={[0.012, 0.86, 0.008]} />
            <meshStandardMaterial color={config.line === 'tide' ? '#e0563b' : '#c8a96a'} metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} material={handMat}>
          <cylinderGeometry args={[0.035, 0.035, 0.02, 24]} />
        </mesh>
      </group>
      {/* crystal */}
      <group ref={layers.crystal}>
        <mesh position={[0, 0, 0]}>
          <circleGeometry args={[0.88, 96]} />
          <meshBasicMaterial transparent opacity={0.04} color="#ffffff" depthWrite={false} />
        </mesh>
      </group>
      {/* strap */}
      {showStrap && (
        <group ref={layers.strapG}>
          <Strap strap={strap} caseMat={caseMat} />
          <Strap strap={strap} caseMat={caseMat} flip />
        </group>
      )}
    </group>
  )
}
