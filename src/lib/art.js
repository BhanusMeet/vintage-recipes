// Procedural SVG artwork so the demo needs zero external image hosting.
// Any image field accepts either a normal URL (e.g. Cloudinary) or an "art:" spec:
//   art:pack|<kind>|<color>|<name>|<weight>|<front|back>
//   art:scene|<color1>|<color2>|<glyph>|<label>|<w>x<h>
const cache = new Map()
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const uri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)

const GLYPH = { pickle: '🫙', masala: '🌶️', gravy: '🍛', snack: '🥨', mango: '🥭', lemon: '🍋', garlic: '🧄', spice: '✨' }

function shade(hex, amt) {
  const n = parseInt(hex.replace('#', ''), 16)
  const c = (v) => Math.max(0, Math.min(255, v + amt))
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255)
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

function wrap(text, max) {
  const words = String(text).split(' ')
  const lines = []
  let cur = ''
  words.forEach((w) => {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w } else cur += ' ' + w
  })
  if (cur.trim()) lines.push(cur.trim())
  return lines.slice(0, 3)
}

function oldPack(name, weight) {
  const lines = wrap(name, 12)
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"><rect width="400" height="600" fill="#ECE3D2"/>
  <ellipse cx="200" cy="556" rx="130" ry="16" fill="#00000018"/>
  <path d="M82 70 Q200 52 318 70 L334 130 Q350 330 330 520 Q200 548 70 520 Q50 330 66 130 Z" fill="#d6d3cd"/>
  <rect x="96" y="190" width="208" height="230" fill="#fff"/><rect x="96" y="190" width="208" height="34" fill="#c62828"/>
  <text x="200" y="213" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="16" fill="#fff">VINTAGE RECIPES</text>
  ${lines.map((l, i) => `<text x="200" y="${290 + i * 34}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="28" fill="#222">${esc(l)}</text>`).join('')}
  <text x="200" y="400" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" fill="#444">Net wt. ${esc(weight)}</text></svg>`)
}

function pack(kind, color, name, weight, side) {
  if (side === 'old') return oldPack(name, weight)
  const dark = shade(color, -45), light = shade(color, 40)
  const lines = wrap(name, 14)
  const glyph = GLYPH[kind] || GLYPH.spice
  const front = side !== 'back'
  const title = lines.map((l, i) => `<text x="200" y="${300 + i * 42}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="36" fill="#FAF7F2">${esc(l)}</text>`).join('')
  const backText = front ? '' : `
    <text x="200" y="250" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#F5E6C8">INGREDIENTS</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="90" y="${280 + i * 22}" width="${220 - (i % 3) * 36}" height="6" rx="3" fill="#F5E6C8" opacity=".45"/>`).join('')}
    <rect x="130" y="440" width="140" height="60" rx="4" fill="#FAF7F2"/>
    ${Array.from({ length: 28 }, (_, i) => `<rect x="${138 + i * 4.6}" y="448" width="${i % 3 ? 2 : 3.2}" height="44" fill="#16201b"/>`).join('')}
    <text x="200" y="545" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#F5E6C8" opacity=".8">Made in small batches · Since 1962</text>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3EBDD"/><stop offset="1" stop-color="#E4D6BC"/></linearGradient>
    <linearGradient id="p" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".35" stop-color="${light}"/><stop offset=".65" stop-color="${color}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <radialGradient id="sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="400" height="600" fill="url(#bg)"/>
  <ellipse cx="200" cy="556" rx="130" ry="16" fill="url(#sh)"/>
  <path d="M82 70 Q200 52 318 70 L334 130 Q350 330 330 520 Q200 548 70 520 Q50 330 66 130 Z" fill="url(#p)"/>
  <path d="M82 70 Q200 52 318 70" stroke="#00000030" stroke-width="2" fill="none"/>
  <path d="M74 92 Q200 76 326 92" stroke="#ffffff55" stroke-width="2" fill="none" stroke-dasharray="3 5"/>
  <rect x="100" y="150" width="200" height="${front ? 300 : 360}" rx="10" fill="none" stroke="#cbb27a" stroke-width="1.5" opacity=".9"/>
  ${front ? `<circle cx="200" cy="205" r="34" fill="#FAF7F2" opacity=".95"/><text x="200" y="219" text-anchor="middle" font-size="38">${glyph}</text>
  <text x="200" y="266" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="5" fill="#F5E6C8">VINTAGE RECIPES</text>
  ${title}
  <line x1="150" y1="${310 + lines.length * 42}" x2="250" y2="${310 + lines.length * 42}" stroke="#cbb27a" stroke-width="1.5"/>
  <text x="200" y="${338 + lines.length * 42}" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="3" fill="#F5E6C8">AUTHENTIC · SMALL BATCH</text>
  <text x="200" y="430" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#FAF7F2">NET ${esc(weight)}</text>` : backText}
  <path d="M120 70 Q150 300 128 520" stroke="#ffffff" stroke-opacity=".12" stroke-width="22" fill="none"/>
</svg>`
  return uri(svg)
}

function scene(c1, c2, glyph, label, w = 1200, h = 800) {
  const g = GLYPH[glyph] || glyph || '✨'
  const dots = Array.from({ length: 18 }, (_, i) => {
    const x = (i * 197) % w, y = (i * 311) % h, r = 18 + ((i * 13) % 38)
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.04 + (i % 4) * 0.025}"/>`
  }).join('')
  const rings = [1, 2, 3, 4].map((i) => `<circle cx="${w * 0.78}" cy="${h * 0.5}" r="${i * Math.min(w, h) * 0.17}" fill="none" stroke="#cbb27a" stroke-opacity="${0.35 - i * 0.06}" stroke-width="1.5"/>`).join('')
  const big = Math.min(w, h) * 0.42
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>${dots}${rings}
  <text x="${w * 0.78}" y="${h * 0.5 + big * 0.35}" text-anchor="middle" font-size="${big}">${g}</text>
  ${label ? `<text x="${w * 0.07}" y="${h * 0.92}" font-family="Georgia,serif" font-style="italic" font-size="${Math.min(w, h) * 0.05}" fill="#FAF7F2" opacity=".7">${esc(label)}</text>` : ''}
</svg>`
  return uri(svg)
}

export function resolveImg(src) {
  if (!src) return resolveImg('art:scene|#0f3d2e|#8f7035|spice|Vintage Recipes|1200x800')
  // root-relative files (e.g. /products/x.webp) must respect the deploy base path
  if (src.startsWith('/') && !src.startsWith('//')) return import.meta.env.BASE_URL.replace(/\/$/, '') + src
  if (!src.startsWith('art:')) return src
  if (cache.has(src)) return cache.get(src)
  const [type, ...a] = src.slice(4).split('|')
  let out = src
  if (type === 'pack') out = pack(a[0], a[1] || '#0f3d2e', a[2] || 'Vintage', a[3] || '200g', a[4])
  else if (type === 'scene') {
    const [w, h] = (a[4] || '1200x800').split('x').map(Number)
    out = scene(a[0] || '#0f3d2e', a[1] || '#8f7035', a[2], a[3], w, h)
  }
  cache.set(src, out)
  return out
}

// Helper to draw the front label of the 3D jar to a canvas (used by Hero3D)
export function drawJarLabel(canvas, { title = 'Mango Pickle', sub = 'Aam ka Achaar', accent = '#0f3d2e', emoji = '🥭' } = {}) {
  const ctx = canvas.getContext('2d')
  const { width: W, height: H } = canvas
  ctx.fillStyle = '#F1E6CC'; ctx.fillRect(0, 0, W, H)
  // paper grain
  for (let i = 0; i < 4000; i++) { ctx.fillStyle = `rgba(120,80,40,${Math.random() * 0.05})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
  // repeated wrap: main label occupies the centre third, with a decorative band elsewhere
  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, H * 0.12); ctx.fillRect(0, H * 0.88, W, H * 0.12)
  ctx.strokeStyle = '#8f7035'; ctx.lineWidth = 3
  ctx.strokeRect(10, H * 0.12 + 14, W - 20, H * 0.76 - 28); ctx.lineWidth = 1; ctx.strokeRect(18, H * 0.12 + 22, W - 36, H * 0.76 - 44)
  const cx = W / 2
  ctx.textAlign = 'center'; ctx.fillStyle = accent
  ctx.font = '600 34px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('· VINTAGE RECIPES ·', cx, H * 0.27)
  ctx.beginPath(); ctx.arc(cx, H * 0.42, 52, 0, Math.PI * 2); ctx.fillStyle = accent; ctx.fill()
  ctx.font = '60px serif'; ctx.fillStyle = '#FAF7F2'; ctx.fillText(emoji, cx, H * 0.42 + 21)
  ctx.fillStyle = '#16201b'; ctx.font = 'italic 700 76px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(title, cx, H * 0.62)
  ctx.fillStyle = '#6f5526'; ctx.font = '500 32px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(sub, cx, H * 0.7)
  ctx.fillStyle = '#16201b'; ctx.font = '500 24px Inter, sans-serif'
  ctx.fillText('AUTHENTIC · SMALL BATCH · SINCE 1962', cx, H * 0.78)
  return canvas
}
