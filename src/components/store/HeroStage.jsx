import { useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { priceTag } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { ChevronL, ChevronR } from '../Icons'

// Product showcase: one tall arch, one product, quiet captions. Content comes from Admin → Products ("Hero showcase").
export default function HeroStage({ featured, idx, setIdx, back, setBack }) {
  const n = featured.length
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 110, damping: 20 }), sy = useSpring(my, { stiffness: 110, damping: 20 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-5, 5]), rotX = useTransform(sy, [-0.5, 0.5], [4, -4])
  const tx = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const ref = useRef()
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5) }
  const onLeave = () => { mx.set(0); my.set(0) }
  if (!n) return null
  const p = featured[idx]
  const src = resolveImg(back && p.backImage ? p.backImage : p.frontImage)
  const go = (d) => { setBack(false); setIdx((idx + d + n) % n) }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative mx-auto flex h-full w-full max-w-[500px] flex-col items-center justify-center" style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative w-[70%]">
        <div className="arch-top relative aspect-[4/5.1] overflow-hidden border border-charcoal/15 bg-[radial-gradient(ellipse_at_50%_30%,#f9f6ee,#e6dfcd_75%)] shadow-[0_40px_60px_-34px_rgba(22,32,27,.55)]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img key={p.id + (back ? 'b' : 'f')} src={src} alt={`${p.name} ${back ? 'second view' : 'pack shot'}`}
              initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: tx }} className="absolute inset-0 h-full w-full object-contain px-1 pb-8 pt-14 scale-110 drop-shadow-[0_24px_20px_rgba(22,32,27,.35)]" />
          </AnimatePresence>
        </div>
        {p.backImage && (
          <button onClick={() => setBack((b) => !b)} aria-pressed={back} className="absolute -right-6 bottom-10 z-10 border border-charcoal/20 bg-cream px-3.5 py-2 font-label text-[10px] font-medium uppercase tracking-[0.18em] shadow-sm hover:bg-charcoal hover:text-cream">
            {back ? 'Pack shot' : 'Serving view'}
          </button>
        )}
      </motion.div>

      <div className="mt-8 flex max-w-full items-center gap-2 sm:gap-4">
        <button aria-label="Previous product" onClick={() => go(-1)} className="grid h-9 w-9 place-items-center border border-charcoal/20 hover:bg-charcoal hover:text-cream"><ChevronL size={14} /></button>
        <div className="flex gap-1.5 sm:gap-2">
          {featured.map((f, k) => (
            <button key={f.id} onClick={() => { setBack(false); setIdx(k) }} aria-label={f.name} aria-current={k === idx}
              className={`h-9 w-9 border bg-sand p-0.5 transition sm:h-11 sm:w-11 ${k === idx ? 'border-charcoal' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={resolveImg(f.frontImage)} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
        <button aria-label="Next product" onClick={() => go(1)} className="grid h-9 w-9 place-items-center border border-charcoal/20 hover:bg-charcoal hover:text-cream"><ChevronR size={14} /></button>
      </div>
      <p className="mt-4 font-label text-[11px] uppercase tracking-[0.2em] text-charcoal/55">{p.name} · {priceTag(p.price)}</p>
    </div>
  )
}
