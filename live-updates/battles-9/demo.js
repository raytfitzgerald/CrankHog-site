// Live bouts on the bike, on their own page. The rules (live.ts: the round's phases, judging a move as ridden, the
// floor), the bout itself and the arena are the app's own code, built from the pet-battles branch into battles.js.
// The power comes from the slider or auto-ride here; in the app it's the trainer or power meter, a reading a second.
// Sam is this page's stand-in for a friend on their own bike.
(() => {
  const B = window.Battles
  const $ = (q) => document.querySelector(q)
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const opts = (list) => list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')
  const pets = B.PET_KINDS.map((k) => [k.id, k.name])
  ;['#p1', '#p2', '#p3'].forEach((q, i) => { $(q).innerHTML = opts(pets); $(q).value = ['pet.dog', 'pet.crab', 'pet.pigeon'][i] })
  const level = () => Math.max(1, Math.min(100, +$('#lvl').value || 1))
  const ftp = () => Math.max(80, Math.min(500, +$('#ftp').value || 250))
  const SAM = ['pet.drone', 'pet.dog', 'pet.crab']
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

  const stage = B.createArena($('#cv'), { theme: 'velodrome', petView: B.stagePet, moveName: (id) => B.moveById(id)?.name })
  let speed = 1
  $('#clk').onclick = () => { speed = speed === 1 ? 4 : speed === 4 ? 10 : 1; $('#clk').textContent = `Clock ${speed}x`; stage.setSpeed(Math.min(4, speed)) }
  $('#pw').oninput = () => ($('#pwv').textContent = `${$('#pw').value} W`)

  let fight = null, timer = null
  $('#go').onclick = () => {
    const side = (picks) => picks.map((p) => B.petForBout(B.petDef(p.id, p.level)))
    const mine = ['#p1', '#p2', '#p3'].map((q) => ({ id: $(q).value, level: level() }))
    const bout = B.newBout(side(mine), side(SAM.map((k) => ({ id: k, level: level() }))))
    fight = { bout, logs: [], playing: false }
    stage.setRibbon(`LIVE HALL  ·  ON THE BIKE  ·  YOU VS SAM  ·  `)
    stage.setPets(B.stagePet(B.arenaPet(bout, 'a')), B.stagePet(B.arenaPet(bout, 'b')))
    $('#fight').hidden = false
    $('#title').textContent = 'You vs Sam, on the bike'
    newRound()
    clearInterval(timer); timer = setInterval(tick, 100)
  }
  $('#back').onclick = () => { clearInterval(timer); fight = null; $('#fight').hidden = true }

  function newRound() {
    const f = fight
    f.r = { s: 0, turn: null, pickedAt: null, samples: [], sent: null, theirs: samTurn(f.bout) }
    $('#say').textContent = f.bout.round === 1 ? 'Sam took it. Pick your first move.' : `Round ${f.bout.round}. Spin easy, then pick.`
    moves()
  }
  // Sam picks like the gym leaders and rides fairly well
  function samTurn(bout) {
    const t = B.wildTurn(bout)
    if (t.kind !== 'move') return t
    const clean = Math.round((0.82 + Math.random() * 0.25) * 100) / 100
    return { ...t, clean, overcooked: false, under: Math.random() < 0.15 ? Math.floor(Math.random() * 6) : 0 }
  }
  const moveOf = (r) => (r.turn?.kind === 'move' ? B.moveById(r.turn.moveId) : null)

  function watts(band) {
    const a = $('#auto').value
    if (!a || !band) return a && !band ? Math.round(ftp() * 0.55) : +$('#pw').value
    if (band.rest) return Math.round(ftp() * 0.5)
    const n = () => (Math.random() - 0.5) * 0.04
    if (a === 'stop') return 0
    if (a === 'soft') return Math.round(band.lo * (0.88 + n()))
    if (a === 'over') return Math.round((band.hi ?? band.lo * 1.1) * (1.25 + n()))
    const mid = band.hi === null ? band.lo * 1.04 : (band.lo + band.hi) / 2
    return Math.round(mid * (1 + n()))
  }

  function tick() {
    const f = fight
    if (!f || f.playing || f.bout.winner) return
    const r = f.r
    const was = r.s
    r.s += 0.1 * speed
    const m = moveOf(r)
    const ph = B.livePhase(r.s, f.bout.round === 1, m, r.pickedAt)
    let band = null
    if (ph.k === 'ride' && m) {
      band = B.bandAt(m, ph.t, ftp())
      const w = watts(band)
      if (!$('#auto').value) {} else { $('#pw').value = Math.min(700, w); $('#pwv').textContent = `${w} W` }
      // a reading a second, as the app takes them
      for (let t = Math.floor(was - r.rideFrom); t <= ph.t; t++) if (t >= 0 && !r.samples[t]) r.samples[t] = { watts: w, rpm: 90, hr: 140, erg: false }
    }
    if (ph.k === 'ride' && r.rideFrom === undefined) r.rideFrom = r.s - ph.t
    if (ph.k === 'done' && !r.sent) return send()
    draw(ph, m, band)
    const d = B.liveDesired(ph, m, ftp())
    $('#trainer').textContent = `Your trainer would hold: ${d.mode === 'erg' ? `ERG ${d.watts} W` : `level ${d.pct} % (a sprint ERG can't hold)`}`
  }

  function draw(ph, m, band) {
    const f = fight
    const box = $('#ride')
    const now = +$('#pw').value
    if (ph.k === 'easy') box.innerHTML = `<div class="dim">Easy spell</div><div class="big">${ph.left} s</div><div>Spin easy. Nothing counts until the pick.</div>`
    else if (ph.k === 'pick') box.innerHTML = `<div class="dim">Pick a move</div><div class="big">${ph.left} s</div><div>No pick in time and your pet rests.</div>`
    else if (ph.k === 'ride' && m) {
      const max = Math.max(ftp() * 2, (band?.hi ?? band?.lo ?? 0) * 1.4, 1)
      const pc = (w) => `${Math.min(100, (w / max) * 100)}%`
      const inBand = band && !band.rest && now >= band.lo && (band.hi === null || now <= band.hi)
      const under = band && !band.rest && now < ftp() * B.FLOOR_SHARE && band.lo >= B.FLOOR_SHARE * 100
      box.innerHTML = `<div class="dim">${esc(m.name)} · ${ph.left} s left</div>`
        + (band?.rest ? `<div class="big">Easy</div><div>A breather inside the move.</div>`
          : `<div class="big">${band.lo}${band.hi === null ? '+' : `–${band.hi}`} W</div>`
            + `<div class="bar"><div class="band" style="left:${pc(band.lo)};width:calc(${pc(band.hi ?? max)} - ${pc(band.lo)})"></div><div class="floor" style="left:${pc(ftp() * B.FLOOR_SHARE)}"></div><div class="me" style="left:calc(${pc(now)} - 3px)"></div></div>`
            + `<div class="${inBand ? 'ok' : 'bad'}">${now} W · ${inBand ? 'in the band' : under ? 'under the red line: your pet is draining' : now < band.lo ? 'too soft' : 'over the band'}</div>`)
    } else box.innerHTML = `<div class="dim">Sending your move</div>`
    $('#grit').textContent = `Round ${f.bout.round} · Your Grit ${f.bout.a.grit} / ${B.MAX_GRIT} · Sam's Grit ${f.bout.b.grit} / ${B.MAX_GRIT}`
  }

  function moves() {
    const f = fight
    const b = f.bout, pet = B.activePet(b.a)
    const off = f.playing || !!f.r?.turn || !!b.winner
    $('#moves').innerHTML = b.winner ? '' : pet.moves.map((id) => { const m = B.moveById(id), why = B.turnProblem(b, 'a', { kind: 'move', moveId: id })
      return `<button class="mv" data-move="${id}" ${why || off ? 'disabled' : ''} title="${esc(why || '')}"><b>${esc(m.name)}</b> <span class="dim">${TYPE[m.type]} · ${fmt(B.askSeconds(m))}</span><br><span class="dim">${esc(m.does)}</span></button>` }).join('')
      + b.a.pets.map((p, i) => (i === b.a.active || p.legs <= 0 ? '' : `<button class="mv" data-swap="${i}" ${off ? 'disabled' : ''}><b>Swap to ${esc(p.name)}</b></button>`)).join('')
      + `<button class="mv" data-rest ${off ? 'disabled' : ''}><b>Rest</b><br><span class="dim">Grit back</span></button>`
    document.querySelectorAll('[data-move]').forEach((el) => (el.onclick = () => pick({ kind: 'move', moveId: el.dataset.move })))
    document.querySelectorAll('[data-swap]').forEach((el) => (el.onclick = () => pick({ kind: 'swap', to: +el.dataset.swap })))
    const rest = document.querySelector('[data-rest]'); if (rest) rest.onclick = () => pick({ kind: 'rest' })
  }
  function pick(t) {
    const f = fight, r = f.r
    const ph = B.livePhase(r.s, f.bout.round === 1, null, null)
    if (ph.k !== 'pick' || r.turn) return
    r.turn = t; r.pickedAt = r.s
    if (t.kind === 'move') $('#say').textContent = `Ride it. Sam is riding theirs too.`
    moves()
    if (t.kind !== 'move') send()
  }

  async function send() {
    const f = fight, r = f.r
    let mine = r.turn ?? { kind: 'rest' }
    let words = ''
    if (mine.kind === 'move') {
      const j = B.rideMove(B.moveById(mine.moveId), r.samples, ftp())
      mine = { ...mine, clean: j.clean, overcooked: j.overcooked, under: j.under }
      words = `You rode it at Clean ${j.clean.toFixed(2)}${j.overcooked ? ', overcooked' : ''}${j.under ? `, ${j.under} s under the line` : ''}.`
    }
    r.sent = mine
    const t = r.theirs
    const samWords = t.kind === 'move' ? ` Sam rode ${B.moveById(t.moveId).name} at ${t.clean.toFixed(2)}${t.under ? `, ${t.under} s under` : ''}.` : ''
    $('#say').textContent = words + samWords
    const before = f.bout
    const res = B.playTurns(before, mine, t)
    f.playing = true; moves()
    $('#ride').innerHTML = '<div class="dim">The round plays out</div>'
    await stage.play(B.arenaBeats(before, res.log, res.bout), 'a')
    stage.sync(B.stagePet(B.arenaPet(res.bout, 'a')), B.stagePet(B.arenaPet(res.bout, 'b')))
    if (fight !== f) return
    f.playing = false
    f.bout = res.bout
    if (res.bout.winner) {
      $('#say').textContent = res.bout.winner === 'a' ? 'You beat Sam on the bike.' : 'Sam won the bout.'
      $('#ride').innerHTML = '<div class="dim">Bout over. Pick a new three and go again.</div>'
      moves(); clearInterval(timer)
      return
    }
    newRound()
  }
})()
