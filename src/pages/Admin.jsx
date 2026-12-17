import { useState } from 'react'
import { NavLink, Routes, Route, Link, Navigate } from 'react-router-dom'
import { useAuth, auth, DEMO_CREDENTIALS, useData, saveObject, resetAll, list } from '../services/dataService'
import { CrudManager, Field, Toggle, PageHead, Toast, Thumb, Confirm } from '../components/admin/kit'
import { ExternalIcon } from '../components/Icons'
import { inr } from '../services/dataService'

function Login() {
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setErr('')
    try { await auth.login(email, pw) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-maroon-dark via-maroon to-gold p-5">
      <form onSubmit={go} className="w-full max-w-md rounded-3xl bg-cream p-8 shadow-2xl">
        <p className="font-serif text-2xl font-bold tracking-[0.16em] text-maroon">VINTAGE RECIPES</p>
        <h1 className="mt-5 text-4xl font-semibold">Admin sign in</h1>
        <div className="mt-6 space-y-4">
          <Field label="Email"><input className="adm-input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></Field>
          <Field label="Password"><input className="adm-input" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} required /></Field>
        </div>
        {err && <p role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
        <button className="btn btn-primary mt-6 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <div className="mt-6 rounded-xl border border-dashed border-gold/50 bg-sand p-4 text-sm">
          <p className="eyebrow mb-2">Demo credentials</p>
          <p>Email: <code className="font-mono">{DEMO_CREDENTIALS.email}</code></p>
          <p>Password: <code className="font-mono">{DEMO_CREDENTIALS.password}</code></p>
          <button type="button" className="mt-2 text-xs text-maroon underline" onClick={() => { setEmail(DEMO_CREDENTIALS.email); setPw(DEMO_CREDENTIALS.password) }}>Fill automatically</button>
        </div>
        <Link to="/" className="mt-5 block text-center text-sm text-stone-500 hover:text-maroon">← Back to storefront</Link>
      </form>
    </div>
  )
}

const NAV = [['', 'Dashboard'], ['announcement', 'Announcement Bar'], ['slides', 'Hero Slideshow'], ['categories', 'Categories'], ['products', 'Products'], ['blogs', 'Blogs & Recipes'], ['reels', 'Insta Reels'], ['settings', 'Settings & Policies']]

function Dashboard() {
  const slides = useData('slides'); const cats = useData('categories'); const prods = useData('products'); const blogs = useData('blogs'); const reels = useData('reels'); const a = useData('announcement')
  const stats = [['Products', prods.length, 'products'], ['Categories', cats.length, 'categories'], ['Active banners', slides.length, 'slides'], ['Published blogs', blogs.length, 'blogs'], ['Reels', reels.length, 'reels']]
  const out = prods.filter((p) => !p.inStock).length
  return (
    <div>
      <PageHead title="Dashboard" sub="Everything you change here appears instantly on the live storefront." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map(([l, n, to]) => (
          <Link key={l} to={`/admin/${to}`} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <p className="font-serif text-5xl font-semibold text-maroon">{n}</p><p className="mt-1 text-xs uppercase tracking-wider text-stone-500">{l}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"><p className="eyebrow mb-2">Announcement bar</p><p className="text-lg">{a.enabled ? '● Live' : '○ Hidden'}</p><p className="mt-1 text-sm text-stone-500">{a.messages?.[0]}</p></div>
        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"><p className="eyebrow mb-2">Stock</p><p className="text-lg">{prods.length - out} in stock · {out} sold out</p><p className="mt-1 text-sm text-stone-500">Catalog value: {inr(prods.reduce((s, p) => s + Number(p.price), 0))} (sum of list prices)</p></div>
      </div>
    </div>
  )
}

function Announcement() {
  const a = useData('announcement')
  const [d, setD] = useState({ ...a, text: (a.messages || []).join('\n') })
  const [toast, setToast] = useState('')
  const save = () => {
    saveObject('announcement', { enabled: d.enabled, link: d.link, linkText: d.linkText, bgColor: d.bgColor, textColor: d.textColor, messages: d.text.split('\n').map((s) => s.trim()).filter(Boolean) })
    setToast('Announcement saved'); setTimeout(() => setToast(''), 1800)
  }
  return (
    <div>
      <PageHead title="Announcement Bar" sub="The ticker above the navbar. One message per line — they rotate automatically." />
      <div className="max-w-2xl space-y-5 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <Field label="Visibility"><Toggle checked={d.enabled} onChange={(v) => setD({ ...d, enabled: v })} on="Visible on site" off="Hidden" /></Field>
        <Field label="Messages (one per line)"><textarea rows={4} className="adm-input" value={d.text} onChange={(e) => setD({ ...d, text: e.target.value })} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Link URL" hint="e.g. #shop or https://…"><input className="adm-input" value={d.link || ''} onChange={(e) => setD({ ...d, link: e.target.value })} /></Field>
          <Field label="Link text"><input className="adm-input" value={d.linkText || ''} onChange={(e) => setD({ ...d, linkText: e.target.value })} /></Field>
          <Field label="Background colour"><input type="color" className="h-10 w-full cursor-pointer rounded-lg border border-stone-200" value={d.bgColor} onChange={(e) => setD({ ...d, bgColor: e.target.value })} /></Field>
          <Field label="Text colour"><input type="color" className="h-10 w-full cursor-pointer rounded-lg border border-stone-200" value={d.textColor} onChange={(e) => setD({ ...d, textColor: e.target.value })} /></Field>
        </div>
        <div style={{ background: d.bgColor, color: d.textColor }} className="rounded-lg py-2.5 text-center text-[13px]">{d.text.split('\n')[0] || 'Preview'} {d.link && <u className="ml-1">{d.linkText}</u>}</div>
        <button className="btn btn-primary" onClick={save}>Save changes</button>
      </div>
      <Toast msg={toast} />
    </div>
  )
}

const catOptions = () => list('categories').map((c) => ({ value: c.id, label: c.name }))

const Slides = () => <CrudManager col="slides" noun="Slide" title="Hero Slideshow" sub="Reorder with the arrows. First slide shows first." reorderable
  blank={() => ({ title: '', subtitle: '', ctaText: 'Shop now', ctaLink: '#shop', image: '' })}
  fields={[{ key: 'title', label: 'Title', required: true, wide: true }, { key: 'subtitle', label: 'Subtitle', type: 'textarea', rows: 2 }, { key: 'ctaText', label: 'CTA text' }, { key: 'ctaLink', label: 'CTA link' }, { key: 'image', label: 'Banner image', type: 'image' }]}
  row={(s) => <><Thumb src={s.image} /><div className="min-w-0"><p className="truncate font-medium">{s.title}</p><p className="truncate text-sm text-stone-500">{s.subtitle}</p></div></>} />

const Categories = () => <CrudManager col="categories" noun="Category" title="Categories" sub="Shown as cards in “Shop by category”."
  blank={() => ({ name: '', tagline: '', image: '' })}
  fields={[{ key: 'name', label: 'Name', required: true }, { key: 'tagline', label: 'Tagline' }, { key: 'image', label: 'Cover image', type: 'image', aspect: 'tall' }]}
  row={(c) => <><Thumb src={c.image} tall /><div><p className="font-medium">{c.name}</p><p className="text-sm text-stone-500">{c.tagline}</p></div></>} />

const Products = () => <CrudManager col="products" noun="Product" title="Products" sub="Full catalogue — prices in ₹."
  blank={() => ({ name: '', category: list('categories')[0]?.id || '', price: '', weight: '', frontImage: '', backImage: '', description: '', badge: '', inStock: true, amazonLink: '', noAmazon: false, whatsappNumber: '', whatsappMessage: '' })}
  validate={(d) => (Number(d.price) < 0 ? 'Price cannot be negative' : '')}
  fields={[
    { key: 'name', label: 'Product name', required: true }, { key: 'category', label: 'Category', type: 'select', options: catOptions, required: true },
    { key: 'price', label: 'Price (₹)', type: 'number', required: true, hint: 'Enter 0 to show “Ask for price”' }, { key: 'weight', label: 'Weight / net qty', placeholder: '200g' },
    { key: 'frontImage', label: 'Main image (pack shot)', type: 'image', aspect: 'tall' }, { key: 'backImage', label: 'Second image (back / serving)', type: 'image', aspect: 'tall' },
    { key: 'description', label: 'Description', type: 'textarea' }, { key: 'badge', label: 'Badge text', placeholder: 'Bestseller / New Packaging' },
    { key: 'inStock', label: 'Stock status', type: 'toggle', on: 'In Stock', off: 'Sold Out' }, { key: 'featured', label: 'Hero showcase', type: 'toggle', on: 'Shown in hero', off: 'Not in hero' },
    { key: 'amazonLink', label: 'Amazon link', wide: true, hint: 'Paste the product page URL. Blank = “Buy from Amazon” opens an Amazon search for this product.' }, { key: 'noAmazon', label: 'Amazon button', type: 'toggle', on: 'Hidden for this product', off: 'Shown' }, { key: 'whatsappNumber', label: 'WhatsApp number (optional)', hint: 'Digits with country code. Blank = site default.' },
    { key: 'whatsappMessage', label: 'WhatsApp message (optional)', hint: 'Use {product} {weight} {price}. Blank = site default.' },
  ]}
  row={(p) => <><Thumb src={p.frontImage} tall /><div className="min-w-0"><p className="truncate font-medium">{p.name} <span className="text-stone-400">· {p.weight}</span></p>
    <p className="text-sm text-stone-500">{Number(p.price) > 0 ? inr(p.price) : 'Ask for price'} · {list('categories').find((c) => c.id === p.category)?.name || '—'}</p></div>
    <span className={`ml-2 hidden rounded-full px-2.5 py-1 text-[11px] sm:inline ${p.inStock ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-800 text-white'}`}>{p.inStock ? 'In stock' : 'Sold out'}</span>
    {p.badge && <span className="hidden rounded-full bg-maroon/10 px-2.5 py-1 text-[11px] text-maroon md:inline">{p.badge}</span>}</>} />

const Blogs = () => <CrudManager col="blogs" noun="Article" title="Blogs & Recipes" sub="Content supports Markdown: ## headings, **bold**, - lists, 1. steps."
  blank={() => ({ title: '', cover: '', prepTime: '', date: new Date().toISOString().slice(0, 10), excerpt: '', content: '' })}
  fields={[{ key: 'title', label: 'Title', required: true, wide: true }, { key: 'prepTime', label: 'Prep time', placeholder: '25 min' }, { key: 'date', label: 'Date', type: 'date' }, { key: 'cover', label: 'Cover image', type: 'image' }, { key: 'excerpt', label: 'Short excerpt', type: 'textarea', rows: 2 }, { key: 'content', label: 'Content (Markdown)', type: 'textarea', rows: 12, required: true }]}
  row={(b) => <><Thumb src={b.cover} /><div className="min-w-0"><p className="truncate font-medium">{b.title}</p><p className="text-sm text-stone-500">{b.date} · {b.prepTime}</p></div></>} />

const Reels = () => <CrudManager col="reels" noun="Reel" title="Insta Reels" sub="Vertical 9:16 cards. Add an MP4 URL for hover-to-play previews."
  blank={() => ({ title: '', videoUrl: '', thumbnail: '', instagramUrl: '' })}
  fields={[{ key: 'title', label: 'Title / caption', required: true, wide: true }, { key: 'videoUrl', label: 'Video MP4 URL', wide: true, hint: 'Optional. Direct .mp4 link.' }, { key: 'thumbnail', label: 'Thumbnail image', type: 'image', aspect: 'tall' }, { key: 'instagramUrl', label: 'Instagram post URL', wide: true }]}
  row={(r) => <><Thumb src={r.thumbnail} tall /><div className="min-w-0"><p className="truncate font-medium">{r.title}</p><p className="truncate text-sm text-stone-500">{r.videoUrl ? 'Video + thumbnail' : 'Thumbnail only'}</p></div></>} />

function Settings() {
  const s = useData('settings')
  const [d, setD] = useState(structuredClone(s))
  const [toast, setToast] = useState(''); const [confirm, setConfirm] = useState(false)
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2000) }
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value })
  const pol = (k) => (e) => setD({ ...d, policies: { ...d.policies, [k]: e.target.value } })
  return (
    <div>
      <PageHead title="Site Settings & Policies" action={<button className="btn btn-primary" onClick={() => { saveObject('settings', d); flash('Settings saved') }}>Save all changes</button>} />
      <div className="space-y-6">
        <section className="grid gap-5 rounded-2xl border border-black/5 bg-white p-6 shadow-sm md:grid-cols-2">
          <h2 className="text-2xl font-semibold md:col-span-2">Brand & contact</h2>
          <Field label="Brand name"><input className="adm-input" value={d.brandName} onChange={set('brandName')} /></Field>
          <Field label="Hero centrepiece" hint="Product images (from Products → “Hero showcase”) or the 3D jar"><select className="adm-input" value={d.heroMode || 'product'} onChange={set('heroMode')}><option value="product">Product image showcase</option><option value="3d">3D glass jar</option></select></Field>
          <Field label="WhatsApp order number" hint="Digits with country code, e.g. 919876543210"><input className="adm-input" value={d.whatsapp} onChange={set('whatsapp')} /></Field>
          <Field label="Instagram URL"><input className="adm-input" value={d.instagram} onChange={set('instagram')} /></Field>
          <Field label="Facebook URL"><input className="adm-input" value={d.facebook} onChange={set('facebook')} /></Field>
          <div className="md:col-span-2"><Field label="Default WhatsApp message" hint="Placeholders: {product} {weight} {price}"><textarea rows={2} className="adm-input" value={d.whatsappTemplate} onChange={set('whatsappTemplate')} /></Field></div>
          <div className="md:col-span-2"><Field label="Footer description"><textarea rows={3} className="adm-input" value={d.footerDescription} onChange={set('footerDescription')} /></Field></div>
          <Field label="Story heading"><input className="adm-input" value={d.storyHeading} onChange={set('storyHeading')} /></Field>
          <Field label="Story text"><textarea rows={3} className="adm-input" value={d.storyBody} onChange={set('storyBody')} /></Field>
        </section>
        <section className="space-y-5 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">Policies <span className="text-sm font-normal text-stone-400">(Markdown)</span></h2>
          {[['privacy', 'Privacy Policy'], ['terms', 'Terms & Conditions'], ['shipping', 'Shipping Policy'], ['refund', 'Refund & Return Policy']].map(([k, l]) => (
            <Field key={k} label={l}><textarea rows={7} className="adm-input font-mono text-[13px]" value={d.policies?.[k] || ''} onChange={pol(k)} /></Field>
          ))}
        </section>
        <section className="rounded-2xl border border-red-200 bg-red-50/60 p-6">
          <h2 className="text-2xl font-semibold">Danger zone</h2>
          <p className="mt-1 text-sm text-stone-600">Restore every collection (products, banners, blogs, reels, policies, settings) to the original demo data.</p>
          <button className="btn mt-4 border-red-300 text-red-800 hover:bg-red-100" onClick={() => setConfirm(true)}>Reset to Default Demo Data</button>
        </section>
      </div>
      <Confirm open={confirm} title="Reset all data?" body="All your edits will be replaced by the default demo content." onNo={() => setConfirm(false)}
        onYes={async () => { await resetAll(); setConfirm(false); window.location.reload() }} />
      <Toast msg={toast} />
    </div>
  )
}

export default function Admin() {
  const user = useAuth()
  const [menu, setMenu] = useState(false)
  if (!user) return <Login />
  return (
    <div className="min-h-screen bg-[#f4f0e8] lg:flex">
      <aside className={`${menu ? 'block' : 'hidden'} fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-charcoal p-5 text-cream lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <p className="font-serif text-xl font-bold tracking-[0.14em] text-gold-soft">VINTAGE RECIPES</p>
        <p className="mb-6 text-[11px] uppercase tracking-widest text-cream/40">Admin panel</p>
        <nav className="space-y-1">
          {NAV.map(([to, l]) => <NavLink key={to} to={`/admin/${to}`} end onClick={() => setMenu(false)} className={({ isActive }) => `block rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-maroon text-cream' : 'text-cream/70 hover:bg-white/10'}`}>{l}</NavLink>)}
        </nav>
        <div className="absolute inset-x-5 bottom-5 space-y-2 text-sm">
          <Link to="/" target="_blank" className="flex items-center gap-2 text-cream/70 hover:text-gold-soft">View live site <ExternalIcon size={14} /></Link>
          <p className="truncate text-xs text-cream/40">{user}</p>
          <button onClick={() => auth.logout()} className="text-cream/70 underline hover:text-gold-soft">Sign out</button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-black/5 bg-[#f4f0e8]/90 px-4 py-3 backdrop-blur lg:hidden">
          <span className="font-serif font-bold tracking-widest text-maroon">ADMIN</span>
          <button className="btn btn-ghost !py-1.5" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>{menu ? 'Close' : 'Menu'}</button>
        </div>
        <main className="mx-auto max-w-5xl p-5 md:p-10">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="announcement" element={<Announcement />} />
            <Route path="slides" element={<Slides />} />
            <Route path="categories" element={<Categories />} />
            <Route path="products" element={<Products />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="reels" element={<Reels />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
