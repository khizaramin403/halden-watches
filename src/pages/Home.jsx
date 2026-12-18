import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ExplodeScene, HeroScene } from '../components/three/Scenes'
import { Photo } from '../components/Photo'
import { Button } from '../components/ui/Controls'
import { ImageReveal, Magnetic, ParallaxImg, Reveal, SplitText, TiltCard, VelocityMarquee } from '../components/ui/Motion'
import { LINES, PH, boutiques, img, watches } from '../data/watches'
import { money } from '../context/AppContext'

const ease = [0.22, 1, 0.36, 1]
const hero = watches[5]

function Clock() {
  const [t, setT] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const fade = useTransform(scrollYProgress, [0, 0.35], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.35], [0, -80])
  const fade2 = useTransform(scrollYProgress, [0.5, 0.75], [0, 1])
  const y2 = useTransform(scrollYProgress, [0.5, 0.75], [60, 0])
  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_55%_at_70%_50%,rgba(200,169,106,.16),transparent)] max-md:bg-[radial-gradient(70%_40%_at_50%_60%,rgba(200,169,106,.16),transparent)]" />
        <HeroScene config={hero} progress={scrollYProgress} />
        <motion.div style={{ opacity: fade, y }} className="container-x pointer-events-none relative flex h-full flex-col justify-between pb-10 pt-28 md:justify-center md:pb-0 md:pt-0">
          <div>
            <p className="eyebrow text-accent">Geneva · Since 1962</p>
            <h1 className="h-display mt-5 text-[19vw] uppercase tracking-[0.04em] md:text-[150px]">
              <SplitText text="Halden" />
            </h1>
            <p className="mt-3 max-w-xs font-display text-2xl italic text-paper-200 md:text-3xl">Time, kept beautifully.</p>
          </div>
          <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Button to="/collection" variant="light" icon={<ArrowRight size={16} />}>
                Collection
              </Button>
            </Magnetic>
            <Button to="/configure" variant="outline-light">
              Build yours
            </Button>
          </div>
        </motion.div>
        <motion.div style={{ opacity: fade2, y: y2 }} className="container-x pointer-events-none absolute inset-0 flex items-center justify-end">
          <div className="max-w-sm text-right max-md:mb-auto max-md:mt-28">
            <p className="eyebrow justify-end text-accent">{hero.name}</p>
            <p className="h-display mt-4 text-5xl md:text-7xl">
              300 metres.
              <br />
              <span className="italic text-accent">No compromise.</span>
            </p>
            <Link to={`/watch/${hero.id}`} className="pointer-events-auto mt-6 inline-flex items-center gap-2 text-sm text-paper-200 hover:text-accent">
              {money(hero.price)} · View <ArrowUpRight size={15} />
            </Link>
          </div>
        </motion.div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs text-paper-300 md:flex">
          <span className="size-1.5 animate-pulse rounded-full bg-accent" /> Live: <Clock />
        </div>
      </div>
    </section>
  )
}

function Lines() {
  return (
    <section className="container-x py-24 sm:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-display text-5xl sm:text-7xl">
          Four <span className="italic text-accent">families.</span>
        </h2>
        <Link to="/collection" className="inline-flex items-center gap-2 text-sm text-paper-200 hover:text-accent">
          All watches <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LINES.map((l, i) => {
          const w = watches.find((x) => x.line === l.id)
          return (
            <Reveal key={l.id} delay={i * 0.08}>
              <Link to={`/collection?line=${l.id}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                  <Photo id={w.img} alt={w.name} className="absolute inset-0" imgClassName="transition duration-[1.4s] ease-[var(--ease-out)] group-hover:scale-[1.07]" sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
                  <p className="absolute left-5 top-5 rounded-full bg-ink-950/50 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-paper-100 backdrop-blur">{l.tag}</p>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="font-display text-3xl">{l.name}</p>
                    <p className="mt-1 text-sm text-paper-300">{l.desc}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Movement() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const explode = useTransform(scrollYProgress, [0.1, 0.6], [0, 1])
  const labels = ['Sapphire crystal', 'Hand-set hands', 'Sunburst dial', 'H-01 calibre']
  return (
    <section ref={ref} className="relative h-[260vh] bg-ink-900">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(45%_50%_at_50%_50%,rgba(200,169,106,.12),transparent)]" />
        <ExplodeScene config={{ ...watches[0], strap: 'black' }} progress={explode} />
        <div className="container-x pointer-events-none relative flex h-full flex-col justify-between py-24">
          <div className="max-w-md">
            <p className="eyebrow text-accent">Inside</p>
            <h2 className="h-display mt-4 text-5xl sm:text-7xl">
              212 parts.
              <br />
              <span className="italic text-accent">One heartbeat.</span>
            </h2>
          </div>
          <div className="grid max-w-3xl grid-cols-2 gap-x-8 gap-y-3 self-end sm:grid-cols-4">
            {labels.map((l, i) => (
              <Label key={l} i={i} text={l} progress={explode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Label({ text, i, progress }) {
  const o = useTransform(progress, [0.2 + i * 0.15, 0.35 + i * 0.15], [0, 1])
  return (
    <motion.div style={{ opacity: o }} className="border-t border-accent/40 pt-3">
      <p className="font-mono text-[10px] text-accent">0{i + 1}</p>
      <p className="mt-1 text-sm">{text}</p>
    </motion.div>
  )
}

function Configurator() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <ParallaxImg src={img(PH.dark)} alt="Watch on dark leather" className="absolute inset-0" />
          </div>
          <motion.div initial={{ opacity: 0, y: 40, rotate: 6 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} viewport={{ once: true }} transition={{ duration: 1.1, ease }} className="absolute -bottom-10 -right-4 w-40 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/90 p-2 backdrop-blur sm:-right-10 sm:w-52">
            <Photo id={watches[2].img} alt={watches[2].name} className="aspect-[4/5] rounded-2xl" sizes="210px" w={500} />
            <p className="px-2 pb-1 pt-2 text-xs text-paper-300">{watches[2].name}</p>
          </motion.div>
        </div>
        <div>
          <p className="eyebrow text-accent">Made to order</p>
          <h2 className="h-display mt-4 text-5xl sm:text-7xl">
            Yours, <span className="italic text-accent">exactly.</span>
          </h2>
          <p className="mt-6 max-w-md text-paper-300">Case, dial, hands, strap and engraving. Built by one watchmaker in Geneva.</p>
          <div className="mt-8 flex gap-3">
            {['#d6d8db', '#d2b277', '#2b2b2e'].map((c) => (
              <span key={c} className="size-10 rounded-full border border-white/20" style={{ background: c }} />
            ))}
            <span className="mx-2 w-px bg-white/10" />
            {['#141416', '#efe8d8', '#16233d', '#1d3328'].map((c) => (
              <span key={c} className="size-10 rounded-full border border-white/20" style={{ background: c }} />
            ))}
          </div>
          <Button to="/configure" variant="light" className="mt-10" icon={<ArrowRight size={16} />}>
            Start configuring
          </Button>
        </div>
      </div>
    </section>
  )
}

function Editorial() {
  return (
    <section className="relative">
      <VelocityMarquee baseVelocity={-1.5} className="border-y border-white/[0.07] py-6">
        {['Swiss made', '80h power reserve', 'Sapphire crystal', 'Hand assembled', 'Lifetime service'].map((t) => (
          <span key={t} className="mx-8 inline-flex items-center gap-8 font-display text-4xl italic text-paper-200 sm:text-5xl">
            {t} <span className="size-2 rounded-full bg-accent" />
          </span>
        ))}
      </VelocityMarquee>
      <div className="container-x grid gap-4 py-24 sm:py-36 md:grid-cols-12">
        <ImageReveal src={img(PH.sunset)} alt="Watch at sunset" className="aspect-[4/5] rounded-[28px] md:col-span-5" />
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <p className="h-display text-4xl sm:text-6xl">
            “A watch should outlive its owner. <span className="italic text-accent">Ours are built to.</span>”
          </p>
          <p className="mt-6 text-sm text-paper-300">Élise Halden, master watchmaker</p>
          <ImageReveal src={img(PH.gears, 900)} alt="Watch movement gears" className="mt-10 aspect-[16/9] rounded-[28px]" />
        </div>
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section className="container-x pb-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-display text-5xl sm:text-7xl">
          Try it <span className="italic text-accent">on.</span>
        </h2>
        <Button to="/boutiques" variant="outline-light" icon={<ArrowRight size={16} />}>
          Book a visit
        </Button>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {boutiques.map((b, i) => (
          <Reveal key={b.city} delay={i * 0.08}>
            <Link to="/boutiques" className="group relative block aspect-[4/5] overflow-hidden rounded-[28px]">
              <img src={img(b.img, 900)} alt={`${b.city} boutique`} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
              <div className="absolute inset-x-6 bottom-6">
                <p className="font-display text-4xl">{b.city}</p>
                <p className="text-sm text-paper-300">{b.address}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Lines />
      <Movement />
      <Configurator />
      <Editorial />
      <Visit />
    </>
  )
}
