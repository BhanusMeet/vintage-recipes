import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { XIcon } from './Icons'
import { Divider } from './Ornaments'

// Italic-accent text: *word* or known heritage words render as italic display serif
const KEY = /(\*[^*]+\*|\bAuthentic\b|\bHeirloom\b|\bHeritage\b|\bRecipes?\b)/
export function Em({ text = '' }) {
  return String(text).split(KEY).map((t, i) => (i % 2 ? <em key={i}>{t.replace(/\*/g, '')}</em> : t)).filter(Boolean)
}

export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function SectionHead({ eyebrow, title, intro, deva, center = true }) {
  return (
    <Reveal className={center ? 'text-center max-w-2xl mx-auto mb-12' : 'mb-10 max-w-2xl'}>
      {deva && <p className="font-deva mb-1 text-2xl text-gold">{deva}</p>}
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl font-semibold leading-[1.05]"><Em text={title} /></h2>
      {center && <Divider className="mt-5" />}
      {intro && <p className="mt-4 text-stone-600 leading-relaxed">{intro}</p>}
    </Reveal>
  )
}

export function Modal({ open, onClose, children, wide = false, dark = false, label = 'Dialog' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div role="dialog" aria-modal="true" aria-label={label}
            className={`relative w-full ${wide ? 'max-w-5xl' : 'max-w-2xl'} max-h-[92vh] overflow-y-auto shadow-2xl border ${dark ? 'bg-charcoal text-cream border-gold-soft' : 'bg-cream border-gold-soft'}`}
            initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-gold-soft bg-cream/80 text-charcoal hover:bg-cream"><XIcon size={18} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
