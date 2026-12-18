import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { XIcon } from './Icons'
import { Divider } from './Ornaments'

export function Reveal({ children, delay = 0, y = 24, x = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

// *word* renders italic (used sparingly for the one phrase a heading turns on)
const KEY = /(\*[^*]+\*)/
export function Em({ text = '' }) {
  return String(text).split(KEY).map((t, i) => (i % 2 ? <em key={i}>{t.replace(/\*/g, '')}</em> : t)).filter(Boolean)
}

export function SectionHead({ eyebrow, title, intro, center = true }) {
  return (
    <div className={center ? 'mx-auto mb-16 max-w-2xl text-center' : 'mb-12 max-w-2xl'}>
      <Reveal y={12}><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
      <Reveal y={30} delay={0.08}><h2 className="text-[2.6rem] font-medium leading-[1.02] md:text-6xl"><Em text={title} /></h2></Reveal>
      {center && <Reveal y={0} delay={0.18}><Divider className="mt-7" /></Reveal>}
      {intro && <Reveal y={14} delay={0.24}><p className="mx-auto mt-6 max-w-lg leading-relaxed text-charcoal/65">{intro}</p></Reveal>}
    </div>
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
            className={`relative max-h-[92vh] w-full ${wide ? 'max-w-5xl' : 'max-w-2xl'} overflow-y-auto border border-gold/40 shadow-2xl ${dark ? 'bg-charcoal text-cream' : 'bg-cream'}`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center border border-charcoal/20 bg-cream/90 text-charcoal hover:bg-cream"><XIcon size={16} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
