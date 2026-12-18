import { lazy, Suspense, useEffect, useMemo, useRef, useState, Component } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useData, whatsappLink, priceTag, amazonUrl } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { ChevronL, ChevronR } from '../Icons'
import { Em } from '../ui'
import HeroStage from './HeroStage'

const Hero3D = lazy(() => import('./Hero3D'))

class Boundary extends Component {
  state = { err: false }
  static getDerivedStateFromError() { return { err: true } }
  componentDidCatch(e) { console.warn('3D showcase unavailable:', e.message) }
  render() { return this.state.err ? this.props.fallback : this.props.children }
}
const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false } }

const TRUST = ['Small batch', 'Sun-cured', 'No preservatives', 'Since 1962']

export default function Hero() {
  const slides = useData('slides')
  const products = useData('products')
  const cats = useData('categories')
  const settings = useData('settings')
  const mode = settings.heroMode || 'product'
  const featured = useMemo(() => {
    const f = products.filter((p) => p.featured)
    return (f.length ? f : products.filter((p) => p.inStock)).slice(0, 6)
  }, [products])
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.2])
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 50])
  const [i, setI] = useState(0)
  const [back, setBack] = useState(false)
  const [paused, setPaused] = useState(false)
  const product = mode === 'product' && featured.length > 0
  const items = product ? featured : slides
  const n = items.length
  const idx = n ? i % n : 0
  useEffect(() => {
    if (paused || n < 2) return
    const t = setInterval(() => { setBack(false); setI((x) => (x + 1) % n) }, product ? 6000 : 7000)
    return () => clearInterval(t)
  }, [paused, n, product])
  if (!n) return null
  const cur = items[idx]

  let s = cur
  if (product) {
    const [base, flavour] = cur.name.split(' — ')
    const cat = cats.find((c) => c.id === cur.category)
    s = {
      id: cur.id, title: flavour ? `${base} *${flavour}*` : base, subtitle: cur.description,
      eyebrow: `${cat?.name || 'Heirloom'} — No. ${String(idx + 1).padStart(2, '0')}`,
      meta: [priceTag(cur.price), cur.weight].filter(Boolean).join('   |   '), cur,
    }
  }
  const step = (d) => { setBack(false); setI((x) => (x + d + n) % n) }
  const fallback = <img src={resolveImg(featured[0]?.frontImage)} alt="" className="mx-auto h-full max-h-[460px] object-contain" />

  return (
    <section id="top" ref={heroRef} className="parchment relative overflow-clip" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {!product && (
        <AnimatePresence mode="popLayout">
          <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 0.16 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
            <img src={resolveImg(s.image)} alt="" className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>
      )}
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-20 pt-10 md:px-10 lg:min-h-[700px] lg:grid-cols-[1.05fr_1fr] lg:pt-6">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="min-h-[320px] min-w-0 py-8">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <p className="eyebrow mb-6">{product ? s.eyebrow : 'Vintage Recipes — Necessarily luxurious'}</p>
              <h1 className="max-w-xl text-[3.1rem] font-medium leading-[0.98] text-charcoal sm:text-7xl lg:text-[5.6rem]"><Em text={s.title} /></h1>
              <p className="mt-7 line-clamp-3 max-w-md text-[1.05rem] leading-[1.75] text-charcoal/70">{s.subtitle}</p>
              {product && <p className="mt-6 font-label text-sm tracking-[0.12em] text-charcoal">{s.meta}</p>}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {product ? (
                  <>
                    <a href={s.cur.inStock ? whatsappLink(s.cur, settings) : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!s.cur.inStock} className={`btn btn-primary ${s.cur.inStock ? '' : 'pointer-events-none opacity-40'}`}>Order on WhatsApp</a>
                    {amazonUrl(s.cur) && <a href={amazonUrl(s.cur)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Buy from Amazon</a>}
                  </>
                ) : (
                  <>
                    {s.ctaText && <a href={s.ctaLink || '#shop'} className="btn btn-primary">{s.ctaText}</a>}
                    <a href="#story" className="btn btn-ghost">Our story</a>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
          {n > 1 && (
            <div className="mt-12 flex items-center gap-5">
              <button aria-label="Previous" onClick={() => step(-1)} className="grid h-9 w-9 place-items-center border border-charcoal/25 hover:bg-charcoal hover:text-cream"><ChevronL size={15} /></button>
              <p className="font-label text-xs tracking-[0.2em] text-charcoal/60"><span className="text-charcoal">{String(idx + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}</p>
              <button aria-label="Next" onClick={() => step(1)} className="grid h-9 w-9 place-items-center border border-charcoal/25 hover:bg-charcoal hover:text-cream"><ChevronR size={15} /></button>
            </div>
          )}
        </motion.div>
        {product ? (
          <motion.div style={{ y: stageY }} className="relative h-[560px] min-w-0 sm:h-[640px]"><HeroStage featured={featured} idx={idx} setIdx={setI} back={back} setBack={setBack} /></motion.div>
        ) : (
          <div className="relative h-[430px] sm:h-[520px] lg:h-[600px]">
            {webgl() ? (
              <Boundary fallback={fallback}><Suspense fallback={<div className="grid h-full place-items-center text-sm text-charcoal/50">Loading…</div>}><Hero3D /></Suspense></Boundary>
            ) : fallback}
          </div>
        )}
      </div>
      <div className="border-y border-charcoal/10 bg-cream/60">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-charcoal/10 sm:grid-cols-4">
          {TRUST.map((t) => <li key={t} className="py-4 text-center font-label text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/70">{t}</li>)}
        </ul>
      </div>
    </section>
  )
}
