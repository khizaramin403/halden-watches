import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, CreditCard, Lock, ShieldCheck } from 'lucide-react'
import ItemThumb from '../components/ItemThumb'
import { Button, Field, Select } from '../components/ui/Controls'
import { money, useApp } from '../context/AppContext'

const STEPS = ['Details', 'Delivery', 'Payment', 'Review']
const COUNTRIES = ['Switzerland', 'United Kingdom', 'United States', 'UAE', 'Pakistan', 'Japan', 'Germany']
const SHIP = [
  { id: 'insured', name: 'Insured courier', eta: '2–4 business days', price: 0 },
  { id: 'express', name: 'Express, signed', eta: 'Next business day', price: 45 },
  { id: 'boutique', name: 'Collect in boutique', eta: 'Geneva, London, Tokyo', price: 0 },
]

export default function Checkout() {
  const { cart, subtotal, clearCart } = useApp()
  const [step, setStep] = useState(0)
  const [f, setF] = useState({ email: '', first: '', last: '', phone: '', address: '', city: '', zip: '', country: 'Switzerland', ship: 'insured', pay: 'card', card: '', exp: '', cvc: '' })
  const [err, setErr] = useState({})
  const [order, setOrder] = useState(null)
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v?.target ? v.target.value : v }))
  const ship = SHIP.find((s) => s.id === f.ship)
  const total = subtotal + ship.price

  const validate = () => {
    const x = {}
    if (step === 0) {
      if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email'
      if (!f.first.trim()) x.first = 'Required'
      if (!f.last.trim()) x.last = 'Required'
    }
    if (step === 1 && f.ship !== 'boutique') {
      if (!f.address.trim()) x.address = 'Required'
      if (!f.city.trim()) x.city = 'Required'
      if (!f.zip.trim()) x.zip = 'Required'
    }
    if (step === 2 && f.pay === 'card') {
      if (f.card.replace(/\s/g, '').length < 16) x.card = 'Card number is 16 digits'
      if (!/^\d{2}\/\d{2}$/.test(f.exp)) x.exp = 'MM/YY'
      if (!/^\d{3,4}$/.test(f.cvc)) x.cvc = '3–4 digits'
    }
    setErr(x)
    return !Object.keys(x).length
  }
  const next = () => {
    if (!validate()) return
    if (step < 3) return setStep(step + 1)
    setOrder({ no: `HW-${Date.now().toString().slice(-6)}`, total, items: cart.length, email: f.email })
    clearCart()
  }

  if (order)
    return (
      <section className="container-x grid min-h-screen place-items-center py-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="mx-auto grid size-20 place-items-center rounded-full bg-accent text-ink-950">
            <Check size={34} />
          </motion.div>
          <h1 className="h-display mt-8 text-6xl sm:text-7xl">
            Thank you, <span className="italic text-accent">{f.first}.</span>
          </h1>
          <p className="mt-4 text-paper-300">
            Order {order.no} · {money(order.total)}
          </p>
          <p className="text-sm text-paper-400">A watchmaker will email {order.email} within a day.</p>
          <Button to="/" variant="light" className="mt-8">
            Back home
          </Button>
        </motion.div>
      </section>
    )

  if (!cart.length)
    return (
      <section className="container-x grid min-h-screen place-items-center py-32 text-center">
        <div>
          <h1 className="h-display text-6xl">Your bag is empty</h1>
          <Button to="/collection" variant="light" className="mt-8">
            Browse the collection
          </Button>
        </div>
      </section>
    )

  return (
    <section className="min-h-screen bg-paper-50 pb-24 pt-28 text-ink-950">
      <div className="container-x grid gap-10 grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Link to="/collection" className="inline-flex items-center gap-2 text-sm text-ink-600 hover:text-ink-950">
            <ArrowLeft size={15} /> Continue shopping
          </Link>
          <h1 className="h-display mt-4 text-5xl sm:text-6xl">Checkout</h1>
          <ol className="mt-8 flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2 sm:gap-3">
                <button disabled={i > step} onClick={() => setStep(i)} className={`flex items-center gap-2 ${i <= step ? 'text-ink-950' : 'text-ink-500'}`}>
                  <span className={`grid size-7 place-items-center rounded-full text-xs ${i < step ? 'bg-accent text-ink-950' : i === step ? 'bg-ink-950 text-paper-50' : 'border border-ink-900/20'}`}>{i < step ? <Check size={13} /> : i + 1}</span>
                  <span className="max-sm:hidden">{s}</span>
                </button>
                {i < STEPS.length - 1 && <span className="h-px w-5 bg-ink-900/15 sm:w-10" />}
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} className="sm:col-span-2" autoComplete="email" />
                    <Field label="First name" value={f.first} onChange={set('first')} error={err.first} autoComplete="given-name" />
                    <Field label="Last name" value={f.last} onChange={set('last')} error={err.last} autoComplete="family-name" />
                    <Field label="Phone (optional)" value={f.phone} onChange={set('phone')} className="sm:col-span-2" autoComplete="tel" />
                  </div>
                )}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid gap-2">
                      {SHIP.map((s) => (
                        <button key={s.id} onClick={() => set('ship')(s.id)} className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${f.ship === s.id ? 'border-ink-950 bg-white' : 'border-ink-900/10 hover:border-ink-900/30'}`}>
                          <span className={`grid size-5 place-items-center rounded-full border ${f.ship === s.id ? 'border-ink-950' : 'border-ink-900/25'}`}>{f.ship === s.id && <span className="size-2.5 rounded-full bg-ink-950" />}</span>
                          <span className="flex-1">
                            <span className="block text-sm font-medium">{s.name}</span>
                            <span className="text-xs text-ink-500">{s.eta}</span>
                          </span>
                          <span className="text-sm">{s.price ? money(s.price) : 'Free'}</span>
                        </button>
                      ))}
                    </div>
                    {f.ship !== 'boutique' && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Address" value={f.address} onChange={set('address')} error={err.address} className="sm:col-span-2" autoComplete="street-address" />
                        <Field label="City" value={f.city} onChange={set('city')} error={err.city} autoComplete="address-level2" />
                        <Field label="Postcode" value={f.zip} onChange={set('zip')} error={err.zip} autoComplete="postal-code" />
                        <div className="sm:col-span-2">
                          <p className="mb-1.5 text-xs font-medium text-ink-900/60">Country</p>
                          <Select value={f.country} onChange={set('country')} options={COUNTRIES} />
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ['card', 'Card'],
                        ['wire', 'Bank transfer'],
                      ].map(([v, l]) => (
                        <button key={v} onClick={() => set('pay')(v)} className={`h-12 rounded-2xl border text-sm transition ${f.pay === v ? 'border-ink-950 bg-white font-medium' : 'border-ink-900/10'}`}>
                          {l}
                        </button>
                      ))}
                    </div>
                    {f.pay === 'card' ? (
                      <div className="grid grid-cols-2 gap-4">
                        <Field
                          label="Card number"
                          inputMode="numeric"
                          placeholder="4242 4242 4242 4242"
                          value={f.card}
                          onChange={(e) => set('card')(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                          error={err.card}
                          className="col-span-2"
                        />
                        <Field label="Expiry" placeholder="MM/YY" value={f.exp} onChange={(e) => set('exp')(e.target.value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2'))} error={err.exp} />
                        <Field label="CVC" inputMode="numeric" value={f.cvc} onChange={(e) => set('cvc')(e.target.value.replace(/\D/g, '').slice(0, 4))} error={err.cvc} />
                        <p className="col-span-2 flex items-center gap-2 text-xs text-ink-500">
                          <Lock size={13} /> Demo only. Nothing is charged or stored.
                        </p>
                      </div>
                    ) : (
                      <p className="rounded-2xl bg-white p-5 text-sm text-ink-600">We’ll email bank details. Your watch ships once payment clears.</p>
                    )}
                  </div>
                )}
                {step === 3 && (
                  <dl className="divide-y divide-ink-900/10 rounded-2xl bg-white px-5 text-sm">
                    {[
                      ['Contact', `${f.first} ${f.last} · ${f.email}`],
                      ['Delivery', f.ship === 'boutique' ? ship.name : `${f.address}, ${f.city} ${f.zip}, ${f.country}`],
                      ['Method', `${ship.name} · ${ship.eta}`],
                      ['Payment', f.pay === 'card' ? `Card ending ${f.card.slice(-4)}` : 'Bank transfer'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-4">
                        <dt className="text-ink-500">{k}</dt>
                        <dd className="text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between">
              <button disabled={!step} onClick={() => setStep(step - 1)} className="text-sm text-ink-600 disabled:opacity-30">
                Back
              </button>
              <Button onClick={next} variant="primary" icon={step === 3 ? <CreditCard size={16} /> : null}>
                {step === 3 ? `Place order · ${money(total)}` : `Continue to ${STEPS[step + 1]}`}
              </Button>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-[28px] bg-ink-950 p-6 text-paper-50 lg:sticky lg:top-28">
          <p className="font-display text-2xl">Order summary</p>
          <ul className="mt-5 space-y-4">
            {cart.map((it) => (
              <li key={it.key} className="flex items-center gap-4">
                <div className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-ink-800">
                  <ItemThumb item={it} className="size-16" />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-ink-950">{it.qty}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{it.name}</p>
                  <p className="truncate text-xs text-paper-400">{Object.values(it.options || {}).filter(Boolean).join(' · ')}</p>
                </div>
                <p className="text-sm">{money(it.price * it.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between text-paper-300">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-paper-300">
              <dt>Delivery</dt>
              <dd>{ship.price ? money(ship.price) : 'Free'}</dd>
            </div>
            <div className="flex justify-between pt-2 text-lg">
              <dt>Total</dt>
              <dd className="font-display text-3xl">{money(total)}</dd>
            </div>
          </dl>
          <p className="mt-5 flex items-center gap-2 text-xs text-paper-400">
            <ShieldCheck size={14} className="text-accent" /> 5-year warranty · 30-day returns
          </p>
        </aside>
      </div>
    </section>
  )
}
