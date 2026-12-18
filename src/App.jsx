import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { Footer, Navbar, ScrollProgress } from './components/layout/Layout'
import { Toasts } from './components/ui/Overlays'

const Home = lazy(() => import('./pages/Home'))
const Collection = lazy(() => import('./pages/Collection'))
const Product = lazy(() => import('./pages/Product'))
const Configure = lazy(() => import('./pages/Configure'))
const Craft = lazy(() => import('./pages/Craft'))
const Boutiques = lazy(() => import('./pages/Boutiques'))
const Checkout = lazy(() => import('./pages/Checkout'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Showcase = lazy(() => import('./pages/Showcase'))

function Loader() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-950">
      <div className="size-10 animate-spin rounded-full border-2 border-paper-200/20 border-t-accent" />
    </div>
  )
}

export default function App() {
  const location = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    window.__lenis = lenis
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
  }, [location.pathname])

  if (location.pathname === '/showcase')
    return (
      <Suspense fallback={<Loader />}>
        <Showcase />
      </Suspense>
    )

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <Suspense fallback={<Loader />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/collection" element={<Collection />} />
              <Route path="/watch/:id" element={<Product />} />
              <Route path="/configure" element={<Configure />} />
              <Route path="/craft" element={<Craft />} />
              <Route path="/boutiques" element={<Boutiques />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <Toasts />
    </>
  )
}
