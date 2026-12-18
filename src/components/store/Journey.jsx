import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { useData, priceTag } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Mandala, StarAnise, Cardamom, Chilli, SilBatta, Curry, Mango, Garlic } from '../Ornaments'

// "The making of a jar": a pinned scene where scroll position drives the whole illustration.
// Copy below is editable placeholder storytelling — change freely.
const CHAPTERS = [
  { n: '१', title: 'Laid out under the sun', note: 'step one of four', body: 'Raw mangoes, chillies and garlic dry on open terraces until the water leaves and the flavour stays.' },
  { n: '२', title: 'Roasted, then ground by hand', note: 'step two of four', body: 'Fennel, fenugreek, mustard and hing are roasted whole and ground fresh for every batch.' },
  { n: '३', title: 'Folded into oil, packed in glass', note: 'step three of four', body: 'Everything is mixed by hand, cured slowly in oil and packed into clear jars, so you can see what you are buying.' },
  { n: '४', title: 'Sealed, numbered and sent', note: 'the last step', body: 'Each batch gets a number and a hand-pressed seal before it leaves our kitchen for yours.' },
]

const JAR = 'M70 40h60v14c0 6 24 14 24 34v124c0 14-10 20-24 20H70c-14 0-24-6-24-20V88c0-20 24-28 24-34z'

// spices that fly in and gather before falling into the jar
const FLY = [
  { A: StarAnise, c: 'text-gold', from: [-420, -240], ring: [-120, -110], rot: [-120, 18] },
  { A: Chilli, c: 'text-lotus', from: [430, -200], ring: [120, -60], rot: [140, -16] },
  { A: Cardamom, c: 'text-sage', from: [-440, 120], ring: [-135, 30], rot: [-80, 12] },
  { A: Curry, c: 'text-sage', from: [420, 180], ring: [118, 90], rot: [90, -8] },
  { A: StarAnise, c: 'text-gold-soft', from: [20, -420], ring: [20, -150], rot: [200, 40] },
  { A: Cardamom, c: 'text-gold', from: [-40, 440], ring: [-30, 128], rot: [60, -20] },
]

function Fly({ p, it }) {
  const x = useTransform(p, [0.22, 0.36, 0.46, 0.52], [it.from[0], it.ring[0], it.ring[0] * 0.85, 0])
  const y = useTransform(p, [0.22, 0.36, 0.46, 0.52], [it.from[1], it.ring[1], it.ring[1] * 0.85, 40])
  const scale = useTransform(p, [0.22, 0.36, 0.5, 0.54], [0.5, 1.15, 1, 0.12])
  const opacity = useTransform(p, [0.22, 0.28, 0.5, 0.54], [0, 1, 1, 0])
  const rotate = useTransform(p, [0.22, 0.54], it.rot)
  return (
    <motion.div style={{ x, y, scale, opacity, rotate }} className={`absolute left-1/2 top-[44%] -ml-8 -mt-8 h-16 w-16 ${it.c}`}>
      <it.A className="h-full w-full" />
    </motion.div>
  )
}

function Chapter({ p, i, c, ink, muted }) {
  const a = i / 4, b = (i + 1) / 4
  const first = i === 0, last = i === 3
  const opacity = useTransform(p, first ? [0, 0.015, b - 0.05, b] : last ? [a - 0.03, a + 0.05, 1] : [a - 0.03, a + 0.05, b - 0.05, b], first ? [1, 1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0])
  const y = useTransform(p, first ? [0, b - 0.05, b] : last ? [a - 0.03, a + 0.05, 1] : [a - 0.03, a + 0.05, b - 0.05, b], first ? [0, 0, -46] : last ? [46, 0, 0] : [46, 0, 0, -46])
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center" aria-hidden={false}>
      <motion.span style={{ color: muted }} className="font-deva text-[5.5rem] leading-none sm:text-[7rem] lg:text-[9rem]">{c.n}</motion.span>
      <motion.h2 style={{ color: ink }} className="-mt-2 max-w-md text-4xl font-semibold italic leading-[1.02] sm:text-5xl lg:text-[3.6rem]">{c.title}</motion.h2>
      <motion.p style={{ color: ink }} className="mt-4 max-w-md leading-relaxed opacity-80">{c.body}</motion.p>
      <motion.p style={{ color: muted }} className="font-hand mt-3 -rotate-1 text-2xl">{c.note} ✦</motion.p>
    </motion.div>
  )
}

function Stage({ p, product }) {
  // chapter 1: sun + produce
  const sunY = useTransform(p, [0, 0.14, 0.26, 0.34], ['115%', '0%', '-4%', '-70%'])
  const sunOp = useTransform(p, [0, 0.03, 0.26, 0.34], [0, 1, 1, 0])
  const sunRot = useTransform(p, [0, 0.4], [0, 220])
  const prodOp = useTransform(p, [0.05, 0.14, 0.24, 0.3], [0, 1, 1, 0])
  const prodY = useTransform(p, [0.05, 0.14, 0.3], [50, 0, -20])
  // chapter 2: mortar
  const mortarOp = useTransform(p, [0.28, 0.36, 0.5, 0.56], [0, 1, 1, 0])
  const mortarY = useTransform(p, [0.28, 0.36], [60, 0])
  // chapter 3: jar draws, fills, gets its lid
  const draw = useTransform(p, [0.5, 0.6], [0, 1])
  const liquid = useTransform(p, [0.58, 0.7], [250, 96])
  const lidY = useTransform(p, [0.68, 0.74], [-90, 0])
  const lidOp = useTransform(p, [0.68, 0.71], [0, 1])
  const jarOp = useTransform(p, [0.5, 0.53, 0.76, 0.82], [0, 1, 1, 0])
  const jarScale = useTransform(p, [0.74, 0.84], [1, 1.1])
  // chapter 4: real product + flash + seal
  const imgOp = useTransform(p, [0.77, 0.86], [0, 1])
  const imgScale = useTransform(p, [0.77, 0.92], [0.8, 1])
  const imgY = useTransform(p, [0.77, 0.92], [30, 0])
  const flash = useTransform(p, [0.75, 0.79, 0.87], [0, 0.95, 0])
  const sealY = useTransform(p, [0.86, 0.915], [-300, 0])
  const sealScale = useTransform(p, [0.86, 0.915, 0.945], [2.6, 0.9, 1])
  const sealRot = useTransform(p, [0.86, 0.915], [-50, -10])
  const sealOp = useTransform(p, [0.86, 0.872], [0, 1])
  const tagOp = useTransform(p, [0.93, 0.98], [0, 1])
  const skyBg = useTransform(p, [0, 0.3, 0.55, 0.78], ['#fbe3b0', '#f3d08a', '#ead9b5', '#f8efd9'])

  return (
    <div className="relative mx-auto aspect-[4/5] h-full max-h-[calc(100svh-150px)]">
      <div className="arch-top absolute inset-0 translate-x-3 translate-y-3 bg-maroon" aria-hidden="true" />
      <div className="arch-top absolute inset-0 translate-x-1.5 translate-y-1.5 border border-gold-soft" aria-hidden="true" />
      <motion.div style={{ backgroundColor: skyBg }} className="arch-top relative h-full w-full overflow-hidden border border-gold-soft shadow-[0_30px_50px_-24px_rgba(17,39,31,.6)]">
        {/* sun */}
        <motion.div style={{ y: sunY, opacity: sunOp }} className="absolute left-1/2 top-[6%] -ml-[30%] aspect-square w-[60%]">
          <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,#fff0b8,#f0b871_70%)] shadow-[0_0_80px_20px_rgba(240,184,113,.55)]" />
          <motion.div style={{ rotate: sunRot }} className="absolute inset-0"><Mandala className="h-full w-full text-gold" spin={9999} /></motion.div>
        </motion.div>
        {/* produce */}
        <motion.div style={{ opacity: prodOp, y: prodY }} className="absolute inset-x-0 bottom-[8%] flex items-end justify-center gap-[3%] px-[6%]">
          <Garlic className="h-[22%] w-[22%] text-gold" />
          <Mango className="h-[34%] w-[34%] text-maroon" />
          <Chilli className="mb-[3%] h-[14%] w-[26%] text-lotus" />
        </motion.div>
        {/* mortar */}
        <motion.div style={{ opacity: mortarOp, y: mortarY }} className="absolute inset-x-0 bottom-[8%] flex justify-center"><SilBatta className="w-[62%] text-maroon" /></motion.div>
        {/* flying spices */}
        {FLY.map((it, k) => <Fly key={k} p={p} it={it} />)}
        {/* jar */}
        <motion.svg viewBox="0 0 200 260" style={{ opacity: jarOp, scale: jarScale }} className="absolute left-1/2 top-1/2 h-[70%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <defs>
            <clipPath id="jarclip"><path d={JAR} /></clipPath>
            <linearGradient id="pickle" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c96a24" /><stop offset="1" stopColor="#7d2f14" /></linearGradient>
          </defs>
          <path d={JAR} fill="#fffaf0" fillOpacity=".5" />
          <g clipPath="url(#jarclip)">
            <motion.rect x="0" y="0" width="200" height="260" fill="url(#pickle)" style={{ y: liquid }} />
            <path d="M60 100v130" stroke="#fff" strokeOpacity=".28" strokeWidth="6" strokeLinecap="round" />
          </g>
          <motion.path d={JAR} fill="none" stroke="#b9823a" strokeWidth="3" strokeLinejoin="round" style={{ pathLength: draw }} />
          <motion.g style={{ y: lidY, opacity: lidOp }}>
            <rect x="62" y="14" width="76" height="30" rx="4" fill="#d9a05a" stroke="#7a4f1a" strokeWidth="2" />
            {[72, 82, 92, 102, 112, 122, 130].map((x) => <path key={x} d={`M${x} 18v22`} stroke="#7a4f1a" strokeOpacity=".5" />)}
          </motion.g>
        </motion.svg>
        {/* real product */}
        {product && (
          <motion.img src={resolveImg(product.frontImage)} alt={`${product.name} jar`} style={{ opacity: imgOp, scale: imgScale, y: imgY }}
            className="absolute inset-0 h-full w-full object-contain px-3 pb-10 pt-12 drop-shadow-[0_26px_22px_rgba(17,39,31,.4)]" />
        )}
        <motion.div style={{ opacity: flash }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff6de,#f0b871_60%,transparent)]" />
      </motion.div>
      {/* wax seal thumps down */}
      <motion.div style={{ y: sealY, scale: sealScale, rotate: sealRot, opacity: sealOp }} className="wax absolute -right-3 bottom-[12%] z-20 !h-24 !w-24 !text-[.62rem] !leading-tight sm:-right-8">
        <span>HAND<br />SEALED<br />№ 07</span>
      </motion.div>
      {product && (
        <motion.div style={{ opacity: tagOp }} className="absolute -left-2 bottom-[7%] z-20 -rotate-3 border border-gold-soft bg-cream px-4 py-2 shadow-lg sm:-left-8">
          <p className="font-serif text-xl font-semibold leading-tight text-charcoal">{product.name}</p>
          <p className="font-display text-lg font-bold text-maroon">{priceTag(product.price)}</p>
        </motion.div>
      )}
    </div>
  )
}

export default function Journey() {
  const products = useData('products')
  const product = products.find((x) => x.featured) || products[0]
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 })
  const [active, setActive] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setActive(Math.min(3, Math.max(0, Math.floor(v * 4)))))
  const bg = useTransform(p, [0, 0.3, 0.57, 0.7], ['#F4ECD8', '#f2e2b8', '#ece0c0', '#0d3a2d'])
  const ink = useTransform(p, [0.625, 0.65], ['#11271f', '#F4ECD8'])
  const muted = useTransform(p, [0.625, 0.65], ['#b9823a', '#f0b871'])
  const bigRot = useTransform(p, [0, 1], [0, 480])
  const hint = useTransform(p, [0, 0.05], [1, 0])
  const goTo = (k) => {
    const el = ref.current; if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((k + 0.5) / 4) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' })
  }

  if (reduce) {
    return (
      <section id="craft" className="parchment py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
          <div className="space-y-8">{CHAPTERS.map((c) => (
            <div key={c.n}><p className="font-deva text-5xl text-gold">{c.n}</p><h2 className="text-3xl font-semibold italic">{c.title}</h2><p className="mt-2 max-w-md text-charcoal/75">{c.body}</p></div>
          ))}</div>
          {product && <img src={resolveImg(product.frontImage)} alt={product.name} className="mx-auto max-h-[480px] object-contain" />}
        </div>
      </section>
    )
  }

  return (
    <section id="craft" ref={ref} className="relative h-[560vh]" aria-label="How a jar is made">
      <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-svh overflow-clip">
        <motion.div style={{ rotate: bigRot }} className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 text-gold/20" aria-hidden="true">
          <Mandala className="h-full w-full" spin={9999} />
        </motion.div>
        <div className="relative mx-auto grid h-full max-w-7xl items-center gap-4 px-5 pb-5 pt-[84px] md:px-8 lg:grid-cols-2 lg:gap-10">
          <div className="order-2 lg:order-1">
            <motion.p style={{ color: muted }} className="font-hand mb-2 text-2xl">the making of a jar</motion.p>
            <div className="relative h-[245px] sm:h-[290px] lg:h-[430px]">
              {CHAPTERS.map((c, i) => <Chapter key={c.n} p={p} i={i} c={c} ink={ink} muted={muted} />)}
            </div>
            <div className="mt-3 flex items-center gap-3" role="tablist" aria-label="Chapters">
              {CHAPTERS.map((c, k) => (
                <button key={c.n} role="tab" aria-selected={active === k} aria-label={`Step ${k + 1}: ${c.title}`} onClick={() => goTo(k)} className="group py-2">
                  <motion.span style={{ backgroundColor: muted }} className={`block h-1.5 rounded-full transition-all duration-500 ${active === k ? 'w-14 opacity-100' : 'w-6 opacity-40 group-hover:opacity-80'}`} />
                </button>
              ))}
              <motion.span style={{ opacity: hint, color: muted }} className="font-hand ml-2 text-xl">keep scrolling ↓</motion.span>
            </div>
          </div>
          <div className="order-1 h-[38svh] lg:order-2 lg:h-full lg:max-h-[calc(100svh-120px)]">
            <Stage p={p} product={product} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
