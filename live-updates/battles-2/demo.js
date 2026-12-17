// Live demo of banking from rides: the bank's rules are the app's own core code
// (battles.js is src/core/battles bundled as-is). Only the made-up rides and this UI are new.
(() => {
  const B = window.Battles
  const $ = (s) => document.querySelector(s)
  const TYPE_NAME = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const COLOR = { sprint: '#e88826', climb: '#37b858', diesel: '#2997fe', spin: '#a26ad5' }
  const KEY = 'lu.battles2.bank'
  let record = load(), last = null, lastIds = new Set()

  // a ride is [seconds, % of FTP, rpm] pieces
  const rep = (n, ...parts) => Array.from({ length: n }, () => parts).flat()
  const RIDES = [
    ['Endurance hour', 'An hour at 65 %, 88 rpm. Easy miles.', () => [[600, 55, 85], [3000, 65, 88]]],
    ['Sweet spot 2 × 20', '20 min at 90 % twice, 5 min easy between.', () => [[600, 60, 88], [1200, 90, 90], [300, 55, 85], [1200, 90, 90], [600, 55, 85]]],
    ['VO2 5 × 3', '3 min at 115 %, 3 min easy.', () => [[600, 60, 88], ...rep(5, [180, 115, 95], [180, 55, 85]), [300, 50, 85]]],
    ['Sprints 6 × 15 s', 'All out, 3 min to get it back.', () => [[600, 60, 90], ...rep(6, [15, 200, 110], [180, 50, 85]), [300, 50, 85]]],
    ['Hill repeats, low cadence', '5 min at 102 % and 65 rpm, five times.', () => [[600, 60, 85], ...rep(5, [300, 102, 65], [240, 55, 85]), [300, 50, 85]]],
    ['Spin-ups', '8 s at 125 rpm, 20 s easy, three in a row, six sets.', () => [[600, 60, 90], ...rep(6, ...rep(3, [8, 70, 125], [20, 50, 90]), [180, 55, 88]), [300, 50, 85]]],
    ['Over-unders', '10 s over at 125 %, 10 s at 90 %, for a minute, ten sets.', () => [[600, 60, 88], ...rep(10, ...rep(3, [10, 125, 90], [10, 90, 90]), [180, 55, 85]), [300, 50, 85]]],
    ['Group ride chaos', 'Surges, sprints for town signs, sitting in.', () => chaos()],
  ]
  function chaos() {
    const out = [[600, 60, 88]]
    for (let i = 0; i < 40; i++) {
      const r = Math.random()
      out.push(r < 0.2 ? [8 + Math.floor(Math.random() * 12), 150 + Math.random() * 60, 105] : r < 0.5 ? [30 + Math.floor(Math.random() * 90), 95 + Math.random() * 20, 80 + Math.random() * 20] : [60 + Math.floor(Math.random() * 120), 55 + Math.random() * 30, 85 + Math.random() * 10])
    }
    return out
  }
  function seconds(pieces, ftp, slop, erg) {
    const out = []
    for (const [s, pct, rpm] of pieces) {
      for (let i = 0; i < s; i++) {
        const j = (erg ? slop / 4 : slop) / 100
        const w = Math.max(0, Math.round(((pct * ftp) / 100) * (1 + (Math.random() * 2 - 1) * j)))
        out.push({ watts: w, rpm: Math.round(rpm + (Math.random() * 2 - 1) * 3), erg: erg && pct < 140 })
      }
    }
    return out
  }

  function load() { try { return B.readBankRecord(JSON.parse(localStorage.getItem(KEY))) } catch { return B.EMPTY_BANK_RECORD } }
  function save() { localStorage.setItem(KEY, JSON.stringify(record)) }
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  const ftp = () => Math.max(100, Math.min(500, Number($('#ftp').value) || 250))

  $('#slop').oninput = () => ($('#slopv').textContent = $('#slop').value)
  $('#rides').innerHTML = RIDES.map(([n, d], i) => `<button class="rd" data-i="${i}"><b>${n}</b><span class="dim">${d}</span></button>`).join('')
  $('#rides').onclick = (e) => {
    const b = e.target.closest('[data-i]')
    if (!b) return
    const [name, , make] = RIDES[+b.dataset.i]
    const ride = seconds(make(), ftp(), +$('#slop').value, $('#erg').checked)
    last = { id: `ride-${Date.now()}`, name, ride, ftp: ftp() }
    bankLast()
  }
  $('#again').onclick = () => { if (last) bankLast(true) }
  $('#reset').onclick = () => { record = B.EMPTY_BANK_RECORD; save(); lastIds = new Set(); $('#cardline').hidden = true; say(''); drawBank() }

  function bankLast(again) {
    const r = B.bankSavedRide(record, last.id, last.ride, last.ftp)
    if (r.banked === null) {
      say(again ? 'Already banked: this ride counted once, on the device that saved it first. Nothing changes.' : '')
    } else {
      record = r.record
      save()
      lastIds = new Set(r.banked.map((b) => b.moveId))
      const full = r.banked.length === 0 && B.BANKABLE.some((id) => B.charges(record.charges, id) >= B.MAX_CHARGES)
      say(`${last.name}, ${Math.round(last.ride.length / 60)} min: banked ${r.banked.length} charge${r.banked.length === 1 ? '' : 's'}.${full ? ' Moves already at 3 bank nothing more.' : ''}`)
    }
    const banked = record.rides[last.id] || []
    const counts = new Map()
    for (const b of banked) counts.set(b.moveId, (counts.get(b.moveId) || 0) + 1)
    $('#cardline').hidden = counts.size === 0
    $('#cardtext').textContent = [...counts].map(([id, n]) => `${B.moveById(id).name}${n > 1 ? ` ×${n}` : ''}`).join(', ')
    chart(last, banked)
    drawBank()
  }

  function ask(m) {
    return m.ask.map((p) => {
      const band = p.hi === null ? `${p.lo} %+` : `${p.lo}–${p.hi} %`
      const rpm = p.rpmMin && p.rpmMax ? `, ${p.rpmMin}–${p.rpmMax} rpm` : p.rpmMin ? `, ${p.rpmMin}+ rpm` : p.rpmMax ? `, under ${p.rpmMax} rpm` : ''
      return `${p.s} s at ${band}${rpm}${p.restS ? `, ${p.restS} s easy` : ''}`
    }).join(', then ')
  }
  function drawBank() {
    $('#bank').innerHTML = B.BANKABLE.map((id) => {
      const m = B.moveById(id), n = B.charges(record.charges, id)
      const pips = Array.from({ length: B.MAX_CHARGES }, (_, i) => `<span class="${i < n ? 'on' : 'off'}">●</span>`).join('')
      return `<div class="mv ${lastIds.has(id) ? 'new' : ''}"><div><b>${m.name}</b> <span class="chip t-${m.type}">${TYPE_NAME[m.type]}</span>${m.kind === 'skill' ? ' <span class="dim">power skill</span>' : ''}</div><span class="pips">${pips}</span><span class="dim">${ask(m)}</span></div>`
    }).join('')
  }
  function chart(r, banked) {
    const c = $('#chart'), g = c.getContext('2d'), W = c.width, H = c.height
    const css = getComputedStyle(document.body)
    g.clearRect(0, 0, W, H)
    const max = Math.max(r.ftp * 2.2, ...r.ride.map((s) => s.watts))
    const x = (t) => (t / r.ride.length) * W, y = (w) => H - 30 - (w / max) * (H - 50)
    for (const b of banked) {
      const m = B.moveById(b.moveId)
      g.fillStyle = COLOR[m.type] + '55'
      const len = m.ask.reduce((a, p) => a + p.s + (p.restS || 0), 0)
      g.fillRect(x(b.atS), 10, Math.max(3, x(len)), H - 40)
    }
    g.strokeStyle = css.getPropertyValue('--ink-dim') || '#999'
    g.lineWidth = 2
    g.beginPath()
    r.ride.forEach((s, t) => (t ? g.lineTo(x(t), y(s.watts)) : g.moveTo(0, y(s.watts))))
    g.stroke()
    g.setLineDash([10, 8]); g.strokeStyle = '#fdc357'; g.beginPath(); g.moveTo(0, y(r.ftp)); g.lineTo(W, y(r.ftp)); g.stroke(); g.setLineDash([])
    g.fillStyle = css.getPropertyValue('--ink-faint') || '#888'; g.font = '24px sans-serif'
    g.fillText(`FTP ${r.ftp} W`, 10, y(r.ftp) - 8)
    g.fillText(`0:00`, 10, H - 4); g.fillText(fmt(r.ride.length), W - 90, H - 4)
  }
  function say(t) { $('#msg').textContent = t }
  drawBank()
})()
