import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Layers, Link2, RotateCcw } from 'lucide-react'
import { RealWatch } from '../components/RealWatch'
import { Button } from '../components/ui/Controls'
import { CASES, DIALS, HANDS, LINES, SIZES, STRAPS, byId } from '../data/watches'
import { money, useApp } from '../context/AppContext'
import { Swatch } from './Product'

const BASE = 3200
const STEPS = ['Model', 'Case', 'Dial', 'Hands', 'Strap', 'Engraving']
const DEFAULT = { line: 'meridian', case: 'steel', dial: 'onyx', hands: 'silver', strap: 'cognac', size: 40, engraving: '' }
const LINE_PRICE = { meridian: 0, tide: 800, atlas: 1100, lune: 2600 }

export default function Configure() {
  const [params, setParams] = useSearchParams()
  const [cfg, setCfg] = useState(() => {
    const o = { ...DEFAULT }
    for (const k of Object.keys(DEFAULT)) if (params.get(k)) o[k] = k === 'size' ? +params.get(k) : params.get(k)
    return o
  })
  const [step, setStep] = useState(0)
  const [apart, setApart] = useState(false)
  const explode = useMotionValue(0)
  useEffect(() => {
    const c = animate(explode, apart ? 1 : 0, { duration: 1.2, ease: [0.22, 1, 0.36, 1] })
    return () => c.stop()
  }, [apart, explode])
  const { addToCart, toast } = useApp()
  const set = (p) => {
    const next = { ...cfg, ...p }
    setCfg(next)
    const q = {}
    for (const k of Object.keys(DEFAULT)) if (next[k] !== DEFAULT[k] && next[k] !== '') q[k] = next[k]
    setParams(q, { replace: true })
  }
  const watch = useMemo(() => ({ ...cfg, id: 'custom', bezel: cfg.line === 'tide' || cfg.line === 'atlas' }), [cfg])
  const lines = [
    ['Base', BASE + LINE_PRICE[cfg.line]],
    [byId(CASES, cfg.case).name, byId(CASES, cfg.case).price],
    [byId(STRAPS, cfg.strap).name, byId(STRAPS, cfg.strap).price],
    ...(cfg.engraving ? [['Engraving', 150]] : []),
  ]
  const total = lines.reduce((s, [, v]) => s + v, 0)

  const add = () => {
    addToCart({
      id: `custom-${Object.values(cfg).join('-')}`,
      name: `${byId(LINES, cfg.line).name} Custom`,
      price: total,
      config: watch,
      options: { case: byId(CASES, cfg.case).name, dial: byId(DIALS, cfg.dial).name, strap: byId(STRAPS, cfg.strap).name, engraving: cfg.engraving && `“${cfg.engraving}”` },
    })
  }

  const panel = () => {
    switch (STEPS[step]) {
      case 'Model':
        return (
          <div className="grid grid-cols-2 gap-2">
            {LINES.map((l) => (
              <button key={l.id} onClick={() => set({ line: l.id })} className={`rounded-2xl border p-4 text-left transition ${cfg.line === l.id ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'}`}>
                <p className="font-display text-2xl">{l.name}</p>
                <p className="text-xs text-paper-400">
                  {l.tag} · {LINE_PRICE[l.id] ? `+${money(LINE_PRICE[l.id])}` : 'Included'}
                </p>
              </button>
            ))}
          </div>
        )
      case 'Case':
        return (
          <div className="space-y-6">
            <div className="flex gap-3">
              {CASES.map((c) => (
                <Swatch key={c.id} color={c.color} active={cfg.case === c.id} onClick={() => set({ case: c.id })} label={c.name} />
              ))}
            </div>
            <p className="text-sm text-paper-300">
              {byId(CASES, cfg.case).name} {byId(CASES, cfg.case).price ? `· +${money(byId(CASES, cfg.case).price)}` : '· Included'}
            </p>
            <div className="flex gap-2">
              {SIZES.map((s) => (
                <button key={s} onClick={() => set({ size: s })} className={`h-10 rounded-full border px-4 text-sm ${cfg.size === s ? 'border-accent bg-accent text-ink-950' : 'border-white/15'}`}>
                  {s}mm
                </button>
              ))}
            </div>
          </div>
        )
      case 'Dial':
        return <Options items={DIALS} value={cfg.dial} onChange={(v) => set({ dial: v })} />
      case 'Hands':
        return <Options items={HANDS} value={cfg.hands} onChange={(v) => set({ hands: v })} />
      case 'Strap':
        return <Options items={STRAPS} value={cfg.strap} onChange={(v) => set({ strap: v })} price />
      default:
        return (
          <div>
            <input value={cfg.engraving} onChange={(e) => set({ engraving: e.target.value.slice(0, 24) })} placeholder="e.g. For E., always" className="field-dark" aria-label="Engraving" />
            <p className="mt-2 flex justify-between text-xs text-paper-400">
              <span>Engraved on the caseback · +$150</span>
              <span>{cfg.engraving.length}/24</span>
            </p>
          </div>
        )
    }
  }

  return (
    <div className="grid grid-cols-1 min-h-screen pt-20 lg:h-screen lg:grid-cols-[1fr_440px] lg:overflow-hidden">
      <div className="relative h-[52vh] overflow-hidden lg:h-full">
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_45%,#2a2620,#0b0a08)]" />
        <RealWatch look={cfg} explode={explode} diameter="min(34vmin, 360px)" className="absolute inset-0" />
        <div className="pointer-events-none absolute left-5 top-5 sm:left-8 sm:top-8">
          <p className="eyebrow text-accent">Configurator</p>
          <p className="h-display mt-2 text-4xl sm:text-5xl">{byId(LINES, cfg.line).name}</p>
        </div>
        <div className="absolute bottom-5 left-5 flex gap-2 sm:left-8">
          <button
            onClick={() => {
              setCfg(DEFAULT)
              setParams({}, { replace: true })
              setStep(0)
            }}
            className="inline-flex h-9 items-center gap-2 rounded-full bg-white/5 px-3 text-xs text-paper-200 backdrop-blur hover:bg-white/10"
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href)
              toast('Link to your build copied', 'success')
            }}
            className="inline-flex h-9 items-center gap-2 rounded-full bg-white/5 px-3 text-xs text-paper-200 backdrop-blur hover:bg-white/10"
          >
            <Link2 size={13} /> Share
          </button>
          <button onClick={() => setApart(!apart)} aria-pressed={apart} className={`inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs backdrop-blur transition ${apart ? 'bg-accent text-ink-950' : 'bg-white/5 text-paper-200 hover:bg-white/10'}`}>
            <Layers size={13} /> {apart ? 'Assemble' : 'Take it apart'}
          </button>
        </div>
      </div>

      <aside className="flex flex-col border-l border-white/[0.07] bg-ink-900" data-lenis-prevent>
        <div className="flex gap-1 overflow-x-auto border-b border-white/[0.07] px-4 py-3 [scrollbar-width:none]">
          {STEPS.map((s, i) => (
            <button key={s} onClick={() => setStep(i)} className={`relative shrink-0 rounded-full px-3 py-1.5 text-xs transition ${step === i ? 'text-ink-950' : 'text-paper-300 hover:text-paper-50'}`}>
              {step === i && <motion.span layoutId="cfg-step" className="absolute inset-0 rounded-full bg-accent" />}
              <span className="relative">
                {i + 1}. {s}
              </span>
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="font-display text-3xl">{STEPS[step]}</h2>
              <div className="mt-6">{panel()}</div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-between">
            <button disabled={!step} onClick={() => setStep(step - 1)} className="inline-flex items-center gap-1.5 text-sm text-paper-300 disabled:opacity-30">
              <ArrowLeft size={15} /> Back
            </button>
            {step < STEPS.length - 1 && (
              <button onClick={() => setStep(step + 1)} className="inline-flex items-center gap-1.5 text-sm text-accent">
                Next: {STEPS[step + 1]} <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
        <div className="border-t border-white/[0.07] p-6">
          <dl className="space-y-1.5 text-sm">
            {lines.map(([k, v]) => (
              <div key={k} className="flex justify-between text-paper-300">
                <dt>{k}</dt>
                <dd>{v ? money(v) : 'Included'}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-paper-400">Total</p>
            <motion.p key={total} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-4xl">
              {money(total)}
            </motion.p>
          </div>
          <Button variant="light" size="lg" className="mt-4 w-full" onClick={add}>
            Add to bag
          </Button>
          <p className="mt-2 text-center text-xs text-paper-400">Hand-built in 6–8 weeks</p>
        </div>
      </aside>
    </div>
  )
}

function Options({ items, value, onChange, price }) {
  return (
    <div className="space-y-2">
      {items.map((o) => (
        <button key={o.id} onClick={() => onChange(o.id)} className={`flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition ${value === o.id ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/30'}`}>
          <span className="size-9 shrink-0 rounded-full border border-white/20" style={{ background: o.color }} />
          <span className="flex-1 text-sm">{o.name}</span>
          {price && <span className="text-xs text-paper-400">{o.price ? `+${money(o.price)}` : 'Included'}</span>}
          {value === o.id && <Check size={16} className="text-accent" />}
        </button>
      ))}
    </div>
  )
}
