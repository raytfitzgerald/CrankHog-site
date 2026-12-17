/* pixel pets: drawn from shapes on a grid, then shaded and outlined in Night */
const PX = (() => {
  const NIGHT = '#111d36'
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const toHex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
  const mix = (h, t, k) => { const a = hex(h), b = hex(t); return toHex(a.map((v, i) => v + (b[i] - v) * k)) }
  const dark = (h, k = 0.28) => mix(h, '#0a1020', k)
  const lite = (h, k = 0.25) => mix(h, '#ffffff', k)
  const K = 3
  class G {
    constructor(w, h) { this.w = w; this.h = h; this.W = w * K; this.H = h * K; this.c = new Array(this.W * this.H).fill(null); this.flat = new Set() }
    f(x, y, col, flat) { if (x < 0 || y < 0 || x >= this.W || y >= this.H) return; const i = y * this.W + x; this.c[i] = col; if (flat) this.flat.add(i); else this.flat.delete(i) }
    fget(x, y) { return x < 0 || y < 0 || x >= this.W || y >= this.H ? null : this.c[y * this.W + x] }
    set(x, y, col, flat) { x = Math.floor(x); y = Math.floor(y); for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) this.f(x * K + i, y * K + j, col, flat) }
    rect(x, y, w, h, col, flat) { for (let j = Math.round(y * K); j < Math.round((y + h) * K); j++) for (let i = Math.round(x * K); i < Math.round((x + w) * K); i++) this.f(i, j, col, flat) }
    ell(cx, cy, rx, ry, col, flat) { for (let y = Math.floor((cy - ry) * K); y <= (cy + ry) * K; y++) for (let x = Math.floor((cx - rx) * K); x <= (cx + rx) * K; x++) { const dx = ((x + 0.5) / K - cx) / rx, dy = ((y + 0.5) / K - cy) / ry; if (dx * dx + dy * dy <= 1) this.f(x, y, col, flat) } }
    poly(pts, col, flat) {
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
      for (let y = Math.floor(Math.min(...ys) * K); y <= Math.max(...ys) * K; y++) for (let x = Math.floor(Math.min(...xs) * K); x <= Math.max(...xs) * K; x++) {
        const px = (x + 0.5) / K, py = (y + 0.5) / K; let ins = false
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins }
        if (ins) this.f(x, y, col, flat)
      }
    }
    line(x0, y0, x1, y1, col, flat) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * K * 2 || 1; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n; this.ell(x + 0.5, y + 0.5, 0.55, 0.55, col, flat) } }
    eye(x, y, size = 1) { const s = size * K; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const dx = i - (s - 1) / 2, dy = j - (s - 1) / 2; if (dx * dx + dy * dy <= (s / 2) ** 2 + 0.5) this.f(x * K + i, y * K + j, NIGHT, true) } this.f(x * K + 1, y * K + (size > 1 ? 1 : 0), '#ffffff', true); if (size > 1) this.f(x * K + 2, y * K + 1, '#ffffff', true) }
    finish() {
      const W = this.W, H = this.H, out = this.c.slice(), same = (x, y, c) => this.fget(x, y) === c
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x, col = this.c[i]; if (!col || this.flat.has(i)) continue
        if (!same(x, y + 2, col) || !same(x + 2, y + 1, col)) out[i] = dark(col, 0.32)
        else if (!same(x, y + 5, col)) out[i] = dark(col, 0.15)
        else if (!same(x, y - 2, col) || !same(x - 2, y, col)) out[i] = lite(col, 0.3)
        else if (!same(x, y - 4, col) && (x + y) % 2) out[i] = lite(col, 0.14)
      }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x; if (this.c[i]) continue
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const v = this.fget(x + dx, y + dy); return v && v !== NIGHT })) out[i] = NIGHT
      }
      return { w: W, h: H, c: out }
    }
  }
  const P = {}
  const def = (id, w, h, fn) => { P[id] = () => { const g = new G(w, h); fn(g); return g.finish() } }

  /* ---- Boar line: Climb ---- */
  def('hoglet', 20, 18, (g) => {
    const b = '#8a5a3a', s = '#c79a68'
    g.rect(6, 13, 2, 3, dark(b)); g.rect(12, 13, 2, 3, dark(b))
    g.ell(9.5, 10.5, 6.5, 4, b)
    g.line(5, 9, 12, 9, s, true); g.line(4, 11, 12, 11, s, true); g.line(6, 13, 11, 13, s, true)
    g.ell(15, 9.5, 3.5, 3, b); g.rect(17, 9, 2, 2, '#5c3b26'); g.set(18, 9, NIGHT, true)
    g.poly([[13, 5], [15, 7], [13, 8]], '#5c3b26'); g.eye(16, 8); g.set(3, 9, '#5c3b26')
    g.rect(6, 15, 2, 1, NIGHT, true); g.rect(12, 15, 2, 1, NIGHT, true)
  })
  def('tusker', 26, 22, (g) => {
    const b = '#6e4a30'
    g.rect(7, 16, 3, 4, dark(b)); g.rect(15, 16, 3, 4, dark(b))
    g.ell(12, 12.5, 8.5, 5.5, b)
    for (let x = 6; x <= 15; x += 2) g.poly([[x, 8], [x + 1, 4], [x + 2, 8]], '#3d2a1c')
    g.ell(19.5, 11.5, 4.5, 4, b); g.rect(22, 11, 3, 3, '#4d3322'); g.set(24, 11, NIGHT, true)
    g.poly([[17, 6], [20, 8], [17, 9]], '#3d2a1c'); g.eye(21, 9, 2)
    g.poly([[22, 14], [24, 15], [23, 11]], '#f4f1e6', true)
    g.rect(7, 19, 3, 1, NIGHT, true); g.rect(15, 19, 3, 1, NIGHT, true); g.set(3, 11, '#3d2a1c')
  })
  def('razorback', 32, 28, (g) => {
    const b = '#4a3222'
    g.rect(8, 21, 4, 5, dark(b)); g.rect(19, 21, 4, 5, dark(b))
    g.ell(15, 15.5, 11, 7, b)
    for (let x = 6; x <= 20; x += 3) g.poly([[x, 11], [x + 1.5, 3 + (x % 2)], [x + 3, 11]], '#2a1c12')
    g.ell(24.5, 14.5, 5.5, 5, b); g.rect(28, 14, 3, 4, '#33231a'); g.set(30, 14, NIGHT, true)
    g.poly([[21, 8], [25, 10], [21, 11]], '#2a1c12')
    g.rect(25, 11, 2, 2, '#fdc357', true); g.set(26, 12, NIGHT, true)
    g.poly([[27, 18], [31, 20], [29, 13], [28, 16]], '#f4f1e6', true)
    g.line(12, 14, 16, 18, '#7a5638', true)
    g.rect(8, 25, 4, 1, NIGHT, true); g.rect(19, 25, 4, 1, NIGHT, true); g.line(3, 14, 1, 12, '#2a1c12')
  })

  /* ---- Chain line: Spin ---- */
  const steel = '#9aa6b5'
  def('nutlet', 18, 18, (g) => {
    g.rect(5, 13, 2, 3, '#6b7686'); g.rect(11, 13, 2, 3, '#6b7686')
    g.poly([[4, 4], [13, 4], [16, 9], [13, 14], [4, 14], [1, 9]], steel)
    g.ell(8.5, 9, 2, 2, '#2b3445', true)
    g.eye(6, 7); g.eye(12, 7); g.line(10, 12, 12, 12, NIGHT, true)
    g.rect(5, 15, 2, 1, NIGHT, true); g.rect(11, 15, 2, 1, NIGHT, true)
  })
  def('cogling', 24, 22, (g) => {
    const c = '#a7b2c2'
    for (let a = 0; a < 8; a++) { const t = (a * Math.PI) / 4; g.rect(12 + Math.cos(t) * 8.5 - 1.5, 10 + Math.sin(t) * 8.5 - 1.5, 3, 3, c) }
    g.ell(12, 10, 8, 8, c)
    g.ell(12, 10, 3.5, 3.5, '#a26ad5'); g.ell(12, 10, 1.5, 1.5, '#2b3445', true)
    g.eye(9, 7, 2); g.eye(15, 7, 2)
    g.rect(8, 18, 2, 3, '#6b7686'); g.rect(14, 18, 2, 3, '#6b7686')
  })
  def('chainwyrm', 34, 28, (g) => {
    const l = '#8f9bab'
    const pts = [[4, 22], [8, 24], [12, 23], [15, 20], [17, 16], [20, 13], [24, 12]]
    pts.forEach(([x, y], i) => { g.ell(x, y, 3, 2.4, i % 2 ? '#6e7a8b' : l); g.set(x, y, NIGHT, true) })
    for (let a = 0; a < 10; a++) { const t = (a * Math.PI) / 5; g.rect(26 + Math.cos(t) * 6.5 - 1, 9 + Math.sin(t) * 6.5 - 1, 2, 2, '#b3bdcb') }
    g.ell(26, 9, 6, 6, '#b3bdcb')
    g.ell(26, 9, 2.5, 2.5, '#a26ad5')
    g.rect(25, 5, 2, 2, '#fdc357', true); g.set(26, 6, NIGHT, true); g.rect(29, 6, 2, 2, '#fdc357', true); g.set(30, 7, NIGHT, true)
    g.poly([[28, 13], [33, 14], [29, 16]], '#6e7a8b')
  })

  /* ---- Bottle line: Diesel ---- */
  def('drip', 16, 18, (g) => {
    const w = '#5fb6f0'
    g.poly([[8, 1], [13, 9], [3, 9]], w); g.ell(8, 11, 5.5, 5, w)
    g.set(5, 8, '#d7f0ff', true); g.set(5, 9, '#d7f0ff', true)
    g.eye(7, 11); g.eye(11, 11); g.line(8, 13, 10, 13, NIGHT, true)
  })
  def('bidon', 22, 26, (g) => {
    const b = '#3f8fd8'
    g.rect(9, 1, 4, 2, '#e9eef5'); g.rect(8, 3, 6, 3, '#2b3445')
    g.ell(11, 14, 7, 9, b); g.rect(4, 8, 14, 12, b)
    g.rect(4, 12, 14, 4, '#e88826'); g.line(4, 12, 17, 12, '#f2a24e', true)
    g.eye(8, 9, 2); g.eye(13, 9, 2)
    g.rect(1, 13, 3, 2, b); g.rect(18, 13, 3, 2, b)
    g.rect(7, 22, 3, 3, '#2b3445'); g.rect(12, 22, 3, 3, '#2b3445')
  })
  def('icebox', 32, 30, (g) => {
    const box = '#2f7fc4', lid = '#eef3f8'
    g.rect(5, 11, 22, 14, box); g.rect(4, 7, 24, 5, lid)
    g.rect(12, 4, 8, 3, '#2b3445'); g.rect(14, 5, 4, 1, '#111d36', true)
    g.rect(8, 15, 16, 3, '#e88826')
    g.rect(10, 13, 3, 2, '#fdc357', true); g.rect(19, 13, 3, 2, '#fdc357', true); g.set(11, 14, NIGHT, true); g.set(20, 14, NIGHT, true)
    g.rect(0, 10, 5, 5, '#bfe6ff'); g.rect(27, 10, 5, 5, '#bfe6ff'); g.rect(1, 15, 3, 6, box); g.rect(28, 15, 3, 6, box)
    g.rect(7, 25, 5, 4, '#1d5a91'); g.rect(20, 25, 5, 4, '#1d5a91')
    g.line(13, 21, 18, 21, NIGHT, true)
  })

  /* ---- Wind line: Sprint ---- */
  const cloud = '#e4edf7'
  def('puff', 20, 16, (g) => {
    g.ell(6, 10, 4.5, 4, cloud); g.ell(11, 7.5, 5, 5, cloud); g.ell(15, 10, 4, 3.5, cloud); g.rect(4, 10, 13, 4, cloud)
    g.eye(9, 8); g.eye(13, 8); g.set(8, 10, '#f6c08a', true); g.set(14, 10, '#f6c08a', true)
    g.line(11, 11, 12, 11, NIGHT, true)
  })
  def('gale', 28, 18, (g) => {
    g.line(1, 7, 6, 7, '#bcd3ea', true); g.line(0, 10, 7, 10, '#bcd3ea', true); g.line(2, 13, 6, 13, '#bcd3ea', true)
    g.ell(11, 10, 5, 4.5, cloud); g.ell(17, 7.5, 6, 6, cloud); g.ell(22, 10, 4.5, 4, cloud); g.rect(9, 10, 16, 4, cloud)
    g.poly([[17, 4], [22, 6], [17, 6]], '#c6d7ea')
    g.rect(18, 7, 2, 1, NIGHT, true); g.rect(22, 7, 2, 1, NIGHT, true); g.set(19, 8, NIGHT, true); g.set(23, 8, NIGHT, true)
    g.line(19, 11, 22, 11, NIGHT, true)
  })
  def('squall', 34, 30, (g) => {
    const c = '#6d7f96'
    g.ell(9, 12, 7, 6, c); g.ell(17, 9, 8, 8, c); g.ell(26, 12, 6.5, 6, c); g.rect(6, 12, 23, 6, c)
    g.poly([[18, 17], [14, 24], [17, 24], [13, 29], [21, 21], [18, 21], [21, 17]], '#fdc357', true)
    g.rect(13, 9, 3, 2, '#e9f2ff', true); g.rect(21, 9, 3, 2, '#e9f2ff', true); g.set(15, 10, NIGHT, true); g.set(23, 10, NIGHT, true)
    g.line(12, 8, 15, 9, NIGHT, true); g.line(24, 8, 21, 9, NIGHT, true)
    g.line(15, 14, 21, 14, NIGHT, true)
    g.line(4, 20, 4, 22, '#8fb4e0', true); g.line(9, 20, 9, 23, '#8fb4e0', true); g.line(28, 20, 28, 22, '#8fb4e0', true)
  })

  /* ---- Snail line: Diesel ---- */
  def('gloop', 20, 16, (g) => {
    g.rect(2, 12, 15, 3, '#9fcf8f'); g.ell(15, 9.5, 3, 4, '#9fcf8f')
    g.line(14, 6, 13, 2, '#9fcf8f'); g.line(16, 6, 17, 2, '#9fcf8f'); g.set(13, 2, NIGHT, true); g.set(17, 2, NIGHT, true)
    g.ell(8, 8, 6, 5.5, '#e88826'); g.poly([[5, 4], [7, 2], [9, 4]], '#f4f1e6'); g.ell(8, 8.5, 2.5, 2.5, '#c96a14')
    g.eye(16, 9); g.line(15, 11, 16, 11, NIGHT, true)
  })
  def('shellrock', 26, 20, (g) => {
    g.rect(2, 15, 21, 4, '#7fbf6e'); g.ell(20, 11.5, 4, 5, '#7fbf6e')
    g.line(19, 7, 18, 2, '#7fbf6e'); g.line(22, 7, 23, 2, '#7fbf6e'); g.rect(17, 1, 2, 2, '#fdc357', true); g.rect(23, 1, 2, 2, '#fdc357', true)
    g.ell(10, 9.5, 8, 7, '#b5651d')
    g.line(4, 9, 16, 9, '#e0a050', true); g.line(5, 12, 15, 12, '#e0a050', true); g.line(6, 6, 14, 6, '#e0a050', true)
    g.rect(18, 9, 6, 2, '#2b3445', true); g.rect(21, 9, 2, 1, '#77c3ff', true)
    g.line(20, 13, 22, 13, NIGHT, true)
  })
  def('turbosnail', 34, 24, (g) => {
    g.poly([[0, 10], [5, 8], [5, 14]], '#fdc357', true); g.poly([[1, 11], [5, 10], [5, 12]], '#ff8a3c', true)
    g.rect(4, 18, 26, 4, '#6fb35e'); g.ell(27, 14, 4.5, 6, '#6fb35e')
    g.line(26, 9, 24, 3, '#6fb35e'); g.line(29, 9, 31, 3, '#6fb35e'); g.set(24, 3, NIGHT, true); g.set(31, 3, NIGHT, true)
    g.ell(15, 11, 10, 8, '#c0392b'); g.rect(5, 8, 4, 6, '#8a96a8')
    g.line(9, 7, 21, 7, '#f4f1e6', true); g.line(8, 11, 22, 11, '#f4f1e6', true); g.line(9, 15, 21, 15, '#f4f1e6', true)
    g.rect(24, 11, 7, 3, '#2b3445', true); g.rect(25, 12, 2, 1, '#fdc357', true); g.rect(28, 12, 2, 1, '#fdc357', true)
    g.line(27, 16, 30, 16, NIGHT, true)
  })

  /* ---- Owl line: Spin ---- */
  def('hootlet', 16, 18, (g) => {
    const f = '#8c7a66'
    g.ell(8, 10, 6, 6.5, f); g.poly([[3, 4], [5, 6], [3, 7]], f); g.poly([[13, 4], [11, 6], [13, 7]], f)
    g.ell(8, 12, 3.5, 3.5, '#d8c6a8')
    g.ell(5.5, 8.5, 2, 2, '#fdc357', true); g.ell(10.5, 8.5, 2, 2, '#fdc357', true); g.set(5, 8, NIGHT, true); g.set(10, 8, NIGHT, true)
    g.set(8, 10, '#e88826', true); g.rect(6, 16, 1, 2, '#e88826', true); g.rect(9, 16, 1, 2, '#e88826', true)
  })
  def('hootspin', 22, 26, (g) => {
    const f = '#6f5f50'
    g.ell(11, 15, 8, 9, f); g.poly([[3, 3], [7, 7], [3, 8]], f); g.poly([[19, 3], [15, 7], [19, 8]], f)
    g.ell(11, 18, 5, 5, '#c9b393'); for (let y = 15; y <= 21; y += 2) g.line(8, y, 14, y, '#a88f6e', true)
    g.ell(7.5, 10, 3, 3, '#fdc357', true); g.ell(14.5, 10, 3, 3, '#fdc357', true); g.rect(7, 9, 2, 2, NIGHT, true); g.rect(14, 9, 2, 2, NIGHT, true)
    g.poly([[10, 12], [12, 12], [11, 14]], '#e88826', true)
    g.poly([[2, 14], [4, 12], [5, 20], [2, 20]], dark(f)); g.poly([[20, 14], [18, 12], [17, 20], [20, 20]], dark(f))
    g.rect(8, 23, 2, 2, '#e88826', true); g.rect(12, 23, 2, 2, '#e88826', true)
    g.line(9, 1, 13, 1, '#a26ad5', true); g.line(8, 2, 14, 2, '#a26ad5', true)
  })
  def('lampowl', 34, 30, (g) => {
    const f = '#4f4438'
    g.poly([[30, 9], [34, 6], [34, 14]], '#fff3c4', true); g.poly([[4, 9], [0, 6], [0, 14]], '#fff3c4', true)
    g.ell(17, 18, 11, 11, f); g.poly([[7, 3], [12, 8], [7, 10]], f); g.poly([[27, 3], [22, 8], [27, 10]], f)
    g.ell(17, 21, 7, 7, '#b59e7c'); for (let y = 17; y <= 25; y += 2) g.line(12, y, 22, y, '#927c5c', true)
    g.ell(11.5, 11, 4, 4, '#2b3445', true); g.ell(22.5, 11, 4, 4, '#2b3445', true)
    g.ell(11.5, 11, 2.6, 2.6, '#fff3c4', true); g.ell(22.5, 11, 2.6, 2.6, '#fff3c4', true)
    g.poly([[15, 14], [19, 14], [17, 17]], '#e88826', true)
    g.poly([[4, 16], [7, 13], [9, 25], [4, 26]], dark(f)); g.poly([[30, 16], [27, 13], [25, 25], [30, 26]], dark(f))
    g.rect(13, 28, 3, 2, '#e88826', true); g.rect(19, 28, 3, 2, '#e88826', true)
  })

  /* ---- Goat line: Climb ---- */
  def('kidlet', 18, 18, (g) => {
    const c = '#ddd3bf'
    g.rect(4, 12, 2, 5, '#b5aa94'); g.rect(10, 12, 2, 5, '#b5aa94')
    g.ell(8, 10, 6, 3.5, c); g.ell(14, 6.5, 3, 3, c)
    g.poly([[12, 2], [13, 4], [12, 5]], '#8a8f99'); g.poly([[11, 6], [9, 5], [11, 8]], '#b5aa94')
    g.eye(15, 6); g.set(17, 8, '#8a6a5a', true); g.set(2, 8, c)
    g.rect(4, 16, 2, 1, NIGHT, true); g.rect(10, 16, 2, 1, NIGHT, true)
  })
  def('billy', 24, 24, (g) => {
    const c = '#cfc3a8'
    g.rect(5, 16, 3, 7, '#a89a7d'); g.rect(13, 16, 3, 7, '#a89a7d')
    g.ell(10, 13, 8, 5, c); g.ell(18, 8, 4, 4, c)
    g.line(16, 4, 13, 1, '#7d838e'); g.line(17, 4, 15, 0, '#7d838e'); g.line(19, 4, 20, 1, '#7d838e')
    g.poly([[18, 11], [20, 11], [19, 15]], '#f4f1e6'); g.eye(19, 7, 2); g.rect(21, 9, 1, 1, '#7a5a4a', true)
    g.rect(5, 22, 3, 1, NIGHT, true); g.rect(13, 22, 3, 1, NIGHT, true); g.line(2, 10, 1, 8, c)
  })
  def('summit', 32, 30, (g) => {
    const c = '#bfb398'
    g.rect(7, 21, 4, 8, '#968a6e'); g.rect(18, 21, 4, 8, '#968a6e')
    g.ell(14, 17, 11, 6.5, c); g.ell(25, 11, 5, 5, c)
    g.poly([[6, 13], [10, 9], [14, 13]], '#f4f1e6'); g.poly([[13, 12], [17, 8], [21, 12]], '#f4f1e6')
    const horn = '#6b717c', curl = (pts) => { for (let i = 1; i < pts.length; i++) { g.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], horn); g.line(pts[i - 1][0] + 0.6, pts[i - 1][1], pts[i][0] + 0.6, pts[i][1], horn) } }
    curl([[23, 7], [21, 3.5], [18, 1.2], [15, 1.5], [14, 4], [16, 5.5]]); curl([[26.5, 6.5], [27.5, 3], [30, 1], [31.5, 3]])
    g.poly([[24, 14], [28, 14], [26, 21]], '#f4f1e6'); g.eye(27, 10, 2); g.rect(30, 12, 1, 1, '#7a5a4a', true)
    g.rect(14, 16, 6, 2, '#e88826', true)
    g.rect(7, 28, 4, 1, NIGHT, true); g.rect(18, 28, 4, 1, NIGHT, true)
  })

  /* ---- Burn line: Sprint ---- */
  def('fizzle', 16, 18, (g) => {
    g.poly([[8, 1], [11, 7], [13, 4], [13, 10], [3, 10], [3, 5], [5, 7]], '#ff7a3c')
    g.ell(8, 11.5, 5, 5, '#ff7a3c'); g.ell(8, 12.5, 3, 3, '#fdc357', true)
    g.eye(6, 11); g.eye(10, 11); g.line(7, 14, 9, 14, NIGHT, true)
  })
  def('scorch', 22, 24, (g) => {
    g.poly([[11, 0], [14, 7], [18, 3], [18, 12], [4, 12], [4, 4], [8, 8]], '#f0552d')
    g.ell(11, 14, 7.5, 8, '#f0552d'); g.ell(11, 16, 5, 5, '#ff9d3c', true); g.ell(11, 17, 2.5, 2.5, '#ffe08a', true)
    g.rect(7, 11, 3, 2, NIGHT, true); g.rect(13, 11, 3, 2, NIGHT, true); g.set(8, 11, '#fff', true); g.set(14, 11, '#fff', true)
    g.line(6, 10, 9, 10, NIGHT, true); g.line(16, 10, 13, 10, NIGHT, true)
    g.rect(1, 14, 3, 2, '#f0552d'); g.rect(18, 14, 3, 2, '#f0552d'); g.rect(7, 21, 3, 3, '#a8301a'); g.rect(12, 21, 3, 3, '#a8301a')
  })
  def('redline', 32, 32, (g) => {
    g.poly([[16, 0], [19, 8], [25, 2], [26, 14], [31, 10], [27, 22], [5, 22], [1, 10], [6, 14], [7, 2], [13, 8]], '#d8321f')
    g.ell(16, 19, 10, 10, '#d8321f'); g.ell(16, 21, 7, 7, '#ff8c2e', true); g.ell(16, 22, 4, 4, '#ffe08a', true)
    g.rect(10, 15, 4, 2, NIGHT, true); g.rect(19, 15, 4, 2, NIGHT, true); g.set(11, 15, '#fff', true); g.set(20, 15, '#fff', true)
    g.line(9, 13, 14, 14, NIGHT, true); g.line(23, 13, 18, 14, NIGHT, true)
    g.rect(0, 18, 6, 3, '#d8321f'); g.rect(26, 18, 6, 3, '#d8321f')
    g.rect(10, 28, 4, 4, '#8a2414'); g.rect(18, 28, 4, 4, '#8a2414')
  })

  /* ---- a few existing pets, stand-ins for the app's own art ---- */
  def('goose', 20, 20, (g) => {
    g.ell(9, 13, 7, 4.5, '#f2f2ee'); g.rect(13, 3, 3, 10, '#f2f2ee'); g.ell(15, 4, 3, 2.5, '#f2f2ee')
    g.rect(17, 4, 3, 2, '#e88826'); g.eye(15, 3); g.rect(6, 17, 1, 3, '#e88826', true); g.rect(10, 17, 1, 3, '#e88826', true)
    g.poly([[3, 11], [8, 10], [6, 14]], '#cfd2d6')
  })
  def('pigeon', 18, 16, (g) => {
    g.ell(8, 9.5, 6, 4, '#8f98a8'); g.ell(13, 6, 3, 3, '#7c8698'); g.set(16, 6, '#e88826'); g.set(15, 6, '#e88826')
    g.eye(13, 5); g.line(10, 8, 12, 9, '#6fa98f', true); g.rect(7, 13, 1, 2, '#e07a6a', true); g.rect(10, 13, 1, 2, '#e07a6a', true)
    g.poly([[2, 8], [6, 9], [3, 11]], '#6f7889')
  })
  def('dog', 22, 14, (g) => {
    g.rect(3, 9, 2, 4, '#6b3a1e'); g.rect(14, 9, 2, 4, '#6b3a1e')
    g.ell(10, 7.5, 8, 3, '#8b4a24'); g.ell(17, 5, 3.5, 3, '#8b4a24'); g.rect(19, 5, 3, 2, '#8b4a24'); g.set(21, 5, NIGHT, true)
    g.poly([[15, 3], [14, 8], [16, 7]], '#5a2f17'); g.eye(18, 4); g.set(1, 5, '#8b4a24'); g.set(2, 6, '#8b4a24')
  })
  def('dragon', 30, 24, (g) => {
    const d = '#3fa66a'
    g.poly([[8, 10], [3, 1], [15, 8]], '#2d7d4f'); g.poly([[13, 9], [12, 0], [20, 8]], '#2d7d4f')
    g.ell(13, 14, 8, 5, d); g.ell(23, 9, 4.5, 4, d); g.rect(26, 9, 4, 3, d)
    g.line(5, 15, 1, 19, d); g.eye(24, 7, 2); g.rect(9, 18, 2, 4, '#2d7d4f'); g.rect(16, 18, 2, 4, '#2d7d4f')
    g.ell(13, 16, 5, 2, '#bfe3a1', true); g.poly([[21, 5], [22, 2], [23, 5]], '#f4f1e6')
  })
  def('ghost', 18, 20, (g) => {
    g.ell(9, 8, 7, 7, '#e8eefc'); g.rect(2, 8, 14, 8, '#e8eefc')
    g.poly([[2, 16], [4, 19], [6, 16], [9, 19], [12, 16], [14, 19], [16, 16]], '#e8eefc')
    g.rect(6, 7, 2, 2, NIGHT, true); g.rect(11, 7, 2, 2, NIGHT, true); g.ell(9.5, 12, 1.5, 1, NIGHT, true)
  })

  const cache = {}
  function draw(cv) {
    const id = cv.dataset.pet, scale = +(cv.dataset.scale || 4)
    const s = cache[id] || (cache[id] = P[id] ? P[id]() : null); if (!s) return
    const m = Math.max(1, Math.round(scale / K)); cv.width = s.w * m; cv.height = s.h * m
    const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height)
    const flip = cv.dataset.flip === '1', ghost = cv.dataset.ghost === '1'
    for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) {
      let col = s.c[j * s.w + i]; if (!col) continue
      if (ghost) col = col === NIGHT ? '#33415a' : '#26344c'
      x.fillStyle = col; x.fillRect((flip ? s.w - 1 - i : i) * m, j * m, m, m)
    }
    cv.style.width = (s.w * scale) / K + 'px'; cv.style.height = (s.h * scale) / K + 'px'
  }
  return { draw, ids: Object.keys(P), K }
})()
