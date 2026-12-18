import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { img, PH } from '../data/watches'

/*
  One real top-down photo of a complete watch (4:5), taken apart into its parts.
  All geometry is in the photo's own pixel space (4000 × 5000) or in % of it.
*/
export const WATCH_PHOTO = '1616928231359-fc8b7e244c3b'
const LOW = img(WATCH_PHOTO, 600)
const HI = typeof window !== 'undefined' && window.innerWidth < 768 ? img(WATCH_PHOTO, 1600) : img(WATCH_PHOTO, 2400)
const Src = createContext(LOW)

/** Shows a 600px version at once, swaps in the sharp one when it has downloaded (shared by every layer) */
function useProgressiveSrc() {
  const [src, setSrc] = useState(LOW)
  useEffect(() => {
    const im = new Image()
    im.src = HI
    im.decode()
      .then(() => setSrc(HI))
      .catch(() => {})
  }, [])
  return src
}
const C = [2017, 2310] // dial centre (px)
const CX = 50.43 // % of width
const CY = 46.2 // % of height
const DIAL = [7.43, 5.94] // dial radius, % of width / height
const CASE = [7.95, 6.36]
const ellipse = ([rx, ry]) => `ellipse(${rx}% ${ry}% at ${CX}% ${CY}%)`

function Photo({ clip, mask }) {
  const src = useContext(Src)
  return <img src={src} alt="" draggable={false} className="absolute inset-0 size-full select-none object-cover" style={{ clipPath: clip, WebkitMaskImage: mask, maskImage: mask }} />
}

/** Painted-out original hands + a Halden wordmark over the dial's printed brand */
function DialRetouch() {
  return (
    <svg viewBox="0 0 4000 5000" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <linearGradient id="dialTone" x1="0" y1="2180" x2="0" y2="2540" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#d7d7d8" />
          <stop offset="1" stopColor="#c1c0c1" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      <g stroke="url(#dialTone)" strokeLinecap="round" filter="url(#soft)">
        <line x1="2062" y1="2347" x2="1922" y2="2216" strokeWidth="34" />
        <line x1="2036" y1="2284" x2="1918" y2="2496" strokeWidth="30" />
        <line x1="2052" y1="2228" x2="1980" y2="2512" strokeWidth="14" />
        <circle cx={C[0]} cy={C[1]} r="26" fill="url(#dialTone)" stroke="none" />
        <rect x="1884" y="2164" width="266" height="62" rx="16" fill="#d7d7d8" stroke="none" />
        <rect x="1966" y="2394" width="102" height="40" rx="10" fill="#cbc9ca" stroke="none" />
      </g>
      <text x={C[0]} y="2209" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="44" letterSpacing="12" fill="#1d1d1d">
        HALDEN
      </text>
      <text x={C[0]} y="2423" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="17" letterSpacing="5" fill="#3a3a3a">
        GENÈVE
      </text>
    </svg>
  )
}

/** Baton hands that show the visitor's real local time, sweeping seconds */
function LiveHands() {
  const h = useRef(null)
  const m = useRef(null)
  const s = useRef(null)
  useEffect(() => {
    let id
    const tick = () => {
      const d = new Date()
      const sec = d.getSeconds() + d.getMilliseconds() / 1000
      const min = d.getMinutes() + sec / 60
      const hr = (d.getHours() % 12) + min / 60
      h.current?.setAttribute('transform', `rotate(${hr * 30} ${C[0]} ${C[1]})`)
      m.current?.setAttribute('transform', `rotate(${min * 6} ${C[0]} ${C[1]})`)
      s.current?.setAttribute('transform', `rotate(${sec * 6} ${C[0]} ${C[1]})`)
      id = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(id)
  }, [])
  const [x, y] = C
  return (
    <svg viewBox="0 0 4000 5000" preserveAspectRatio="none" className="absolute inset-0 size-full drop-shadow-[0_6px_4px_rgba(0,0,0,.35)]" aria-hidden>
      <g ref={h}>
        <path d={`M${x - 9} ${y + 34} L${x - 7} ${y - 140} L${x} ${y - 156} L${x + 7} ${y - 140} L${x + 9} ${y + 34} Z`} fill="#2a2a2b" stroke="#9a9a9a" strokeWidth="3" />
      </g>
      <g ref={m}>
        <path d={`M${x - 7} ${y + 40} L${x - 5} ${y - 232} L${x} ${y - 248} L${x + 5} ${y - 232} L${x + 7} ${y + 40} Z`} fill="#2a2a2b" stroke="#9a9a9a" strokeWidth="3" />
      </g>
      <g ref={s}>
        <line x1={x} y1={y + 60} x2={x} y2={y - 262} stroke="#b88a3a" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx={x} cy={y} r="13" fill="#2a2a2b" stroke="#9a9a9a" strokeWidth="3" />
      <circle cx={x} cy={y} r="4" fill="#b88a3a" />
    </svg>
  )
}

export const WATCH_PARTS = [
  ['Sapphire crystal', 'Domed, anti-reflective both sides.'],
  ['Hand-set hands', 'Showing your time, right now.'],
  ['Grand-feu dial', 'Fired five times at 820 °C.'],
  ['H-01 calibre', '212 parts, 80 hours of reserve.'],
  ['316L steel case', '38 mm, 6.4 mm thin.'],
  ['Italian calf strap', 'Hand-stitched, quick release.'],
]

/**
 * The watch, built from the photo. `explode` (0→1, number or MotionValue) pulls it apart in 3D.
 * `diameter` is the case's on-screen size (any CSS length).
 */
export function RealWatch({ explode = 0, diameter = 'min(46vmin, 520px)', tilt = true, className = '' }) {
  const fixed = useMotionValue(typeof explode === 'number' ? explode : 0)
  useEffect(() => {
    if (typeof explode === 'number') fixed.set(explode)
  }, [explode, fixed])
  const src = typeof explode === 'number' ? fixed : explode
  const wrap = useRef(null)
  const photoSrc = useProgressiveSrc()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const prx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 110, damping: 16 })
  const pry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 110, damping: 16 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['20%', '80%'])
  const glareY = useTransform(my, [-0.5, 0.5], ['15%', '85%'])
  const glare = useTransform([glareX, glareY], ([a, b]) => `radial-gradient(circle at ${a} ${b}, rgba(255,255,255,.55), rgba(255,255,255,.08) 35%, transparent 60%)`)

  const f = (fn) => useTransform(src, fn) // called unconditionally, same order every render
  const rotateX = useTransform([f((v) => v * 54), prx], ([a, b]) => a + (tilt ? b : 0))
  const rotateY = useTransform(pry, (b) => (tilt ? b : 0))
  const rotateZ = f((v) => v * -24)
  const strapUp = f((v) => `${-9 * v}%`)
  const strapDown = f((v) => `${9 * v}%`)
  const zCase = f((v) => v * 30)
  const zMove = f((v) => v * -90)
  const zDial = f((v) => v * 120)
  const zHands = f((v) => v * 210)
  const zGlass = f((v) => v * 300)
  const crownX = f((v) => `${3.5 * v}%`)
  const glassOpacity = f((v) => 0.35 + v * 0.65)
  const moveOpacity = f((v) => Math.min(1, v * 2.2))

  const move = (ev) => {
    if (!tilt) return
    const r = wrap.current.getBoundingClientRect()
    mx.set((ev.clientX - r.left) / r.width - 0.5)
    my.set((ev.clientY - r.top) / r.height - 0.5)
  }
  const disc = (r) => ({ left: `${CX}%`, top: `${CY}%`, width: `${r * 2}%`, aspectRatio: 1, translateX: '-50%', translateY: '-50%' })

  return (
    <Src.Provider value={photoSrc}>
      <div ref={wrap} onPointerMove={move} onPointerLeave={() => (mx.set(0), my.set(0))} className={className} style={{ perspective: 1600 }}>
        <motion.div
          style={{
            rotateX,
            rotateY,
            rotateZ,
            transformStyle: 'preserve-3d',
            transformOrigin: `${CX}% ${CY}%`,
            width: `calc(${diameter} / ${(CASE[0] * 2) / 100})`,
            left: '50%',
            top: '50%',
            x: `-${CX}%`,
            y: `-${CY}%`,
          }}
          className="absolute aspect-[4/5]"
        >
          {/* movement: a real calibre photo sitting under the dial */}
          <motion.div style={{ ...disc(DIAL[0]), z: zMove, opacity: moveOpacity }} className="absolute overflow-hidden rounded-full shadow-[0_30px_60px_rgba(0,0,0,.6)]">
            <img src={img(PH.movement, 900)} alt="" className="size-full object-cover" draggable={false} />
          </motion.div>
          <motion.div style={{ y: strapUp }} className="absolute inset-0">
            <Photo clip="polygon(46.4% 10.6%, 55% 10.6%, 55% 40.6%, 46.4% 40.6%)" />
          </motion.div>
          <motion.div style={{ y: strapDown }} className="absolute inset-0">
            <Photo clip="polygon(46.7% 51.6%, 54.9% 51.6%, 54.9% 88.2%, 53.6% 89.4%, 50.8% 89.9%, 48% 89.4%, 46.7% 88.2%)" />
          </motion.div>
          <motion.div style={{ x: crownX, z: zCase }} className="absolute inset-0">
            <Photo clip="polygon(57.6% 45.3%, 59.7% 45.3%, 59.7% 47.2%, 57.6% 47.2%)" />
          </motion.div>
          <motion.div style={{ z: zCase }} className="absolute inset-0 [filter:drop-shadow(0_24px_30px_rgba(0,0,0,.55))]">
            <Photo clip={ellipse(CASE)} mask={`radial-gradient(ellipse ${DIAL[0] - 0.05}% ${DIAL[1] - 0.05}% at ${CX}% ${CY}%, transparent 99%, #000 100%)`} />
          </motion.div>
          <motion.div style={{ z: zDial }} className="absolute inset-0">
            <div className="absolute inset-0" style={{ clipPath: ellipse(DIAL) }}>
              <Photo />
              <DialRetouch />
            <div className="absolute inset-0 opacity-[.22] mix-blend-soft-light" style={{ background: `repeating-conic-gradient(from 0deg at ${CX}% ${CY}%, #fff 0deg 1.2deg, #000 1.2deg 2.4deg)` }} />
            <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse ${DIAL[0]}% ${DIAL[1]}% at ${CX}% ${CY}%, rgba(214,214,215,.35) 0 38%, transparent 70%)` }} />
            </div>
          </motion.div>
          <motion.div style={{ z: zHands }} className="pointer-events-none absolute inset-0">
            <LiveHands />
          </motion.div>
          {/* crystal */}
          <motion.div
            style={{ ...disc(DIAL[0] + 0.2), z: zGlass, opacity: glassOpacity, background: glare }}
            className="pointer-events-none absolute rounded-full border border-white/25 shadow-[inset_0_0_30px_rgba(255,255,255,.15)]"
          />
        </motion.div>
      </div>
    </Src.Provider>
  )
}
