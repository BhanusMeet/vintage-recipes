import { useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { priceTag } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Mandala, Seal, Stamp, StarAnise, Cardamom, Chilli } from '../Ornaments'
import { ChevronL, ChevronR } from '../Icons'

// Product-image showcase: the hero centrepiece. Pulls from Admin → Products (toggle "Show in hero").
export default function HeroStage({ featured, idx, setIdx, back, setBack }) {
  const n = featured.length
  // mouse parallax tilt
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 18 }), sy = useSpring(my, { stiffness: 120, damping: 18 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-9, 9]), rotX = useTransform(sy, [-0.5, 0.5], [7, -7])
  const tx = useTransform(sx, [-0.5, 0.5], [-10, 10]), ty = useTransform(sy, [-0.5, 0.5], [-8, 8])
  const ref = useRef()
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5) }
  const onLeave = () => { mx.set(0); my.set(0) }

  if (!n) return null
  const p = featured[idx]
  const src = resolveImg(back && p.backImage ? p.backImage : p.frontImage)
  const go = (d) => { setBack(false); setIdx((idx + d + n) % n) }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className="relative mx-auto flex h-full w-full max-w-[520px] flex-col items-center justify-center py-4" style={{ perspective: 1200 }}>
      {/* slow mandala halo */}
      <Mandala className="absolute left-1/2 top-[44%] h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 text-gold/35" spin={160} />

      {/* floating spice line-art */}
      {[
        [StarAnise, 'left-[-2%] top-[10%] h-16 w-16 text-gold', 7, 0],
        [Chilli, 'right-[-4%] top-[42%] h-10 w-20 text-maroon/70', 6, 1.2],
        [Cardamom, 'left-[0%] bottom-[24%] h-10 w-16 text-sage', 8, 0.6],
        [StarAnise, 'right-[4%] bottom-[16%] h-10 w-10 text-gold-soft', 9, 2],
      ].map(([A, cls, d, delay], k) => (
        <motion.div key={k} className={`pointer-events-none absolute z-20 ${cls}`} animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }} transition={{ duration: d, repeat: Infinity, ease: 'easeInOut', delay }}><A className="h-full w-full" /></motion.div>
      ))}

      <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative w-[64%]">
        {/* modern offset block behind the arch */}
        <div className="arch-top absolute inset-0 translate-x-4 translate-y-4 bg-maroon/90" aria-hidden="true" />
        <div className="arch-top absolute inset-0 translate-x-2 translate-y-2 border border-gold-soft" aria-hidden="true" />
        {/* the arch window */}
        <div className="arch-top relative aspect-[4/4.9] overflow-hidden border border-gold-soft bg-sand p-2 shadow-[0_30px_50px_-24px_rgba(17,39,31,.6)]">
          <div className="arch-top relative h-full w-full overflow-hidden border border-gold/50 bg-[radial-gradient(ellipse_at_50%_35%,#FFF6DE,#EBDDBB_70%,#E2CFA3)]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={p.id + (back ? 'b' : 'f')} src={src} alt={`${p.name} ${back ? 'back' : 'front'} packaging`}
                initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ x: tx, y: ty }} className="absolute inset-0 h-full w-full object-contain px-1 pb-6 pt-8 scale-110 drop-shadow-[0_26px_22px_rgba(17,39,31,.38)]" />
            </AnimatePresence>
            
          </div>
        </div>

        {/* floating chips: stay off the 3D plane for crisp text */}
        <Seal className="absolute -right-10 -top-4 z-20 h-24 w-24 drop-shadow-lg" />
        <div className="absolute -left-12 bottom-10 z-20 -rotate-3 border border-gold-soft bg-cream px-4 py-2.5 shadow-lg" style={{ transform: 'translateZ(40px) rotate(-3deg)' }}>
          <p className="font-label text-[9px] uppercase tracking-[0.22em] text-maroon">{p.badge || 'Small batch'}</p>
          <p className="font-serif text-xl font-semibold leading-tight">{p.name}</p>
          <p className="font-display text-lg font-bold text-maroon">{priceTag(p.price)} {p.weight && <span className="font-label text-[9px] font-medium tracking-[0.18em] text-charcoal/60">· {p.weight}</span>}</p>
        </div>
        {p.backImage && (
          <button onClick={() => setBack((b) => !b)} className="absolute -right-10 bottom-16 z-20 rotate-3 border border-gold-soft bg-cream px-3 py-1.5 font-label text-[9px] uppercase tracking-[0.2em] shadow-md hover:bg-sand" aria-pressed={back}>
            {back ? '← Pack shot' : 'Another view ↻'}
          </button>
        )}
      </motion.div>

      {/* controls */}
      <div className="relative z-20 mt-8 flex items-center gap-3">
        <button aria-label="Previous product" onClick={() => go(-1)} className="grid h-8 w-8 place-items-center border border-gold-soft bg-cream hover:bg-charcoal hover:text-cream"><ChevronL size={14} /></button>
        <div className="flex gap-2">
          {featured.map((f, k) => (
            <button key={f.id} onClick={() => { setBack(false); setIdx(k) }} aria-label={f.name} aria-current={k === idx}
              className={`h-11 w-11 overflow-hidden border p-0.5 transition ${k === idx ? 'border-maroon bg-maroon' : 'border-gold-soft/70 bg-cream opacity-70 hover:opacity-100'}`}>
              <img src={resolveImg(f.frontImage)} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
        <button aria-label="Next product" onClick={() => go(1)} className="grid h-8 w-8 place-items-center border border-gold-soft bg-cream hover:bg-charcoal hover:text-cream"><ChevronR size={14} /></button>
      </div>
      <p className="font-hand mt-2 text-xl text-maroon">tap a pack to explore ✦</p>
    </div>
  )
}
