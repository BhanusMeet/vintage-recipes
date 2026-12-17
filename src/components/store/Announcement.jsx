import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useData } from '../../services/dataService'
import { XIcon } from '../Icons'

export default function Announcement() {
  const a = useData('announcement')
  const [i, setI] = useState(0)
  const [hidden, setHidden] = useState(() => sessionStorage.getItem('vr:annc-hidden') === '1')
  const msgs = (a.messages || []).filter(Boolean)
  useEffect(() => {
    if (msgs.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % msgs.length), 4200)
    return () => clearInterval(t)
  }, [msgs.length])
  if (!a.enabled || hidden || !msgs.length) return null
  const msg = msgs[i % msgs.length]
  return (
    <div style={{ background: a.bgColor, color: a.textColor }} className="relative z-[60] border-b border-gold-soft text-[12px] font-label uppercase tracking-[0.14em]">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-10 text-center">
        <AnimatePresence mode="wait">
          <motion.p key={msg} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="truncate">
            {msg}
            {a.link && <a href={a.link} className="ml-2 underline underline-offset-4 font-medium">{a.linkText || 'Learn more'}</a>}
          </motion.p>
        </AnimatePresence>
      </div>
      <button aria-label="Dismiss announcement" onClick={() => { setHidden(true); sessionStorage.setItem('vr:annc-hidden', '1') }}
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100"><XIcon size={16} /></button>
    </div>
  )
}
