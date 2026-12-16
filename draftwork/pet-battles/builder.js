// The move builder: pick moves to charge, and it turns their efforts into one workout with rest between.
const BFTP = 250
const TCOL = { sprint: '#e88826', climb: '#37b858', diesel: '#2997fe', spin: '#a26ad5' }
const secs = (t) => { const m = /^(\d+):(\d\d)$/.exec(t); if (m) return +m[1] * 60 + +m[2]; const h = /^(\d+) hours?$/.exec(t); if (h) return +h[1] * 3600; const s = /^(\d+) s$/.exec(t); return s ? +s[1] : null }
const CUE_TAILS = [/^cadence over (\d+)$/, /^under (\d+) rpm$/, /^standing.*$/, /^seated.*$/, /^tucked$/, /^smooth$/, /^steady$/, /^power within \d+ %$/, /^any cadence$/, /^light$/, /^wobbl.*$/, /^cadence (rough|never steady)$/, /^rough$/, /^very light$/, /^slow start$/, /^no stops.*$/, /^without stopping$/, /^without coasting$/, /^one leg$/, /^any order$/, /^random gaps$/, /^flying start$/, /^shifting$/, /^changing gear every \d+ s$/, /^rising$/, /^zigzagging$/, /^cadence exactly (\d+)$/, /^cadence under (\d+)$/, /^cadence held at \d+ rpm while power changes$/, /^changing cadence$/, /^power up and down$/, /^different power each$/, /^the whole time$/]

// one effort: "10 s at 150 %", "2:00 at 100–105 %, under 70 rpm", "45 s at 110 rpm or more, 85 %"
function effort(txt) {
  const m = /^(\d+:\d\d|\d+ s|\d+ hours?)\s*(.*)$/.exec(txt.trim()); if (!m) return null
  const d = secs(m[1]); let rest = m[2], p = null, rpm = null, ramp = null, r
  rest = rest.replace(/^standing at/, 'at').replace(/^at exactly (\d+) %/, 'at $1 %')
  if ((r = /^stopped/.exec(rest))) { p = 0; rest = rest.slice(r[0].length) }
  else if ((r = /^at (\d+)–(\d+) rpm/.exec(rest))) { rpm = Math.round((+r[1] + +r[2]) / 2); p = 0.72; rest = rest.slice(r[0].length) }
  else if ((r = /^never under (\d+) rpm/.exec(rest))) { rpm = +r[1] + 5; p = 0.72; rest = rest.slice(r[0].length) }
  else if ((r = /^at (\d+)(?:–(\d+))? %( or more)?/.exec(rest))) { p = (r[2] ? (+r[1] + +r[2]) / 2 : +r[1] + (r[3] ? 3 : 0)) / 100; rest = rest.slice(r[0].length) }
  else if ((r = /^at (?:exactly )?(\d+) rpm(?: or more)?(?:, (\d+)(?:–(\d+))? %)?/.exec(rest))) { rpm = +r[1]; p = r[2] ? (r[3] ? (+r[2] + +r[3]) / 2 : +r[2]) / 100 : 0.72; rest = rest.slice(r[0].length) }
  else if ((r = /^up to (\d+) rpm/.exec(rest))) { rpm = +r[1]; p = 0.75; rest = rest.slice(r[0].length) }
  else if ((r = /^rising from (\d+) % to (\d+) %/.exec(rest))) { ramp = [+r[1] / 100, +r[2] / 100]; rest = rest.slice(r[0].length) }
  else if ((r = /^from (\d+) to (\d+) %/.exec(rest))) { ramp = [+r[1] / 100, +r[2] / 100]; rest = rest.slice(r[0].length) }
  else if ((r = /^flat out/.exec(rest))) { p = d <= 30 ? 1.9 : 1.3; rest = rest.slice(r[0].length) }
  else if ((r = /^in zone 2/.exec(rest))) { p = 0.65; rest = rest.slice(r[0].length) }
  else if ((r = /^at any power/.exec(rest))) { p = 0.75; rest = rest.slice(r[0].length) }
  else if (/^(ride|indoors|in |under |after |before |between |on |by |to |with |behind |into |each way)/.test(rest) || rest === '') { p = 0.65; rest = rest.replace(/^ride\b ?/, '') }
  else return null
  const cue = [], needs = []
  rest.split(',').map((s) => s.trim()).filter(Boolean).forEach((t) => {
    let c
    if ((c = /^cadence over (\d+)$/.exec(t))) rpm = +c[1] + 5
    else if ((c = /^under (\d+) rpm$/.exec(t))) rpm = +c[1] - 5
    else if ((c = /^cadence (?:exactly|under) (\d+)$/.exec(t))) rpm = +c[1]
    if (CUE_TAILS.some((x) => x.test(t))) cue.push(t); else needs.push(t)
  })
  return { d, p, rpm, ramp, cue: cue.join(', '), needs: needs.join(', ') }
}

// a whole ask into steps; null when it can only charge on a real ride
function askSteps(ask) {
  const steps = [], notes = []
  const push = (e, label) => { steps.push({ d: e.d, p: e.p, ramp: e.ramp, rpm: e.rpm, label: label || e.cue }); if (e.needs) notes.push(e.needs) }
  const easy = (d) => steps.push({ d, p: 0.5, label: 'easy' })
  for (const part of ask.split(/, then /)) {
    let s = part.trim(), r
    if ((r = /^(?:Stop|Coast) for (\d+:\d\d|\d+ s)$/.exec(s)) || (r = /^(?:Stop|Coast) (\d+:\d\d|\d+ s)$/.exec(s))) { steps.push({ d: secs(r[1]), p: 0, label: 'stop' }); continue }
    if (/^(stop|sit up)$/i.test(s)) { steps.push({ d: 10, p: 0, label: 'stop' }); continue }
    if ((r = /^From a stop, (.*)$/.exec(s)) || (r = /^From a dead stop, (.*)$/.exec(s))) { steps.push({ d: 5, p: 0, label: 'stop' }); s = r[1] }
    if ((r = /^(\d+) × \((.*)\)$/.exec(s))) { const inner = r[2].split(', ').map(effort); if (inner.some((x) => !x)) return null; for (let i = 0; i < +r[1]; i++) inner.forEach((e) => push(e)); continue }
    if ((r = /^(\d+) × (\d+:\d\d|\d+ s) alternating (\d+) % and (\d+) %$/.exec(s))) { for (let i = 0; i < +r[1]; i++) steps.push({ d: secs(r[2]), p: (i % 2 ? +r[4] : +r[3]) / 100 }); continue }
    if ((r = /^(\d+) steps of (\d+:\d\d|\d+ s) from (\d+) % to (\d+) %$/.exec(s))) { const n = +r[1]; for (let i = 0; i < n; i++) steps.push({ d: secs(r[2]), p: (+r[3] + ((+r[4] - +r[3]) * i) / (n - 1)) / 100 }); continue }
    if ((r = /^(\d+) × (\d+:\d\d|\d+ s) at ([\d, and]+) %$/.exec(s))) { const ps = r[3].split(/, | and /).map(Number); ps.forEach((p) => steps.push({ d: secs(r[2]), p: p / 100 })); continue }
    if ((r = /^(\d+) × (.*?)(?:, (\d+) s easy between)?(?:, (.*))?$/.exec(s))) {
      const e = effort(r[2] + (r[4] ? ', ' + r[4] : '')); if (!e) return null
      for (let i = 0; i < +r[1]; i++) { push(e); if (i < +r[1] - 1) easy(r[3] ? +r[3] : Math.max(10, e.d)) } continue }
    const e = effort(s); if (!e) return null; push(e)
  }
  return steps.length ? { steps, needs: [...new Set(notes)].join('; ') } : null
}

function builderView() {
  const box = document.getElementById('mbuild'); if (!box) return
  const pick = [], list = box.querySelector('.mb-list'), chart = box.querySelector('.mb-chart'), sum = box.querySelector('.mb-sum')
  const restIn = box.querySelector('#mbrest'), warm = box.querySelector('#mbwarm'), cool = box.querySelector('#mbcool'), restOut = box.querySelector('#mbrestv')
  const byName = new Map(MOVEDEX.map((m) => [m[0], m]))
  let buildable = 0; MOVEDEX.forEach((m) => { m.steps = askSteps(m[4]); if (m.steps) buildable++ })
  box.querySelector('.mb-count').textContent = `${buildable.toLocaleString('en')} of ${MOVEDEX.length.toLocaleString('en')}`
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
  function workout() {
    const rest = +restIn.value, out = []
    if (warm.checked) out.push({ d: 600, ramp: [0.45, 0.7], label: 'Warm-up', kind: 'warm' })
    pick.forEach((m, i) => { m.steps.steps.forEach((s, j) => out.push({ ...s, move: m[0], t: m[1], first: j === 0 })); if (i < pick.length - 1) out.push({ d: rest, p: 0.5, label: 'Rest', kind: 'rest' }) })
    if (cool.checked) out.push({ d: 300, ramp: [0.6, 0.4], label: 'Cool-down', kind: 'cool' })
    return out }
  function draw() {
    restOut.textContent = fmt(+restIn.value)
    list.innerHTML = pick.length ? pick.map((m, i) => `<div class="mb-item"><span class="mb-n">${i + 1}</span><b>${m[0]}</b>${chip(m[1])}<span class="faint" style="font-size:12px">${m[4]}${m.steps.needs ? ` · <span style="color:#a8770f">the ${m.steps.needs} part only counts on a real ride</span>` : ''}</span><span class="sp"></span><button class="fbtn" data-up="${i}" ${i ? '' : 'disabled'} aria-label="Move up">↑</button><button class="fbtn" data-down="${i}" ${i < pick.length - 1 ? '' : 'disabled'} aria-label="Move down">↓</button><button class="fbtn" data-rm="${i}" aria-label="Remove">Remove</button></div>`).join('')
      : '<p class="faint" style="margin:0">Press Add on any move below, or start from a pet\'s four.</p>'
    list.querySelectorAll('[data-up]').forEach((b) => b.onclick = () => { const i = +b.dataset.up; [pick[i - 1], pick[i]] = [pick[i], pick[i - 1]]; draw() })
    list.querySelectorAll('[data-down]').forEach((b) => b.onclick = () => { const i = +b.dataset.down; [pick[i + 1], pick[i]] = [pick[i], pick[i + 1]]; draw() })
    list.querySelectorAll('[data-rm]').forEach((b) => b.onclick = () => { pick.splice(+b.dataset.rm, 1); draw() })
    const w = workout(), total = w.reduce((a, s) => a + s.d, 0)
    if (!pick.length) { chart.innerHTML = ''; sum.innerHTML = ''; box.querySelector('#mbzwo').disabled = true; return }
    box.querySelector('#mbzwo').disabled = false
    const W = 1000, H = 160, top = 2.0; let x = 0
    const bars = w.map((s) => { const bw = Math.max(1.2, (s.d / total) * W), lo = s.ramp ? s.ramp[0] : s.p, hi = s.ramp ? s.ramp[1] : s.p, y1 = H - Math.min(top, lo) / top * H, y2 = H - Math.min(top, hi) / top * H
      const col = s.kind || s.label === 'easy' || s.label === 'stop' ? '#c9d6e6' : TCOL[s.t], g = `<polygon points="${x},${H} ${x},${y1} ${x + bw},${y2} ${x + bw},${H}" fill="${col}"><title>${s.move || s.label} · ${fmt(s.d)} · ${s.ramp ? `${Math.round(lo * 100)}→${Math.round(hi * 100)} %` : `${Math.round((s.p || 0) * 100)} %`}${s.rpm ? ` · ${s.rpm} rpm` : ''}</title></polygon>`
      const lab = s.first ? `<text x="${x + 2}" y="${Math.max(12, y1 - 4)}" font-size="11" fill="#eff4fa" font-family="Saira, sans-serif" font-weight="700">${s.move}</text>` : ''
      x += bw; return g + lab }).join('')
    const ftpY = H - (1 / top) * H
    chart.innerHTML = `<svg viewBox="0 -14 ${W} ${H + 14}" preserveAspectRatio="none" style="width:100%;height:190px;display:block">${bars}<line x1="0" x2="${W}" y1="${ftpY}" y2="${ftpY}" stroke="#9aadc4" stroke-dasharray="4 4" stroke-width="1"/><text x="${W - 4}" y="${ftpY - 4}" text-anchor="end" font-size="11" fill="#9aadc4">FTP</text></svg>`
    const work = w.filter((s) => s.move).reduce((a, s) => a + s.d, 0), kj = Math.round(w.reduce((a, s) => a + s.d * ((s.ramp ? (s.ramp[0] + s.ramp[1]) / 2 : s.p) || 0) * BFTP, 0) / 1000)
    const tally = {}; pick.forEach((m) => { tally[m[0]] = (tally[m[0]] || 0) + 1 })
    sum.innerHTML = `<div class="row" style="gap:22px;flex-wrap:wrap"><div><div class="eb">Length</div><b class="d" style="font-size:24px">${fmt(total)}</b></div><div><div class="eb">Charging efforts</div><b class="d" style="font-size:24px">${fmt(work)}</b></div><div><div class="eb">Work at 250 W FTP</div><b class="d" style="font-size:24px">${kj} kJ</b></div><div style="flex:1;min-width:240px"><div class="eb">Banks when you finish</div>${Object.entries(tally).map(([n, c]) => `<span class="bankchip">${n} +${c}</span>`).join(' ')}</div></div>` }
  function add(name) { const m = byName.get(name); if (!m || !m.steps) return; if (pick.length >= 12) return; pick.push(m); draw(); box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }
  ;[restIn, warm, cool].forEach((e) => e.addEventListener('input', draw))
  document.getElementById('movelist').addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add) })
  document.getElementById('moverolled').addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add) })
  box.querySelectorAll('[data-preset]').forEach((b) => b.onclick = () => { pick.length = 0; b.dataset.preset.split('|').forEach(add); draw() })
  box.querySelector('#mbclear').onclick = () => { pick.length = 0; draw() }
  box.querySelector('#mbzwo').onclick = () => {
    const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
    const rows = workout().map((s) => { const cad = s.rpm ? ` Cadence="${s.rpm}"` : '', txt = s.first ? `<textevent timeoffset="0" message="${esc(s.move)}${s.label ? ': ' + esc(s.label) : ''}"/>` : ''
      if (s.kind === 'warm') return `    <Warmup Duration="${s.d}" PowerLow="${s.ramp[0]}" PowerHigh="${s.ramp[1]}"/>`
      if (s.kind === 'cool') return `    <Cooldown Duration="${s.d}" PowerLow="${s.ramp[0]}" PowerHigh="${s.ramp[1]}"/>`
      if (s.ramp) return `    <Ramp Duration="${s.d}" PowerLow="${s.ramp[0]}" PowerHigh="${s.ramp[1]}"${cad}>${txt}</Ramp>`
      if (s.p === 0) return `    <FreeRide Duration="${s.d}" FlatRoad="1">${txt}</FreeRide>`
      return `    <SteadyState Duration="${s.d}" Power="${s.p.toFixed(2)}"${cad}>${txt}</SteadyState>` }).join('\n')
    const name = `Charge: ${pick.map((m) => m[0]).join(', ')}`.slice(0, 80)
    const xml = `<workout_file>\n  <author>CrankHog</author>\n  <name>${esc(name)}</name>\n  <description>Built in the move builder. Ride every effort to bank a charge of each move.</description>\n  <sportType>bike</sportType>\n  <tags><tag name="pen"/></tags>\n  <workout>\n${rows}\n  </workout>\n</workout_file>\n`
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([xml], { type: 'application/xml' })); a.download = 'charge-workout.zwo'; a.click() }
  draw()
}
