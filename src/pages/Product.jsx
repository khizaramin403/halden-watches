import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Move3d, PenLine, ShieldCheck, Truck } from 'lucide-react'
import { RealWatch } from '../components/RealWatch'
import { Photo } from '../components/Photo'
import { Accordion, Button } from '../components/ui/Controls'
import { Reveal } from '../components/ui/Motion'
import { LINES, PH, SIZES, STRAPS, byId, specs, watches } from '../data/watches'
import { money, useApp } from '../context/AppContext'
import NotFound from './NotFound'

const ease = [0.22, 1, 0.36, 1]

export function Swatch({ color, active, onClick, label }) {
  return (
    <button onClick={onClick} aria-label={label} aria-pressed={active} title={label} className={`relative grid size-11 place-items-center rounded-full transition ${active ? 'ring-2 ring-accent ring-offset-4 ring-offset-ink-950' : 'hover:scale-110'}`}>
      <span className="size-9 rounded-full border border-white/20 shadow-inner" style={{ background: color }} />
    </button>
  )
}

export default function Product() {
  const { id } = useParams()
  return <ProductView key={id} id={id} />
}

function ProductView({ id }) {
  const base = watches.find((w) => w.id === id)
  const { addToCart, favorites, toggleFavorite, toast } = useApp()
  const [size, setSize] = useState(base?.size)
  const [strap, setStrap] = useState(base?.strap)
  const [engrave, setEngrave] = useState('')
  const [showEngrave, setShowEngrave] = useState(false)
  const [media, setMedia] = useState('photo')
  const config = useMemo(() => base && { ...base, size, strap }, [base, size, strap])
  if (!base) return <NotFound />

  const line = byId(LINES, base.line)
  const price = base.price + byId(STRAPS, strap).price - byId(STRAPS, base.strap).price + (engrave.trim() ? 150 : 0)
  const add = () => {
    if (engrave.length > 24) return toast('Engraving: 24 characters max')
    addToCart({
      id: base.id,
      name: base.name,
      price,
      img: base.img,
      config,
      options: { size: `${size}mm`, strap: byId(STRAPS, strap).name, engraving: engrave.trim() && `“${engrave.trim()}”` },
    })
  }

  return (
    <div className="pt-24">
      <div className="container-x">
        <Link to="/collection" className="inline-flex items-center gap-2 text-sm text-paper-300 hover:text-accent">
          <ArrowLeft size={15} /> Collection
        </Link>
      </div>
      <section className="container-x mt-6 grid gap-10 grid-cols-1 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-[radial-gradient(60%_60%_at_50%_45%,#2a2620,#0b0a08)] sm:aspect-[5/4] lg:aspect-auto lg:h-[calc(100%-6rem)]">
            {media === '3d' ? (
              <>
                <RealWatch look={config} diameter="min(40vmin, 380px)" className="absolute inset-0" />
                <span className="pointer-events-none absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-paper-300 backdrop-blur">
                  <Move3d size={14} /> Move to tilt · live time · your strap and size
                </span>
              </>
            ) : (
              <motion.div key={media} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease }} className="absolute inset-0">
                <Photo id={media === 'photo' ? base.img : PH.blue} alt={media === 'photo' ? base.name : 'Dial detail'} eager w={1600} sizes="(min-width:1024px) 55vw, 100vw" className="absolute inset-0" />
              </motion.div>
            )}
          </div>
          <div className="mt-3 flex gap-2" role="tablist" aria-label="Product media">
            {[
              ['photo', base.img, 'Photo'],
              ['detail', PH.blue, 'Detail'],
            ].map(([k, pid, l]) => (
              <button key={k} role="tab" aria-selected={media === k} aria-label={l} onClick={() => setMedia(k)} className={`relative size-20 overflow-hidden rounded-2xl border-2 transition ${media === k ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                <Photo id={pid} alt="" w={200} sizes="80px" className="absolute inset-0" />
              </button>
            ))}
            <button role="tab" aria-selected={media === '3d'} onClick={() => setMedia('3d')} className={`grid size-20 place-items-center rounded-2xl border-2 bg-ink-800 transition ${media === '3d' ? 'border-accent' : 'border-transparent hover:border-white/30'}`}>
              <span className="flex flex-col items-center gap-1 text-[11px] uppercase tracking-wider text-paper-200">
                <Move3d size={18} /> Live
              </span>
            </button>
          </div>
        </div>

        <div className="pb-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <p className="eyebrow text-accent">
              {line.name} · {line.tag}
            </p>
            <h1 className="h-display mt-4 text-6xl sm:text-7xl">{base.name}</h1>
            <p className="mt-4 text-2xl">{money(price)}</p>
            <p className="mt-1 text-xs text-paper-400">Ref. {base.ref} · Free insured delivery</p>
          </motion.div>

          <div className="mt-10 space-y-8">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-paper-400">Case size</p>
              <div className="flex gap-2">
                {SIZES.map((s) => (
                  <button key={s} onClick={() => setSize(s)} aria-pressed={size === s} className={`h-11 rounded-full border px-5 text-sm transition ${size === s ? 'border-accent bg-accent text-ink-950' : 'border-white/15 hover:border-white/40'}`}>
                    {s}mm
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-paper-400">
                Strap · <span className="normal-case tracking-normal text-paper-200">{byId(STRAPS, strap).name}</span>
              </p>
              <div className="flex gap-3">
                {STRAPS.map((s) => (
                  <Swatch key={s.id} color={s.color} active={strap === s.id} onClick={() => setStrap(s.id)} label={`${s.name}${s.price ? ` +${money(s.price)}` : ''}`} />
                ))}
              </div>
            </div>
            <div>
              <button onClick={() => setShowEngrave(!showEngrave)} className="inline-flex items-center gap-2 text-sm text-paper-200 hover:text-accent">
                <PenLine size={15} /> {showEngrave ? 'Remove engraving' : 'Add caseback engraving (+$150)'}
              </button>
              {showEngrave && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                  <input value={engrave} onChange={(e) => setEngrave(e.target.value.slice(0, 24))} placeholder="Up to 24 characters" className="field-dark mt-3" aria-label="Engraving text" />
                  <p className="mt-1 text-right text-xs text-paper-400">{engrave.length}/24</p>
                </motion.div>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="light" size="lg" className="flex-1" onClick={add}>
                Add to bag · {money(price)}
              </Button>
              <button onClick={() => toggleFavorite(base.id)} aria-label="Save to wishlist" className="grid size-14 place-items-center rounded-full border border-white/15 transition hover:border-accent">
                <Heart size={18} className={favorites.includes(base.id) ? 'fill-accent text-accent' : ''} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs text-paper-300">
              <p className="flex items-center gap-2 rounded-2xl border border-white/[0.07] p-3">
                <Truck size={15} className="text-accent" /> Insured, 2–4 days
              </p>
              <p className="flex items-center gap-2 rounded-2xl border border-white/[0.07] p-3">
                <ShieldCheck size={15} className="text-accent" /> 5-year warranty
              </p>
            </div>
          </div>

          <dl className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {specs(config).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3.5 text-sm">
                <dt className="text-paper-400">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Accordion
              dark
              items={[
                { q: 'Delivery & returns', a: 'Free insured delivery worldwide. 30-day returns, no questions.' },
                { q: 'Servicing', a: 'Lifetime servicing at any Halden boutique. First service is free.' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <h2 className="h-display text-5xl">
          You may <span className="italic text-accent">also like</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {watches
            .filter((w) => w.id !== base.id)
            .slice(0, 4)
            .map((w, i) => (
              <Reveal key={w.id} delay={i * 0.06}>
                <Link to={`/watch/${w.id}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                    <Photo id={w.img} alt={w.name} className="absolute inset-0" imgClassName="transition duration-700 group-hover:scale-105" sizes="(min-width:1024px) 25vw, 50vw" />
                  </div>
                  <p className="mt-4 font-display text-xl">{w.name}</p>
                  <p className="text-sm text-paper-400">{money(w.price)}</p>
                </Link>
              </Reveal>
            ))}
        </div>
      </section>
    </div>
  )
}
