import { RealWatch } from '../components/RealWatch'
import { Button } from '../components/ui/Controls'
import { watches } from '../data/watches'

export default function NotFound() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden pt-20 text-center">
      <div className="absolute inset-0 opacity-60">
        <RealWatch look={watches[0]} explode={0.55} diameter="min(36vmin, 340px)" className="absolute inset-0" />
      </div>
      <div className="pointer-events-none relative">
        <p className="h-display text-[30vw] leading-none text-paper-50/90 sm:text-[220px]">404</p>
        <p className="mt-2 font-display text-2xl italic text-paper-200">Lost track of time.</p>
        <Button to="/" variant="light" className="pointer-events-auto mt-6">
          Back home
        </Button>
      </div>
    </section>
  )
}
