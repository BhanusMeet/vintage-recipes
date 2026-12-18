import { motion } from 'framer-motion'

// Hairline divider with a single small diamond — the only ornament used across the page.
export function Divider({ light = false, className = '' }) {
  const c = light ? '#d9c79a' : '#8f7035'
  return (
    <motion.div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true"
      initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0 }} whileInView={{ clipPath: 'inset(0 0% 0 0%)', opacity: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(90deg, transparent, ${c})` }} />
      <svg viewBox="0 0 10 10" className="h-2 w-2" fill={c}><path d="M5 0l5 5-5 5-5-5z" /></svg>
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(270deg, transparent, ${c})` }} />
    </motion.div>
  )
}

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
