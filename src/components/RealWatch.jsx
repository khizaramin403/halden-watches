import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { CASES, DIALS, HANDS, STRAPS, byId, img, PH } from '../data/watches'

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

function Photo({ clip, mask, filter }) {
  const src = useContext(Src)
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      className="absolute inset-0 size-full select-none object-cover transition-[filter] duration-700"
      style={{ clipPath: clip, WebkitMaskImage: mask, maskImage: mask, filter }}
    />
  )
}

/** Painted-out original hands + a Halden wordmark over the dial's printed brand */
function DialRetouch({ lune }) {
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
      {!lune && (
        <text x={C[0]} y="2423" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="17" letterSpacing="5" fill="#3a3a3a">
          GENÈVE
        </text>
      )}
    </svg>
  )
}

/** Baton hands that show the visitor's real local time, sweeping seconds */
function LiveHands({ color = '#2a2a2b', edge = '#9a9a9a', gmt = false }) {
  const h = useRef(null)
  const m = useRef(null)
  const s = useRef(null)
  const g = useRef(null)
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
      // GMT hand: home time in Geneva, once around in 24 h
      const gh = (d.getUTCHours() + 1 + min / 60) % 24
      g.current?.setAttribute('transform', `rotate(${gh * 15} ${C[0]} ${C[1]})`)
      id = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(id)
  }, [])
  const [x, y] = C
  return (
    <svg viewBox="0 0 4000 5000" preserveAspectRatio="none" className="absolute inset-0 size-full drop-shadow-[0_6px_4px_rgba(0,0,0,.35)]" aria-hidden>
      <g ref={h}>
        <path d={`M${x - 9} ${y + 34} L${x - 7} ${y - 140} L${x} ${y - 156} L${x + 7} ${y - 140} L${x + 9} ${y + 34} Z`} fill={color} stroke={edge} strokeWidth="3" />
      </g>
      <g ref={m}>
        <path d={`M${x - 7} ${y + 40} L${x - 5} ${y - 232} L${x} ${y - 248} L${x + 5} ${y - 232} L${x + 7} ${y + 40} Z`} fill={color} stroke={edge} strokeWidth="3" />
      </g>
      {gmt && (
        <g ref={g}>
          <line x1={x} y1={y} x2={x} y2={y - 236} stroke="#c8372d" strokeWidth="5" />
          <path d={`M${x} ${y - 268} L${x - 16} ${y - 232} L${x + 16} ${y - 232} Z`} fill="#c8372d" />
        </g>
      )}
      <g ref={s}>
        <line x1={x} y1={y + 60} x2={x} y2={y - 262} stroke="#b88a3a" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx={x} cy={y} r="13" fill={color} stroke={edge} strokeWidth="3" />
      <circle cx={x} cy={y} r="4" fill="#b88a3a" />
    </svg>
  )
}

/* ── Configuration looks, applied to the real photo ── */
const CASE_FILTER = {
  steel: 'grayscale(1) brightness(1.5) contrast(1.08)',
  gold: 'grayscale(1) sepia(1) saturate(2.4) hue-rotate(-6deg) brightness(1.6)',
  black: 'grayscale(1) brightness(.5) contrast(1.25)',
}
const HAND_EDGE = { gold: '#7a6230', silver: '#6c6c6c', blued: '#1d2f5a' }
const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
}
function resolveLook(look) {
  if (!look) return null
  const dial = byId(DIALS, look.dial) || DIALS[1]
  const dark = lum(dial.color) < 0.4
  return {
    caseFilter: CASE_FILTER[look.case] || CASE_FILTER.steel,
    dialFilter: dark ? 'invert(.9) brightness(.92)' : 'brightness(1.12)',
    dialTint: dial.id === 'onyx' ? null : { background: dial.color, mixBlendMode: dark ? 'color' : 'multiply' },
    hands: { color: (byId(HANDS, look.hands) || HANDS[1]).color, edge: HAND_EDGE[look.hands] || '#6c6c6c' },
    strap: (byId(STRAPS, look.strap) || STRAPS[1]).id,
    strapColor: (byId(STRAPS, look.strap) || STRAPS[1]).color,
    line: look.line,
    scale: look.size ? look.size / 40 : 1,
  }
}

/** Colour laid over the real (black) leather: screen keeps the grain and highlights */
function StrapFinish({ L }) {
  if (!L || L.strap === 'black') return null
  return (
    <>
      <div className="absolute inset-0 mix-blend-screen transition-colors duration-700" style={{ background: L.strapColor }} />
      {/* rounded edges, and saddle stitching on leather */}
      <div className="absolute inset-0 mix-blend-multiply" style={{ background: 'linear-gradient(to right, transparent 46.4%, rgba(0,0,0,.55) 46.7%, rgba(0,0,0,.08) 48.2%, transparent 50%, rgba(0,0,0,.08) 53%, rgba(0,0,0,.55) 54.7%, transparent 55%)' }} />
      {L.strap === 'cognac' && (
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'repeating-linear-gradient(to bottom, #f1d9b5 0 .22%, transparent .22% .5%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 47.25%, #000 47.3% 47.5%, transparent 47.55% 54.05%, #000 54.1% 54.3%, transparent 54.35%)',
            maskImage: 'linear-gradient(to right, transparent 47.25%, #000 47.3% 47.5%, transparent 47.55% 54.05%, #000 54.1% 54.3%, transparent 54.35%)',
          }}
        />
      )}
      {L.strap === 'bracelet' && (
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background:
              'repeating-linear-gradient(to bottom, rgba(0,0,0,.55) 0 .12%, rgba(255,255,255,.5) .12% .24%, transparent .24% 1.3%), linear-gradient(to right, transparent 49.6%, rgba(0,0,0,.4) 49.8% 50%, transparent 50.2% 51.9%, rgba(0,0,0,.4) 52% 52.2%, transparent 52.4%)',
          }}
        />
      )}
    </>
  )
}

/** Diver (Tide) and GMT (Atlas) bezels, drawn around the real case */
function Bezel({ line }) {
  const [x, y] = C
  const r0 = 300
  const r1 = 372
  const ticks = Array.from({ length: line === 'atlas' ? 24 : 60 }, (_, i) => i)
  const n = ticks.length
  return (
    <svg viewBox="0 0 4000 5000" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <mask id={`bz-${line}`}>
          <circle cx={x} cy={y} r={r1} fill="#fff" />
          <circle cx={x} cy={y} r={r0} fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#bz-${line})`}>
        {line === 'atlas' ? (
          <>
            <path d={`M${x - r1} ${y} A${r1} ${r1} 0 0 1 ${x + r1} ${y} Z`} fill="#1c3566" />
            <path d={`M${x - r1} ${y} A${r1} ${r1} 0 0 0 ${x + r1} ${y} Z`} fill="#141416" />
          </>
        ) : (
          <circle cx={x} cy={y} r={r1} fill="#121214" />
        )}
        <circle cx={x} cy={y} r={r1 - 3} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="5" />
        {ticks.map((i) => {
          const a = (i / n) * Math.PI * 2
          const major = line === 'atlas' ? i % 2 === 0 : i % 5 === 0
          const len = major ? 34 : 16
          return (
            <line
              key={i}
              x1={x + Math.sin(a) * (r1 - 14)}
              y1={y - Math.cos(a) * (r1 - 14)}
              x2={x + Math.sin(a) * (r1 - 14 - len)}
              y2={y - Math.cos(a) * (r1 - 14 - len)}
              stroke="#e9e4d8"
              strokeWidth={major ? 7 : 4}
            />
          )
        })}
        {line !== 'atlas' && <path d={`M${x} ${y - r1 + 12} L${x - 22} ${y - r1 + 50} L${x + 22} ${y - r1 + 50} Z`} fill="#e9e4d8" />}
      </g>
    </svg>
  )
}

/** Lune: a moonphase window showing tonight's real moon */
function MoonPhase() {
  const [x, y] = C
  const age = ((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588
  const mx = x + (0.5 - age / 29.530588) * 260
  return (
    <svg viewBox="0 0 4000 5000" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <clipPath id="moon-win">
          <path d={`M${x - 95} ${y + 205} A95 95 0 0 1 ${x + 95} ${y + 205} Z`} />
        </clipPath>
        <radialGradient id="moon-g" cx="40%" cy="35%">
          <stop offset="0" stopColor="#fff3c9" />
          <stop offset="1" stopColor="#c9a24e" />
        </radialGradient>
      </defs>
      <g clipPath="url(#moon-win)">
        <rect x={x - 100} y={y + 100} width="200" height="110" fill="#13254a" />
        {[
          [-60, 150],
          [40, 135],
          [70, 175],
          [-25, 180],
          [10, 160],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={x + dx} cy={y + dy} r="4" fill="#f3e7c4" />
        ))}
        <circle cx={mx} cy={y + 160} r="40" fill="url(#moon-g)" />
      </g>
      <path d={`M${x - 95} ${y + 205} A95 95 0 0 1 ${x + 95} ${y + 205} Z`} fill="none" stroke="#b99a5a" strokeWidth="5" />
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
export function RealWatch({ explode = 0, diameter = 'min(46vmin, 520px)', tilt = true, look = null, className = '' }) {
  const L = resolveLook(look)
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
            width: `calc(${diameter} * ${L ? L.scale : 1} / ${(CASE[0] * 2) / 100})`,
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
            {/* the buckle stays steel: only the leather above it takes the strap colour */}
            <Photo clip="polygon(46.4% 10.6%, 55% 10.6%, 55% 40.6%, 46.4% 40.6%)" />
            {L && (
              <div className="absolute inset-0" style={{ clipPath: 'polygon(46.4% 18.4%, 55% 18.4%, 55% 40.6%, 46.4% 40.6%)' }}>
                <StrapFinish L={L} />
              </div>
            )}
          </motion.div>
          <motion.div style={{ y: strapDown, clipPath: 'polygon(46.7% 51.6%, 54.9% 51.6%, 54.9% 88.2%, 53.6% 89.4%, 50.8% 89.9%, 48% 89.4%, 46.7% 88.2%)' }} className="absolute inset-0">
            <Photo />
            <StrapFinish L={L} />
          </motion.div>
          <motion.div style={{ x: crownX, z: zCase }} className="absolute inset-0">
            <Photo clip="polygon(57.6% 45.3%, 59.7% 45.3%, 59.7% 47.2%, 57.6% 47.2%)" filter={L?.caseFilter} />
          </motion.div>
          <motion.div style={{ z: zCase }} className="absolute inset-0 [filter:drop-shadow(0_24px_30px_rgba(0,0,0,.55))]">
            <Photo clip={ellipse(CASE)} filter={L?.caseFilter} mask={`radial-gradient(ellipse ${DIAL[0] - 0.05}% ${DIAL[1] - 0.05}% at ${CX}% ${CY}%, transparent 99%, #000 100%)`} />
            {L && (L.line === 'tide' || L.line === 'atlas') && <Bezel line={L.line} />}
          </motion.div>
          <motion.div style={{ z: zDial }} className="absolute inset-0">
            <div className="absolute inset-0" style={{ clipPath: ellipse(DIAL) }}>
              <div className="absolute inset-0 transition-[filter] duration-700" style={{ filter: L?.dialFilter }}>
                <Photo />
                <DialRetouch lune={L?.line === 'lune'} />
                <div
                  className="absolute inset-0 opacity-[.22] mix-blend-soft-light"
                  style={{ background: `repeating-conic-gradient(from 0deg at ${CX}% ${CY}%, #fff 0deg 1.2deg, #000 1.2deg 2.4deg)` }}
                />
                <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse ${DIAL[0]}% ${DIAL[1]}% at ${CX}% ${CY}%, rgba(214,214,215,.35) 0 38%, transparent 70%)` }} />
              </div>
              {L?.dialTint && <div className="absolute inset-0 transition-colors duration-700" style={L.dialTint} />}
              {L?.line === 'lune' && <MoonPhase />}
            </div>
          </motion.div>
          <motion.div style={{ z: zHands }} className="pointer-events-none absolute inset-0">
            <LiveHands {...(L ? L.hands : {})} gmt={L?.line === 'atlas'} />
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
