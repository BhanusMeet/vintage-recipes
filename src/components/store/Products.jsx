import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useData, whatsappLink, priceTag, amazonUrl } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, SectionHead, Modal } from '../ui'
import { SearchIcon, WhatsAppIcon, CartIcon } from '../Icons'

const pad = (n) => String(n).padStart(2, '0')

export function Actions({ p, settings, full }) {
  const sold = !p.inStock
  const amazon = amazonUrl(p)
  return (
    <div className={`flex gap-2 ${full ? 'flex-col sm:flex-row' : 'flex-col'}`}>
      <a href={sold ? undefined : whatsappLink(p, settings)} target="_blank" rel="noopener noreferrer" aria-disabled={sold}
        onClick={(e) => sold && e.preventDefault()} className={`btn btn-primary flex-1 !px-1 !py-2.5 !text-[9px] !gap-1.5 !tracking-[0.1em] sm:!px-3 sm:!py-3 sm:!text-[10px] sm:!gap-2 sm:!tracking-[0.18em] ${sold ? 'pointer-events-none opacity-40' : ''}`}>
        <WhatsAppIcon size={14} /> {full ? 'Order on WhatsApp' : <><span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">Order on WhatsApp</span></>}
      </a>
      {amazon && (
        <a href={sold ? undefined : amazon} target="_blank" rel="noopener noreferrer" aria-disabled={sold}
          onClick={(e) => sold && e.preventDefault()} className={`btn btn-gold flex-1 !px-1 !py-2.5 !text-[9px] !gap-1.5 !tracking-[0.1em] sm:!px-3 sm:!py-3 sm:!text-[10px] sm:!gap-2 sm:!tracking-[0.18em] ${sold ? 'pointer-events-none opacity-40' : ''}`}>
          <CartIcon size={14} /> {full ? 'Buy from Amazon' : <><span className="sm:hidden">Amazon</span><span className="hidden sm:inline">Buy from Amazon</span></>}
        </a>
      )}
    </div>
  )
}

function Card({ p, settings, onOpen, i }) {
  const [hover, setHover] = useState(false)
  return (
    <Reveal delay={(i % 4) * 0.06}>
      <article className="group flex h-full flex-col border border-charcoal/10 bg-[#faf8f1] transition duration-500 hover:border-charcoal/30 hover:shadow-[0_26px_40px_-30px_rgba(22,32,27,.5)]">
        <button onClick={() => onOpen(p)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
          className="relative block aspect-[4/5] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#f7f3e8,#e5deca)]" aria-label={`Quick view ${p.name}`}>
          <img src={resolveImg(p.frontImage)} alt={`${p.name} front`} loading="lazy" className={`absolute inset-0 h-full w-full object-contain p-2 sm:p-5 drop-shadow-[0_18px_16px_rgba(22,32,27,.28)] transition-all duration-700 ${hover && p.backImage ? 'scale-95 opacity-0' : 'opacity-100'}`} />
          {p.backImage && <img src={resolveImg(p.backImage)} alt={`${p.name} serving view`} loading="lazy" className={`absolute inset-0 h-full w-full object-contain p-2 sm:p-5 drop-shadow-[0_18px_16px_rgba(22,32,27,.28)] transition-all duration-700 ${hover ? 'opacity-100' : 'scale-105 opacity-0'}`} />}
          {p.badge && <span className="absolute left-1.5 top-1.5 border border-charcoal/20 bg-cream/90 px-1.5 py-0.5 font-label text-[8px] font-medium uppercase tracking-[0.1em] text-charcoal sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.16em]">{p.badge}</span>}
          {!p.inStock && <span className="absolute bottom-1.5 right-1.5 bg-charcoal px-1.5 py-0.5 font-label text-[8px] sm:bottom-auto sm:right-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px] font-medium uppercase tracking-[0.16em] text-cream">Sold out</span>}
        </button>
        <div className="flex flex-1 flex-col p-2.5 sm:p-5">
          <p className="font-label text-[9px] uppercase tracking-[0.14em] text-charcoal/50 sm:text-[10px] sm:tracking-[0.22em]">No. {pad(i + 1)}{p.weight ? ` · ${p.weight}` : ''}</p>
          <h3 className="mt-1 text-[1.15rem] font-medium leading-[1.1] sm:mt-2 sm:text-[1.75rem] sm:leading-[1.08]">{p.name}</h3>
          <p className="mb-3 mt-1 font-label text-sm font-medium tracking-wide text-charcoal sm:mb-5 sm:mt-2 sm:text-lg">{priceTag(p.price)}</p>
          <div className="mt-auto"><Actions p={p} settings={settings} /></div>
        </div>
      </article>
    </Reveal>
  )
}

export function QuickView({ p, onClose }) {
  const settings = useData('settings')
  const cats = useData('categories')
  const [side, setSide] = useState('front')
  const [last, setLast] = useState(null)
  if (p && last !== p.id) { setLast(p.id); setSide('front') }
  const cat = p && cats.find((c) => c.id === p.category)
  return (
    <Modal open={!!p} onClose={onClose} wide label="Product quick view">
      {p && (
        <div className="grid md:grid-cols-2">
          <div className="bg-sand p-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#f7f3e8,#e5deca)]"><AnimatePresence mode="wait"><motion.img key={side} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} src={resolveImg(side === 'front' ? p.frontImage : p.backImage || p.frontImage)} alt={`${p.name} ${side}`} className="h-full w-full object-contain p-3 drop-shadow-[0_18px_16px_rgba(22,32,27,.35)]" /></AnimatePresence></div>
            <div className="mt-3 flex justify-center gap-2">
              {[['front', 'Pack'], ['back', 'Serving']].map(([s, l]) => <button key={s} onClick={() => setSide(s)} className={`border border-charcoal/25 px-4 py-2 font-label text-[10px] uppercase tracking-[0.2em] ${side === s ? 'bg-charcoal text-cream' : 'bg-cream'}`}>{l}</button>)}
            </div>
          </div>
          <div className="flex flex-col p-7 md:p-9">
            <p className="eyebrow">{cat?.name || 'Vintage Recipes'}</p>
            <h2 className="mt-3 text-5xl font-medium">{p.name}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="font-label text-2xl font-medium">{priceTag(p.price)}</span>
              {p.weight && <span className="font-label text-[11px] uppercase tracking-[0.2em] text-charcoal/70">Net {p.weight}</span>}
              <span className="border border-charcoal/25 px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.16em]">{p.inStock ? 'In stock' : 'Sold out'}</span>
              {p.badge && <span className="bg-charcoal px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.16em] text-cream">{p.badge}</span>}
            </div>
            <p className="mt-6 leading-[1.8] text-charcoal/75">{p.description}</p>
            <div className="mt-auto pt-7"><Actions p={p} settings={settings} full /></div>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default function Products({ category, setCategory, query, setQuery, onOpen }) {
  const products = useData('products')
  const cats = useData('categories')
  const settings = useData('settings')
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => (category === 'all' || p.category === category) && (!q || (p.name + ' ' + p.description).toLowerCase().includes(q)))
  }, [products, category, query])
  return (
    <section id="shop" className="relative scroll-mt-20 overflow-clip bg-sand/60 py-28">
      <div className="relative mx-auto max-w-7xl px-3 sm:px-5 md:px-10">
        <SectionHead eyebrow="The shelf" title="The full *range*" intro="Fresh batches, new packaging. Order through Amazon or message us directly on WhatsApp." />
        <div className="mb-10 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="tablist" aria-label="Filter by category">
            {[{ id: 'all', name: 'All' }, ...cats].map((c) => (
              <button key={c.id} role="tab" aria-selected={category === c.id} onClick={() => setCategory(c.id)}
                className={`shrink-0 border px-5 py-2.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] transition ${category === c.id ? 'border-charcoal bg-charcoal text-cream' : 'border-charcoal/20 bg-transparent hover:border-charcoal'}`}>{c.name}</button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search products</span>
            <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pickles, masalas…" className="w-full border border-charcoal/20 bg-transparent py-3 pl-10 pr-4 text-sm outline-none placeholder:text-charcoal/40 focus:border-charcoal" />
          </label>
        </div>
        {list.length ? (
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => <Card key={p.id} p={p} i={i} settings={settings} onOpen={onOpen} />)}
          </div>
        ) : (
          <div className="py-20 text-center"><p className="font-serif text-3xl">Nothing on this shelf yet.</p><button className="btn btn-ghost mt-5" onClick={() => { setCategory('all'); setQuery('') }}>Clear filters</button></div>
        )}
      </div>
    </section>
  )
}
