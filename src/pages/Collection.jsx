import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Plus, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Photo } from '../components/Photo'
import { Chips, RangeSlider, Select } from '../components/ui/Controls'
import { Drawer } from '../components/ui/Overlays'
import { CASES, LINES, byId, watches } from '../data/watches'
import { money, useApp } from '../context/AppContext'

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
  { value: 'new', label: 'Newest' },
]

function Filters({ f, set }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-500">Case</p>
        <Chips options={CASES.map((c) => c.name)} value={f.cases} onChange={(v) => set({ cases: v })} multiple />
      </div>
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-500">Size</p>
        <Chips options={['38mm', '40mm', '42mm']} value={f.sizes} onChange={(v) => set({ sizes: v })} multiple />
      </div>
      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-ink-500">Price</p>
        <RangeSlider min={3000} max={9000} step={100} value={f.price} onChange={(v) => set({ price: v })} format={(v) => money(v)} />
      </div>
    </div>
  )
}

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const line = params.get('line')
  const [f, setF] = useState({ cases: [], sizes: [], price: [3000, 9000], sort: 'featured' })
  const [drawer, setDrawer] = useState(false)
  const { favorites, toggleFavorite, addToCart } = useApp()
  const set = (p) => setF((x) => ({ ...x, ...p }))

  const list = useMemo(() => {
    const r = watches.filter(
      (w) =>
        (!line || w.line === line) &&
        (!f.cases.length || f.cases.includes(byId(CASES, w.case).name)) &&
        (!f.sizes.length || f.sizes.includes(`${w.size}mm`)) &&
        w.price >= f.price[0] &&
        w.price <= f.price[1],
    )
    if (f.sort === 'low') r.sort((a, b) => a.price - b.price)
    if (f.sort === 'high') r.sort((a, b) => b.price - a.price)
    if (f.sort === 'new') r.sort((a, b) => b.isNew - a.isNew)
    return r
  }, [line, f])
  const active = f.cases.length + f.sizes.length + (f.price[0] > 3000 || f.price[1] < 9000 ? 1 : 0)
  const reset = () => setF({ cases: [], sizes: [], price: [3000, 9000], sort: f.sort })

  return (
    <>
      <PageHeader eyebrow="Collection" title="Every Halden" italic={[1]}>
        <div className="mt-10 flex flex-wrap gap-2">
          {[{ id: null, name: 'All' }, ...LINES].map((l) => (
            <button
              key={l.name}
              onClick={() => setParams(l.id ? { line: l.id } : {})}
              className={`rounded-full border px-5 py-2 text-sm transition ${line === l.id ? 'border-accent bg-accent text-ink-950' : 'border-white/15 text-paper-200 hover:border-white/40'}`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </PageHeader>

      <section className="bg-paper-50 text-ink-950">
        <div className="container-x grid gap-10 py-14 grid-cols-1 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <Filters f={f} set={set} />
              {active > 0 && (
                <button onClick={reset} className="mt-8 text-sm text-ink-600 underline underline-offset-4">
                  Clear filters
                </button>
              )}
            </div>
          </aside>
          <div>
            <div className="mb-8 flex items-center justify-between gap-3">
              <p className="text-sm text-ink-600">{list.length} watches</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawer(true)} className="inline-flex h-11 items-center gap-2 rounded-full border border-ink-900/15 px-4 text-sm lg:hidden">
                  <SlidersHorizontal size={15} /> Filters {active > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink-950 text-[10px] text-white">{active}</span>}
                </button>
                <Select value={f.sort} onChange={(v) => set({ sort: v })} options={SORTS} className="w-40 sm:w-52" />
              </div>
            </div>
            <motion.div layout className="grid gap-x-4 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((w) => (
                  <motion.article key={w.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5 }} className="group">
                    <div className="relative overflow-hidden rounded-[28px] bg-paper-100">
                      <Link to={`/watch/${w.id}`} aria-label={w.name} className="block aspect-[4/5]">
                        <Photo id={w.img} alt={w.name} className="absolute inset-0" imgClassName="transition duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.07]" sizes="(min-width:1280px) 30vw, (min-width:640px) 50vw, 100vw" />
                      </Link>
                      {w.isNew && <span className="absolute left-4 top-4 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-medium text-paper-50">New</span>}
                      <button onClick={() => toggleFavorite(w.id)} aria-label={favorites.includes(w.id) ? `Remove ${w.name} from wishlist` : `Save ${w.name} to wishlist`} aria-pressed={favorites.includes(w.id)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/80 backdrop-blur transition hover:scale-110">
                        <Heart size={16} className={favorites.includes(w.id) ? 'fill-accent text-accent' : ''} />
                      </button>
                      <button
                        onClick={() => addToCart({ id: w.id, name: w.name, price: w.price, img: w.img, config: w, options: { ref: w.ref } })}
                        aria-label={`Add ${w.name} to bag`}
                        className="absolute bottom-4 right-4 grid size-11 translate-y-3 place-items-center rounded-full bg-ink-950 text-paper-50 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <Link to={`/watch/${w.id}`} className="mt-4 flex items-start justify-between gap-3 px-1">
                      <div>
                        <p className="font-display text-2xl leading-tight">{w.name}</p>
                        <p className="text-xs text-ink-500">
                          {byId(CASES, w.case).name} · {w.size}mm
                        </p>
                      </div>
                      <p className="text-sm font-medium">{money(w.price)}</p>
                    </Link>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
            {!list.length && (
              <div className="py-24 text-center">
                <p className="font-display text-3xl">Nothing matches.</p>
                <button onClick={reset} className="mt-4 text-sm underline underline-offset-4">
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Drawer open={drawer} onClose={() => setDrawer(false)} className="flex flex-col">
        <div className="flex items-center justify-between border-b border-ink-900/10 p-6">
          <h2 className="font-display text-3xl">Filters</h2>
          <button onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-full bg-ink-900/5">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-6">
          <Filters f={f} set={set} />
        </div>
        <div className="flex gap-3 border-t border-ink-900/10 p-6">
          <button onClick={reset} className="h-12 flex-1 rounded-full border border-ink-900/15 text-sm">
            Clear
          </button>
          <button onClick={() => setDrawer(false)} className="h-12 flex-1 rounded-full bg-ink-950 text-sm text-paper-50">
            Show {list.length}
          </button>
        </div>
      </Drawer>
    </>
  )
}
