import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SearchIcon, UserIcon, MenuIcon, XIcon } from '../Icons'

const LINKS = [['Shop', '#shop'], ['Categories', '#categories'], ['Recipes', '#recipes'], ['Our Story', '#story'], ['Reels', '#reels']]

export default function Navbar({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/90 backdrop-blur-xl' : 'bg-cream/70 backdrop-blur-md'}`}>
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className="flex flex-col items-center leading-none text-maroon"><span className="whitespace-nowrap font-label text-[1rem] font-bold tracking-[0.2em] sm:text-[1.2rem]">VINTAGE RECIPES</span><span className="mt-1 font-hand text-sm tracking-wide text-gold">~ est. 1962 · hand-made ~</span></a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}><a href={h} className="group relative font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/80 hover:text-maroon">{l}<span className="absolute -bottom-1 left-0 h-px w-0 bg-maroon transition-all group-hover:w-full" /></a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <button onClick={onSearch} aria-label="Search products" className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand"><SearchIcon /></button>
          <Link to="/admin" aria-label="Admin panel" title="Admin (demo)" className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand"><UserIcon /></Link>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand md:hidden">{open ? <XIcon /> : <MenuIcon />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold-soft/40 bg-cream md:hidden">
            {LINKS.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block px-6 py-3.5 font-label text-sm uppercase tracking-[0.2em]">{l}</a></li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    <div className="h-[5px] border-y border-gold-soft/70" aria-hidden="true" />
    </header>
  )
}
