import { useState } from 'react'
import Logo from '../Logo'
import { useData } from '../../services/dataService'
import { md } from '../../lib/markdown'
import { Modal } from '../ui'
import { InstagramIcon, FacebookIcon } from '../Icons'

const POLICIES = [['privacy', 'Privacy Policy'], ['terms', 'Terms & Conditions'], ['shipping', 'Shipping Policy'], ['refund', 'Refund & Return Policy']]

export default function Footer() {
  const s = useData('settings')
  const [policy, setPolicy] = useState(null)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const list = JSON.parse(localStorage.getItem('vr:newsletter') || '[]'); list.push({ email, at: new Date().toISOString() })
    localStorage.setItem('vr:newsletter', JSON.stringify(list)); setDone(true); setEmail('')
  }
  return (
    <footer className="relative bg-charcoal text-cream/75">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-10"><div className="relative grid gap-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo tone="peach" className="h-16 sm:h-20" />
          <p className="mt-6 max-w-md leading-relaxed text-cream/65">{s.footerDescription}</p>
          <form onSubmit={submit} className="mt-7 flex max-w-md gap-2">
            <label className="sr-only" htmlFor="nl">Email address</label>
            <input id="nl" type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setDone(false) }} placeholder="Your email for recipes & offers" className="min-w-0 flex-1 border border-cream/25 bg-transparent px-5 py-3.5 text-sm text-cream placeholder:text-cream/40 outline-none focus:border-gold-soft" />
            <button className="btn border-gold-soft bg-gold-soft text-charcoal hover:bg-cream hover:border-cream">Subscribe</button>
          </form>
          {done && <p role="status" className="mt-3 text-sm text-gold-soft">Thank you — you’re on the list ✦</p>}
        </div>
        <div>
          <h3 className="eyebrow !text-gold-soft mb-6">Explore</h3>
          <ul className="space-y-2.5 text-sm">{[['Shop', '#shop'], ['Categories', '#categories'], ['Recipes', '#recipes'], ['Our Story', '#story'], ['Reels', '#reels']].map(([l, h]) => <li key={h}><a className="transition-colors hover:text-cream" href={h}>{l}</a></li>)}</ul>
          <div className="mt-7 flex gap-3">
            {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center border border-cream/25 text-cream/80 transition hover:border-gold-soft hover:text-gold-soft"><InstagramIcon /></a>}
            {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center border border-cream/25 text-cream/80 transition hover:border-gold-soft hover:text-gold-soft"><FacebookIcon /></a>}
          </div>
        </div>
        <div>
          <h3 className="eyebrow !text-gold-soft mb-6">Legal & policies</h3>
          <ul className="space-y-2.5 text-sm">{POLICIES.map(([k, l]) => <li key={k}><button onClick={() => setPolicy(k)} className="text-left hover:text-gold-soft">{l}</button></li>)}</ul>
        </div>
      </div></div>
      <div className="border-t border-cream/10 py-7 text-center text-xs text-cream/50">
        <p>© {new Date().getFullYear()} {s.brandName}. All rights reserved.</p>
        <p className="mt-2 flex items-center justify-center gap-2 font-label text-[11px] uppercase tracking-[0.2em]">
          <span>Designed &amp; Developed by</span>
          <a href="https://www.instagram.com/buildwithmeett/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-gold-soft underline underline-offset-4 hover:text-cream">
            <InstagramIcon size={14} aria-hidden="true" />buildwithmeet
          </a>
        </p>
      </div>
      <Modal open={!!policy} onClose={() => setPolicy(null)} label="Policy">
        {policy && <div className="prose-vr p-8 pt-12 text-charcoal/85" dangerouslySetInnerHTML={{ __html: md(s.policies?.[policy] || '') }} />}
      </Modal>
    </footer>
  )
}
