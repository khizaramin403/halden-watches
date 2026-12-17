import { CASES, DIALS, HANDS, STRAPS, byId } from '../data/watches'

/** Flat illustration of a configuration, for cards and the cart */
export default function WatchArt({ w, className = '' }) {
  const c = byId(CASES, w.case)
  const d = byId(DIALS, w.dial)
  const s = byId(STRAPS, w.strap)
  const h = byId(HANDS, w.hands)
  const id = `${w.id || 'cfg'}-${w.case}-${w.dial}-${w.strap}`.replace(/[^a-z0-9-]/gi, '')
  return (
    <svg viewBox="0 0 200 320" className={className} aria-hidden>
      <defs>
        <radialGradient id={`dial-${id}`} cx="45%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </radialGradient>
        <linearGradient id={`case-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id={`strap-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
      </defs>
      {[0, 1].map((k) => (
        <g key={k} transform={k ? 'translate(0 320) scale(1 -1)' : ''}>
          {s.type === 'bracelet' ? (
            Array.from({ length: 6 }).map((_, i) => <rect key={i} x={62 + (i % 2 ? 14 : 0)} y={8 + i * 15} width={i % 2 ? 48 : 76} height={13} rx="3" fill={c.color} />)
          ) : (
            <path d="M64 100 L68 4 Q100 0 132 4 L136 100 Z" fill={s.color} />
          )}
          <path d="M64 100 L68 4 Q100 0 132 4 L136 100 Z" fill={`url(#strap-${id})`} />
        </g>
      ))}
      <rect x="168" y="150" width="12" height="20" rx="3" fill={c.color} />
      <circle cx="100" cy="160" r="70" fill={c.color} />
      <circle cx="100" cy="160" r="70" fill={`url(#case-${id})`} />
      {w.bezel ? <circle cx="100" cy="160" r="62" fill="#111214" /> : null}
      {w.bezel
        ? Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2
            return <circle key={i} cx={100 + Math.sin(a) * 57} cy={160 - Math.cos(a) * 57} r={i ? 1.5 : 2.6} fill="#e8e2d2" />
          })
        : null}
      <circle cx="100" cy="160" r={w.bezel ? 51 : 58} fill={d.color} />
      <circle cx="100" cy="160" r={w.bezel ? 51 : 58} fill={`url(#dial-${id})`} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        const r = w.bezel ? 42 : 48
        return <rect key={i} x={-1.5} y={-5} width={i % 3 ? 2.5 : 4} height={i % 3 ? 7 : 10} fill={h.color} transform={`translate(${100 + Math.sin(a) * r} ${160 - Math.cos(a) * r}) rotate(${(i / 12) * 360})`} />
      })}
      <text x="100" y="138" textAnchor="middle" fontSize="7" letterSpacing="1.5" fill={d.ink} fontFamily="Cormorant Garamond, serif" fontWeight="600">
        HALDEN
      </text>
      <g transform="translate(100 160)">
        <rect x="-2" y="-30" width="4" height="32" rx="2" fill={h.color} transform="rotate(-50)" />
        <rect x="-1.5" y="-42" width="3" height="44" rx="1.5" fill={h.color} transform="rotate(60)" />
        <rect x="-0.6" y="-46" width="1.2" height="56" fill={w.line === 'tide' ? '#e0563b' : '#c8a96a'} transform="rotate(170)" />
        <circle r="3" fill={h.color} />
      </g>
    </svg>
  )
}
