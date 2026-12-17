/* Story fight mockup: Sir Loin against Mother Agathe on the Sawtooth, in the Pixel Road's style.
   A scripted loop: pick, your move, deflect, easy, and a dip under the floor. Not a real engine. */
;(() => {
  const NIGHT = '#111d36'
  const W = 320, H = 180
  const cv = document.getElementById('sfCanvas'); if (!cv) return
  const x = cv.getContext('2d'); x.imageSmoothingEnabled = false
  const $ = (id) => document.getElementById(id)
  const rect = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)) }
  const ell = (c, cx, cy, rx, ry) => { x.fillStyle = c; for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j * j) / (ry * ry + 0.01))); x.fillRect(Math.round(cx - w), Math.round(cy + j), w * 2 + 1, 1) } }

  /* background drawn once: dusk sky, the Sawtooth, the hairpin, two crosses */
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H
  ;(() => {
    const b = bg.getContext('2d'), R = (c, a, d, w, h) => { b.fillStyle = c; b.fillRect(a, d, w, h) }
    const sky = ['#1b2a52', '#26386a', '#38497e', '#5a5a8a', '#8a6a86', '#c27f7a', '#e8a070']
    sky.forEach((c, i) => R(c, 0, i * 14, W, 14))
    R('#f6d27a', 236, 58, 18, 4); R('#f6d27a', 240, 54, 10, 12)
    const peaks = (col, base, pts) => { b.fillStyle = col; for (let xx = 0; xx < W; xx++) { let y = base; for (const [px, py, s] of pts) y = Math.min(y, py + Math.abs(xx - px) * s); b.fillRect(xx, Math.round(y), 1, H) } }
    peaks('#3a3558', 120, [[40, 40, 0.9], [110, 26, 1.1], [170, 46, 0.8], [260, 30, 1]])
    peaks('#2a2a44', 130, [[0, 70, 0.6], [90, 60, 0.7], [200, 66, 0.6], [300, 56, 0.8]])
    for (let i = 0; i < 40; i++) R('#f4f1e6', (i * 53) % W, 30 + ((i * 29) % 40), 1, 1)
    R('#2e4a2e', 0, 128, W, 52); R('#3c5e36', 0, 128, W, 3)
    for (let i = 0; i < 26; i++) { const tx = (i * 37) % W; R('#1e3424', tx, 116 - (i % 3) * 3, 4, 14); R('#24402c', tx - 2, 112 - (i % 3) * 3, 8, 8) }
    // the hairpin road
    R('#55566a', 0, 140, W, 16); R('#6b6c80', 0, 140, W, 2)
    for (let xx = 4; xx < W; xx += 22) R('#d9d3bf', xx, 148, 10, 1)
    // the rail the Family paid for
    R('#9aa0ae', 0, 136, W, 1); for (let xx = 2; xx < W; xx += 12) R('#7a8090', xx, 136, 1, 5)
    // two crosses at the bend
    ;[[150, 122], [160, 124]].forEach(([cx, cy]) => { R('#d9d3bf', cx, cy, 2, 12); R('#d9d3bf', cx - 3, cy + 3, 8, 2) })
    R('#1f3a22', 0, 156, W, 24)
  })()

  /* a hog on a bike, side view, facing right (dir 1) or left (-1) */
  function hogOnBike(px, py, dir, o) {
    const s = o.big ? 1.35 : 1, f = (dx) => px + dx * s * dir
    const wheel = (cx) => { x.strokeStyle = NIGHT; x.lineWidth = 2; x.beginPath(); x.arc(Math.round(cx), py + 10 * s, 7 * s, 0, 7); x.stroke(); rect('#9aa0ae', cx - 1, py + 10 * s - 1, 2, 2) }
    wheel(f(-11)); wheel(f(11))
    x.strokeStyle = o.frame; x.lineWidth = 2; x.beginPath(); x.moveTo(f(-11), py + 10 * s); x.lineTo(f(-2), py - 2 * s); x.lineTo(f(9), py - 2 * s); x.lineTo(f(11), py + 10 * s); x.moveTo(f(-2), py - 2 * s); x.lineTo(f(2), py + 10 * s); x.lineTo(f(-11), py + 10 * s); x.stroke()
    if (o.crate) { rect('#8a6a40', Math.min(f(-16), f(-8)), py - 9 * s, 8 * s, 7 * s); rect(NIGHT, Math.min(f(-16), f(-8)), py - 9 * s, 8 * s, 1) }
    // body and head
    ell(NIGHT, f(-1), py - 9 * s, 9 * s + 1, 6 * s + 1)
    ell(o.skin, f(-1), py - 9 * s, 9 * s, 6 * s)
    if (o.apron) { ell('#efe8d8', f(1), py - 7 * s, 5 * s, 4 * s) }
    if (o.scarf) { rect(o.scarf, Math.min(f(4), f(9)), py - 13 * s, 5 * s, 3 * s); rect(o.scarf, Math.min(f(-2), f(4)) , py - 12 * s, 3 * s, 2 * s) }
    ell(NIGHT, f(8), py - 16 * s, 6 * s + 1, 5 * s + 1)
    ell(o.skin, f(8), py - 16 * s, 6 * s, 5 * s)
    rect(o.snout, Math.min(f(12), f(15)), py - 17 * s, 4 * s, 4 * s); rect(NIGHT, Math.min(f(14), f(15)) , py - 16 * s, 1, 1)
    rect(o.ear, Math.min(f(5), f(8)), py - 23 * s, 3 * s, 4 * s)
    if (o.headscarf) rect(o.headscarf, Math.min(f(3), f(12)), py - 22 * s, 9 * s, 3 * s)
    rect(NIGHT, f(10) - (dir < 0 ? 1 : 0), py - 18 * s, 2, 2); rect('#fff', f(10) - (dir < 0 ? 1 : 0), py - 18 * s, 1, 1)
    if (o.mark) rect('#7a2a2a', Math.min(f(-4), f(-1)), py - 12 * s, 3, 2)
    // legs on the pedals
    const k = Math.sin(o.t * 6) * 3
    rect(NIGHT, f(-1) - 1, py - 4 * s, 3, 6 + k); rect(NIGHT, f(2) - 1, py - 4 * s, 3, 6 - k)
  }

  /* the script */
  const S = [
    { k: 'pick', d: 4, title: 'Round 3 · pick your move', sub: '15 s to choose. Agathe is winding up the hairpin.' },
    { k: 'move', d: 6, title: 'Your move: Sawtooth Grind', sub: '3:00 at 95 % FTP, under 75 rpm. Clean 0.97', eff: 95, band: [92, 98] },
    { k: 'deflect', d: 6, title: 'Deflect: Hairpin Attack', sub: 'Her 40 s at 120 %, ridden straight after yours. 25 % ridden = 25 % blocked.', eff: 120, band: [116, 124] },
    { k: 'hit', d: 2.5, title: 'Deflected 62 %', sub: 'Her hit lands at 38 %: Loin loses 14 Legs instead of 37.' },
    { k: 'easy', d: 4, title: 'Easy · 0:30', sub: 'Spin it out above the floor (50 % FTP). Recovery is safe.', eff: 55, band: [50, 65] },
    { k: 'floor', d: 4, title: 'Under the floor', sub: 'Power 41 % of FTP. Every second costs 2 % of Loin\'s Legs.', eff: 41 },
  ]
  let i = 0, t0 = performance.now(), legsL = 72, legsA = 64, fury = 30, defl = 0, shake = 0
  const total = S.reduce((a, s) => a + s.d, 0)

  function hud(st, p) {
    $('sfTitle').textContent = st.title; $('sfSub').textContent = st.sub
    $('sfLegsL').style.width = legsL + '%'; $('sfLegsA').style.width = legsA + '%'; $('sfFury').style.width = fury + '%'
    $('sfLegsLn').textContent = Math.round(legsL * 1.8) + ' / 180'; $('sfLegsAn').textContent = Math.round(legsA * 2.4) + ' / 240'
    document.querySelectorAll('#sfSteps li').forEach((li) => li.classList.toggle('on', li.dataset.k === st.k || (st.k === 'hit' && li.dataset.k === 'deflect')))
    $('sfCards').classList.toggle('picking', st.k === 'pick')
    $('sfIncoming').classList.toggle('live', st.k === 'pick' || st.k === 'move')
    $('sfIncoming').classList.toggle('used', st.k === 'deflect' || st.k === 'hit')
    $('sfDeflectBar').style.width = (st.k === 'deflect' ? p * 62 : st.k === 'hit' ? 62 : 0) + '%'
    $('sfFloor').classList.toggle('on', st.k === 'floor')
    const pc = st.k === 'pick' ? Math.max(0, 15 - Math.floor(p * 15)) : null
    $('sfClock').textContent = pc !== null ? '0:' + String(pc).padStart(2, '0') : st.k === 'move' ? '2:' + String(59 - Math.floor(p * 59)).padStart(2, '0') : st.k === 'deflect' ? '0:' + String(40 - Math.floor(p * 40)).padStart(2, '0') : st.k === 'easy' ? '0:' + String(30 - Math.floor(p * 30)).padStart(2, '0') : st.k === 'floor' ? '0:12' : ''
    const w = st.eff ? st.eff + Math.sin(performance.now() / 260) * (st.k === 'floor' ? 3 : 2) : 0
    $('sfPow').textContent = st.eff ? Math.round(w) + ' %' : '·'
    $('sfBand').textContent = st.band ? st.band[0] + ' to ' + st.band[1] + ' %' : st.k === 'floor' ? 'floor 50 %' : st.k === 'pick' ? 'pick' : ''
  }

  function frame(now) {
    let el = ((now - t0) / 1000) % total, acc = 0, k = 0
    for (; k < S.length; k++) { if (el < acc + S[k].d) break; acc += S[k].d }
    const st = S[k], p = (el - acc) / st.d
    if (k !== i) { i = k; if (k === 0) { legsL = 72; legsA = 64; fury = 30 } if (st.k === 'hit') shake = 8 }
    if (st.k === 'move') { legsA = Math.max(30, legsA - 0.06); fury = Math.min(60, fury + 0.03) }
    if (st.k === 'hit') legsL = Math.max(64, legsL - 0.12)
    if (st.k === 'floor') legsL = Math.max(40, legsL - 0.09)
    if (st.k === 'easy') fury = Math.max(20, fury - 0.08)
    const t = now / 1000
    x.drawImage(bg, 0, 0)
    const sx = shake > 0 ? (shake-- % 2 ? 2 : -2) : 0
    // Loin
    hogOnBike(92 + sx, 128, 1, { t: st.k === 'floor' ? t * 0.3 : t, skin: '#e9a3a6', snout: '#d47f86', ear: '#c96f78', frame: '#77c3ff', crate: true, scarf: '#2b5fb8', mark: true })
    // Agathe
    hogOnBike(236, 124, -1, { t, big: true, skin: '#a8724e', snout: '#8a5a3a', ear: '#7a4c30', frame: '#c0392b', apron: true, headscarf: '#c0392b' })
    // effects
    if (st.k === 'move') { for (let j = 0; j < 5; j++) rect('#77c3ff', 112 + ((t * 120 + j * 22) % 90), 112 + j * 4, 6, 1) }
    if (st.k === 'deflect') { const r = 18 + Math.sin(t * 10) * 2; x.strokeStyle = '#fdc357'; x.lineWidth = 2; x.beginPath(); x.arc(96, 112, r, -1.2, 1.2); x.stroke(); for (let j = 0; j < 4; j++) rect('#ff8a88', 210 - ((t * 140 + j * 30) % 90), 104 + j * 5, 8, 2) }
    if (st.k === 'hit') { rect('#fdc357', 114, 100, 3, 3); rect('#fdc357', 118, 108, 2, 2); x.fillStyle = '#ff8a88'; x.font = '8px monospace'; x.fillText('-14', 84, 92) }
    if (st.k === 'floor') { x.fillStyle = 'rgba(190,34,42,' + (0.18 + 0.12 * Math.sin(t * 8)) + ')'; x.fillRect(0, 0, W, H); x.fillStyle = '#ff8a88'; x.font = '8px monospace'; x.fillText('-2%', 84, 90 - ((t * 20) % 12)) }
    // pixel name plates
    rect('rgba(17,29,54,.85)', 6, 6, 96, 22); rect('rgba(17,29,54,.85)', W - 102, 6, 96, 22)
    x.fillStyle = '#eff4fa'; x.font = 'bold 8px monospace'; x.fillText('LOIN  LV 11', 10, 15); x.fillText('M. AGATHE  LV 12', W - 98, 15)
    rect('#32425a', 10, 19, 88, 4); rect(legsL > 35 ? '#6add88' : '#ff8a88', 10, 19, 88 * legsL / 100, 4)
    rect('#32425a', W - 98, 19, 88, 4); rect('#6add88', W - 98, 19, 88 * legsA / 100, 4)
    hud(st, p)
    requestAnimationFrame(frame)
  }
  const io = new IntersectionObserver((e) => { cv._vis = e[0].isIntersecting }); io.observe(cv)
  requestAnimationFrame(frame)
})()
