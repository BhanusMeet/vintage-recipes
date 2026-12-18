import { lazy, Suspense, useEffect, useState, Component } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useMemo, useRef } from 'react'
import { useData, whatsappLink, priceTag, amazonUrl } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { ChevronL, ChevronR } from '../Icons'
import { Mandala, Seal, Stamp, Watermarks } from '../Ornaments'
import { Em } from '../ui'

const Hero3D = lazy(() => import('./Hero3D'))
import HeroStage from './HeroStage'

class Boundary extends Component {
  state = { err: false }
  static getDerivedStateFromError() { return { err: true } }
  componentDidCatch(e) { console.warn('3D showcase unavailable:', e.message) }
  render() { return this.state.err ? this.props.fallback : this.props.children }
}

const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false } }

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
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.15])
  const stageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 70])
  const stageScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.9])
  const [i, setI] = useState(0)
  const [back, setBack] = useState(false)
  const [paused, setPaused] = useState(false)
  const product = mode === 'product' && featured.length > 0
  const items = product ? featured : slides
  const n = items.length
  const idx = n ? i % n : 0
  const setIdx = (k) => setI(k)
  useEffect(() => {
    if (paused || n < 2) return
    const t = setInterval(() => { setBack(false); setI((x) => (x + 1) % n) }, product ? 5500 : 7000)
    return () => clearInterval(t)
  }, [paused, n, product])
  if (!n) return null
  const cur = items[idx]
  // The text column always mirrors what the picture shows
  const NOTES = { 'c-pickles': 'Best with hot parathas & dal-chawal.', 'c-chutneys': 'Made fresh — order a day ahead.', 'c-chips': 'Best crunched with a cup of chai.' }
  let s = cur
  if (product) {
    const [base, flavour] = cur.name.split(' — ')
    const words = base.split(' ')
    const title = flavour ? `${base} *${flavour}*` : words.length > 1 ? `${words.slice(0, -1).join(' ')} *${words.at(-1)}*` : `*${base}*`
    const cat = cats.find((c) => c.id === cur.category)
    s = { id: cur.id, title, subtitle: cur.description, eyebrow: `${cat?.name || 'Heirloom'} · Recipe No. ${String(idx + 1).padStart(2, '0')}`, note: NOTES[cur.category] || 'Small batch, made with patience.', meta: [priceTag(cur.price), cur.weight].filter(Boolean).join('  ·  '), cur }
  }
  const fallback = <img src={resolveImg('art:pack|pickle|#0f5742|Mango Pickle|400g|front')} alt="Vintage Recipes mango pickle pouch" className="mx-auto h-full max-h-[460px] object-contain drop-shadow-2xl" />
  return (
    <section id="top" ref={heroRef} className="relative overflow-clip parchment grain" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {!product && (
        <AnimatePresence mode="popLayout">
          <motion.div key={s.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 0.22 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
            <img src={resolveImg(s.image)} alt="" className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>
      )}
      <div className="absolute inset-0 jaali opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/30" />
      <Watermarks items={[{ k: 'anise', cls: 'left-[3%] top-[8%] h-24 w-24 rotate-12' }, { k: 'chilli', cls: 'left-[38%] bottom-[10%] h-16 w-32 -rotate-12 hidden lg:block' }, { k: 'sil', cls: 'left-[4%] bottom-[8%] h-24 w-40 hidden md:block' }, { k: 'cardamom', cls: 'right-[4%] bottom-[4%] h-14 w-24 rotate-6' }]} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-4 px-5 pb-20 pt-10 md:px-8 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:pt-6">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="min-h-[300px] py-8">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <p className="font-deva mb-1 text-3xl text-gold">पीढ़ियों का स्वाद</p>
              <p className="eyebrow mb-5">{product ? s.eyebrow : 'Heirloom Recipes · Volume I · Relaunched'}</p>
              <h1 className="text-[2.8rem] font-semibold leading-[0.98] text-charcoal sm:text-6xl lg:text-[4.6rem]"><Em text={s.title} /></h1>
              <p className="mt-6 line-clamp-3 max-w-lg text-lg leading-relaxed text-charcoal/75">{s.subtitle}</p>
              {product && <p className="mt-4 font-display text-2xl font-bold text-maroon">{s.meta}</p>}
              <p className="font-hand mt-3 max-w-sm -rotate-1 text-2xl leading-tight text-maroon">{product ? <>“{s.note}” <span className="text-gold">— Nani</span></> : <>“Nani’s secret: never hurry the sun.” <span className="text-gold">— Batch No. 07</span></>}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {product ? (
                  <>
                    <a href={s.cur.inStock ? whatsappLink(s.cur, settings) : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!s.cur.inStock} className={`btn btn-primary ${s.cur.inStock ? '' : 'pointer-events-none opacity-45'}`}>Order on WhatsApp</a>
                    {amazonUrl(s.cur) && <a href={amazonUrl(s.cur)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Buy from Amazon</a>}
                    <a href="#shop" className="font-label text-[11px] uppercase tracking-[0.2em] text-maroon underline underline-offset-4">Full range →</a>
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
            <div className="mt-10 flex items-center gap-3">
              <button aria-label="Previous slide" onClick={() => { setBack(false); setI((x) => (x - 1 + n) % n) }} className="grid h-9 w-9 place-items-center border border-gold-soft hover:bg-charcoal hover:text-cream"><ChevronL size={16} /></button>
              <div className="flex gap-2">{items.map((sl, k) => <button key={sl.id} aria-label={`Slide ${k + 1}`} onClick={() => { setBack(false); setI(k) }} className={`h-1.5 rounded-full transition-all ${k === idx ? 'w-9 bg-maroon' : 'w-4 bg-gold-soft/50'}`} />)}</div>
              <button aria-label="Next slide" onClick={() => { setBack(false); setI((x) => (x + 1) % n) }} className="grid h-9 w-9 place-items-center border border-gold-soft hover:bg-charcoal hover:text-cream"><ChevronR size={16} /></button>
            </div>
          )}
        </motion.div>
        {product ? (
          <motion.div style={{ y: stageY, scale: stageScale }} className="relative h-[600px] sm:h-[640px]"><HeroStage featured={featured} idx={idx} setIdx={setIdx} back={back} setBack={setBack} /></motion.div>
        ) : (
        <div className="relative h-[430px] sm:h-[520px] lg:h-[600px]">
          <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-gold-soft/40 to-maroon/20 blur-2xl" />
          <Mandala className="absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 text-gold/40" />
          <div className="frame notch absolute inset-x-[6%] inset-y-[3%] !bg-transparent" aria-hidden="true" />
          <div className="absolute left-1/2 top-[5%] z-10 -translate-x-1/2 bg-cream px-4 font-label text-[10px] uppercase tracking-[0.3em] text-maroon">The Heirloom Pantry · Vol. I</div>
          <Stamp tone="red" flip className="absolute bottom-[14%] left-[9%] z-10 hidden sm:inline-block">100% Pure · No Preservatives</Stamp>
          <Seal className="absolute -right-1 top-2 h-24 w-24 sm:h-28 sm:w-28 z-10 drop-shadow-lg" />
          {webgl() ? (
            <Boundary fallback={fallback}><Suspense fallback={<div className="grid h-full place-items-center text-sm text-stone-500">Loading 3D showcase…</div>}><Hero3D /></Suspense></Boundary>
          ) : fallback}
        </div>
        )}
      </div>
      <div className="border-strip" aria-hidden="true" />
      <div className="relative overflow-hidden bg-maroon py-3 text-cream/90" aria-hidden="true">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-label text-xs uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, k) => <div key={k} className="flex gap-12">{['Sun-cured', 'हाथ से बना', 'Stone-ground', 'पारंपरिक स्वाद', 'Small batch', 'माँ के हाथ का', 'Since 1962', 'शुद्ध & देसी'].map((t) => <span key={t}>✦ {t}</span>)}</div>)}
        </div>
      </div>
    </section>
  )
}
