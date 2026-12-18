import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
// Old-India ornament kit: mandala, filigree divider, heritage seal, stamps, spice line-art watermarks.
const BRASS = '#b9823a', HALDI = '#dda862', SINDOOR = '#0f5742'

const petals = (n, r1, r2, w) => Array.from({ length: n }, (_, i) => (
  <path key={i} transform={`rotate(${(360 / n) * i} 200 200)`} d={`M200 ${200 - r1} C${200 + w} ${200 - (r1 + r2) / 2} ${200 + w} ${200 - r2 + 10} 200 ${200 - r2} C${200 - w} ${200 - r2 + 10} ${200 - w} ${200 - (r1 + r2) / 2} 200 ${200 - r1}Z`} />
))

export function Mandala({ className = '', spin = 120, stroke = 'currentColor' }) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke={stroke} strokeWidth="1" aria-hidden="true" style={{ animation: `spin ${spin}s linear infinite` }}>
      {[190, 170, 120, 70].map((r) => <circle key={r} cx="200" cy="200" r={r} strokeDasharray={r === 190 ? '2 6' : r === 120 ? '1 4' : undefined} />)}
      <g>{petals(24, 120, 185, 14)}</g><g>{petals(16, 70, 125, 16)}</g><g>{petals(8, 20, 72, 14)}</g>
      {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={200 + Math.cos((i / 48) * 6.2832) * 180} cy={200 + Math.sin((i / 48) * 6.2832) * 180} r="1.6" fill={stroke} stroke="none" />)}
      <circle cx="200" cy="200" r="8" fill={stroke} stroke="none" />
    </svg>
  )
}

export const Paisley = ({ className = '', fill = 'currentColor' }) => (
  <svg viewBox="0 0 24 26" className={className} aria-hidden="true">
    <path d="M12 1C21 3 24 15 15 22 8 27 0 22 3 14c1.500-4 5-5 6-8 .6-2 1.500-3.800 3-5z" fill={fill} />
    <path d="M12 8c4 1 6 6 2.500 10-2.500 2.500-6 1-6-2 0-2.500 2.500-3 3-5 .3-1.200.2-2.200.5-3z" fill="none" stroke="#F4ECD8" strokeWidth=".8" opacity=".7" />
    <circle cx="11" cy="15" r="1.300" fill="#F4ECD8" opacity=".8" />
  </svg>
)

// Filigree divider: scrolling vines + lotus + paisley, hairline brass
export function Divider({ light = false, className = '' }) {
  const c = light ? HALDI : BRASS
  return (
    <motion.div className={`flex items-center justify-center ${className}`} aria-hidden="true"
      initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0 }} whileInView={{ clipPath: 'inset(0 0% 0 0%)', opacity: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
      <svg viewBox="0 0 420 36" className="h-8 w-[min(100%,420px)]" fill="none" stroke={c} strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 18H150" /><path d="M270 18H414" />
        <path d="M150 18c-14 0-14-11-26-11-9 0-9 8-2 8M150 18c-14 0-14 11-26 11-9 0-9-8-2-8" />
        <path d="M270 18c14 0 14-11 26-11 9 0 9 8 2 8M270 18c14 0 14 11 26 11 9 0 9-8 2-8" />
        <path d="M100 18c-8-8-18-6-22 0M100 18c-8 8-18 6-22 0M320 18c8-8 18-6 22 0M320 18c8 8 18 6 22 0" />
        <g fill={c} stroke="none">
          <path d="M210 4c5 6 5 11 0 18-5-7-5-12 0-18z" /><path d="M210 30c-9-1-16-6-19-13 8-1 15 3 19 13zM210 30c9-1 16-6 19-13-8-1-15 3-19 13z" opacity=".8" />
          <path d="M196 14c-6 0-9 3-9 6 4 0 8-2 9-6zM224 14c6 0 9 3 9 6-4 0-8-2-9-6z" opacity=".6" /><circle cx="6" cy="18" r="2" /><circle cx="414" cy="18" r="2" />
        </g>
      </svg>
    </motion.div>
  )
}

export function Seal({ className = '', text = 'HANDCRAFTED · SMALL BATCH · SINCE 1962 · ' }) {
  return (
    <div className={`${/\babsolute\b/.test(className) ? '' : 'relative'} grid place-items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" style={{ animation: 'spin 50s linear infinite' }}>
        <defs><path id="sealc" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
        <circle cx="100" cy="100" r="96" fill={SINDOOR} /><circle cx="100" cy="100" r="92" fill="none" stroke={HALDI} strokeWidth="1.500" strokeDasharray="3 4" />
        <text fill="#F4ECD8" fontSize="14" letterSpacing="3.200" fontFamily="Cinzel,Georgia,serif"><textPath href="#sealc">{text.repeat(2)}</textPath></text>
      </svg>
      <div className="relative grid h-[56%] w-[56%] place-items-center rounded-full border border-gold-soft/70 bg-maroon-dark text-center text-cream">
        <div><p className="font-deva text-lg leading-none text-gold-soft">१९६२</p><p className="mt-0.5 font-label text-[9px] tracking-[0.2em]">EST.</p></div>
      </div>
    </div>
  )
}

export const Stamp = ({ children, tone = 'red', flip = false, className = '' }) => (
  <span className={`stamp stamp-${tone} ${flip ? 'stamp-r' : ''} ${className}`}>{children}</span>
)

export const ArchFrame = ({ className = '' }) => (
  <svg viewBox="0 0 300 420" className={className} fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    {[0, 12, 24].map((o, i) => <path key={o} d={`M${20 + o} 410V170C${20 + o} 90 ${90 + o / 2} 25 150 ${8 + o}c${60 - o / 2 - 20} ${17 - o} ${130 - o} 82 ${130 - o} 162V410`} stroke={i === 0 ? BRASS : HALDI} strokeWidth={i === 0 ? 1.800 : 1} opacity={1 - i * 0.25} strokeDasharray={i === 2 ? '2 5' : undefined} />)}
    <path d="M150 0l7 12h-14z" fill={BRASS} /><circle cx="150" cy="30" r="3" fill={BRASS} />
  </svg>
)

// ---------- hand-drawn spice line-art (watermarks) ----------
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
export const StarAnise = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} {...S} aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 50 50)`}><path d="M50 50C42 40 42 18 50 8c8 10 8 32 0 42z" /><path d="M50 44c-3-8-3-18 0-26" opacity=".6" /></g>)}
    <circle cx="50" cy="50" r="6" /><circle cx="50" cy="50" r="2" fill="currentColor" />
  </svg>
)
export const Cardamom = ({ className = '' }) => (
  <svg viewBox="0 0 120 70" className={className} {...S} aria-hidden="true">
    <path d="M8 36C30 6 92 6 112 36 92 64 30 64 8 36z" /><path d="M8 36c30-12 74-12 104 0M8 36c30 12 74 12 104 0M28 20c-4 10-4 20 0 30M52 14c-4 14-4 28 0 42M78 14c4 14 4 28 0 42M96 20c4 10 4 20 0 30" opacity=".7" />
    <path d="M112 36l6-3" />
  </svg>
)
export const Chilli = ({ className = '' }) => (
  <svg viewBox="0 0 140 70" className={className} {...S} aria-hidden="true">
    <path d="M14 56C40 66 92 54 118 26c6-8 6-14 2-17-4 0-8 4-12 8C86 40 44 44 14 56z" /><path d="M118 26c6-4 10-10 12-16M108 17c-3-5-2-9 2-11 4 0 6 3 6 6" /><path d="M30 54c28-4 56-14 78-32" opacity=".6" />
  </svg>
)
export const SilBatta = ({ className = '' }) => (
  <svg viewBox="0 0 160 100" className={className} {...S} aria-hidden="true">
    <path d="M10 70c0-6 6-10 14-10h112c8 0 14 4 14 10l-8 22c-1 3-4 4-8 4H26c-4 0-7-1-8-4z" /><path d="M24 68h112" opacity=".6" />
    <path d="M44 56c10-6 70-14 84-30 4-5 10-6 14-4 4 3 2 8-2 11-14 14-68 26-86 28z" /><path d="M138 24c2-6 8-10 14-8" />
    <circle cx="40" cy="78" r="1.600" /><circle cx="64" cy="82" r="1.600" /><circle cx="96" cy="80" r="1.600" /><circle cx="120" cy="82" r="1.600" />
  </svg>
)
export const Curry = ({ className = '' }) => (
  <svg viewBox="0 0 80 110" className={className} {...S} aria-hidden="true">
    <path d="M40 104V40" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M40 ${88 - i * 15}c-16-2-26-12-26-22 14 0 24 8 26 22z`} /><path d={`M40 ${88 - i * 15}c16-2 26-12 26-22-14 0-24 8-26 22z`} /></g>)}
    <path d="M40 40c-6-8-4-18 0-26 4 8 6 18 0 26z" />
  </svg>
)
export const Mango = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} {...S} aria-hidden="true">
    <path d="M50 14c24 0 42 18 37 46-3 22-24 34-42 28C26 82 12 60 18 38 22 22 34 14 50 14z" fill="currentColor" fillOpacity=".14" />
    <path d="M50 14c4-9 15-11 24-6-4 9-15 11-24 6z" fill="currentColor" fillOpacity=".3" /><path d="M50 14c-1-5 0-9 3-12" />
    <path d="M30 40c4-9 12-14 20-15M26 56c2 8 8 14 16 17" opacity=".6" />
  </svg>
)
export const Garlic = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} {...S} aria-hidden="true">
    <path d="M50 22C44 34 24 40 24 62c0 14 12 22 26 22s26-8 26-22c0-22-20-28-26-40z" fill="currentColor" fillOpacity=".14" />
    <path d="M50 22V8M50 24v58M38 36c-7 14-7 34 0 46M62 36c7 14 7 34 0 46" opacity=".7" /><path d="M42 84c2 6 14 6 16 0" />
  </svg>
)
const ART = { anise: StarAnise, cardamom: Cardamom, chilli: Chilli, sil: SilBatta, curry: Curry, mango: Mango, garlic: Garlic }
// Floating watermarks that drift at different speeds while the section scrolls past
function Drift({ progress, amount, children, cls, tone }) {
  const y = useTransform(progress, [0, 1], [-amount, amount])
  const r = useTransform(progress, [0, 1], [-amount / 5, amount / 5])
  return <motion.div style={{ y, rotate: r }} className={`absolute ${tone} ${cls}`}>{children}</motion.div>
}
export function Watermarks({ items, tone = 'text-gold/25' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map(({ k, cls }, i) => { const A = ART[k]; return <Drift key={i} progress={scrollYProgress} amount={reduce ? 0 : 30 + (i % 3) * 22} cls={cls} tone={tone}><A className="h-full w-full" /></Drift> })}
    </div>
  )
}

// SVG filter giving stamps a rough, inked edge (mounted once)
export const InkFilter = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" /></filter>
  </svg>
)
