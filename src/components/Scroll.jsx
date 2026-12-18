import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowUp } from './Icons'

// thin brass progress line pinned to the top of the viewport
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-maroon via-gold-soft to-lotus" />
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, y: 20, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center border border-gold-soft bg-maroon text-cream shadow-lg hover:bg-maroon-dark">
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// y-offset that drifts while `ref` crosses the viewport
export function useParallax(ref, amount = 40) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-amount, amount])
}

// image that glides inside its frame as you scroll
export function ParallaxImg({ src, alt = '', amount = 28, wrapperClass = '', className = '' }) {
  const ref = useRef(null)
  const y = useParallax(ref, amount)
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${wrapperClass}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y }} className={`-mt-[12%] h-[124%] w-full object-cover ${className}`} />
    </div>
  )
}

export function CountUp({ to, from = 0, suffix = '', duration = 1.8 }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [v, setV] = useState(reduce ? to : from)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(from, to, { duration, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, from, to, duration, reduce])
  return <span ref={ref}>{v}{suffix}</span>
}
