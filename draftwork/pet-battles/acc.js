/* Looks for pets: small things worn so two of the same pet look apart. Drawn in the pet's own pixels. */
const ACC = (() => {
  // where the neck and the top of the head are, as a share of the drawing (pets face right)
  const AT = {
    pigeon: [0.62, 0.42, 0.74, 0.02], dog: [0.7, 0.44, 0.8, 0.02], goose: [0.6, 0.42, 0.8, 0.02], crab: [0.5, 0.48, 0.5, 0.3],
    ducks: [0.62, 0.42, 0.72, 0.05], hatchling: [0.6, 0.45, 0.66, 0.1], ghost: [0.5, 0.55, 0.5, 0.05], drone: [0.5, 0.5, 0.5, 0.1],
    hoglet: [0.72, 0.55, 0.68, 0.36], razorback: [0.78, 0.42, 0.82, 0.3], bidon: [0.5, 0.3, 0.5, 0.05], lampowl: [0.5, 0.5, 0.5, 0.12], gale: [0.66, 0.42, 0.7, 0.1],
  }
  const COLS = { red: '#e0383b', blue: '#1e59cd', gold: '#f2c23a', green: '#37b858', white: '#eff4fa', purple: '#a26ad5', orange: '#e88826', sky: '#77c3ff' }
  const LOOKS = [
    ['collar', 'Collar', 'Free, any colour'], ['bandana', 'Bandana', '120 Hogbucks'], ['bell', 'Bell collar', '150 Hogbucks'], ['bow', 'Bow', '120 Hogbucks'],
    ['cap', 'Little cap', '200 Hogbucks'], ['scarf', 'Scarf', '180 Hogbucks'], ['rosette', 'Rosette', 'Earned: 10 ranked wins'], ['star', 'Gold star', 'Earned: caught 25 wild pets'],
  ]
  const dark = (hex) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.round(v * 0.62); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})` }
  function wear(g, kind, look, col, w, h, u) {
    const a = AT[kind] || [0.6, 0.45, 0.62, 0.05], c = COLS[col] || col || COLS.red, d = dark(c)
    const nx = Math.round(a[0] * w), ny = Math.round(a[1] * h), hx = Math.round(a[2] * w), hy = Math.round(a[3] * h)
    const r = (x, y, ww, hh, f) => { g.fillStyle = f; g.fillRect(x, y, ww, hh) }
    const U = (x, y, ww, hh, f) => r(x * u, y * u, ww * u, hh * u, f)
    const X = nx / u, Y = ny / u, HX = hx / u, HY = hy / u
    if (look === 'collar') { U(X - 2, Y, 5, 1, c) }
    if (look === 'bandana') { U(X - 3, Y, 6, 1, d); U(X - 2, Y + 1, 4, 1, c); U(X - 1, Y + 2, 2, 1, c); U(X - 1, Y + 1, 1, 1, '#eff4fa') }
    if (look === 'bell') { U(X - 2, Y, 5, 1, c); U(X, Y + 1, 2, 2, '#f2c23a'); U(X, Y + 2, 2, 1, '#a8770f') }
    if (look === 'scarf') { U(X - 2, Y, 5, 2, c); U(X - 2, Y + 1, 5, 1, d); U(X - 4, Y + 1, 2, 1, c); U(X - 5, Y + 2, 2, 1, c) }
    if (look === 'rosette') { U(X - 1, Y, 3, 3, '#f2c23a'); U(X, Y + 1, 1, 1, '#e0383b'); U(X - 1, Y + 3, 1, 2, '#1e59cd'); U(X + 1, Y + 3, 1, 2, '#1e59cd') }
    if (look === 'star') { U(X, Y, 1, 3, '#f2c23a'); U(X - 1, Y + 1, 3, 1, '#f2c23a'); U(X - 2, Y + 1, 1, 1, '#ffe08a'); U(X + 2, Y + 1, 1, 1, '#ffe08a') }
    if (look === 'bow') { U(HX - 3, HY - 2, 2, 2, c); U(HX + 1, HY - 2, 2, 2, c); U(HX - 1, HY - 2, 2, 2, d) }
    if (look === 'cap') { U(HX - 2, HY - 3, 4, 2, c); U(HX - 1, HY - 3, 1, 1, '#eff4fa'); U(HX + 2, HY - 1, 3, 1, d) }
  }
  const PAD = 4
  // a canvas of the pet with its look on, at the art's own pixels (u fine pixels to an art pixel)
  function compose(kind, src, look, col, sil) {
    return new Promise((done) => {
      const finish = (img, u) => { const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, p = PAD * u
        const c = document.createElement('canvas'); c.width = w; c.height = h + p; const g = c.getContext('2d'); g.imageSmoothingEnabled = false
        g.drawImage(img, 0, p); if (look) { g.save(); g.translate(0, p); wear(g, kind, look, col, w, h, u); g.restore() }
        if (sil) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2b3a52'; g.fillRect(0, 0, c.width, c.height) }
        c.u = u; c.pad = p; done(c) }
      if (src === 'png') { const img = new Image(); img.onload = () => finish(img, 1); img.src = `pets/${kind}-0.png` }
      else { const cv = document.createElement('canvas'); cv.dataset.pet = kind; cv.dataset.scale = PX.K; PX.draw(cv); finish(cv, 2) }
    })
  }
  // <canvas data-apet="pigeon" data-src="png" data-look="bandana" data-col="red" data-px="5" data-sil>
  async function paintAll(root = document) {
    for (const cv of root.querySelectorAll('canvas[data-apet]')) {
      const d = cv.dataset, c = await compose(d.apet, d.src || 'png', d.look, d.col, 'sil' in d)
      const px = d.fit ? +d.fit / Math.max(c.width, c.height) : +(d.px || 4) / c.u; cv.width = Math.round(c.width * px); cv.height = Math.round(c.height * px)
      const g = cv.getContext('2d'); g.imageSmoothingEnabled = false
      if (d.flip) { g.translate(cv.width, 0); g.scale(-1, 1) } g.drawImage(c, 0, 0, cv.width, cv.height)
    }
  }
  return { AT, COLS, LOOKS, wear, compose, paintAll }
})()
