/* Your field: a walkable pen on the rider's profile. World is 320 × 180 art pixels, drawn at 4x. */
;(() => {
  const root = document.getElementById('field'); if (!root) return
  const cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), panel = root.querySelector('.fpanel'), hint = root.querySelector('.fhint')
  const W = 320, H = 180, S = 4; cv.width = W * S; cv.height = H * S
  const FENCE = { x0: 10, y0: 24, x1: 310, y1: 170 }
  const POND = { x: 262, y: 136, rx: 30, ry: 14 }
  const PADS = [
    { id: 'team', label: 'Team', x: 70, y: 52, col: '#77c3ff' },
    { id: 'moves', label: 'Moves', x: 160, y: 44, col: '#f2c23a' },
    { id: 'recovery', label: 'Recovery', x: 250, y: 52, col: '#6add88' },
  ]
  const lvRank = (lv) => (lv >= 75 ? 'IV' : lv >= 50 ? 'III' : lv >= 25 ? 'II' : 'I')
  const MV = (t) => MOVES.filter((m) => m[1] === t).slice(0, 4).map((m) => m[0])
  const FIELD = [
    { k: 'razorback', src: 'px', n: 'Gristle', sp: 'Razorback', lv: 36, t: 'climb', legs: 100, team: true, h: 21, skill: 'Threshold blast' },
    { k: 'lampowl', src: 'px', n: 'Lamp', sp: 'Lampowl', lv: 33, t: 'spin', legs: 72, team: true, h: 19, skill: 'Night shift' },
    { k: 'bidon', src: 'px', n: 'Squirt', sp: 'Bidon', lv: 21, t: 'diesel', legs: 38, team: true, h: 22 },
    { k: 'elder', src: 'png', n: 'Old Smoke', sp: 'Elder dragon', lv: 100, t: 'climb', legs: 100, h: 24, fly: true, skill: 'Wall of legs' },
    { k: 'geese', src: 'png', n: 'The Committee', sp: 'Goose gang', lv: 63, t: 'sprint', legs: 100, h: 18 },
    { k: 'dog', src: 'png', n: 'Banger', sp: 'Sausage dog', lv: 41, t: 'sprint', legs: 90, h: 12 },
    { k: 'crab', src: 'png', n: 'Pinch', sp: 'Crab', lv: 27, t: 'climb', legs: 100, h: 13 },
    { k: 'gale', src: 'px', n: 'Zip', sp: 'Gale', lv: 22, t: 'sprint', legs: 100, h: 18, fly: true },
    { k: 'hoglet', src: 'px', n: 'Hamhock', sp: 'Hoglet', lv: 8, t: 'climb', legs: 100, h: 14, look: 'cap', col: 'blue' },
    { k: 'hoglet', src: 'px', n: 'Trotter', sp: 'Hoglet', lv: 3, t: 'climb', legs: 55, h: 14, look: 'bow', col: 'purple' },
    { k: 'pigeon', src: 'png', n: 'Gus', sp: 'Pigeon', lv: 14, t: 'spin', legs: 100, h: 14, look: 'bandana', col: 'red' },
    { k: 'pigeon', src: 'png', n: 'Ruth', sp: 'Pigeon', lv: 9, t: 'spin', legs: 100, h: 14, look: 'bell', col: 'sky' },
    { k: 'goose', src: 'png', n: 'Wild Goose', sp: 'Goose', lv: 18, t: 'sprint', legs: 100, h: 16, wild: true, left: '18 h left' },
  ]
  const baseOf = (k) => (BASES.find((b) => b[0] === k) || [0, 0, 0, [92, 95, 88, 92]])[3]
  // sprites
  FIELD.forEach((p, i) => {
    ACC.compose(p.k, p.src, p.look, p.col).then((c) => { p.img = c })
    const r = (n) => ((Math.sin(i * 91.7 + n * 13.1) + 1) / 2)
    p.x = p.wild ? 196 : 40 + r(1) * 220; p.y = p.wild ? 150 : 80 + r(2) * 70; p.tx = p.x; p.ty = p.y; p.wait = r(3) * 3; p.face = r(4) > 0.5 ? 1 : -1
  })
  const me = { x: 160, y: 150, face: 1, step: 0, moving: false, tx: null, ty: null, then: null }
  const keys = new Set()
  // background, drawn once
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H
  { const g = bg.getContext('2d'); let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    g.fillStyle = '#5fa8e8'; g.fillRect(0, 0, W, 14); g.fillStyle = '#9ccff2'; g.fillRect(0, 10, W, 8)
    g.fillStyle = '#4f9a5a'; for (let x = 0; x < W; x++) { const y = 14 + Math.round(4 + 3 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19)); g.fillRect(x, y, 1, 24 - y) }
    g.fillStyle = '#6dbb5c'; g.fillRect(0, 22, W, H - 22)
    for (let i = 0; i < 700; i++) { g.fillStyle = rnd() < 0.5 ? '#5aa84d' : '#7fc96b'; g.fillRect(Math.floor(rnd() * W), 24 + Math.floor(rnd() * (H - 24)), 2, 1) }
    for (let i = 0; i < 60; i++) { g.fillStyle = ['#f4f1e6', '#fdc357', '#f4f1e6', '#a26ad5'][i % 4]; const x = Math.floor(rnd() * W), y = 30 + Math.floor(rnd() * 138); g.fillRect(x, y, 1, 1); g.fillStyle = '#3e7a3a'; g.fillRect(x, y + 1, 1, 1) }
    // path from the gate to the pads
    g.fillStyle = '#c9a66b'; for (let y = 60; y < H; y++) { const w = 7; g.fillRect(157 - (y > 150 ? 1 : 0), y, w + 2, 1) }
    for (let x = 70; x <= 250; x++) g.fillRect(x, 60, 1, 6)
    g.fillStyle = '#b08a52'; for (let i = 0; i < 40; i++) g.fillRect(70 + Math.floor(rnd() * 180), 61 + Math.floor(rnd() * 4), 1, 1)
    // pond
    for (let j = -POND.ry; j <= POND.ry; j++) { const k = Math.sqrt(1 - (j * j) / (POND.ry * POND.ry)), w = Math.round(POND.rx * k); g.fillStyle = '#2f6fb0'; g.fillRect(POND.x - w - 1, POND.y + j, 2 * w + 2, 1); g.fillStyle = j < -POND.ry * 0.3 ? '#6fb3e8' : '#4c95d6'; g.fillRect(POND.x - w + 1, POND.y + j, 2 * w - 2, 1) }
    g.fillStyle = '#d7ecfa'; g.fillRect(POND.x - 12, POND.y - 6, 6, 1); g.fillRect(POND.x + 6, POND.y + 2, 8, 1)
    // fence: posts and two rails, a gate gap at the bottom
    const post = (x, y) => { g.fillStyle = '#5b3a22'; g.fillRect(x, y - 7, 3, 9); g.fillStyle = '#8a5a34'; g.fillRect(x, y - 7, 2, 8) }
    const railH = (y, x0, x1) => { g.fillStyle = '#a8763f'; g.fillRect(x0, y - 5, x1 - x0, 1); g.fillRect(x0, y - 2, x1 - x0, 1) }
    railH(FENCE.y0, FENCE.x0, FENCE.x1); for (let x = FENCE.x0; x <= FENCE.x1; x += 15) post(x, FENCE.y0)
    railH(FENCE.y1, FENCE.x0, 148); railH(FENCE.y1, 172, FENCE.x1)
    for (let x = FENCE.x0; x <= FENCE.x1; x += 15) if (x < 148 || x > 168) post(x, FENCE.y1)
    post(148, FENCE.y1); post(169, FENCE.y1)
    g.fillStyle = '#a8763f'; for (let y = FENCE.y0; y <= FENCE.y1; y++) { g.fillRect(FENCE.x0 + 1, y, 1, 1); g.fillRect(FENCE.x1 + 1, y, 1, 1) }
    for (let y = FENCE.y0; y <= FENCE.y1; y += 12) { post(FENCE.x0, y); post(FENCE.x1, y) }
    // pads: stone rings
    PADS.forEach((p) => { for (let j = -6; j <= 6; j++) { const k = Math.sqrt(1 - (j * j) / 36), w = Math.round(14 * k); g.fillStyle = '#7d8796'; g.fillRect(p.x - w, p.y + j * 0.5 + 4, 2 * w, 1) }
      for (let j = -4; j <= 4; j++) { const k = Math.sqrt(1 - (j * j) / 16), w = Math.round(10 * k); g.fillStyle = '#a9b3c0'; g.fillRect(p.x - w, p.y + j * 0.5 + 4, 2 * w, 1) }
      g.fillStyle = '#5b3a22'; g.fillRect(p.x - 1, p.y - 22, 2, 18); g.fillStyle = '#e9d7b4'; g.fillRect(p.x - 17, p.y - 30, 34, 10); g.fillStyle = '#5b3a22'; g.fillRect(p.x - 17, p.y - 21, 34, 1) })
  }
  // the rider, in CrankHog kit
  const riderFrame = (step, moving) => { const c = document.createElement('canvas'); c.width = 12; c.height = 18; const g = c.getContext('2d'), px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h) }
    px(3, 0, 6, 3, '#1e59cd'); px(2, 2, 8, 1, '#1e59cd'); px(4, 3, 5, 3, '#e8b38a'); px(7, 4, 1, 1, '#111d36')
    px(3, 6, 6, 5, '#1e59cd'); px(3, 8, 6, 1, '#e0383b'); px(2, 7, 1, 3, '#1e59cd'); px(9, 7, 1, 3, '#1e59cd'); px(2, 10, 1, 1, '#e8b38a'); px(9, 10, 1, 1, '#e8b38a')
    px(3, 11, 6, 3, '#1a1d24'); const a = moving ? (step % 2 ? 1 : -1) : 0
    px(4 + (a > 0 ? 1 : 0), 14, 2, 3, '#e8b38a'); px(7 - (a < 0 ? 1 : 0), 14, 2, 3, '#e8b38a'); px(3 + (a > 0 ? 1 : 0), 17, 3, 1, '#111d36'); px(7 - (a < 0 ? 1 : 0), 17, 3, 1, '#111d36')
    return c }
  const RIDER = [riderFrame(0, false), riderFrame(0, true), riderFrame(1, true)]
  const inside = (x, y) => { if (x < FENCE.x0 + 6 || x > FENCE.x1 - 4 || y < FENCE.y0 + 8 || y > FENCE.y1 - 2) return false
    const dx = (x - POND.x) / (POND.rx + 4), dy = (y - POND.y) / (POND.ry + 4); return dx * dx + dy * dy > 1 }
  const targets = () => [...PADS.map((p) => ({ kind: 'pad', p, x: p.x, y: p.y + 8 })), ...FIELD.map((p) => ({ kind: p.wild ? 'wild' : 'pet', p, x: p.x, y: p.y }))]
  const nearest = () => { let best = null, bd = 22; for (const t of targets()) { const d = Math.hypot(t.x - me.x, t.y - me.y); if (d < bd) { bd = d; best = t } } return best }
  // panel
  const bar = (p, col) => `<div class="bar" style="height:8px"><i style="width:${p}%;background:${col || (p < 25 ? 'var(--bad)' : p < 50 ? 'var(--warn)' : 'var(--good)')}"></i></div>`
  const face = (p, h = 40) => `<canvas data-apet="${p.k}" data-src="${p.src}"${p.look ? ` data-look="${p.look}" data-col="${p.col}"` : ''} data-fit="${h * 1.3}" style="image-rendering:${p.src === 'png' ? 'pixelated' : 'auto'}"></canvas>`
  const legsOf = (p) => { const max = statAt(baseOf(p.k)[0], p.lv, p.k); return [Math.round((max * p.legs) / 100), max] }
  const show = (html) => { panel.innerHTML = html + '<p class="faint" style="font-size:13px;margin:12px 0 0">Esc or walk away to close.</p>'; ACC.paintAll(panel); panel.querySelectorAll('[data-team]').forEach((b) => b.addEventListener('click', () => toggleTeam(+b.dataset.team))) }
  let open = null
  const toggleTeam = (i) => { const p = FIELD[i]; if (p.wild) return; const n = FIELD.filter((q) => q.team).length; if (p.team) p.team = false; else if (n < 3) p.team = true; else { FIELD.find((q) => q.team).team = false; p.team = true } render(open) }
  const HELP = panel.innerHTML
  const render = (t) => { open = t; if (!t) { panel.innerHTML = HELP; return }
    if (t.kind === 'wild') { const p = t.p
      return show(`<div class="row" style="gap:12px;align-items:center">${face(p, 54)}<div><b class="d" style="font-size:22px">Wild Goose</b><div class="faint">Lv ${p.lv} · followed you home from Tuesday's ride</div></div><span class="sp"></span>${chip(p.t)}</div>
        <div class="pc2" style="margin-top:12px;font-size:14px;border:1px solid var(--warn)"><b class="warnt">${p.left}</b> to battle it. Win, and a Hog ball keeps it. Lose, or let the time run out, and it goes back to the hedge.</div>
        <div class="row" style="margin-top:12px;font-size:14px"><span>Hog balls</span><span class="sp"></span><b>3</b></div>
        <div class="row" style="gap:8px;margin-top:12px"><button class="fbtn on">Battle it</button><button class="fbtn">Let it go</button></div>
        <p class="faint" style="font-size:13px;margin:10px 0 0">Battles with wild pets are played off the bike, move by move, with the team your riding built. About two minutes.</p>`) }
    if (t.kind === 'pet') { const p = t.p, b = baseOf(p.k), [l, max] = legsOf(p), i = FIELD.indexOf(p)
      return show(`<div class="row" style="gap:12px;align-items:center">${face(p, 54)}<div><b class="d" style="font-size:22px">${p.n}</b><div class="faint">${p.sp} · Lv ${p.lv}</div></div><span class="sp"></span>${chip(p.t)}</div>
        <div style="margin:12px 0 4px;display:flex;justify-content:space-between;font-size:14px"><span>Legs</span><b>${l} / ${max}</b></div>${bar(p.legs)}
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px;font-size:13px">${['Punch', 'Guard', 'Snap'].map((s, j) => `<div class="pc2" style="padding:6px 8px"><div class="faint">${s}</div><b class="d" style="font-size:18px">${statAt(b[j + 1], p.lv, p.k)}</b></div>`).join('')}</div>
        <div class="faint" style="font-size:13px;margin:12px 0 6px">Moves</div><div style="display:flex;flex-wrap:wrap;gap:6px">${MV(p.t).slice(0, p.lv < 5 ? 2 : 4).map((m) => `<span class="pc2" style="padding:4px 9px;font-size:13px"><b>${m}</b> ${lvRank(p.lv)}</span>`).join('')}${p.skill ? `<span class="pc2" style="padding:4px 9px;font-size:13px;border:1px solid #a8770f"><b>${p.skill}</b> power skill</span>` : ''}</div>
        <button class="fbtn" data-team="${i}" style="margin-top:14px">${p.team ? 'Take off the team' : 'Put on the team'}</button>`) }
    const pad = t.p.id
    if (pad === 'team') return show(`<b class="d" style="font-size:22px">Team pad</b><p class="faint" style="font-size:14px;margin:4px 0 10px">Your three for bouts. They ride with you, heal and level.</p>
      ${FIELD.map((p, i) => [p, i]).filter(([p]) => !p.wild).sort((a, b) => b[0].team - a[0].team).map(([p, i]) => `<div class="row" style="gap:10px;padding:6px 0;border-bottom:1px solid var(--ln)"><div style="width:56px;display:grid;place-items:center">${face(p, 30)}</div><div style="flex:1"><b>${p.n}</b> <span class="faint" style="font-size:13px">${p.sp} · Lv ${p.lv}</span></div><button class="fbtn ${p.team ? 'on' : ''}" data-team="${i}">${p.team ? 'On team' : 'Add'}</button></div>`).join('')}`)
    if (pad === 'moves') { const team = FIELD.filter((p) => p.team)
      return show(`<b class="d" style="font-size:22px">Moves pad</b><p class="faint" style="font-size:14px;margin:4px 0 10px">What your team knows, and how to get more.</p>
      ${team.map((p) => `<div style="margin-bottom:12px"><div class="row" style="gap:8px"><b>${p.n}</b>${chip(p.t)}<span class="faint" style="font-size:13px">Lv ${p.lv} · rank ${lvRank(p.lv)}</span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${MV(p.t).map((m) => `<span class="pc2" style="padding:4px 9px;font-size:13px">${m}</span>`).join('')}</div><div class="faint" style="font-size:12px;margin-top:4px">${p.lv < 25 ? 'Rank II at level 25 with the Rank II camp.' : p.lv < 50 ? 'Rank III at level 50 with the Rank III camp.' : 'Rank IV at level 75.'}</div></div>`).join('')}
      <div class="pc2" style="font-size:13px">Missing a move? Ride a Pen workout: The grinder teaches all four Climb moves at once.</div>`) }
    return show(`<b class="d" style="font-size:22px">Recovery pad</b><p class="faint" style="font-size:14px;margin:4px 0 10px">Legs come back only by riding with a pet on your team. XP starts once it's full.</p>
      ${FIELD.filter((p) => !p.wild).map((p) => { const [l, max] = legsOf(p), mins = Math.ceil(((100 - p.legs) / 100) * 60); return `<div style="padding:5px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span><b>${p.n}</b>${p.team ? ' <span class="acct">team</span>' : ''}</span><span>${p.legs === 100 ? 'Full' : `${l} / ${max} · about ${mins} easy min`}</span></div>${bar(p.legs)}</div>` }).join('')}`)
  }
  // input
  const dirs = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] }
  cv.addEventListener('keydown', (e) => { if (dirs[e.key]) { keys.add(e.key); me.tx = null; e.preventDefault() } else if (e.key === ' ' || e.key === 'Enter') { const t = nearest(); render(t); e.preventDefault() } else if (e.key === 'Escape') render(null) })
  cv.addEventListener('keyup', (e) => keys.delete(e.key))
  cv.addEventListener('blur', () => keys.clear())
  const toWorld = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H] }
  cv.addEventListener('pointerdown', (e) => { cv.focus(); const [x, y] = toWorld(e); let hit = null
    for (const t of targets()) { const box = t.kind === 'pad' ? [t.p.x - 17, t.p.y - 30, 34, 42] : [t.p.x - t.p.h * 0.8, t.p.y - t.p.h - (t.p.fly ? 14 : 0), t.p.h * 1.6, t.p.h + (t.p.fly ? 14 : 0) + 2]; if (x >= box[0] && x <= box[0] + box[2] && y >= box[1] && y <= box[1] + box[3]) hit = t }
    if (hit) { me.tx = hit.x + (hit.kind !== 'pad' ? (me.x < hit.x ? -12 : 12) : 0); me.ty = hit.y + (hit.kind === 'pad' ? 6 : 0); me.then = hit } else { me.tx = x; me.ty = y; me.then = null } })
  root.querySelectorAll('[data-dir]').forEach((b) => { const k = b.dataset.dir; const on = (e) => { e.preventDefault(); keys.add(k); me.tx = null }, off = () => keys.delete(k)
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off) })
  root.querySelector('[data-act]').addEventListener('click', () => render(nearest()))
  cv.addEventListener('focus', () => root.classList.add('live')); cv.addEventListener('blur', () => root.classList.remove('live'))
  // loop
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let last = performance.now(), anim = 0
  const tick = (now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; anim += dt
    let vx = 0, vy = 0; for (const k of keys) { const d = dirs[k]; if (d) { vx += d[0]; vy += d[1] } }
    if (me.tx != null) { const dx = me.tx - me.x, dy = me.ty - me.y, d = Math.hypot(dx, dy); if (d < 2) { me.tx = null; if (me.then) { render(me.then); me.then = null } } else { vx = dx / d; vy = dy / d } }
    const sp = 60; me.moving = vx || vy
    if (me.moving) { const n = Math.hypot(vx, vy); const nx = me.x + (vx / n) * sp * dt, ny = me.y + (vy / n) * sp * dt
      if (inside(nx, me.y)) me.x = nx; if (inside(me.x, ny)) me.y = ny; if (vx) me.face = vx > 0 ? 1 : -1; me.step += dt * 8
      if (open) { const t = open, d = Math.hypot(t.x - me.x, t.y - me.y); if (d > 34 && me.tx == null) render(null) } }
    FIELD.forEach((p) => { if (reduce || !p.img) return; if (p.wait > 0) { p.wait -= dt; return }
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy); if (d < 1) { p.wait = 1.5 + Math.random() * 4; let nx, ny, n = 0; do { nx = p.x + (Math.random() - 0.5) * 90; ny = p.y + (Math.random() - 0.5) * 50 } while (!inside(nx, ny) && ++n < 20); if (n < 20) { p.tx = nx; p.ty = ny } return }
      const v = p.fly ? 22 : 14; p.x += (dx / d) * v * dt; p.y += (dy / d) * v * dt; p.face = dx > 0 ? 1 : -1 })
    FIELD.forEach((p) => { if (p.wild) { p.x = Math.max(178, Math.min(232, p.x)); p.y = Math.max(140, Math.min(162, p.y)) } })
    // draw
    ctx.imageSmoothingEnabled = false; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bg, 0, 0, W * S, H * S)
    ctx.font = `600 ${7 * S}px Saira, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    PADS.forEach((p) => { ctx.fillStyle = '#3b2a18'; ctx.fillText(p.label, p.x * S, (p.y - 25) * S); const glow = 0.45 + 0.25 * Math.sin(anim * 3 + p.x); ctx.globalAlpha = reduce ? 0.6 : glow; ctx.fillStyle = p.col; ctx.beginPath(); ctx.ellipse(p.x * S, (p.y + 4) * S, 7 * S, 2.5 * S, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1 })
    const tags = []
    const sprites = FIELD.filter((p) => p.img).map((p) => ({ y: p.y, draw: () => { const img = p.img, iw = img.width, ih = img.height
      const h = p.h * (ih / (ih - img.pad)), w = (iw / ih) * h, bob = p.fly && !reduce ? Math.sin(anim * 3 + p.x) * 2 : 0, y = p.y - h - (p.fly ? 12 : 0) + bob
      ctx.globalAlpha = 0.25; ctx.fillStyle = '#1b3320'; ctx.beginPath(); ctx.ellipse(p.x * S, p.y * S, (w / 2.4) * S, 1.6 * S, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1
      if (p.wild) { ctx.strokeStyle = '#fdc357'; ctx.lineWidth = S * 0.6; ctx.setLineDash([S * 1.5, S * 1.5]); ctx.beginPath(); ctx.ellipse(p.x * S, p.y * S, (w / 1.6) * S, 4 * S, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]) }
      ctx.imageSmoothingEnabled = p.src !== 'png'; ctx.save(); ctx.translate(p.x * S, 0); ctx.scale(p.face, 1); ctx.drawImage(img, (-w / 2) * S, y * S, w * S, h * S); ctx.restore(); ctx.imageSmoothingEnabled = false
      tags.push([p, y + (ih - img.pad) / ih * 0 + (img.pad / ih) * h]) } }))
    sprites.push({ y: me.y, draw: () => { const f = me.moving ? RIDER[1 + (Math.floor(me.step) % 2)] : RIDER[0]
      ctx.globalAlpha = 0.25; ctx.fillStyle = '#1b3320'; ctx.beginPath(); ctx.ellipse(me.x * S, me.y * S, 5 * S, 1.5 * S, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1
      ctx.save(); ctx.translate(me.x * S, 0); ctx.scale(me.face, 1); ctx.drawImage(f, -6 * S, (me.y - 18) * S, 12 * S, 18 * S); ctx.restore() } })
    sprites.sort((a, b) => a.y - b.y).forEach((s) => s.draw())
    ctx.font = `700 ${4.6 * S}px "Atkinson Hyperlegible Next", sans-serif`
    const placed = []
    tags.sort((a, b) => b[1] - a[1]).forEach(([p, top]) => { const txt = p.wild ? `Wild · ${p.left}` : `${p.n} · ${p.lv}`, tw = ctx.measureText(txt).width + 4 * S, x = p.x * S; let y = (top - 6) * S
      for (let n = 0; n < 6; n++) { const hit = placed.find((b) => Math.abs(b[0] - x) < (b[1] + tw) / 2 && Math.abs(b[2] - y) < 9 * S); if (!hit) break; y = hit[2] - 9 * S } placed.push([x, tw, y])
      ctx.fillStyle = p.wild ? 'rgba(74,52,10,.92)' : 'rgba(17,29,54,.85)'; ctx.beginPath(); ctx.roundRect(x - tw / 2, y - 3.4 * S, tw, 6.8 * S, 1.6 * S); ctx.fill()
      if (p.team) { ctx.fillStyle = '#77c3ff'; ctx.fillRect(x - tw / 2, y - 3.4 * S, 1 * S, 6.8 * S) }
      ctx.fillStyle = p.wild ? '#fdc357' : '#eff4fa'; ctx.fillText(txt, x + (p.team ? 0.5 * S : 0), y + 0.2 * S)
      if (!p.wild) { const bw = tw - 2 * S; ctx.fillStyle = '#0b1428'; ctx.fillRect(x - bw / 2, y + 3.4 * S, bw, 1.2 * S); ctx.fillStyle = p.legs < 25 ? '#ff8a88' : p.legs < 50 ? '#fdc357' : '#6add88'; ctx.fillRect(x - bw / 2, y + 3.4 * S, (bw * p.legs) / 100, 1.2 * S) } })
    ctx.font = `600 ${7 * S}px Saira, sans-serif`
    const t = nearest()
    if (t) { const label = t.kind === 'pad' ? `${t.p.label} pad` : t.kind === 'wild' ? 'Wild Goose' : t.p.n, tw = ctx.measureText(label).width + 26 * S, bx = Math.min(Math.max(me.x * S, tw / 2 + 4), W * S - tw / 2 - 4), by = (me.y - 26) * S
      ctx.font = `600 ${5.5 * S}px "Atkinson Hyperlegible Next", sans-serif`; const txt = `Space: ${label}`, w2 = ctx.measureText(txt).width + 6 * S
      ctx.fillStyle = 'rgba(17,29,54,.9)'; ctx.fillRect(bx - w2 / 2, by - 5 * S, w2, 10 * S); ctx.fillStyle = '#eff4fa'; ctx.fillText(txt, bx, by) }
    if (!root.classList.contains('live') && !open) { ctx.fillStyle = 'rgba(17,29,54,.55)'; ctx.fillRect(0, (H - 22) * S, W * S, 22 * S); ctx.fillStyle = '#eff4fa'; ctx.font = `600 ${6.5 * S}px "Atkinson Hyperlegible Next", sans-serif`; ctx.fillText('Click the field, then walk with the arrow keys', (W / 2) * S, (H - 11) * S) }
    requestAnimationFrame(tick) }
  requestAnimationFrame(tick)
})()
