import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../Logo'
import { SearchIcon, UserIcon, MenuIcon, XIcon } from '../Icons'

const LINKS = [['Shop', '#shop'], ['Categories', '#categories'], ['Craft', '#craft'], ['Recipes', '#recipes'], ['Our Story', '#story'], ['Reels', '#reels']]

export default function Navbar({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-charcoal/10 bg-cream/90 backdrop-blur-xl' : 'border-transparent bg-cream/60 backdrop-blur-md'}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-10" aria-label="Main">
        <a href="#top" aria-label="Vintage Recipes — home" className="block"><Logo tone="green" className="h-10 sm:h-11" /></a>
        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}><a href={h} className="group relative font-label text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/75 transition-colors hover:text-charcoal">{l}<span className="absolute -bottom-1.5 left-0 h-px w-0 bg-charcoal transition-all duration-300 group-hover:w-full" /></a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button onClick={onSearch} aria-label="Search products" className="grid h-10 w-10 place-items-center hover:bg-sand"><SearchIcon size={19} /></button>
          <Link to="/admin" aria-label="Admin panel" title="Admin (demo)" className="grid h-10 w-10 place-items-center hover:bg-sand"><UserIcon size={19} /></Link>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-10 w-10 place-items-center hover:bg-sand md:hidden">{open ? <XIcon /> : <MenuIcon />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-charcoal/10 bg-cream md:hidden">
            {LINKS.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block px-6 py-4 font-serif text-2xl">{l}</a></li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
