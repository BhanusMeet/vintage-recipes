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
    <footer className="relative bg-charcoal text-gold-soft/90">
      <div className="border-strip" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8"><div className="frame frame-dark relative grid gap-12 p-8 md:grid-cols-[1.4fr_1fr_1fr] md:p-12">
        <div>
          <Logo tone="peach" className="h-16 sm:h-20" />
          <p className="font-deva mt-1 text-xl text-gold-soft">स्वाद वही, अंदाज़ नया</p>
          <p className="mt-3 max-w-md leading-relaxed text-gold-soft/75">{s.footerDescription}</p>
          <form onSubmit={submit} className="mt-7 flex max-w-md gap-2">
            <label className="sr-only" htmlFor="nl">Email address</label>
            <input id="nl" type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setDone(false) }} placeholder="Your email for recipes & offers" className="min-w-0 flex-1 border border-gold-soft/70 bg-transparent px-5 py-3 text-sm text-cream placeholder:text-gold-soft/50 placeholder:italic outline-none focus:border-gold-soft" />
            <button className="btn bg-gold-soft text-charcoal hover:bg-cream" style={{ boxShadow: 'inset 0 0 0 2px #dda862, inset 0 0 0 3px #11271f, 0 3px 0 #7a4f1a' }}>Subscribe</button>
          </form>
          {done && <p role="status" className="mt-3 text-sm text-gold-soft">Thank you — you’re on the list ✦</p>}
        </div>
        <div>
          <h3 className="eyebrow !text-gold-soft mb-5">Explore</h3>
          <ul className="space-y-2.5 text-sm">{[['Shop', '#shop'], ['Categories', '#categories'], ['Recipes', '#recipes'], ['Our Story', '#story'], ['Reels', '#reels']].map(([l, h]) => <li key={h}><a className="hover:text-cream" href={h}>{l}</a></li>)}</ul>
          <div className="mt-7 flex gap-3">
            {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft p-0.5 text-gold-soft hover:bg-gold-soft hover:text-charcoal"><InstagramIcon /></a>}
            {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full border border-gold-soft p-0.5 text-gold-soft hover:bg-gold-soft hover:text-charcoal"><FacebookIcon /></a>}
          </div>
        </div>
        <div>
          <h3 className="eyebrow !text-gold-soft mb-5">Legal & policies</h3>
          <ul className="space-y-2.5 text-sm">{POLICIES.map(([k, l]) => <li key={k}><button onClick={() => setPolicy(k)} className="text-left hover:text-gold-soft">{l}</button></li>)}</ul>
        </div>
      </div></div>
      <div className="pb-8 text-center text-xs text-gold-soft/70">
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
