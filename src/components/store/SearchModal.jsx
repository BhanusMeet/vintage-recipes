import { useEffect, useRef, useState } from 'react'
import { Modal } from '../ui'
import { useData, priceTag } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { SearchIcon } from '../Icons'

export default function SearchModal({ open, onClose, onPick }) {
  const products = useData('products')
  const blogs = useData('blogs')
  const [q, setQ] = useState('')
  const ref = useRef()
  useEffect(() => { if (open) { setQ(''); setTimeout(() => ref.current?.focus(), 80) } }, [open])
  const s = q.trim().toLowerCase()
  const pr = s ? products.filter((p) => (p.name + p.description).toLowerCase().includes(s)).slice(0, 6) : products.filter((p) => p.badge === 'Bestseller').slice(0, 4)
  const bl = s ? blogs.filter((b) => b.title.toLowerCase().includes(s)).slice(0, 3) : []
  return (
    <Modal open={open} onClose={onClose} label="Search">
      <div className="p-6 pt-12">
        <label className="relative block">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products & recipes…" className="w-full border border-gold-soft bg-cream py-4 pl-12 pr-4 font-serif text-xl outline-none focus:border-maroon" />
        </label>
        <p className="eyebrow mb-3 mt-6">{s ? 'Products' : 'Popular right now'}</p>
        <ul className="space-y-1">
          {pr.map((p) => (
            <li key={p.id}><button onClick={() => { onClose(); onPick({ type: 'product', item: p }) }} className="flex w-full items-center gap-4 rounded-xl p-2 text-left hover:bg-sand">
              <img src={resolveImg(p.frontImage)} alt="" className="h-14 w-14 border border-gold-soft bg-sand object-contain" />
              <span className="flex-1"><span className="block font-serif text-xl font-semibold leading-tight">{p.name}</span><span className="text-xs text-stone-500">{p.weight || 'Pouch'}</span></span>
              <span className="text-sm font-medium text-maroon">{priceTag(p.price)}</span>
            </button></li>
          ))}
          {s && !pr.length && <li className="py-3 text-sm text-stone-500">No products match “{q}”.</li>}
        </ul>
        {bl.length > 0 && <><p className="eyebrow mb-3 mt-6">Recipes</p><ul>{bl.map((b) => <li key={b.id}><button onClick={() => { onClose(); onPick({ type: 'blog', item: b }) }} className="w-full rounded-xl p-3 text-left font-serif text-xl hover:bg-sand">{b.title}</button></li>)}</ul></>}
      </div>
    </Modal>
  )
}
