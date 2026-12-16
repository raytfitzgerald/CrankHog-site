/* The Pen: a night stadium for bouts, and every move animated. Art is 320 × 180, drawn at 3x. */
const ARENA = (() => {
  const AW = 320, AH = 180
  const TC = { sprint: '#e88826', climb: '#37b858', diesel: '#2997fe', spin: '#a26ad5' }
  const TL = { sprint: '#ffd08a', climb: '#a8f0b8', diesel: '#9fd2ff', spin: '#dcb8ff' }
  const ME = { x: 92, y: 158, rx: 34, ry: 9, h: 62 }, FOE = { x: 234, y: 112, rx: 24, ry: 6, h: 40 }
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

  /* ---------- an arena's backdrop, drawn once at art size ---------- */
  const PAD = ['#5d6a86', '#46516b', '#39435c', '#0d1120']
  const BUILT = {}
  function stadium(id = 'pen') {
    if (BUILT[id]) return BUILT[id]
    const th = ARENA_THEMES.find((t) => t.id === id) || ARENA_THEMES[0]
    const c = document.createElement('canvas'); c.width = AW; c.height = AH; const g = c.getContext('2d'); seed = 11
    const crowd = []
    const H = { rnd, r: (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h) },
      ell: (x, y, rx, ry, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill() },
      crowd: (x, y, shirt, skin) => crowd.push({ x, y, shirt, skin, ph: rnd() * 6.28, hype: rnd() }),
      wheel: (bg, fg, label) => { for (let k = 0; k < 4; k++) { g.globalAlpha = 0.22; g.fillStyle = Object.values(TC)[k]; g.beginPath(); g.moveTo(160, 132); g.ellipse(160, 132, 46, 13, 0, k * Math.PI / 2, (k + 1) * Math.PI / 2); g.fill() }
        g.globalAlpha = 1; g.fillStyle = bg; g.beginPath(); g.ellipse(160, 132, 30, 8, 0, 0, 7); g.fill(); g.globalAlpha = 0.55; g.fillStyle = fg
        g.font = `700 ${label.length > 9 ? 6 : 8}px Saira, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 160, 132); g.globalAlpha = 1 },
      dome: (col) => { g.strokeStyle = col; g.globalAlpha = 0.5; g.lineWidth = 1; for (let i = 0; i <= 10; i++) { const x = (i / 10) * AW; g.beginPath(); g.moveTo(x, 86); g.quadraticCurveTo(160 + (x - 160) * 0.3, -30, 160, -10); g.stroke() }
        for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(160, 86, 170 - j * 30, 70 - j * 22, 0, Math.PI, 2 * Math.PI); g.stroke() } g.globalAlpha = 1 } }
    th.bg(H)
    const pad = th.pad || PAD
    ;[ME, FOE].forEach((p) => { const k = p === ME ? 1 : 0.7
      g.fillStyle = pad[3]; g.beginPath(); g.ellipse(p.x, p.y + 6 * k, p.rx + 2, p.ry + 2, 0, 0, 7); g.fill()
      g.fillStyle = pad[2]; g.fillRect(p.x - p.rx, p.y, p.rx * 2, 6 * k); g.fillStyle = pad[3]; for (let i = -p.rx; i < p.rx; i += 6) g.fillRect(p.x + i, p.y, 1, 6 * k)
      g.fillStyle = pad[1]; g.beginPath(); g.ellipse(p.x, p.y + 6 * k, p.rx, p.ry, 0, 0, Math.PI); g.fill()
      g.fillStyle = pad[0]; g.beginPath(); g.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, 7); g.fill()
      g.fillStyle = pad[1]; g.beginPath(); g.ellipse(p.x, p.y, p.rx * 0.8, p.ry * 0.8, 0, 0, 7); g.fill() })
    return (BUILT[id] = { c, crowd, th })
  }

  const ribbon = (txt) => { const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = '700 8px Saira, sans-serif'; const w = Math.ceil(g.measureText(txt).width) + 40; c.width = w; c.height = 10
    g.font = '700 8px Saira, sans-serif'; g.textBaseline = 'middle'; g.fillStyle = '#f2c23a'; g.fillText(txt, 0, 5.5); return c }

  /* ---------- a still for the screen mockups ---------- */
  function still(cv) {
    const ST = stadium(cv.dataset.theme || 'pen').c; const W = 640, ratio = (+cv.dataset.h) / Math.max(1, cv.parentElement.clientWidth || 1000), H = Math.max(60, Math.round(W * ratio))
    cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false
    const sh = Math.min(AH, (AW * H) / W), y0 = Math.max(0, (AH - sh) * 0.62)
    g.drawImage(ST, 0, y0, AW, sh, 0, 0, W, H)
    g.globalCompositeOperation = 'lighter'; const k = W / AW
    ;[[13, 1], [307, -1]].forEach(([x, d]) => { const gr = g.createLinearGradient(0, (7 - y0) * k, 0, (AH - y0) * k); gr.addColorStop(0, 'rgba(255,246,214,.22)'); gr.addColorStop(1, 'rgba(255,246,214,0)'); g.fillStyle = gr
      g.beginPath(); g.moveTo(x * k, (7 - y0) * k); g.lineTo((x + d * 150) * k, (AH - y0) * k); g.lineTo((x + d * 70) * k, (AH - y0) * k); g.fill() })
    g.globalCompositeOperation = 'source-over'
  }

  /* ---------- the live arena ---------- */
  function live(root) {
    const cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), S = 3; cv.width = AW * S; cv.height = AH * S
    const layer = document.createElement('canvas'); layer.width = cv.width; layer.height = cv.height
    let ARN = stadium('pen'), BG = ARN.c, CROWD = ARN.crowd, th = ARN.th
    let queued = null, visible = true
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ROSTER = {
      razorback: { n: 'Gristle', sp: 'Razorback', t: 'climb', lv: 36, skill: ['Threshold blast', 'climb'] },
      squall: { n: 'Zap', sp: 'Squall', t: 'sprint', lv: 34, skill: ['Breakaway', 'sprint'] },
      turbosnail: { n: 'Gary', sp: 'Turbosnail', t: 'diesel', lv: 38, skill: ['Second wind', 'diesel'] },
      chainwyrm: { n: 'Links', sp: 'Chainwyrm', t: 'spin', lv: 35, skill: ['Cadence storm', 'spin'] },
    }
    const FOES = { razorback: 'lampowl', squall: 'shellrock', turbosnail: 'summit', chainwyrm: 'scorch' }
    const FOEINFO = { lampowl: ['Lamp', 'Lampowl', 'spin'], shellrock: ['Visor', 'Shellrock', 'diesel'], summit: ['Peaks', 'Summit', 'climb'], scorch: ['Ember', 'Scorch', 'sprint'] }
    const BEATS = { sprint: 'diesel', diesel: 'climb', climb: 'spin', spin: 'sprint' }
    const sprite = (k) => { const c = document.createElement('canvas'); c.dataset.pet = k; c.dataset.scale = PX.K; PX.draw(c); return c }
    const mk = (k, at, side, info) => ({ k, img: sprite(k), at, side, ox: 0, oy: 0, rot: 0, sc: 1, flash: 0, alpha: 1, legs: 100, shown: 100, lag: 100, n: info[0], sp: info[1], t: info[2], lv: info[3] || 33, guard: 0 })
    let me, foe, pick = 'razorback'
    const setup = (keepFoe) => { const r = ROSTER[pick]; me = mk(pick, ME, 1, [r.n, r.sp, r.t, r.lv]); if (keepFoe) foe = keepFoe; else { const fk = FOES[pick]; foe = mk(fk, FOE, -1, [...FOEINFO[fk], 31]) } busy = false; buttons() }
    // on the bike or off it
    const FTP = 250, FLOOR = FTP * 0.5, TEAM = ['razorback', 'squall', 'turbosnail'], out = new Set()
    let mode = 'bike', watts = 200, sitUp = false, sensor = true, effort = null, cd = null, ko = false
    const charges = {}; MOVES.forEach((m, i) => { charges[m[0]] = [3, 1, 0, 2, 1][i % 5] }); Object.values(ROSTER).forEach((r, i) => { charges[r.skill[0]] = i % 2 })
    const skillAsk = (n) => (SKILLS.find((x) => x[0] === n) || [])[3] || '2:00 at 100 %'
    const askOf = (n) => { const m = MOVES.find((x) => x[0] === n); return m ? [m[5], m[6] || 88] : [skillAsk(n), 104] }
    function ride(move) { if (busy || effort || ko) return; const [label, pct] = askOf(move); effort = { move, label, w: FTP * pct / 100, t0: T, dur: 2.6 }; sitUp = false; cd = null; controls() }
    function spend(move) { if (busy || !charges[move]) return; charges[move]--; buttons(); play(move) }
    async function knockOut() {
      ko = true; cd = null; busy = true; root.classList.add('busy'); const was = me.n
      flash('#e0383b', 0.3); bump(3); me.legs = 0; say('Out of legs', me.at.x, me.at.y - me.at.h - 14, '#ff8a88', 12, { dur: 1.8 })
      await tween(me, 'alpha', 0, 800); out.add(pick); await wait(400)
      const next = TEAM.find((k) => !out.has(k))
      if (!next) { say('Bout lost', 160, 96, '#ff8a88', 22, { dur: 3.2, rise: 0 }); say('All three pets ran out of legs', 160, 114, '#eff4fa', 8, { dur: 3.2, rise: 0 }); await wait(3200); out.clear(); pick = TEAM[0]; sitUp = false; ko = false; setup(); controls(); root.classList.remove('busy'); return }
      const keep = foe; pick = next; setup(keep); me.alpha = 0; busy = true
      say(`${was} is out. Go, ${me.n}`, 160, 96, '#eff4fa', 10, { dur: 1.8, rise: 0 }); await tween(me, 'alpha', 1, 500)
      ko = false; busy = false; root.classList.remove('busy'); controls() }

    // clock and tweens
    let clock = 0, speed = 1; const waits = [], tws = []
    const wait = (ms) => new Promise((res) => waits.push([clock + ms / 1000, res]))
    const tween = (o, k, to, ms, ease = (t) => 1 - (1 - t) ** 3) => new Promise((res) => tws.push({ o, k, from: o[k], to, t0: clock, d: ms / 1000, ease, res }))
    const both = (...p) => Promise.all(p)
    // effects
    const parts = [], fx = [], texts = []
    let shake = 0, flashA = 0, flashC = '#fff', dark = 0, bars = 0, banner = null, hype = 0, pyroT = -9, ribbonX = 0
    const bump = (a) => { if (!reduce) shake = Math.max(shake, a) }
    const flash = (c, a) => { if (!reduce) { flashC = c; flashA = Math.min(0.22, a) } }
    const P = (x, y, o = {}) => parts.push({ x, y, vx: o.vx || 0, vy: o.vy || 0, g: (o.g || 0) * (th.lowg ? 0.3 : 1), life: o.life || 0.6, t: 0, s: o.s || 2, c: o.c || '#fff', drag: o.drag || 0.96, glow: o.glow, shrink: o.shrink !== false })
    const burst = (x, y, n, col, sp = 80, o = {}) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = sp * (0.3 + Math.random()); P(x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v * (o.flat || 1) - (o.up || 0), g: o.g || 0, life: 0.3 + Math.random() * (o.life || 0.6), s: o.s || 1 + Math.floor(Math.random() * 3), c: Array.isArray(col) ? col[i % col.length] : col, glow: o.glow }) } }
    const FX = (dur, draw, front = true) => new Promise((res) => fx.push({ t0: clock, dur, draw, front, res }))
    const say = (txt, x, y, col = '#fff', size = 12, o = {}) => texts.push({ txt, x, y, col, size, t0: clock, dur: o.dur || 1.1, rise: o.rise ?? 14, pop: o.pop ?? true, stroke: o.stroke || '#05070f' })
    const centre = (p) => [p.at.x + p.ox, p.at.y - p.at.h * 0.45 * p.sc + p.oy]

    /* ---------- hits ---------- */
    async function hit(att, def, dmg, type, o = {}) {
      const eff = BEATS[type] === def.t ? 1.5 : BEATS[def.t] === type ? 0.67 : 1, clean = o.clean || +(0.95 + Math.random() * 0.2).toFixed(2)
      const d = Math.round(dmg * 0.3 * eff * clean * (def.guard ? 0.5 : 1)), [cx, cy] = centre(def)
      def.flash = 1; def.legs = Math.max(0, def.legs - d); hype = Math.min(1, hype + 0.25 + d / 100)
      bump(o.big ? 7 : 3 + d / 15); flash(o.big ? TL[type] : '#ffffff', o.big ? 0.35 : 0.12 + d / 250)
      burst(cx, cy, o.big ? 70 : 26, ['#fff', TL[type], TC[type]], o.big ? 160 : 100, { glow: true })
      FX(0.35, (g, t) => { g.globalCompositeOperation = 'lighter'; ring(g, cx, cy, 6 + t * (o.big ? 70 : 34), 1 - t, TL[type], 3) })
      tween(def, 'ox', -def.side * -(o.big ? 14 : 7), 70).then(() => tween(def, 'ox', 0, 380))
      say(`${d}`, cx + (def.side > 0 ? 14 : -14), cy - 18, '#fff', o.big ? 22 : 16)
      if (eff > 1) await wait(160), say("It's very effective", cx, cy - 34, TL[type], 9, { dur: 1.3 })
      if (eff < 1) await wait(160), say('Not very effective', cx, cy - 34, '#9aadc4', 8, { dur: 1.2 })
      say(`Clean ${clean.toFixed(2)}`, att.at.x, att.at.y - att.at.h - 8, '#77c3ff', 8, { dur: 1.2 })
      await wait(80); def.flash = 0.6; await wait(60); def.flash = 1; await wait(60); def.flash = 0
      if (def.legs <= 0) await bonk(def)
    }
    async function bonk(p) {
      say('BONKED', p.at.x + p.ox, p.at.y - p.at.h - 18, '#ff8a88', 22, { dur: 1.8, rise: 4 })
      pyroT = clock; hype = 1; flash('#fff', 0.4); bump(8)
      await both(tween(p, 'rot', p.side * 1.4, 600), tween(p, 'oy', 10, 600), tween(p, 'alpha', 0, 900))
      await wait(1100); p.legs = 100; p.rot = 0; p.oy = 0; await tween(p, 'alpha', 1, 400)
    }
    const ring = (g, x, y, r, a, col, w = 2) => { g.globalAlpha = Math.max(0, a); g.strokeStyle = col; g.lineWidth = w * S; g.beginPath(); g.ellipse(x * S, y * S, r * S, r * 0.42 * S, 0, 0, 7); g.stroke(); g.globalAlpha = 1 }
    const glow = (g, x, y, r, col, a = 1) => { const gr = g.createRadialGradient(x * S, y * S, 0, x * S, y * S, r * S); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect((x - r) * S, (y - r) * S, 2 * r * S, 2 * r * S); g.globalAlpha = 1 }
    const bolt = (g, x1, y1, x2, y2, col, w = 2, jit = 8) => { g.strokeStyle = col; g.lineWidth = w * S; g.beginPath(); g.moveTo(x1 * S, y1 * S); const n = 7
      for (let i = 1; i < n; i++) { const t = i / n; g.lineTo((x1 + (x2 - x1) * t + (Math.random() - 0.5) * jit) * S, (y1 + (y2 - y1) * t + (Math.random() - 0.5) * jit) * S) } g.lineTo(x2 * S, y2 * S); g.stroke() }

    /* ---------- the moves ---------- */
    const dash = async (a, d, type) => { const [tx] = centre(d), dx = tx - a.at.x - a.side * 26, ty = d.at.y - a.at.y - (d.at.h - a.at.h) * 0.2
      let trail = true; const ghosts = []
      const keep = async () => { while (trail) { ghosts.push([a.ox, a.oy, clock]); await wait(16) } }
      keep(); FX(0.4, (g, t) => { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const y = a.at.y - a.at.h * Math.random() + a.oy; g.globalAlpha = (1 - t) * 0.6; g.fillStyle = TL[type]; g.fillRect((a.at.x + a.ox - a.side * (10 + Math.random() * 60)) * S, y * S, (20 + Math.random() * 40) * S, S) } g.globalAlpha = 1 }, false)
      a.ghosts = ghosts
      await both(tween(a, 'ox', dx, 170, (t) => t * t), tween(a, 'oy', ty, 170, (t) => t * t), tween(a, 'sc', 1 - (a === me ? 0.25 : -0.3), 170))
      trail = false; return async () => { await both(tween(a, 'ox', 0, 320), tween(a, 'oy', 0, 320), tween(a, 'sc', 1, 320)); a.ghosts = null } }
    const charge = (a, col, ms = 600) => FX(ms / 1000, (g, t) => { const [x, y] = centre(a); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 20 + 20 * t, col, 0.6 * t)
      for (let i = 0; i < 4; i++) { const an = Math.random() * 6.28, r = 40 * (1 - t) + Math.random() * 10; P(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 60, vy: -Math.sin(an) * 40, life: 0.25, c: col, s: 2, glow: true }) } }, false)

    const MOVESET = {
      Snap: async (a, d) => { const back = await dash(a, d, 'sprint'); await hit(a, d, 40, 'sprint'); await back() },
      Jump: async (a, d) => { const [tx] = centre(d); a.ghosts = []
        await both(tween(a, 'oy', -70, 260, (t) => 1 - (1 - t) ** 2), tween(a, 'ox', (tx - a.at.x) * 0.55, 260))
        await both(tween(a, 'oy', d.at.y - a.at.y - 6, 140, (t) => t * t), tween(a, 'ox', tx - a.at.x - a.side * 18, 140))
        FX(0.5, (g, t) => { g.globalCompositeOperation = 'lighter'; ring(g, d.at.x, d.at.y, 10 + t * 50, 1 - t, '#ffd08a', 3) }); burst(d.at.x, d.at.y, 30, ['#9a8f7a', '#c9b48a'], 90, { flat: 0.4, up: 40, g: 200 })
        await hit(a, d, 65, 'sprint'); await both(tween(a, 'ox', 0, 360), tween(a, 'oy', 0, 360)); a.ghosts = null },
      'Double kick': async (a, d) => { let back = await dash(a, d, 'sprint'); await hit(a, d, 45, 'sprint'); await back(); await wait(80); back = await dash(a, d, 'sprint'); await hit(a, d, 45, 'sprint'); await back() },
      Rattle: async (a, d) => { const [x, y] = centre(d); await charge(a, '#ffd08a', 400)
        await FX(0.9, (g, t) => { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const an = Math.random() * 6.28; bolt(g, x + Math.cos(an) * 30, y + Math.sin(an) * 20 - 10, x, y, Math.random() < 0.5 ? '#ffd08a' : '#fff', 1.5, 10) } d.flash = Math.random() < 0.3 ? 1 : 0 })
        d.flash = 0; bump(3); say('Grit cost up', x, y - 30, '#ffd08a', 9) },
      Root: async (a, d) => { await charge(a, '#a8f0b8', 500); bump(4)
        const crack = FX(1.1, (g, t) => { g.fillStyle = '#0a0f0c'; for (let i = 0; i < 6; i++) { const an = i * 1.05; g.fillRect((d.at.x + Math.cos(an) * t * 26) * S, (d.at.y + Math.sin(an) * t * 7) * S, 3 * S, S) } }, false)
        for (let i = 0; i < 5; i++) { const sx = d.at.x - 18 + i * 9, h = 18 + (i % 2) * 12
          FX(0.9, (g, t) => { const k = t < 0.2 ? t / 0.2 : t > 0.75 ? (1 - t) / 0.25 : 1; g.fillStyle = '#5b4a36'; g.beginPath(); g.moveTo((sx - 5) * S, d.at.y * S); g.lineTo(sx * S, (d.at.y - h * k) * S); g.lineTo((sx + 5) * S, d.at.y * S); g.fill(); g.fillStyle = '#8a7656'; g.beginPath(); g.moveTo((sx - 1) * S, d.at.y * S); g.lineTo(sx * S, (d.at.y - h * k) * S); g.lineTo((sx + 2) * S, d.at.y * S); g.fill() })
          burst(sx, d.at.y, 6, ['#8a7656', '#5b4a36'], 70, { up: 60, g: 260 }); await wait(50) }
        await hit(a, d, 55, 'climb'); await crack },
      'Grind down': async (a, d) => { await charge(a, '#a8f0b8', 500); const ball = { x: a.at.x + a.side * 20, y: a.at.y - 10, r: 0 }
        FX(1.0, (g, t) => { const k = Math.min(1, t * 1.6), x = ball.x + (d.at.x - ball.x) * k, y = ball.y + (d.at.y - 12 - ball.y) * k, R = 12 - 4 * k; ball.r += 0.4
          g.save(); g.translate(x * S, y * S); g.rotate(ball.r); g.fillStyle = '#6a5a44'; g.beginPath(); g.arc(0, 0, R * S, 0, 7); g.fill(); g.fillStyle = '#8a7656'; g.fillRect(-R * 0.6 * S, -R * 0.6 * S, R * 0.5 * S, R * 0.4 * S); g.fillStyle = '#4a3d2e'; g.fillRect(R * 0.1 * S, R * 0.2 * S, R * 0.5 * S, R * 0.3 * S); g.restore()
          if (k < 1) P(x, y + R, { vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 30, g: 120, c: '#9a8f7a', life: 0.5 }) })
        await wait(620); await hit(a, d, 80, 'climb', { big: false }); say('Guard down', d.at.x, d.at.y - d.at.h - 26, '#ff8a88', 9) },
      'Dig in': async (a) => { a.guard = 1; bump(3)
        await FX(0.7, (g, t) => { const h = 44 * Math.min(1, t * 2.5); for (let i = -2; i <= 2; i++) { const x = a.at.x + a.side * 34 + i * 2, y = a.at.y - 8 + Math.abs(i) * 4; g.fillStyle = i % 2 ? '#5b4a36' : '#6a5a44'; g.fillRect((x - 4) * S, (y - h) * S, 8 * S, h * S); g.fillStyle = '#8a7656'; g.fillRect((x - 4) * S, (y - h) * S, 8 * S, 2 * S) } })
        say('Guard up', a.at.x, a.at.y - a.at.h - 12, '#a8f0b8', 10); a.wall = true },
      Switchback: async (a, d) => { for (let i = 0; i < 3; i++) { const [x, y] = centre(d), sx = a.at.x + a.side * 20, sy = a.at.y - 30
          await FX(0.22, (g, t) => { const zx = sx + (x - sx) * t, zy = sy + (y - sy) * t + Math.sin(t * 9) * 12; g.fillStyle = '#8a7656'; g.fillRect((zx - 3) * S, (zy - 3) * S, 6 * S, 6 * S); P(zx, zy, { c: '#a8f0b8', life: 0.25, s: 2, glow: true }) }); bump(2); burst(x, y, 10, ['#a8f0b8', '#8a7656'], 70) }
        d.flash = 1; await wait(100); d.flash = 0; say('Snap down', d.at.x, d.at.y - d.at.h - 20, '#ff8a88', 9) },
      'Steady drip': async (a, d) => { const [x, y] = centre(d), [sx, sy] = centre(a)
        for (let i = 0; i < 6; i++) { FX(0.4, (g, t) => { const k = t, px = sx + (x - sx) * k, py = sy + (y - sy) * k - Math.sin(k * 3.14) * 30; g.fillStyle = '#9fd2ff'; g.fillRect((px - 2) * S, (py - 3) * S, 4 * S, 5 * S); g.fillStyle = '#fff'; g.fillRect((px - 1) * S, (py - 2) * S, S, S) }); await wait(70) }
        await wait(260); burst(x, y, 20, ['#9fd2ff', '#2997fe'], 70, { g: 200 }); await hit(a, d, 35, 'diesel'); say('Grit +1', a.at.x, a.at.y - a.at.h - 20, '#9fd2ff', 9) },
      'Long pull': async (a, d) => { await charge(a, '#9fd2ff', 900); const [sx, sy] = centre(a), [x, y] = centre(d)
        for (let i = 0; i < 12; i++) P(a.at.x - a.side * 10, a.at.y - 10, { vx: -a.side * 30, vy: -40 - Math.random() * 30, c: '#c9d6e6', life: 1, s: 4, drag: 0.98 })
        await FX(0.7, (g, t) => { const k = Math.min(1, t * 3); g.globalCompositeOperation = 'lighter'; const ex = sx + (x - sx) * k, ey = sy + (y - sy) * k
          for (let w = 10; w > 0; w -= 3) { g.strokeStyle = w > 6 ? '#2997fe' : w > 3 ? '#9fd2ff' : '#fff'; g.lineWidth = w * S * (1 - t * 0.6); g.beginPath(); g.moveTo(sx * S, sy * S); g.lineTo(ex * S, ey * S); g.stroke() }
          for (let i = 0; i < 3; i++) ring(g, sx + (x - sx) * ((t * 3 + i / 3) % 1), sy + (y - sy) * ((t * 3 + i / 3) % 1), 8, 0.8, '#9fd2ff', 1.5) })
        await hit(a, d, 75, 'diesel') },
      Draft: async (a) => { a.guard = 1; await FX(1.0, (g, t) => { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) { const y = a.at.y - Math.random() * a.at.h, x = a.at.x + a.side * (40 - ((t * 200 + i * 23) % 90)); g.globalAlpha = 0.5; g.fillStyle = '#9fd2ff'; g.fillRect(x * S, y * S, 16 * S, S) } g.globalAlpha = 1; glow(g, a.at.x, a.at.y - a.at.h / 2, 40, 'rgba(41,151,254,.5)', 0.6) })
        say('Half damage · Grit +2', a.at.x, a.at.y - a.at.h - 12, '#9fd2ff', 9) },
      'Tempo wall': async (a) => { a.guard = 1; await FX(0.9, (g, t) => { g.globalCompositeOperation = 'lighter'; const x = a.at.x + a.side * 32; g.globalAlpha = Math.min(1, t * 3) * 0.8
          for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) { const hx = x + i * 7 - 7 + (j % 2) * 3.5, hy = a.at.y - 6 - j * 7; g.strokeStyle = '#9fd2ff'; g.lineWidth = S; g.strokeRect((hx - 3) * S, (hy - 3) * S, 6 * S, 6 * S) } g.globalAlpha = 1 })
        say('Sends back a quarter', a.at.x, a.at.y - a.at.h - 12, '#9fd2ff', 9); a.wall = 'hex' },
      Whirl: async (a, d) => { const [sx, sy] = centre(a), [x, y] = centre(d)
        for (let i = 0; i < 3; i++) { FX(0.45, (g, t) => { const px = sx + (x - sx) * t, py = sy + (y - sy) * t; g.globalCompositeOperation = 'lighter'; g.save(); g.translate(px * S, py * S); g.rotate(t * 20); g.strokeStyle = '#dcb8ff'; g.lineWidth = 2 * S; g.beginPath(); g.arc(0, 0, 7 * S, 0, 4.5); g.stroke(); g.restore() }); await wait(90) }
        await wait(300); await hit(a, d, 45, 'spin') },
      Cyclone: async (a, d) => { await charge(a, '#dcb8ff', 400); const [sx] = centre(a), base = { x: sx, y: a.at.y }
        const tw = FX(1.6, (g, t) => { const k = Math.min(1, t * 1.8), x = base.x + (d.at.x - base.x) * k, y = base.y + (d.at.y - base.y) * k; g.globalCompositeOperation = 'lighter'
          for (let i = 0; i < 16; i++) { const h = i * 4, w = 4 + i * 1.6, ph = clock * 18 + i * 0.7; g.globalAlpha = 0.55; g.fillStyle = i % 2 ? '#a26ad5' : '#dcb8ff'; g.fillRect((x + Math.sin(ph) * w - 3) * S, (y - h) * S, 6 * S, 2 * S); g.fillRect((x - Math.sin(ph) * w * 0.7 - 2) * S, (y - h - 2) * S, 4 * S, S) }
          g.globalAlpha = 1; if (Math.random() < 0.6) P(x + (Math.random() - 0.5) * 30, y - Math.random() * 60, { vx: (Math.random() - 0.5) * 80, vy: -30, c: '#dcb8ff', life: 0.4, glow: true }) })
        await wait(560); await both(tween(d, 'oy', -36, 400), tween(d, 'rot', 6.28 * 2, 900, (t) => t)); await hit(a, d, 75, 'spin'); await both(tween(d, 'oy', 0, 260, (t) => t * t)); d.rot = 0; bump(4); await tw },
      'Spin-up': async (a) => { await FX(1.0, (g, t) => { const [x, y] = centre(a); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) ring(g, x, y + 10 - i * 14, 20 + i * 3, 0.9 - t * 0.5, '#dcb8ff', 1.5); for (let i = 0; i < 6; i++) { const an = clock * 10 + i; P(x + Math.cos(an) * 24, y + Math.sin(an) * 9, { c: '#dcb8ff', life: 0.2, glow: true }) } })
        say('Snap up', a.at.x, a.at.y - a.at.h - 12, '#dcb8ff', 10) },
      'Smooth operator': async (a) => { a.guard = 1; await FX(1.1, (g, t) => { const [x, y] = centre(a); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) { const an = clock * 4 + (i * 6.28) / 10; g.fillStyle = '#dcb8ff'; g.fillRect((x + Math.cos(an) * 30 - 2) * S, (y + Math.sin(an) * 12 - 2) * S, 4 * S, 4 * S) } glow(g, x, y, 36, 'rgba(162,106,213,.5)', 0.5) })
        say('Guard up', a.at.x, a.at.y - a.at.h - 12, '#dcb8ff', 10) },
    }

    /* ---------- power skills: the full show ---------- */
    async function cinema(a, d, name, type, body) {
      await both(tween(api, 'bars', 1, 300), tween(api, 'dark', 0.75, 400)); banner = { txt: name, t0: clock, type }; hype = 1
      await wait(900); await body(); await wait(500); banner = null; await both(tween(api, 'bars', 0, 400), tween(api, 'dark', 0, 500))
    }
    const SKILLMOVES = {
      'Threshold blast': (a, d) => cinema(a, d, 'Threshold blast', 'climb', async () => { const [sx, sy] = centre(a), [x, y] = centre(d)
        await FX(1.2, (g, t) => { g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, 30 + 50 * t, 'rgba(242,194,58,.9)', t); for (let i = 0; i < 6; i++) { const an = Math.random() * 6.28, r = 70 * (1 - t) + 10; P(sx + Math.cos(an) * r, sy + Math.sin(an) * r * 0.6, { vx: -Math.cos(an) * 90, vy: -Math.sin(an) * 54, c: i % 2 ? '#f2c23a' : '#fff', life: 0.3, s: 2, glow: true }) } bump(1.5) })
        bump(9); flash('#ffe08a', 0.4)
        FX(1.1, (g, t) => { g.globalCompositeOperation = 'lighter'; const w = 26 * (1 - t) ** 0.5; for (let k = w; k > 0; k -= 5) { g.strokeStyle = k > 18 ? '#a8770f' : k > 9 ? '#f2c23a' : '#fff'; g.lineWidth = k * S; g.beginPath(); g.moveTo(sx * S, sy * S); g.lineTo((x + (x - sx) * 0.4) * S, (y + (y - sy) * 0.4) * S); g.stroke() } glow(g, x, y, 60, 'rgba(255,224,138,.9)', 1 - t) })
        for (let i = 0; i < 3; i++) { await wait(120); burst(x, y, 40, ['#f2c23a', '#fff', '#a8f0b8'], 180, { glow: true, life: 0.8 }); bump(6) }
        pyroT = clock; await hit(a, d, 150, 'climb', { big: true, clean: 1.08 }) }),
      Breakaway: (a, d) => cinema(a, d, 'Breakaway', 'sprint', async () => { for (let i = 0; i < 4; i++) { const back = await dash(a, d, 'sprint'); bump(4); burst(...centre(d), 20, ['#ffd08a', '#fff'], 140, { glow: true }); d.flash = 1; await wait(50); d.flash = 0; await back() }
        const [x, y] = centre(d); await FX(0.5, (g, t) => { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) bolt(g, x, 0, x + (Math.random() - 0.5) * 20, y, '#fff', 3, 24); glow(g, x, y, 50, 'rgba(255,208,138,.9)', 1 - t) })
        pyroT = clock; await hit(a, d, 130, 'sprint', { big: true, clean: 1.12 }) }),
      'Second wind': (a) => cinema(a, a, 'Second wind', 'diesel', async () => { await FX(1.6, (g, t) => { g.globalCompositeOperation = 'lighter'; const [x, y] = centre(a); glow(g, x, y, 60, 'rgba(106,221,136,.7)', Math.sin(t * 3.14))
          for (let i = 0; i < 5; i++) P(a.at.x + (Math.random() - 0.5) * 60, a.at.y, { vy: -60 - Math.random() * 60, c: i % 2 ? '#6add88' : '#9fd2ff', life: 0.8, s: 2, glow: true, drag: 1 }) })
        a.legs = Math.min(100, a.legs + 40); say('+40 % Legs, whole team', a.at.x, a.at.y - a.at.h - 16, '#6add88', 12, { dur: 1.6 }) }),
      'Cadence storm': (a, d) => cinema(a, d, 'Cadence storm', 'spin', async () => { const [x, y] = centre(d)
        for (let i = 0; i < 3; i++) { await FX(0.5, (g, t) => { g.globalCompositeOperation = 'lighter'; for (let r = 0; r < 4; r++) { const rr = 50 * (1 - t) + r * 6; g.strokeStyle = r % 2 ? '#a26ad5' : '#dcb8ff'; g.lineWidth = 2 * S; g.beginPath(); g.arc(x * S, y * S, rr * S, clock * 12 + r, clock * 12 + r + 3.5); g.stroke() } })
          await hit(a, d, 40, 'spin', { clean: 1.04 }) } pyroT = clock }),
    }

    let busy = false
    async function play(move) {
      if (busy) return; busy = true; root.classList.add('busy'); me.guard = 0; me.wall = null
      const sk = Object.keys(SKILLMOVES).includes(move)
      await (sk ? SKILLMOVES[move] : MOVESET[move])(me, foe)
      await wait(500)
      if (foe.alpha > 0.9 && foe.legs > 0) { // the foe answers
        const opts = MOVES.filter((m) => m[1] === foe.t && m[2] === 'Strike').map((m) => m[0]); const fm = opts[Math.floor(Math.random() * opts.length)]
        say(`${foe.n} used ${fm}`, 160, 60, '#eff4fa', 10, { rise: 0, dur: 1.2 }); await wait(500)
        if (me.wall) say('Blocked half', me.at.x, me.at.y - me.at.h - 20, '#a8f0b8', 9)
        await MOVESET[fm](foe, me); me.guard = 0; me.wall = null
      }
      busy = false; root.classList.remove('busy'); setTimeout(drain, 50)
    }

    /* ---------- drawing ---------- */
    const rib = ribbon('CRANKHOG PEN  ·  RANKED  ·  CAT 3  ·  RAY VS SAM  ·  ROUND 4  ·  CLEAN WINS  ·  ')
    const drawPet = (p) => { if (!p.img.width) return; const h = p.at.h * p.sc, w = (p.img.width / p.img.height) * h, x = p.at.x + p.ox, y = p.at.y + p.oy
      // ghosts
      if (p.ghosts) { const n = p.ghosts.length; p.ghosts.slice(-6).forEach(([gx, gy], i) => { ctx.globalAlpha = 0.12 + i * 0.05; ctx.save(); ctx.translate((p.at.x + gx) * S, 0); ctx.scale(p.side, 1); ctx.drawImage(p.img, (-w / 2) * S, (p.at.y + gy - h) * S, w * S, h * S); ctx.restore() }); ctx.globalAlpha = 1 }
      ctx.globalAlpha = 0.35 * p.alpha; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(p.at.x * S + p.ox * S, (p.at.y - 1) * S, (w / 2.6) * S, 3 * S, 0, 0, 7); ctx.fill()
      const L = layer.getContext('2d'); L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, layer.width, layer.height); L.imageSmoothingEnabled = false
      L.save(); L.translate(x * S, (y - h / 2) * S); L.rotate(p.rot); L.scale(p.side, 1); L.drawImage(p.img, (-w / 2) * S, (-h / 2) * S, w * S, h * S); L.restore()
      if (p.flash > 0) { L.globalCompositeOperation = 'source-atop'; L.globalAlpha = p.flash * 0.9; L.fillStyle = '#fff'; L.fillRect(0, 0, layer.width, layer.height); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1 }
      ctx.globalAlpha = p.alpha; ctx.save(); ctx.drawImage(layer, 0, 0)
      ctx.restore(); ctx.globalAlpha = 1 }
    // pets are drawn into their own layer so a flash only lights the pet
    const plate = (p, x, y, w, alignR) => { ctx.save(); ctx.fillStyle = 'rgba(11,20,40,.88)'; ctx.strokeStyle = '#32425a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x * S, y * S, w * S, 27 * S, 8); ctx.fill(); ctx.stroke()
      ctx.fillStyle = TC[p.t]; ctx.fillRect((alignR ? x + w - 3 : x) * S, y * S, 3 * S, 27 * S)
      ctx.fillStyle = '#eff4fa'; ctx.font = `700 ${9 * S}px Saira, sans-serif`; ctx.textBaseline = 'top'; ctx.fillText(p.n, (x + 7) * S, (y + 3) * S)
      ctx.font = `600 ${5 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#9aadc4'; ctx.textAlign = 'right'; ctx.fillText(`${p.sp} · Lv ${p.lv}`, (x + w - 7) * S, (y + 5) * S); ctx.textAlign = 'left'
      const bw = w - 14; ctx.fillStyle = '#0b1428'; ctx.fillRect((x + 7) * S, (y + 16) * S, bw * S, 4 * S)
      ctx.fillStyle = '#ff8a88'; ctx.fillRect((x + 7) * S, (y + 16) * S, (bw * p.lag / 100) * S, 4 * S)
      ctx.fillStyle = p.shown < 25 ? '#ff8a88' : p.shown < 50 ? '#fdc357' : '#6add88'; ctx.fillRect((x + 7) * S, (y + 16) * S, (bw * p.shown / 100) * S, 4 * S)
      ctx.fillStyle = '#9aadc4'; ctx.font = `600 ${4 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillText(`Legs ${Math.round(p.shown)} %`, (x + 7) * S, (y + 21.5) * S); ctx.restore() }
    let last = performance.now(), T = 0
    const frame = (now) => { const real = Math.min(0.05, (now - last) / 1000); last = now; const dt = real * speed; clock += dt; T += real
      for (let i = waits.length - 1; i >= 0; i--) if (clock >= waits[i][0]) { const r = waits[i][1]; waits.splice(i, 1); r() }
      for (let i = tws.length - 1; i >= 0; i--) { const w = tws[i], k = Math.min(1, (clock - w.t0) / w.d); w.o[w.k] = w.from + (w.to - w.from) * w.ease(k); if (k >= 1) { tws.splice(i, 1); w.res() } }
      ;[me, foe].forEach((p) => { p.shown += (p.legs - p.shown) * Math.min(1, dt * 10); p.lag += (p.shown - p.lag) * Math.min(1, dt * (p.lag > p.shown + 1 ? 1.6 : 20)) })
      if (mode === 'bike') { const tgt = effort ? effort.w : sitUp ? 72 : 200 + 14 * Math.sin(T * 0.7); watts += (tgt - watts) * Math.min(1, real * 3)
        if (effort && T - effort.t0 >= effort.dur) { const mv = effort.move; effort = null; controls(); play(mv) }
        const live = sensor ? watts : null
        if (!ko && !effort && live !== null && live < FLOOR) { if (!cd) cd = { acc: 0 }; const d = Math.min(me.legs, 2 * real); me.legs -= d; cd.acc += real; if (cd.acc >= 1) { cd.acc -= 1; say('-2 %', me.at.x + 18, me.at.y - me.at.h - 4, '#ff8a88', 9, { dur: 0.9 }) } if (me.legs <= 0 && !busy) knockOut() } else if (live === null) { /* missing is not zero: the drain holds */ } else cd = null }
      shake *= Math.pow(0.02, dt); flashA *= Math.pow(0.004, dt); hype *= Math.pow(0.6, dt)
      const sx = (Math.random() - 0.5) * shake * S, sy = (Math.random() - 0.5) * shake * S
      ctx.setTransform(1, 0, 0, 1, sx, sy); ctx.imageSmoothingEnabled = false
      ctx.drawImage(BG, 0, 0, AW * S, AH * S)
      // crowd
      if (th.crowd) CROWD.forEach((c) => { const up = !reduce && Math.sin(T * (4 + c.hype * 6) + c.ph) > 1 - hype * 1.4 - 0.08 ? 1 : 0
        ctx.fillStyle = c.shirt; ctx.fillRect(c.x * S, (c.y + 3 - up) * S, 3 * S, 4 * S); ctx.fillStyle = c.skin; ctx.fillRect((c.x + 0.5) * S, (c.y + 1 - up) * S, 2 * S, 2 * S)
        if (up && c.hype > 0.5) { ctx.fillRect((c.x - 1) * S, (c.y - 1) * S, S, 3 * S); ctx.fillRect((c.x + 3) * S, (c.y - 1) * S, S, 3 * S) } })
      // camera flashes
      const nflash = reduce || !th.crowd ? 0 : Math.floor(hype * 8); ctx.fillStyle = '#fff'; for (let i = 0; i < nflash; i++) if (Math.random() < 0.15) { const fx2 = Math.random() * AW, fy = 26 + Math.random() * 46; ctx.globalAlpha = 0.9; ctx.fillRect(fx2 * S, fy * S, S, S); ctx.globalAlpha = 0.25; ctx.fillRect((fx2 - 1) * S, (fy - 1) * S, 3 * S, 3 * S) } ctx.globalAlpha = 1
      // scoreboard
      if (th.board) { ctx.save(); ctx.beginPath(); ctx.rect(114 * S, 4 * S, 92 * S, 26 * S); ctx.clip(); ctx.fillStyle = '#0b1430'; ctx.fillRect(114 * S, 4 * S, 92 * S, 26 * S)
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = TC[me.t]; ctx.font = `700 ${7 * S}px Saira, sans-serif`; ctx.fillText(me.n.toUpperCase(), 136 * S, 11 * S); ctx.fillStyle = TC[foe.t]; ctx.fillText(foe.n.toUpperCase(), 184 * S, 11 * S)
      ctx.fillStyle = '#eff4fa'; ctx.fillText('VS', 160 * S, 11 * S); ctx.font = `700 ${9 * S}px Saira, sans-serif`; ctx.fillStyle = '#f2c23a'; ctx.fillText(`${Math.round(me.shown)}  ·  ${Math.round(foe.shown)}`, 160 * S, 22 * S)
      ctx.globalAlpha = 0.12; ctx.fillStyle = '#000'; for (let y = 4; y < 30; y += 1) ctx.fillRect(114 * S, y * S + S - 1, 92 * S, 1); ctx.restore(); ctx.globalAlpha = 1; ctx.textAlign = 'left' }
      // LED ribbon
      if (th.ribbon) { ribbonX = (ribbonX + real * 30) % rib.width; ctx.save(); ctx.beginPath(); ctx.rect(0, 76 * S, AW * S, 9 * S); ctx.clip(); for (let x = -ribbonX; x < AW; x += rib.width) ctx.drawImage(rib, x * S, 75.5 * S, rib.width * S, 10 * S)
      ctx.globalAlpha = 0.35; ctx.fillStyle = '#05070f'; for (let x = 0; x < AW * S; x += S) ctx.fillRect(x, 76 * S, 1, 9 * S); ctx.restore(); ctx.globalAlpha = 1 }
      // floodlight beams
      ctx.globalCompositeOperation = 'lighter'
      if (th.beams) [[13, 1], [307, -1]].forEach(([x, d], i) => { const sw = reduce ? 0 : Math.sin(T * 0.5 + i * 2) * 18; const gr = ctx.createLinearGradient(0, 7 * S, 0, AH * S); gr.addColorStop(0, 'rgba(255,246,214,.26)'); gr.addColorStop(1, 'rgba(255,246,214,0)'); ctx.fillStyle = gr
        ctx.beginPath(); ctx.moveTo((x - 6) * S, 7 * S); ctx.lineTo((x + 6) * S, 7 * S); ctx.lineTo((x + d * 160 + sw) * S, AH * S); ctx.lineTo((x + d * 80 + sw) * S, AH * S); ctx.fill()
        glow(ctx, x, 7, 14, 'rgba(255,246,214,.9)', 0.8) })
      // pad glows
      ;[[ME, me], [FOE, foe]].forEach(([p, q]) => { const pulse = 0.55 + 0.25 * Math.sin(T * 3 + p.x); ctx.globalAlpha = pulse; ctx.strokeStyle = TC[q.t]; ctx.lineWidth = 2 * S; ctx.beginPath(); ctx.ellipse(p.x * S, p.y * S, p.rx * S, p.ry * S, 0, 0, 7); ctx.stroke()
        glow(ctx, p.x, p.y, p.rx * 1.2, TC[q.t], 0.25 * pulse) })
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'
      // pyro
      if (clock - pyroT < 1.4 && !reduce && th.pyro) [40, 110, 210, 280].forEach((x) => { for (let i = 0; i < 3; i++) P(x + (Math.random() - 0.5) * 3, 78, { vy: -120 - Math.random() * 90, vx: (Math.random() - 0.5) * 20, c: ['#fff6d6', '#fdc357', '#e88826', '#e0383b'][Math.floor(Math.random() * 4)], life: 0.5, s: 3, glow: true, drag: 0.97 }) })
      // darkening for power skills
      if (api.dark > 0) { ctx.fillStyle = `rgba(3,5,12,${api.dark})`; ctx.fillRect(-20, -20, cv.width + 40, cv.height + 40) }
      // the arena's own life
      D.T = T; D.hype = hype; if (th.back) { ctx.save(); th.back(D); ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over' }
      // behind fx
      fx.forEach((f) => { if (f.front) return; ctx.save(); f.draw(ctx, Math.min(1, (clock - f.t0) / f.dur)); ctx.restore() })
      // pets (foe behind)
      drawPet(foe); drawPet(me)
      // walls
      ;[me, foe].forEach((p) => { if (!p.wall) return; ctx.save(); ctx.globalAlpha = 0.85; if (p.wall === 'hex') { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#9fd2ff'; ctx.lineWidth = S; for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) ctx.strokeRect((p.at.x + p.side * 32 + i * 7 - 10 + (j % 2) * 3.5) * S, (p.at.y - 9 - j * 7) * S, 6 * S, 6 * S) }
        else for (let i = -2; i <= 2; i++) { const x = p.at.x + p.side * 34 + i * 2, y = p.at.y - 8 + Math.abs(i) * 4; ctx.fillStyle = i % 2 ? '#5b4a36' : '#6a5a44'; ctx.fillRect((x - 4) * S, (y - 44) * S, 8 * S, 44 * S); ctx.fillStyle = '#8a7656'; ctx.fillRect((x - 4) * S, (y - 44) * S, 8 * S, 2 * S) } ctx.restore() })
      // front fx
      fx.forEach((f) => { if (!f.front) return; ctx.save(); f.draw(ctx, Math.min(1, (clock - f.t0) / f.dur)); ctx.restore() })
      for (let i = fx.length - 1; i >= 0; i--) if (clock - fx[i].t0 >= fx[i].dur) { const f = fx[i]; fx.splice(i, 1); f.res() }
      // particles
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t > p.life) { parts.splice(i, 1); continue } p.vx *= Math.pow(p.drag, dt * 60); p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt
        const k = 1 - p.t / p.life, s = Math.max(1, Math.round(p.s * (p.shrink ? 0.4 + 0.6 * k : 1))); if (p.glow) ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, k * 1.6); ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x) * S, Math.round(p.y) * S, s * S, s * S); ctx.globalCompositeOperation = 'source-over' }
      ctx.globalAlpha = 1
      if (th.front) { ctx.save(); th.front(D); ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over' }
      // plates
      plate(foe, 6, 4, 100, false); plate(me, 202, 142, 110, true)
      // texts
      for (let i = texts.length - 1; i >= 0; i--) { const t = texts[i], k = (clock - t.t0) / t.dur; if (k >= 1) { texts.splice(i, 1); continue }
        const pop = t.pop ? Math.min(1, k * 8) * (k < 0.15 ? 1 + (0.15 - k) * 3 : 1) : 1; ctx.save(); ctx.globalAlpha = k > 0.75 ? (1 - k) / 0.25 : 1; ctx.translate(t.x * S, (t.y - t.rise * k) * S); ctx.scale(pop, pop)
        ctx.font = `800 ${t.size * S}px Saira, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 2.5 * S; ctx.strokeStyle = t.stroke; ctx.strokeText(t.txt, 0, 0); ctx.fillStyle = t.col; ctx.fillText(t.txt, 0, 0); ctx.restore() }
      // letterbox and the skill's name
      if (api.bars > 0) { ctx.fillStyle = '#000'; ctx.fillRect(-20, -20, cv.width + 40, 22 * S * api.bars + 20); ctx.fillRect(-20, cv.height - 22 * S * api.bars, cv.width + 40, 22 * S * api.bars + 20) }
      if (banner) { const k = Math.min(1, (clock - banner.t0) / 0.35), x = (-120 + 280 * (1 - (1 - k) ** 3)); ctx.save(); ctx.translate(x * S, 40 * S); ctx.transform(1, 0, -0.25, 1, 0, 0)
        ctx.fillStyle = TC[banner.type]; ctx.fillRect(-110 * S, -12 * S, 220 * S, 24 * S); ctx.fillStyle = '#05070f'; ctx.fillRect(-110 * S, 8 * S, 220 * S, 4 * S)
        ctx.font = `800 ${16 * S}px Saira, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#05070f'; ctx.fillText(banner.txt.toUpperCase(), 1.5 * S, -0.5 * S); ctx.fillStyle = '#fff'; ctx.fillText(banner.txt.toUpperCase(), 0, -2 * S)
        ctx.font = `700 ${5 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#eff4fa'; ctx.fillText('POWER SKILL', 0, -17 * S); ctx.restore() }
      if (mode === 'bike') hud()
      // screen flash
      if (flashA > 0.01) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = flashA; ctx.fillStyle = flashC; ctx.fillRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1 }
      if (visible) requestAnimationFrame(frame); else running = false }
    let running = true
    const api = { dark: 0, bars: 0 }
    const D = { T: 0, hype: 0, reduce, P: (x, y, o) => P(x, y, o),
      r: (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S) },
      a: (v) => { ctx.globalAlpha = v }, lighter: () => { ctx.globalCompositeOperation = 'lighter' }, normal: () => { ctx.globalCompositeOperation = 'source-over' },
      ell: (x, y, rx, ry, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x * S, y * S, rx * S, ry * S, 0, 0, 7); ctx.fill() },
      glow: (x, y, r, c, al) => glow(ctx, x, y, r, c, al),
      poly: (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * S, y * S) : ctx.moveTo(x * S, y * S))); ctx.fill() },
      zap: (x1, y1, x2, y2, c) => bolt(ctx, x1, y1, x2, y2, c, 2, 16),
      text: (t, x, y, c, size) => { ctx.font = `700 ${size * S}px Saira, sans-serif`; ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.fillStyle = c; ctx.fillText(t, x * S, y * S) } }
    function setTheme(id) { ARN = stadium(id); BG = ARN.c; CROWD = ARN.crowd; th = ARN.th; parts.length = 0; D.bolt = null
      root.querySelectorAll('[data-arena]').forEach((b) => b.classList.toggle('on', b.dataset.arena === id)); const bl = root.querySelector('.ablurb'); if (bl) bl.textContent = th.blurb }
    function hud() { const x = 6, y = 138, w = 112, live = sensor ? Math.round(watts + (Math.random() - 0.5) * 6) : null, low = live !== null && live < FLOOR
      ctx.save(); ctx.fillStyle = 'rgba(11,20,40,.9)'; ctx.strokeStyle = low ? '#e0383b' : '#32425a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x * S, y * S, w * S, 36 * S, 8); ctx.fill(); ctx.stroke()
      ctx.textBaseline = 'top'; ctx.font = `700 ${4.5 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#9aadc4'; ctx.fillText('YOUR POWER · FTP 250 W', (x + 6) * S, (y + 3) * S)
      ctx.font = `700 ${13 * S}px Saira, sans-serif`; ctx.fillStyle = live === null ? '#9aadc4' : low ? '#ff8a88' : '#eff4fa'; ctx.fillText(live === null ? '--' : `${live}`, (x + 6) * S, (y + 8) * S)
      ctx.font = `600 ${5 * S}px Saira, sans-serif`; ctx.fillStyle = '#9aadc4'; ctx.fillText(live === null ? 'sensor lost · drain held' : `W  ·  ${Math.round(live / FTP * 100)} %`, (x + (live === null ? 26 : 34)) * S, (y + 14) * S)
      const bx = x + 6, bw = w - 12, by = y + 25, k = live === null ? 0 : Math.min(1, live / (FTP * 1.6))
      ctx.fillStyle = '#0b1428'; ctx.fillRect(bx * S, by * S, bw * S, 4 * S); ctx.fillStyle = low ? '#e0383b' : effort ? '#f2c23a' : '#6add88'; ctx.fillRect(bx * S, by * S, bw * k * S, 4 * S)
      const fx3 = bx + bw * (FLOOR / (FTP * 1.6)); ctx.fillStyle = '#ff8a88'; ctx.fillRect(fx3 * S, (by - 2) * S, S, 8 * S)
      ctx.font = `600 ${3.6 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#ff8a88'; ctx.fillText('floor 125 W', (fx3 - 9) * S, (by + 5.5) * S)
      if (effort) { const p = Math.min(1, (T - effort.t0) / effort.dur); ctx.fillStyle = 'rgba(11,20,40,.92)'; ctx.strokeStyle = '#a8770f'; ctx.beginPath(); ctx.roundRect(x * S, (y - 22) * S, w * S, 18 * S, 8); ctx.fill(); ctx.stroke()
        ctx.font = `700 ${5 * S}px Saira, sans-serif`; ctx.fillStyle = '#f2c23a'; ctx.fillText(`RIDE IT: ${effort.move.toUpperCase()}`, (x + 6) * S, (y - 20) * S)
        ctx.font = `600 ${4.2 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#eff4fa'; ctx.fillText(effort.label, (x + 6) * S, (y - 14) * S)
        ctx.fillStyle = '#0b1428'; ctx.fillRect((x + 6) * S, (y - 8) * S, (w - 12) * S, 2 * S); ctx.fillStyle = '#f2c23a'; ctx.fillRect((x + 6) * S, (y - 8) * S, (w - 12) * p * S, 2 * S) }
      ctx.restore()
      if (cd) { const n = Math.max(0, Math.ceil(me.legs / 2)), pulse = reduce ? 0.6 : 0.5 + 0.5 * Math.abs(Math.sin(T * 4)), held = live === null
        ctx.save(); if (!held) { const g = ctx.createRadialGradient(cv.width / 2, cv.height / 2, cv.height * 0.35, cv.width / 2, cv.height / 2, cv.width * 0.7); g.addColorStop(0, 'rgba(224,56,59,0)'); g.addColorStop(1, `rgba(224,56,59,${0.45 * pulse})`); ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height) }
        ctx.fillStyle = 'rgba(5,7,15,.82)'; ctx.strokeStyle = held ? '#9aadc4' : '#e0383b'; ctx.lineWidth = S; ctx.beginPath(); ctx.roundRect(104 * S, 34 * S, 112 * S, 40 * S, 10); ctx.fill(); ctx.stroke()
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `800 ${13 * S}px Saira, sans-serif`; ctx.fillStyle = held ? '#9aadc4' : '#ff8a88'; ctx.fillText(held ? 'HELD' : '-2 % A SECOND', 160 * S, 48 * S)
        ctx.font = `700 ${4.6 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillStyle = '#eff4fa'; ctx.fillText(held ? 'Power sensor lost, Legs stop draining' : `Under 125 W. ${me.n} is out of legs in ${n} s`, 160 * S, 63 * S); ctx.restore() } }

    /* ---------- controls ---------- */
    const box = root.querySelector('.amoves'), pets = root.querySelector('.apets')
    function buttons() { const r = ROSTER[pick]
      const list = mode === 'bike' ? TEAM : Object.keys(ROSTER)
      pets.innerHTML = list.map((k) => { const v = ROSTER[k], gone = mode === 'bike' && out.has(k); return `<button class="fbtn ${k === pick ? 'on' : ''} ${gone ? 'gone' : ''}" data-pick="${k}" ${gone ? 'disabled' : ''}>${v.n} · ${gone ? 'out of legs' : TYPES[v.t]}</button>` }).join('')
      const foot = (n) => { if (mode === 'bike') return `<span class="ask">Ride it: ${askOf(n)[0]}</span>`; const c = charges[n] || 0; return c ? `<span class="bank">${c} banked</span>` : `<span class="bank none">Ride it to bank one</span>` }
      const dis = (n) => mode === 'off' && !charges[n] ? 'disabled' : ''
      box.innerHTML = MOVES.filter((m) => m[1] === r.t).map((m, i) => `<button class="mv amv" data-move="${m[0]}" ${dis(m[0])}><span class="k">${i + 1}</span><b>${m[0]}</b>${chip(m[1])}<span class="faint" style="font-size:12px">${m[2]}${m[4] ? ` · ${m[4]} power` : ''}</span>${foot(m[0])}</button>`).join('')
        + `<button class="mv amv askill" data-move="${r.skill[0]}" ${dis(r.skill[0])}><span class="k">5</span><b>${r.skill[0]}</b><span class="eb" style="color:#f2c23a">Power skill</span><span class="faint" style="font-size:12px">The full show</span>${foot(r.skill[0])}</button>`
      box.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => use(b.dataset.move)))
      pets.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => { if (busy || ko || effort) return; pick = b.dataset.pick; setup(mode === 'bike' ? foe : undefined) })) }
    const use = (n) => { if (busy || effort || ko) { queued = queued === n ? null : n; mark(); return } (mode === 'bike' ? ride(n) : spend(n)) }
    const mark = () => box.querySelectorAll('[data-move]').forEach((b) => b.classList.toggle('queued', b.dataset.move === queued))
    const drain = () => { if (!queued || busy || effort || ko) return; const n = queued; queued = null; mark(); use(n) }
    const ctl = root.querySelector('.abike')
    function controls() { if (!ctl) return; ctl.style.display = mode === 'bike' ? '' : 'none'
      ctl.querySelector('[data-sit]').textContent = sitUp ? 'Back on the pedals' : 'Sit up (drop under 125 W)'; ctl.querySelector('[data-sit]').classList.toggle('on', sitUp)
      ctl.querySelector('[data-sensor]').textContent = sensor ? 'Drop the power sensor' : 'Sensor back'; ctl.querySelector('[data-sensor]').classList.toggle('on', !sensor)
      root.querySelectorAll('[data-mode]').forEach((q) => q.classList.toggle('on', q.dataset.mode === mode))
      const note = root.querySelector('.amodenote'); if (note) note.textContent = mode === 'bike' ? 'On the bike: press a move, then ride its effort to fire it (sped up here). Stay over 50 % of FTP between moves.' : 'Off the bike: moves cost a banked charge, earned by riding that effort on any ride. No power needed.' }
    if (ctl) { ctl.querySelector('[data-sit]').addEventListener('click', () => { if (ko) return; sitUp = !sitUp; controls() }); ctl.querySelector('[data-sensor]').addEventListener('click', () => { sensor = !sensor; controls() }) }
    root.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { if (busy || ko || effort) return; mode = b.dataset.mode; cd = null; sitUp = false; out.clear(); if (mode === 'bike' && !TEAM.includes(pick)) pick = TEAM[0]; setup(); controls() }))
    root.querySelectorAll('[data-speed]').forEach((b) => b.addEventListener('click', () => { speed = +b.dataset.speed; root.querySelectorAll('[data-speed]').forEach((q) => q.classList.toggle('on', q === b)) }))
    root.addEventListener('keydown', (e) => { const n = +e.key; if (n >= 1 && n <= 5) { const b = box.querySelectorAll('[data-move]')[n - 1]; if (b && !b.disabled) { use(b.dataset.move); e.preventDefault() } } })
    const tb = root.querySelector('.athemebtns'); if (tb) tb.innerHTML = ARENA_THEMES.map((t) => `<button class="fbtn" data-arena="${t.id}">${t.name}</button>`).join('')
    root.querySelectorAll('[data-arena]').forEach((b) => b.addEventListener('click', () => { if (busy || effort || ko) return; setTheme(b.dataset.arena) }))
    const rs = root.querySelector('[data-reset]'); if (rs) rs.addEventListener('click', () => { if (busy || ko) return; effort = null; queued = null; cd = null; sitUp = false; out.clear(); if (mode === 'bike') pick = TEAM[0]; setup(); controls() })
    const wake = () => { if (visible && !running) { running = true; last = performance.now(); requestAnimationFrame(frame) } }
    new IntersectionObserver((es) => { visible = es[0].isIntersecting && !document.hidden; wake() }).observe(cv)
    document.addEventListener('visibilitychange', () => { visible = !document.hidden && visible; if (!document.hidden) { const b = cv.getBoundingClientRect(); visible = b.bottom > 0 && b.top < innerHeight } wake() })
    setTheme('pen'); setup(); controls(); requestAnimationFrame(frame)
    return { play }
  }
  return { still, live, stadium }
})()
window.ARENA = ARENA
