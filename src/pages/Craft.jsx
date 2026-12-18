import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PageHeader } from '../components/layout/Layout'
import { ImageReveal, ParallaxImg, Reveal, ScrollText, CountUp } from '../components/ui/Motion'
import { Button } from '../components/ui/Controls'
import { PH, img } from '../data/watches'

const steps = [
  ['01', 'Design', 'Every line starts as a pencil sketch, then 40 prototypes.', PH.blue],
  ['02', 'Calibre', 'Our H-01 movement: 212 parts, 80 hours of power.', PH.movement],
  ['03', 'Assembly', 'One watchmaker builds your watch, start to finish.', PH.flatlay],
  ['04', 'Testing', '21 days of checks across six positions and three temperatures.', PH.hourglass],
]

function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section ref={ref} className="container-x relative py-24 sm:py-32">
      <div className="absolute bottom-24 left-5 top-24 w-px bg-white/10 sm:left-8 md:left-1/2">
        <motion.div style={{ height: h }} className="w-px bg-accent" />
      </div>
      <div className="space-y-24">
        {steps.map(([n, t, d, ph], i) => (
          <div key={n} className={`relative grid items-center gap-8 pl-8 md:grid-cols-2 md:gap-20 md:pl-0 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <span className="absolute left-[-5px] top-2 size-2.5 rounded-full bg-accent md:left-1/2 md:-translate-x-1/2" />
            <ImageReveal src={img(ph, 1000)} alt={t} className="aspect-[4/3] rounded-[28px]" />
            <Reveal>
              <p className="font-mono text-sm text-accent">{n}</p>
              <h3 className="h-display mt-2 text-5xl sm:text-6xl">{t}</h3>
              <p className="mt-4 max-w-sm text-paper-300">{d}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Craft() {
  return (
    <>
      <PageHeader eyebrow="Craft" title="Slow by design" italic={[2]}>
        <p className="mt-6 max-w-md text-paper-300">Six watchmakers. 1,200 watches a year. Never more.</p>
      </PageHeader>
      <section className="relative h-[70vh] overflow-hidden">
        <ParallaxImg src={img(PH.rock, 2000)} alt="Watch on a rock above a valley" className="absolute inset-0" amount={18} />
      </section>
      <section className="container-x py-24 sm:py-32">
        <ScrollText text="We could build faster. We could build more. We would rather build a watch your grandchildren will still wind." className="h-display max-w-5xl text-4xl sm:text-6xl" />
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
          {[
            [1962, '', 'Founded in Geneva'],
            [212, '', 'Parts per calibre'],
            [80, 'h', 'Power reserve'],
            [1200, '', 'Watches a year'],
          ].map(([v, s, l]) => (
            <div key={l}>
              <p className="font-display text-5xl sm:text-6xl">
                <CountUp to={v} suffix={s} />
              </p>
              <p className="mt-1 text-sm text-paper-400">{l}</p>
            </div>
          ))}
        </div>
      </section>
      <Timeline />
      <section className="container-x pb-28 text-center">
        <p className="h-display text-5xl sm:text-7xl">
          Ready when <span className="italic text-accent">you are.</span>
        </p>
        <Button to="/configure" variant="light" className="mt-8">
          Build your Halden
        </Button>
      </section>
    </>
  )
}
