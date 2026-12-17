// Data service layer.
// Components only talk to this module. Storage is delegated to an ADAPTER, so swapping
// LocalStorage -> Firebase Firestore (+ Cloudinary for images) means changing ONE line:
//   const adapter = USE_FIREBASE ? firebaseAdapter : localAdapter
// See ./firebaseAdapter.js for the Firestore/Cloudinary/Auth skeleton.
import { useSyncExternalStore } from 'react'
import { seed } from './seed'
import { localAdapter } from './localAdapter'
import { firebaseAdapter, firebaseEnabled } from './firebaseAdapter'

const adapter = firebaseEnabled ? firebaseAdapter : localAdapter

export const COLLECTIONS = ['announcement', 'slides', 'categories', 'products', 'blogs', 'reels', 'settings']

// In-memory cache, hydrated synchronously for first paint, then re-synced from the adapter.
let cache = adapter.loadSync ? adapter.loadSync(seed) : structuredClone(seed)
const listeners = new Set()
const emit = () => listeners.forEach((l) => l())
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }

adapter.readAll?.(seed).then((data) => { if (data) { cache = data; emit() } }).catch((e) => console.warn('[dataService] sync failed', e))
adapter.onExternalChange?.((data) => { cache = data; emit() })

const commit = (key, value) => {
  cache = { ...cache, [key]: value }
  emit()
  return Promise.resolve(adapter.write(key, value)).catch((e) => console.error('[dataService] write failed', e))
}

export const uid = (p = 'id') => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

// ---------- reads ----------
export const getData = (key) => cache[key]
export const useData = (key) => useSyncExternalStore(subscribe, () => cache[key])

// ---------- generic CRUD for list collections ----------
export const list = (col) => cache[col] || []
export const create = (col, item) => { const row = { ...item, id: item.id || uid(col[0]) }; commit(col, [...list(col), row]); return row }
export const update = (col, id, patch) => commit(col, list(col).map((r) => (r.id === id ? { ...r, ...patch } : r)))
export const remove = (col, id) => commit(col, list(col).filter((r) => r.id !== id))
export const reorder = (col, from, to) => {
  const arr = [...list(col)]
  if (to < 0 || to >= arr.length) return
  const [m] = arr.splice(from, 1); arr.splice(to, 0, m)
  return commit(col, arr)
}
export const upsert = (col, item) => (item.id && list(col).some((r) => r.id === item.id) ? update(col, item.id, item) : create(col, item))

// ---------- object collections ----------
export const saveObject = (key, value) => commit(key, value)

// ---------- reset ----------
export const resetAll = async () => {
  cache = structuredClone(seed)
  emit()
  await adapter.resetAll?.(seed)
}

// ---------- auth (demo; swap for Firebase Auth in firebaseAdapter) ----------
export const DEMO_CREDENTIALS = { email: 'admin@vintagerecipes.in', password: 'admin123' }
const authListeners = new Set()
export const auth = {
  current: () => adapter.auth.current(),
  login: async (email, password) => { const u = await adapter.auth.login(email, password); authListeners.forEach((l) => l()); return u },
  logout: async () => { await adapter.auth.logout(); authListeners.forEach((l) => l()) },
  subscribe: (fn) => { authListeners.add(fn); return () => authListeners.delete(fn) },
}
export const useAuth = () => useSyncExternalStore(auth.subscribe, () => auth.current())

// ---------- image upload (Cloudinary in firebase mode; data-URL locally) ----------
export const uploadImage = (file) => adapter.uploadImage(file)

// ---------- helpers ----------
export const whatsappLink = (product, settings) => {
  const tpl = product.whatsappMessage || settings.whatsappTemplate || 'Hi! I’d like to order {product}.'
  const hasPrice = Number(product.price) > 0
  const msg = (hasPrice ? tpl : tpl.replace(/\s*priced at ₹?\{price\}/i, '')).replaceAll('{product}', product.name).replaceAll('{weight}', product.weight || '').replaceAll('{price}', product.price).replace(/\(\)/g, '').replace(/\s+/g, ' ')
  const num = (product.whatsappNumber || settings.whatsapp || '').replace(/\D/g, '')
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}
// Amazon: explicit product link wins; otherwise a search for the product; null when hidden for this product
export const amazonUrl = (p) => (p.noAmazon ? null : p.amazonLink || `https://www.amazon.in/s?k=${encodeURIComponent('Vintage Recipes ' + p.name.replace(' — ', ' '))}`)
export const priceTag = (n) => (Number(n) > 0 ? `₹ ${Number(n).toLocaleString('en-IN')}/-` : 'Ask for price')
export const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')
