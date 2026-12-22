// The live hall on its own page. The town, the hall's floor, who stands where and the fights are the app's own code
// (battles.js is built from the pet-battles branch). Sam, Jo and Rae are this page's stand-ins for real friends: in the
// app the database says who's in the hall (pet_hall) and bouts go through it, turn by turn.
(() => {
  const B = window.Battles
  const $ = (q) => document.querySelector(q)
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const opts = (list) => list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')
  const pets = B.PET_KINDS.map((k) => [k.id, k.name])
  ;['#p1', '#p2', '#p3'].forEach((q, i) => { $(q).innerHTML = opts(pets); $(q).value = ['pet.dog', 'pet.crab', 'pet.pigeon'][i] })
  const level = () => Math.max(1, Math.min(100, +$('#lvl').value || 1))
  const team = () => ['#p1', '#p2', '#p3'].map((q) => ({ id: $(q).value, level: level() }))
  $('#badges').textContent = 'Bouts here are a minute a turn'

  // the stand-ins
  const FRIENDS = {
    sam: { name: 'Sam', team: ['pet.drone', 'pet.dog', 'pet.crab'] },
    jo: { name: 'Jo', team: ['pet.ducks', 'pet.pigeon', 'pet.ufo'] },
    rae: { name: 'Rae', team: ['pet.crab', 'pet.ducks', 'pet.drone'] },
  }
  const nameOf = (id) => FRIENDS[id]?.name ?? 'A friend'
  let present = ['sam', 'jo']
  let where = ''
  let asked = [] // challenges waiting on you: friend ids
  let busy = {} // friend id -> 'asking' while your challenge waits on them
  let joAsked = false
  const game = new B.HubGame($('#map'), (t) => say(t), (id) => { where = id; if (id === 'hub.hall') hallTimers() })
  // you and your friends as your own avatars (in the app, from each rider's Locker)
  game.setLook('you', B.resolveLook(B.DEFAULT_OUTFIT, '#1e59cd'))
  const FRIEND_LOOKS = {
    sam: B.resolveLook({ ...B.DEFAULT_OUTFIT, jersey: 'jersey.hoops', helmet: 'helmet.aero' }, '#e0383b', B.resolveBody({ sex: 'male', skin: 'tan', hair: 'blonde' })),
    jo: B.resolveLook({ ...B.DEFAULT_OUTFIT, jersey: 'jersey.dots', helmet: 'helmet.climber' }, '#37b858', B.resolveBody({ sex: 'female', skin: 'brown', hair: 'black' })),
    rae: B.resolveLook({ ...B.DEFAULT_OUTFIT, jersey: 'jersey.checker', helmet: 'helmet.leather' }, '#a26ad5', B.resolveBody({ sex: 'female', skin: 'fair', hair: 'auburn' })),
  }
  for (const [id, look] of Object.entries(FRIEND_LOOKS)) game.setLook(`friend:${id}`, look)
  const placeGuests = () => game.setGuests('hub.hall', B.hallGuests(present.map((u) => ({ userId: u, at: 0 })), nameOf))
  placeGuests()
  let hallStarted = false
  function hallTimers() {
    if (hallStarted) return
    hallStarted = true
    setTimeout(() => { if (!present.includes('rae')) { present = [...present, 'rae']; placeGuests(); desk() } }, 15000)
    setTimeout(() => { if (!joAsked && !fight) { joAsked = true; asked = [...asked, 'jo']; banner(); desk() } }, 8000)
  }
  function banner() {
    $('#ask').hidden = asked.length === 0 || !!fight || !$('#desk').hidden
    $('#askWords').textContent = asked.length === 1 ? `${nameOf(asked[0])} challenged you to a bout, a minute a turn.` : `${asked.length} challenges are waiting at the desk.`
  }
  $('#askGo').onclick = () => openDesk()

  // talking
  const talk = $('#talk')
  function say(t) {
    const a = t.action
    const label = !a ? null : a.k === 'trainer' ? 'Practice fight' : a.k === 'gym' ? 'Fight' : a.k === 'pen' ? 'Your pets' : a.k === 'board' ? 'Leaderboard' : a.k === 'desk' ? 'The desk' : `Challenge ${nameOf(a.userId)}`
    talk.innerHTML = `${t.name ? `<div class="who">${esc(t.name)}</div>` : ''}<p>${esc(t.says)}</p><p class="dim" id="note"></p>`
      + `<div class="row" style="margin:0">${label ? `<button class="btn" id="take">${esc(label)}</button>` : ''}<button class="btn" id="close">${a ? 'Not now' : 'OK'}</button></div>`
    talk.hidden = false
    game.pause(true)
    const close = () => { talk.hidden = true; game.pause(false); off() }
    const take = () => {
      if (!a) return close()
      if (a.k === 'desk') { close(); openDesk() }
      else if (a.k === 'friend') { close(); challenge(a.userId); openDesk() }
      else if (a.k === 'trainer') $('#note').textContent = 'Trainers fight in demo 7: this one is about the hall.'
      else if (a.k === 'gym') $('#note').textContent = 'Gyms fight in demo 7: this one is about the hall.'
      else $('#note').textContent = 'That one is in demo 7.'
    }
    $('#close').onclick = close
    if ($('#take')) $('#take').onclick = take
    let armed = false
    const down = (e) => { if (e.key === ' ' || e.key === 'Enter') { armed = true; e.preventDefault() } if (e.key === 'Escape') close() }
    const up = (e) => { if ((e.key === ' ' || e.key === 'Enter') && armed) { e.preventDefault(); armed = false; take() } }
    const off = () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
  }
  document.querySelectorAll('#pad [data-d]').forEach((el) => {
    const d = el.dataset.d
    el.onpointerdown = (e) => { e.preventDefault(); game.press(d, true) }
    el.onpointerup = el.onpointerleave = () => game.press(d, false)
  })

  // the desk
  function openDesk() { $('#town').hidden = true; $('#ask').hidden = true; $('#desk').hidden = false; game.pause(true); desk() }
  $('#deskBack').onclick = () => { $('#desk').hidden = true; $('#town').hidden = false; game.pause(false); banner() }
  function challenge(id) {
    if (busy[id]) return
    busy[id] = 'asking'
    desk()
    // they say yes in a few seconds
    setTimeout(() => { delete busy[id]; startLive(id) }, 2500 + Math.random() * 2500)
  }
  function desk() {
    const rows = [
      ...asked.map((id) => `<div class="row"><span>${esc(nameOf(id))} · asked you</span><button class="btn pri" data-answer="${id}">Take it</button><button class="btn" data-no="${id}">Turn it down</button></div>`),
      ...Object.keys(busy).map((id) => `<div class="row"><span>${esc(nameOf(id))} · waiting on them to take it</span></div>`),
    ]
    $('#deskBouts').innerHTML = rows.length ? rows.join('') : '<p class="dim">Nothing waiting. Challenge someone in the hall, or wait for them to challenge you.</p>'
    $('#deskHere').innerHTML = present.map((id) => `<div class="row"><span>${esc(nameOf(id))}</span><button class="btn" data-ch="${id}" ${busy[id] || asked.includes(id) ? 'disabled' : ''}>Challenge</button></div>`).join('')
    document.querySelectorAll('[data-answer]').forEach((el) => (el.onclick = () => { asked = asked.filter((x) => x !== el.dataset.answer); startLive(el.dataset.answer) }))
    document.querySelectorAll('[data-no]').forEach((el) => (el.onclick = () => { asked = asked.filter((x) => x !== el.dataset.no); desk(); banner() }))
    document.querySelectorAll('[data-ch]').forEach((el) => (el.onclick = () => challenge(el.dataset.ch)))
  }

  // a live bout: a minute a turn, theirs coming in while you think
  const stage = B.createArena($('#cv'), { theme: 'pen', petView: B.stagePet, moveName: (id) => B.moveById(id)?.name })
  let speed = 1
  $('#spd').onclick = () => { speed = speed === 4 ? 1 : speed * 2; $('#spd').textContent = `${speed}x`; stage.setSpeed(speed) }
  let fight = null, playing = false, tick = null
  const TURN_MS = 60_000
  function startLive(id) {
    const f = FRIENDS[id]
    const side = (picks) => picks.map((p) => B.petForBout(B.petDef(p.id, p.level)))
    const bout = B.newBout(side(team()), side(f.team.map((k) => ({ id: k, level: level() }))))
    fight = { id, bout, logs: [], mine: null, theirs: null, dueAt: Date.now() + TURN_MS }
    $('#desk').hidden = true; $('#town').hidden = true; $('#ask').hidden = true; $('#fight').hidden = false; game.pause(true)
    $('#title').textContent = `You vs ${f.name} · a minute a turn`
    stage.setTheme('pen')
    stage.setRibbon(`CRANKHOG PEN  ·  LIVE HALL  ·  YOU VS ${f.name.toUpperCase()}  ·  `)
    stage.setPets(B.stagePet(B.arenaPet(bout, 'a')), B.stagePet(B.arenaPet(bout, 'b')))
    $('#say').textContent = `${f.name} took the bout. Your move.`
    theirMove()
    clearInterval(tick); tick = setInterval(clock, 250)
    view()
  }
  function theirMove() {
    const f = fight
    setTimeout(() => { if (fight === f && !f.theirs && !f.bout.winner) { f.theirs = B.wildTurn(f.bout); $('#say').textContent = `${nameOf(f.id)} has gone.`; settle() } }, 2000 + Math.random() * 9000)
  }
  function clock() {
    if (!fight || fight.bout.winner || playing) return
    const left = Math.max(0, Math.ceil((fight.dueAt - Date.now()) / 1000))
    $('#grit').textContent = `Round ${fight.bout.round} · ${left} s left · Your Grit ${fight.bout.a.grit} / ${B.MAX_GRIT} · Their Grit ${fight.bout.b.grit} / ${B.MAX_GRIT}${fight.mine ? ` · waiting on ${nameOf(fight.id)}` : ''}`
    if (left === 0 && !fight.mine) {
      fight.bout = { ...fight.bout, winner: 'b' }
      $('#say').textContent = `Out of time: ${nameOf(fight.id)} wins the bout.`
      view()
    }
  }
  function view() {
    const b = fight.bout, pet = B.activePet(b.a)
    if (b.winner) {
      clearInterval(tick)
      if (!$('#say').textContent.startsWith('Out of time')) $('#say').textContent = b.winner === 'a' ? `You beat ${nameOf(fight.id)}.` : `${nameOf(fight.id)} won the bout.`
      $('#moves').innerHTML = ''
      return
    }
    const off = playing || !!fight.mine
    $('#moves').innerHTML = pet.moves.map((id) => { const m = B.moveById(id), why = B.turnProblem(b, 'a', { kind: 'move', moveId: id })
      return `<button class="mv" data-move="${id}" ${why || off ? 'disabled' : ''} title="${esc(why || '')}"><b>${esc(m.name)}</b> <span class="dim">${TYPE[m.type]}</span><br><span class="dim">${esc(m.does)}</span></button>` }).join('')
      + b.a.pets.map((p, i) => (i === b.a.active || p.legs <= 0 ? '' : `<button class="mv" data-swap="${i}" ${off ? 'disabled' : ''}><b>Swap to ${esc(p.name)}</b></button>`)).join('')
      + `<button class="mv" data-rest ${off ? 'disabled' : ''}><b>Rest</b><br><span class="dim">Grit back</span></button>`
    document.querySelectorAll('[data-move]').forEach((el) => (el.onclick = () => mine({ kind: 'move', moveId: el.dataset.move })))
    document.querySelectorAll('[data-swap]').forEach((el) => (el.onclick = () => mine({ kind: 'swap', to: +el.dataset.swap })))
    const rest = document.querySelector('[data-rest]'); if (rest) rest.onclick = () => mine({ kind: 'rest' })
    clock()
  }
  function mine(t) {
    if (!fight || fight.mine || playing) return
    fight.mine = t
    if (!fight.theirs) $('#say').textContent = `Picked. ${nameOf(fight.id)} can’t see it until they’ve gone too.`
    view(); settle()
  }
  async function settle() {
    const f = fight
    if (!f || !f.mine || !f.theirs || playing) return
    const before = f.bout
    const r = B.playTurns(before, f.mine, f.theirs)
    playing = true; view()
    await stage.play(B.arenaBeats(before, r.log, r.bout), 'a')
    stage.sync(B.stagePet(B.arenaPet(r.bout, 'a')), B.stagePet(B.arenaPet(r.bout, 'b')))
    playing = false
    if (fight !== f) return
    f.bout = r.bout; f.mine = null; f.theirs = null; f.dueAt = Date.now() + TURN_MS
    if (!r.bout.winner) { $('#say').textContent = `Round ${r.bout.round}. Your move.`; theirMove() }
    view()
  }
  $('#back').onclick = () => { fight = null; clearInterval(tick); $('#fight').hidden = true; $('#town').hidden = false; game.pause(false); $('#say').textContent = ''; banner() }
})()
