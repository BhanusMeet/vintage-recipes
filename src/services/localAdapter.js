// LocalStorage adapter — zero setup. Same interface a Firebase adapter must implement.
import { seed as SEED, SEED_VERSION } from './seed'
const PREFIX = 'vr:'
const SESSION_KEY = 'vr:session'
const KEYS = ['announcement', 'slides', 'categories', 'products', 'blogs', 'reels', 'settings']

// New default catalogue shipped? Discard stale locally-saved demo data once.
try { if (localStorage.getItem(PREFIX + 'seedVersion') !== SEED_VERSION) { KEYS.forEach((k) => localStorage.removeItem(PREFIX + k)); localStorage.setItem(PREFIX + 'seedVersion', SEED_VERSION) } } catch { /* ignore */ }

const read = (k) => { try { const v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : undefined } catch { return undefined } }

const loadAll = (seed) => {
  const out = {}
  KEYS.forEach((k) => { out[k] = read(k) ?? structuredClone(seed[k]) })
  return out
}

export const localAdapter = {
  loadSync: (seed) => loadAll(seed),
  readAll: async (seed) => loadAll(seed),
  write: async (key, value) => {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)) }
    catch (e) { alert('Storage full — try smaller/hosted images (use image URLs instead of uploads).'); throw e }
  },
  resetAll: async () => { KEYS.forEach((k) => localStorage.removeItem(PREFIX + k)) },
  // fire when another tab edits data, so the storefront tab updates live
  onExternalChange: (cb) => {
    window.addEventListener('storage', (e) => {
      if (e.key && e.key.startsWith(PREFIX) && e.key !== SESSION_KEY) {
        cb(loadAll(SEED))
      }
    })
  },
  auth: {
    current: () => localStorage.getItem(SESSION_KEY),
    login: async (email, password) => {
      if (email.trim().toLowerCase() === 'admin@vintagerecipes.in' && password === 'admin123') {
        localStorage.setItem(SESSION_KEY, email.trim().toLowerCase()); return email
      }
      throw new Error('Invalid email or password')
    },
    logout: async () => localStorage.removeItem(SESSION_KEY),
  },
  uploadImage: (file) => new Promise((res, rej) => {
    if (file.size > 600 * 1024) return rej(new Error('Image over 600KB — paste a hosted URL (e.g. Cloudinary) instead.'))
    const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file)
  }),
}
