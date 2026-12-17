import { useRef, useState } from 'react'
import { Modal } from '../ui'
import { uploadImage, create, update, remove, reorder, useData } from '../../services/dataService'
import { resolveImg } from '../../lib/art'
import { PlusIcon, EditIcon, TrashIcon, ArrowUp, ArrowDown } from '../Icons'

export const Field = ({ label, hint, children }) => (
  <label className="block"><span className="adm-label">{label}</span>{children}{hint && <span className="mt-1 block text-xs text-stone-400">{hint}</span>}</label>
)

export function ImageField({ label, value, onChange, aspect = 'aspect-video' }) {
  const ref = useRef(); const [err, setErr] = useState('')
  const onFile = async (e) => {
    const f = e.target.files[0]; if (!f) return
    try { setErr(''); onChange(await uploadImage(f)) } catch (x) { setErr(x.message) }
    e.target.value = ''
  }
  return (
    <div>
      <span className="adm-label">{label}</span>
      <div className="flex gap-3">
        <div className={`w-24 shrink-0 overflow-hidden rounded-lg bg-sand ${aspect === 'aspect-video' ? 'aspect-video' : 'aspect-[4/5]'}`}>{value && <img src={resolveImg(value)} alt="" className="h-full w-full object-cover" />}</div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <input className="adm-input" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… (Cloudinary / any URL)" />
          <button type="button" onClick={() => ref.current.click()} className="text-xs text-maroon underline underline-offset-2">Upload image</button>
          <input ref={ref} type="file" accept="image/*" hidden onChange={onFile} />
          {err && <p className="text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </div>
  )
}

export function Toggle({ checked, onChange, on = 'On', off = 'Off' }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-2.5">
      <span className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-emerald-600' : 'bg-stone-300'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-[22px]' : 'left-0.5'}`} /></span>
      <span className="text-sm">{checked ? on : off}</span>
    </button>
  )
}

export function Confirm({ open, title, body, onYes, onNo }) {
  return (
    <Modal open={open} onClose={onNo} label="Confirm">
      <div className="p-7 pt-10">
        <h3 className="text-3xl font-semibold">{title}</h3>
        <p className="mt-2 text-stone-600">{body}</p>
        <div className="mt-6 flex justify-end gap-3"><button className="btn btn-ghost" onClick={onNo}>Cancel</button><button className="btn !bg-red-700 text-white hover:!bg-red-800" onClick={onYes}>Delete</button></div>
      </div>
    </Modal>
  )
}

export const PageHead = ({ title, sub, action }) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div><h1 className="text-4xl font-semibold">{title}</h1>{sub && <p className="mt-1 text-sm text-stone-500">{sub}</p>}</div>{action}
  </div>
)

export const Toast = ({ msg }) => msg ? <div role="status" className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-charcoal px-5 py-2.5 text-sm text-cream shadow-xl">{msg}</div> : null

function renderField(f, item, set) {
  const v = item[f.key] ?? ''
  const common = { value: v, onChange: (e) => set({ ...item, [f.key]: f.type === 'number' ? e.target.value : e.target.value }) }
  switch (f.type) {
    case 'textarea': return <textarea className="adm-input" rows={f.rows || 3} {...common} />
    case 'number': return <input className="adm-input" type="number" min="0" {...common} />
    case 'date': return <input className="adm-input" type="date" {...common} />
    case 'image': return <ImageField label={f.label} aspect={f.aspect} value={item[f.key]} onChange={(val) => set({ ...item, [f.key]: val })} />
    case 'select': return <select className="adm-input" {...common}>{(f.options() || []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
    case 'toggle': return <Toggle checked={!!item[f.key]} onChange={(val) => set({ ...item, [f.key]: val })} on={f.on} off={f.off} />
    default: return <input className="adm-input" type="text" placeholder={f.placeholder} {...common} />
  }
}

// Generic CRUD manager driven by config.
export function CrudManager({ col, title, sub, noun, fields, blank, row, reorderable, validate }) {
  const items = useData(col)
  const [draft, setDraft] = useState(null)
  const [del, setDel] = useState(null)
  const [err, setErr] = useState('')
  const [toast, setToast] = useState('')
  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2000) }
  const save = () => {
    const bad = fields.find((f) => f.required && !String(draft[f.key] ?? '').trim())
    if (bad) return setErr(`${bad.label} is required`)
    const msg = validate?.(draft); if (msg) return setErr(msg)
    const clean = { ...draft }; fields.forEach((f) => { if (f.type === 'number') clean[f.key] = Number(clean[f.key] || 0) })
    items.some((i) => i.id === clean.id) ? update(col, clean.id, clean) : create(col, clean)
    setDraft(null); setErr(''); flash(`${noun} saved — live on the storefront`)
  }
  return (
    <div>
      <PageHead title={title} sub={sub} action={<button className="btn btn-primary" onClick={() => { setErr(''); setDraft(blank()) }}><PlusIcon size={16} /> Add {noun}</button>} />
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
        {items.length === 0 && <p className="p-10 text-center text-stone-500">No {noun.toLowerCase()}s yet. Add your first one.</p>}
        <ul className="divide-y divide-black/5">
          {items.map((it, i) => (
            <li key={it.id} className="flex items-center gap-4 p-4">
              {row(it)}
              <div className="ml-auto flex shrink-0 items-center gap-1">
                {reorderable && <><button aria-label="Move up" disabled={i === 0} onClick={() => reorder(col, i, i - 1)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-sand disabled:opacity-30"><ArrowUp size={16} /></button>
                  <button aria-label="Move down" disabled={i === items.length - 1} onClick={() => reorder(col, i, i + 1)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-sand disabled:opacity-30"><ArrowDown size={16} /></button></>}
                <button aria-label={`Edit ${noun}`} onClick={() => { setErr(''); setDraft({ ...it }) }} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-sand"><EditIcon size={16} /></button>
                <button aria-label={`Delete ${noun}`} onClick={() => setDel(it)} className="grid h-9 w-9 place-items-center rounded-lg text-red-700 hover:bg-red-50"><TrashIcon size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Modal open={!!draft} onClose={() => setDraft(null)} wide label={`${noun} form`}>
        {draft && (
          <form onSubmit={(e) => { e.preventDefault(); save() }} className="p-6 pt-10 md:p-8 md:pt-10">
            <h2 className="mb-6 text-3xl font-semibold">{items.some((i) => i.id === draft.id) ? `Edit ${noun}` : `New ${noun}`}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className={f.wide || f.type === 'textarea' || f.type === 'image' ? 'md:col-span-2' : ''}>
                  {f.type === 'image' ? renderField(f, draft, setDraft) : <Field label={f.label + (f.required ? ' *' : '')} hint={f.hint}>{renderField(f, draft, setDraft)}</Field>}
                </div>
              ))}
            </div>
            {err && <p role="alert" className="mt-4 text-sm text-red-700">{err}</p>}
            <div className="mt-7 flex justify-end gap-3"><button type="button" className="btn btn-ghost" onClick={() => setDraft(null)}>Cancel</button><button className="btn btn-primary">Save {noun.toLowerCase()}</button></div>
          </form>
        )}
      </Modal>
      <Confirm open={!!del} title={`Delete ${noun.toLowerCase()}?`} body={`“${del?.name || del?.title || ''}” will be removed from the live site. This can’t be undone (except via Reset in Settings).`}
        onNo={() => setDel(null)} onYes={() => { remove(col, del.id); setDel(null); flash(`${noun} deleted`) }} />
      <Toast msg={toast} />
    </div>
  )
}

export const Thumb = ({ src, tall }) => <img src={resolveImg(src)} alt="" className={`shrink-0 rounded-lg bg-sand object-cover ${tall ? 'h-16 w-12' : 'h-12 w-20'}`} />
