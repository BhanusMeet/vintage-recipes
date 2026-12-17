import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useData, whatsappLink, priceTag, amazonUrl } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { Reveal, SectionHead, Modal } from '../ui'
import { Stamp, Watermarks } from '../Ornaments'
import { SearchIcon, WhatsAppIcon, CartIcon } from '../Icons'

const pad = (n) => String(n).padStart(2, '0')

export function Actions({ p, settings, full }) {
  const sold = !p.inStock
  const amazon = amazonUrl(p)
  return (
    <div className={`flex gap-2 ${full ? 'flex-col sm:flex-row' : 'flex-col'}`}>
      {amazon && (
        <a href={sold ? undefined : amazon} target="_blank" rel="noopener noreferrer" aria-disabled={sold}
          onClick={(e) => sold && e.preventDefault()} className={`btn btn-primary flex-1 !px-3 !py-2.5 !text-[10px] ${sold ? 'pointer-events-none opacity-45' : ''}`}>
          <CartIcon size={15} /> Buy from Amazon
        </a>
      )}
      <a href={sold ? undefined : whatsappLink(p, settings)} target="_blank" rel="noopener noreferrer" aria-disabled={sold}
        onClick={(e) => sold && e.preventDefault()} className={`btn flex-1 !px-3 !py-2.5 !text-[10px] bg-sage text-cream hover:brightness-110 ${sold ? 'pointer-events-none opacity-45' : ''}`}
        style={{ boxShadow: 'inset 0 0 0 2px #3A4D39, inset 0 0 0 3px #C59B27, 0 3px 0 #202e1f' }}>
        <WhatsAppIcon size={15} /> Order on WhatsApp
      </a>
    </div>
  )
}

// Apothecary / grocer catalogue card
function Card({ p, settings, onOpen, i }) {
  const [hover, setHover] = useState(false)
  return (
    <Reveal delay={(i % 4) * 0.07}>
      <article className="frame paper-card relative flex h-full flex-col p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_-16px_rgba(44,26,18,.55)]">
        <header className="relative z-[3] mb-2.5 flex items-center justify-between border-b border-gold-soft/60 pb-2 font-label text-[9px] uppercase tracking-[0.22em] text-maroon">
          <span>Est. Recipe No. {pad(i + 1)}</span><span className="text-gold">✦</span><span>{p.weight || 'Pouch'}</span>
        </header>
        <button onClick={() => onOpen(p)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}
          className="relative z-[3] block aspect-[4/5] overflow-hidden border border-gold-soft/70 bg-[radial-gradient(ellipse_at_50%_40%,#FBF5E6,#E8DBBC)] p-1" aria-label={`Quick view ${p.name}`}>
          <span className="relative block h-full w-full overflow-hidden border border-gold/40">
            <img src={resolveImg(p.frontImage)} alt={`${p.name} front`} loading="lazy" className={`absolute inset-0 h-full w-full object-contain p-2 drop-shadow-[0_14px_14px_rgba(44,26,18,.35)] transition-all duration-500 ${hover && p.backImage ? 'opacity-0 scale-105' : 'opacity-100'}`} />
            {p.backImage && <img src={resolveImg(p.backImage)} alt={`${p.name} alternate view`} loading="lazy" className={`absolute inset-0 h-full w-full object-contain p-2 drop-shadow-[0_14px_14px_rgba(44,26,18,.35)] transition-all duration-500 ${hover ? 'opacity-100' : 'opacity-0 scale-95'}`} />}
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-charcoal/85 py-2 text-center font-label text-[10px] tracking-[0.25em] text-cream transition-transform group-hover:translate-y-0 [article:hover_&]:translate-y-0">QUICK VIEW</span>
          </span>
          {p.badge && <Stamp tone={/new/i.test(p.badge) ? 'green' : 'red'} className="absolute left-2 top-3 z-[4]">{p.badge}</Stamp>}
          {!p.inStock && <Stamp tone="brass" flip className="absolute bottom-4 right-1 z-[4] !bg-cream/80 !text-[0.7rem]">Sold Out</Stamp>}
        </button>
        <div className="relative z-[3] flex flex-1 flex-col pt-3">
          <h3 className="text-center text-[1.7rem] font-semibold leading-tight">{p.name}</h3>
          <div className="my-2 flex items-center gap-2 text-gold" aria-hidden="true"><span className="h-px flex-1 bg-gold-soft/70" /><span className="text-xs">❖</span><span className="h-px flex-1 bg-gold-soft/70" /></div>
          <div className="mb-3 flex items-baseline justify-between">
            <span className="font-hand text-lg text-sage">{p.inStock ? 'fresh batch ✓' : 'next batch soon'}</span>
            <span className="font-display text-2xl font-bold text-maroon">{priceTag(p.price)}</span>
          </div>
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
          <div className="bg-sand p-5">
            <div className="frame relative aspect-[4/5] overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#FBF5E6,#E8DBBC)] p-2"><AnimatePresence mode="wait"><motion.img key={side} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} src={resolveImg(side === 'front' ? p.frontImage : p.backImage || p.frontImage)} alt={`${p.name} ${side}`} className="h-full w-full object-contain p-3 drop-shadow-[0_18px_16px_rgba(44,26,18,.35)]" /></AnimatePresence></div>
            <div className="mt-3 flex justify-center gap-2">
              {[['front', 'Pack'], ['back', 'Serving']].map(([s, l]) => <button key={s} onClick={() => setSide(s)} className={`border border-gold-soft px-4 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] ${side === s ? 'bg-charcoal text-cream' : 'bg-cream'}`}>{l}</button>)}
            </div>
          </div>
          <div className="flex flex-col p-7 md:p-9">
            <p className="eyebrow">{cat?.name || 'Vintage Recipes'}</p>
            <h2 className="mt-2 text-4xl font-semibold">{p.name}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="font-display text-3xl font-bold text-maroon">{priceTag(p.price)}</span>
              {p.weight && <span className="font-label text-[11px] uppercase tracking-[0.2em] text-charcoal/70">Net {p.weight}</span>}
              <Stamp tone={p.inStock ? 'green' : 'brass'}>{p.inStock ? 'In Stock' : 'Sold Out'}</Stamp>
              {p.badge && <Stamp tone="red" flip>{p.badge}</Stamp>}
            </div>
            <p className="mt-5 leading-relaxed text-charcoal/80">{p.description}</p>
            <p className="font-hand mt-4 -rotate-1 text-2xl text-maroon">“Best enjoyed with hot rotis &amp; chai.” — Nani</p>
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
    <section id="shop" className="relative scroll-mt-20 overflow-clip bg-sand/70 py-24 jaali">
      <Watermarks items={[{ k: 'sil', cls: 'right-[2%] top-16 h-24 w-40 hidden lg:block' }, { k: 'chilli', cls: 'left-[2%] top-24 h-14 w-28 -rotate-12 hidden lg:block' }, { k: 'cardamom', cls: 'left-[3%] bottom-10 h-14 w-24' }]} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="The Pantry Catalogue" deva="हमारा संग्रह" title="Our *Heirloom* range" intro="Fresh batches, new packaging. Order through Amazon or message us directly on WhatsApp." />
        <div className="mb-10 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="tablist" aria-label="Filter by category">
            {[{ id: 'all', name: 'All' }, ...cats].map((c) => (
              <button key={c.id} role="tab" aria-selected={category === c.id} onClick={() => setCategory(c.id)}
                className={`shrink-0 border px-4 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.16em] transition ${category === c.id ? 'border-maroon bg-maroon text-cream' : 'border-gold-soft bg-cream hover:border-maroon'}`}>{c.name}</button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search products</span>
            <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pickles, masalas…" className="w-full border border-gold-soft bg-cream py-2.5 pl-10 pr-4 text-sm outline-none placeholder:italic focus:border-maroon" />
          </label>
        </div>
        {list.length ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => <Card key={p.id} p={p} i={i} settings={settings} onOpen={onOpen} />)}
          </div>
        ) : (
          <div className="py-20 text-center"><p className="font-serif text-3xl">Nothing on this shelf yet.</p><button className="btn btn-ghost mt-5" onClick={() => { setCategory('all'); setQuery('') }}>Clear filters</button></div>
        )}
      </div>
    </section>
  )
}
