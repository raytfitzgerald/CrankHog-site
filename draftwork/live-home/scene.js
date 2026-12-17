/* The live home page scene: a pixel road at night, everyone riding CrankHog right now
   rolling along it as an anonymous rider in a random kit, Sir Loin among them, and a coach
   marching on the verge shouting through a megaphone. The numbers come from site_pulse(),
   counts only: no names, faces or places of any rider.
   Query: ?demo=7 pretends 7 are riding (made-up numbers, says so), ?still for a still frame. */
(() => {
  const URL = 'https://qdyktdfllnemzkkoxbsd.supabase.co/rest/v1/rpc/site_pulse'
  const KEY = 'sb_publishable_jT1-vLUbLgKRb5OzD4DxCQ_hiGafzxQ'
  const q = new URLSearchParams(location.search)
  const DEMO = q.has('demo') ? Math.max(0, Math.min(12, +q.get('demo') || 6)) : null
  const STILL = q.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches

  const root = document.querySelector('[data-live]')
  const cv = root.querySelector('canvas')
  const ctx = cv.getContext('2d')
  const W = 256, H = 150
  cv.width = W; cv.height = H
  const bubble = root.querySelector('.coach-bubble')
  const nums = k => root.querySelectorAll(`[data-n="${k}"]`)

  // ---- palette (the Pixel Road's night)
  const C = {
    sky: ['#0b1428', '#111d36', '#16264a', '#1e3460', '#28457a'],
    star: '#eff4fa', moon: '#f4ecc8', moonShade: '#d9cf9f',
    far: '#1a2c52', farHi: '#22386a', near: '#13233f', nearHi: '#1b3054',
    tree: '#0e1b30', treeHi: '#15283f',
    road: '#2a2f3a', roadHi: '#353b48', edge: '#9aa6b8', dash: '#e8d77a',
    grass: '#1f4a2c', grassHi: '#2b6239', grassDk: '#173a22',
    night: '#111d36', skin: '#c98e62', hair: '#2b1d14',
    tire: '#0b0f17', rim: '#8996aa', frame: '#cfd8e3',
    hog: '#f2a7b6', hogShade: '#d9849a', tusk: '#f6edd6', azur: '#77c3ff', sprinter: '#e0383b',
    good: '#6add88',
  }
  const KITS = [
    ['#e0383b', '#ebf1f7'], ['#1e59cd', '#77c3ff'], ['#6add88', '#111d36'], ['#fdc357', '#111d36'],
    ['#c79bff', '#ebf1f7'], ['#ff8a88', '#111d36'], ['#77c3ff', '#1e59cd'], ['#f6edd6', '#e0383b'],
    ['#2b2f3a', '#fdc357'], ['#ff9f43', '#111d36'], ['#4fd1c5', '#111d36'], ['#ebf1f7', '#1e59cd'],
  ]
  const SKINS = ['#f1c7a1', '#c98e62', '#8d5a3b', '#f4d3b8', '#b57d55', '#5e3a24']

  // ---- pixel helpers
  const px = (x, y, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), 1, 1) }
  const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h) }
  function line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1)
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1
    let e = dx + dy
    ctx.fillStyle = c
    for (;;) { ctx.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx } if (e2 <= dx) { e += dx; y0 += sy } }
  }
  const RING = (() => { const out = [], r = 5; for (let a = 0; a < 64; a++) { const t = a / 64 * Math.PI * 2; out.push([Math.round(Math.cos(t) * r), Math.round(Math.sin(t) * r)]) } return [...new Set(out.map(p => p.join(',')))].map(s => s.split(',').map(Number)) })()
  function wheel(cx, cy, spin) {
    RING.forEach(([dx, dy]) => px(cx + dx, cy + dy, C.tire))
    for (let k = 0; k < 2; k++) { const a = spin + k * Math.PI / 2; line(cx - Math.cos(a) * 4, cy - Math.sin(a) * 4, cx + Math.cos(a) * 4, cy + Math.sin(a) * 4, C.rim) }
    px(cx, cy, C.frame)
  }

  // ---- seeded randomness, so the hills are the same every visit
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // the far ranges and the tree line, as heights per pixel column over 2 screens, tiled
  const SPAN = W * 2
  const ridge = (base, amp, waves) => Array.from({ length: SPAN }, (_, x) => base - waves.reduce((s, [a, f, p]) => s + a * Math.sin((x / SPAN) * Math.PI * 2 * f + p), 0) * amp)
  const FAR = ridge(46, 1, [[10, 2, 0.3], [6, 5, 1.1], [3, 11, 2]])
  const NEAR = ridge(57, 1, [[7, 3, 2.1], [4, 7, 0.4], [2, 13, 1]])
  const TREES = Array.from({ length: SPAN }, (_, x) => 67 - (Math.abs(Math.sin(x * 0.9) * 3 + Math.sin(x * 0.23) * 4) | 0))
  const STARS = Array.from({ length: 50 }, () => ({ x: rnd() * W, y: rnd() * 40, tw: rnd() * 6 }))

  const ROAD_Y = 70, ROAD_H = 22, VERGE_Y = ROAD_Y + ROAD_H

  // ---- riders: one per rider out now, an anonymous kit each; Sir Loin always
  const riders = []
  function riderFor(i) {
    const k = KITS[(i * 5 + 3) % KITS.length]
    return { kind: 'rider', kit: k[0], trim: k[1], skin: SKINS[(i * 7 + 1) % SKINS.length], lane: 0, x: -30 - i * 26, speed: 0, phase: rnd() * 6, cadence: 1.4 + rnd() * 0.6, wobble: rnd() * 10, target: 0, leaving: false, i }
  }
  const hog = { kind: 'hog', kit: C.azur, trim: C.sprinter, x: W * 0.62, lane: 1, phase: 0, cadence: 1.7, wobble: 3, leaving: false }
  riders.push(hog)
  let first = true
  function setRiding(n) {
    const now = riders.filter(r => r.kind === 'rider' && !r.leaving)
    if (now.length < n) for (let i = now.length; i < n; i++) { const r = riderFor(riders.length + i); r.x = -24 - (i - now.length) * 30; r.lane = i % 3; riders.push(r) }
    if (now.length > n) now.slice(n).forEach(r => (r.leaving = true))
    // spread everyone along the road
    const on = riders.filter(r => !r.leaving)
    on.forEach((r, i) => { r.home = 20 + (i + 0.5) * ((W - 60) / on.length); r.lane = i % 3; if (first) r.x = r.home })
    if (n > 0 || pulse) first = false
  }

  function drawRider(r, t) {
    const y = ROAD_Y + 7 + r.lane * 6
    const x = r.x
    const crank = t * r.cadence * Math.PI * 2 + r.phase
    const spin = t * 9 + r.phase
    const rx = x, fx = x + 15
    // shadow
    rect(x - 4, y + 5, 25, 1, 'rgba(0,0,0,.35)')
    wheel(rx, y, spin); wheel(fx, y, spin)
    // frame: rear hub, bottom bracket, seat, head tube, front hub
    const bb = [x + 6, y], seat = [x + 5, y - 8], head = [x + 13, y - 8]
    line(rx, y, bb[0], bb[1], r.kind === 'hog' ? C.azur : C.frame)
    line(rx, y, seat[0], seat[1], r.kind === 'hog' ? C.azur : C.frame)
    line(bb[0], bb[1], seat[0], seat[1], r.kind === 'hog' ? C.azur : C.frame)
    line(bb[0], bb[1], head[0], head[1], r.kind === 'hog' ? C.azur : C.frame)
    line(seat[0], seat[1], head[0], head[1], r.kind === 'hog' ? C.azur : C.frame)
    line(head[0], head[1], fx, y, r.kind === 'hog' ? C.azur : C.frame)
    line(head[0], head[1] - 1, head[0] + 2, head[1] - 1, C.night)
    // legs: hip to knee to pedal, the far leg a shade darker
    const hip = [x + 6, y - 11]
    for (const side of [1, 0]) {
      const a = crank + side * Math.PI
      const pd = [bb[0] + Math.cos(a) * 3, bb[1] + Math.sin(a) * 3]
      const mx = (hip[0] + pd[0]) / 2, my = (hip[1] + pd[1]) / 2
      const knee = [mx + 3, my - 1]
      const legC = r.kind === 'hog' ? (side ? C.hogShade : C.hog) : side ? '#0b0f17' : '#1b2333'
      line(hip[0], hip[1], knee[0], knee[1], legC); line(hip[0], hip[1] + 1, knee[0], knee[1] + 1, legC)
      line(knee[0], knee[1], pd[0], pd[1], r.kind === 'hog' ? (side ? C.hogShade : C.hog) : (side ? r.skin : r.skin))
      px(pd[0], pd[1], C.night)
    }
    // torso leaning to the bars, arms
    const sh = [x + 11, y - 16]
    line(hip[0], hip[1], sh[0], sh[1], r.kit); line(hip[0], hip[1] - 1, sh[0], sh[1] - 1, r.kit)
    line(hip[0] + 1, hip[1], sh[0] + 1, sh[1], r.trim)
    line(sh[0], sh[1] + 1, head[0] + 1, head[1] - 1, r.kind === 'hog' ? C.hog : r.skin)
    if (r.kind === 'hog') {
      // Sir Loin: pink head, snout, ear, tusk, blue helmet with a red stripe
      rect(sh[0], sh[1] - 6, 6, 5, C.hog); rect(sh[0] + 6, sh[1] - 4, 2, 3, C.hogShade)
      px(sh[0] + 7, sh[1] - 3, C.night); px(sh[0] + 7, sh[1] - 2, C.night)
      px(sh[0] + 4, sh[1] - 4, C.night)
      px(sh[0] + 5, sh[1] - 1, C.tusk)
      rect(sh[0] - 1, sh[1] - 8, 7, 2, C.azur); rect(sh[0] - 1, sh[1] - 7, 7, 1, C.sprinter)
      px(sh[0] - 1, sh[1] - 5, C.hogShade); px(sh[0] - 2, sh[1] - 4, C.hogShade)
    } else {
      rect(sh[0] + 1, sh[1] - 5, 4, 4, r.skin)
      px(sh[0] + 4, sh[1] - 4, C.night)
      rect(sh[0], sh[1] - 6, 5, 2, r.kit); px(sh[0] - 1, sh[1] - 5, r.kit); px(sh[0] + 2, sh[1] - 6, r.trim)
    }
  }

  // ---- the coach: marches the verge, knees high, megaphone up when shouting
  const coach = { x: W * 0.3, dir: 1, shout: 0 }
  function drawCoach(t) {
    const step = Math.floor(t * 4) % 2
    const y = H - 6
    const x = Math.round(coach.x), d = coach.dir
    const X = dx => x + dx * d
    // shadow
    rect(x - 6, y + 1, 13, 1, 'rgba(0,0,0,.35)')
    // legs (navy trousers, white stripe), one knee high each beat
    const lift = step ? [0, -4] : [-4, 0]
    ;[-2, 1].forEach((lx, i) => {
      const up = lift[i]
      rect(X(lx) - (d < 0 ? 1 : 0), y - 9 + up, 2, 5, '#1b2333')
      rect(X(lx + (up ? 1 : 0)) - (d < 0 ? 1 : 0), y - 4 + up, 2, 4 + (up ? 0 : 0), '#1b2333')
      rect(X(lx + (up ? 1 : 0)) - (d < 0 ? 2 : 0), y + up, 3, 1, '#ebf1f7')
    })
    // body: a red tracksuit with a white zip
    rect(x - 3, y - 18, 7, 9, C.sprinter); rect(x, y - 18, 1, 9, '#ebf1f7')
    // back arm swings, front arm holds the megaphone
    const swing = step ? 1 : -1
    rect(X(-4) - (d < 0 ? 1 : 0), y - 17 + swing, 2, 6, C.sprinter)
    const shouting = coach.shout > 0
    if (shouting) {
      rect(X(4) - (d < 0 ? 1 : 0), y - 18, 3, 2, C.sprinter)
      // megaphone: a cone opening forward
      for (let i = 0; i < 5; i++) rect(X(6 + i) - (d < 0 ? 0 : 0), y - 19 - Math.floor(i / 2), 1, 2 + Math.floor(i / 2) * 2, i === 4 ? '#ffd55a' : '#f2c23a')
      // sound lines
      const b = Math.floor(t * 6) % 3
      for (let k = 0; k <= b; k++) { px(X(13 + k * 2), y - 21 - k, '#eff4fa'); px(X(13 + k * 2), y - 17 + k, '#eff4fa'); px(X(14 + k * 2), y - 19, '#eff4fa') }
    } else {
      rect(X(4) - (d < 0 ? 1 : 0), y - 17 - swing, 2, 6, C.sprinter)
    }
    // head, cap, whistle string
    rect(x - 2, y - 24, 6, 6, C.skin)
    rect(x - 3, y - 25, 7, 2, '#1e59cd'); rect(X(3) - (d < 0 ? 2 : 0), y - 24, 3, 1, '#1e59cd')
    px(X(2), y - 22, C.night)
    px(X(3), y - 20, shouting ? C.night : '#7a4a30')
    if (shouting) px(X(3), y - 19, C.night)
    rect(x - 1, y - 23, 1, 1, C.hair)
  }

  // ---- the scene, frame by frame
  let cam = 0
  function frame(t, dt) {
    cam += dt * 30
    // sky bands
    const band = 40 / C.sky.length
    C.sky.forEach((c, i) => rect(0, i * band, W, Math.ceil(band) + 1, c))
    rect(0, 40, W, ROAD_Y - 40, C.sky[C.sky.length - 1])
    STARS.forEach(s => px(s.x, s.y, Math.sin(t * 1.3 + s.tw) > 0.6 ? C.star : '#8fa3c4'))
    // moon
    const mx = W - 36, my = 16
    for (let yy = -6; yy <= 6; yy++) for (let xx = -6; xx <= 6; xx++) if (xx * xx + yy * yy <= 36) px(mx + xx, my + yy, xx * xx + yy * yy > 20 && xx > 0 ? C.moonShade : C.moon)
    px(mx - 2, my - 1, C.moonShade); px(mx + 1, my + 2, C.moonShade)
    // ranges and trees, slower the further they are
    for (let x = 0; x < W; x++) {
      const f = FAR[Math.floor((x + cam * 0.15) % SPAN)], n = NEAR[Math.floor((x + cam * 0.35) % SPAN)], tr = TREES[Math.floor((x + cam * 0.7) % SPAN)]
      rect(x, f, 1, ROAD_Y - f, C.far); px(x, f, C.farHi)
      rect(x, n, 1, ROAD_Y - n, C.near); px(x, n, C.nearHi)
      rect(x, tr, 1, ROAD_Y - tr, C.tree); if ((x + Math.floor(cam * 0.7)) % 5 === 0) px(x, tr, C.treeHi)
    }
    // road
    rect(0, ROAD_Y - 2, W, 2, C.grassDk)
    rect(0, ROAD_Y, W, ROAD_H, C.road)
    rect(0, ROAD_Y, W, 1, C.edge); rect(0, ROAD_Y + ROAD_H - 1, W, 1, C.edge)
    for (let x = -((cam) % 24); x < W; x += 24) rect(x, ROAD_Y + 10, 12, 1, C.dash)
    for (let x = -((cam * 1.0) % 7); x < W; x += 7) px(x, ROAD_Y + 4 + (Math.floor(x) % 3), C.roadHi)
    // verge
    rect(0, VERGE_Y, W, H - VERGE_Y, C.grass)
    for (let x = -((cam * 1.3) % 6); x < W; x += 6) for (let yy = VERGE_Y + 3; yy < H; yy += 7) { px(x + (yy % 4), yy, C.grassHi); px(x + 3 - (yy % 3), yy + 3, C.grassDk) }

    // fans on the verge, cheering as the bunch goes by
    for (let k = -1; k < W / 46 + 1; k++) {
      const fx = Math.round(k * 46 - (cam % 46) + 10)
      const id = Math.floor((cam + fx) / 46) & 7
      if (id === 3 || id === 6) continue
      const jump = Math.floor(t * 3 + id) % 2
      const fy = VERGE_Y + 13 - jump
      const kit = KITS[(id * 3) % KITS.length][0]
      rect(fx, fy - 9, 3, 3, SKINS[id % SKINS.length]); rect(fx, fy - 10, 3, 1, C.hair)
      rect(fx, fy - 6, 3, 4, kit); rect(fx, fy - 2, 1, 3, '#1b2333'); rect(fx + 2, fy - 2, 1, 3, '#1b2333')
      rect(fx + 3, fy - 8 - jump, 1, 3, SKINS[id % SKINS.length]); rect(fx - 1, fy - 6 + jump, 1, 2, SKINS[id % SKINS.length])
      if (id % 2) { rect(fx + 4, fy - 15, 1, 8, C.frame); rect(fx + 5, fy - 15 + jump, 5, 3, KITS[(id * 5 + 1) % KITS.length][0]) }
    }
    // riders, back lane first
    riders.forEach(r => {
      if (r.leaving) r.x += dt * 26
      else { const goal = r.home + Math.sin(t * 0.25 + r.wobble) * 14; r.x += (goal - r.x) * Math.min(1, dt * 0.6) }
    })
    for (let i = riders.length - 1; i >= 0; i--) if (riders[i].leaving && riders[i].x > W + 30) riders.splice(i, 1)
    ;[...riders].sort((a, b) => a.lane - b.lane).forEach(r => drawRider(r, t))

    // coach marches between a fifth and four fifths of the way
    if (coach.shout <= 0) {
      coach.x += coach.dir * dt * 14
      if (coach.x > W * 0.8) coach.dir = -1
      if (coach.x < W * 0.12) coach.dir = 1
    } else coach.shout -= dt
    drawCoach(t)
    placeBubble()
  }

  function placeBubble() {
    const r = cv.getBoundingClientRect(), s = r.width / W
    const mouth = (coach.x + coach.dir * 8) * s
    const left = Math.max(8, Math.min(r.width - bubble.offsetWidth - 8, mouth - bubble.offsetWidth / 2 + coach.dir * 24 * s))
    bubble.style.left = `${left}px`
    bubble.style.setProperty('--tail', `${Math.max(18, Math.min(bubble.offsetWidth - 18, mouth - left))}px`)
    bubble.style.top = `${(H - 34) * s - bubble.offsetHeight}px`
  }

  // ---- what the coach shouts: some about the numbers, most about you
  let pulse = null
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
  function lines() {
    const out = [
      'Nobody ever got faster on the couch.',
      'That is not a hill. That is a suggestion.',
      'Your trainer called. It misses you.',
      'Cadence up. Excuses down.',
      'You already bought the bike. Ride it.',
      'Sir Loin is not slowing down for you.',
      'Heels down. Chin up. Watts out.',
      'No subscription. No excuses.',
      'Zone 2 is not a nap.',
      'Free app. Expensive legs.',
    ]
    if (pulse) {
      const n = pulse.riding_now
      if (n === 0) out.push('Nobody is out right now. Sir Loin is winning by default.', 'Empty road. Go take it.')
      else if (n === 1) out.push('One rider out right now. One. Be the second.', 'One of you is riding. The rest of you, I can see you.')
      else out.push(`${n} riders out right now. Where are you?`, `${n} of you are riding. The rest of you, I can see you.`)
      if (pulse.rides_today > 0) out.push(`${plural(pulse.rides_today, 'ride', 'rides')} done today. Add yours.`)
      if (pulse.km_today >= 1) out.push(`${Math.round(pulse.km_today)} km ridden today. Your share is zero.`)
      if (pulse.riders_week > 1) out.push(`${pulse.riders_week} riders this week. Join them.`)
    }
    return out
  }
  let li = 0, shuffled = []
  function shout() {
    if (!shuffled.length) shuffled = lines().sort(() => Math.random() - 0.5)
    // numbers first, now and then
    const live = lines().filter(l => /\d|Nobody is out|Empty road/.test(l))
    const text = li++ % 3 === 0 && live.length ? live[Math.floor(Math.random() * live.length)] : shuffled.pop()
    bubble.textContent = text.toUpperCase()
    bubble.classList.add('on')
    coach.shout = 3.2
    setTimeout(() => bubble.classList.remove('on'), 3200)
  }

  // ---- the numbers
  const fmt = (v, d = 0) => (v == null ? '–' : Number(v).toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d }))
  function show(p) {
    pulse = p
    nums('riding').forEach(e => (e.textContent = fmt(p.riding_now)))
    nums('on').forEach(e => (e.textContent = fmt(p.on_now)))
    nums('rides').forEach(e => (e.textContent = fmt(p.rides_today)))
    nums('hours').forEach(e => (e.textContent = fmt(p.hours_today, 1)))
    nums('km').forEach(e => (e.textContent = fmt(p.km_today)))
    nums('week').forEach(e => (e.textContent = fmt(p.riders_week)))
    root.querySelectorAll('[data-riding-word]').forEach(e => (e.textContent = p.riding_now === 1 ? 'rider out right now' : 'riders out right now'))
    root.classList.toggle('is-live', p.riding_now > 0)
    setRiding(Math.min(12, p.riding_now))
    shuffled = []
  }
  async function load() {
    if (DEMO != null) { show({ riding_now: DEMO, on_now: DEMO + 4, rides_today: 23, hours_today: 21.5, km_today: 612, riders_week: 41 }); return }
    try {
      const r = await fetch(URL, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' })
      if (!r.ok) throw new Error(r.status)
      const [p] = await r.json()
      if (p) show(p)
    } catch { root.classList.add('is-offline') }
  }

  setRiding(0)
  load()
  if (DEMO == null) setInterval(() => { if (!document.hidden) load() }, 60000)
  addEventListener('resize', placeBubble)

  if (STILL) {
    riders.forEach(r => (r.x = r.home))
    frame(2, 0)
    setTimeout(() => { shout(); placeBubble() }, 400)
    setInterval(shout, 6000)
    return
  }
  let last = null
  const loop = now => {
    const dt = last == null ? 0 : Math.min(0.1, (now - last) / 1000)
    last = now
    if (!document.hidden) frame(now / 1000, dt)
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
  setTimeout(shout, 1200)
  setInterval(shout, 5200)
})()
