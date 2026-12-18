import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, Clock, MapPin, Navigation } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Button, Field, Select } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { Reveal } from '../components/ui/Motion'
import { boutiques, img, watches } from '../data/watches'

const TIMES = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']

export default function Boutiques() {
  const today = new Date().toISOString().slice(0, 10)
  const [f, setF] = useState({ city: 'Geneva', date: '', time: '', watch: '', name: '', email: '' })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v?.target ? v.target.value : v }))
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!f.date) x.date = 'Pick a date'
    if (!f.time) x.time = 'Pick a time'
    if (!f.name.trim()) x.name = 'Required'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email'
    setErr(x)
    if (Object.keys(x).length) return
    setDone({ ...f, code: `HB-${Math.random().toString(36).slice(2, 7).toUpperCase()}` })
  }
  return (
    <>
      <PageHeader eyebrow="Boutiques" title="Come say hello" italic={[2]} />
      <section className="container-x grid gap-4 md:grid-cols-3">
        {boutiques.map((b, i) => (
          <Reveal key={b.city} delay={i * 0.08} className="overflow-hidden rounded-[28px] border border-white/[0.07] bg-ink-900">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={img(b.img, 900)} alt={`${b.city} boutique`} loading="lazy" className="size-full object-cover transition duration-1000 hover:scale-105" />
            </div>
            <div className="p-6">
              <p className="font-display text-4xl">{b.city}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-paper-300">
                <MapPin size={14} className="text-accent" /> {b.address}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-paper-300">
                <Clock size={14} className="text-accent" /> {b.hours}
              </p>
              <div className="mt-5 flex gap-2">
                <button onClick={() => {
                    set('city')(b.city)
                    window.__lenis?.scrollTo('#book', { offset: -80 })
                  }} className="h-10 rounded-full bg-paper-100 px-4 text-sm text-ink-950">
                  Book visit
                </button>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(`${b.address}, ${b.city}`)}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm">
                  <Navigation size={14} /> Directions
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="book" className="container-x py-24 sm:py-32">
        <div className="grid grid-cols-1 gap-10 rounded-[36px] bg-paper-50 p-6 text-ink-950 sm:p-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-accent-dark">Private appointment</p>
            <h2 className="h-display mt-4 text-5xl sm:text-6xl">
              An hour, <span className="italic">just for you.</span>
            </h2>
            <p className="mt-4 max-w-sm text-ink-600">Try any watch, talk to a watchmaker, no pressure to buy.</p>
          </div>
          <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-900/60">Boutique</p>
              <Select value={f.city} onChange={set('city')} options={boutiques.map((b) => b.city)} />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-900/60">Watch to try (optional)</p>
              <Select value={f.watch} onChange={set('watch')} options={watches.map((w) => w.name)} placeholder="Any" />
            </div>
            <Field label="Date" type="date" min={today} value={f.date} onChange={set('date')} error={err.date} />
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-900/60">Time</p>
              <div className="flex flex-wrap gap-1.5">
                {TIMES.map((t) => (
                  <button type="button" key={t} onClick={() => set('time')(t)} className={`h-9 rounded-full border px-3 text-xs transition ${f.time === t ? 'border-ink-950 bg-ink-950 text-paper-50' : 'border-ink-900/15 hover:border-ink-900/40'}`}>
                    {t}
                  </button>
                ))}
              </div>
              {err.time && <p className="mt-1.5 text-xs text-red-500">{err.time}</p>}
            </div>
            <Field label="Full name" value={f.name} onChange={set('name')} error={err.name} />
            <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email} />
            <Button type="submit" variant="primary" className="sm:col-span-2" icon={<CalendarCheck size={16} />}>
              Request appointment
            </Button>
          </form>
        </div>
      </section>

      <Modal open={!!done} onClose={() => setDone(null)} className="max-w-md p-8 text-center text-ink-950">
        {done && (
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}>
            <div className="mx-auto grid size-14 place-items-center rounded-full bg-accent/20 text-accent-dark">
              <CalendarCheck size={24} />
            </div>
            <h3 className="h-display mt-5 text-4xl">See you soon</h3>
            <p className="mt-3 text-ink-600">
              {done.city} · {new Date(done.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} · {done.time}
            </p>
            <p className="mt-4 inline-block rounded-full bg-ink-950 px-4 py-1.5 font-mono text-sm text-paper-50">{done.code}</p>
            <p className="mt-4 text-xs text-ink-500">Confirmation sent to {done.email}</p>
          </motion.div>
        )}
      </Modal>
    </>
  )
}
