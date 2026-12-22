// The town on its own page. Walking, the map, the people and the fights are the app's own code (battles.js is built
// from the pet-battles branch); only this glue and the badge list kept in this browser are the demo's.
(() => {
  const B = window.Battles
  const $ = (q) => document.querySelector(q)
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const opts = (list) => list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')
  const pets = B.PET_KINDS.map((k) => [k.id, k.name])
  ;['#p1', '#p2', '#p3'].forEach((q, i) => { $(q).innerHTML = opts(pets); $(q).value = ['pet.dog', 'pet.crab', 'pet.pigeon'][i] })
  const team = () => { const l = Math.max(1, Math.min(100, +$('#lvl').value || 1)); return ['#p1', '#p2', '#p3'].map((q) => ({ id: $(q).value, level: l })) }
  const KEY = 'crankhog.demo.townBadges'
  let badges = {}
  try { badges = JSON.parse(localStorage.getItem(KEY) || '{}') } catch { badges = {} }
  const showBadges = () => { $('#badges').textContent = `${Object.keys(badges).length} of ${B.GYMS.length} badges` }
  showBadges()

  // the town
  const talk = $('#talk')
  const game = new B.HubGame($('#map'), (t) => say(t))
  // you walk the town as your own avatar (in the app, your Locker look; here the default)
  const KITS = [['Default kit', {}], ['Aero, hoops and shades', { jersey: 'jersey.hoops', helmet: 'helmet.aero', eyewear: 'eyewear.classic' }], ['Skeleton rider', { jersey: 'jersey.skeleton' }], ['Hog rider', { jersey: 'jersey.hog-rider' }],
    ...['tourist', 'farmer', 'suit', 'banana', 'hotdog', 'dino', 'astro', 'jester', 'hogsuit', 'chef', 'lifeguard'].map((c) => [c[0].toUpperCase() + c.slice(1) + ' costume', { jersey: 'jersey.' + c }])]
  const kit = document.getElementById('kit')
  KITS.forEach(([name], i) => kit.add(new Option(name, String(i))))
  const wear = () => game.setLook('you', B.resolveLook({ ...B.DEFAULT_OUTFIT, ...KITS[Number(kit.value)][1] }, '#1e59cd'))
  kit.addEventListener('change', () => { wear(); kit.blur() })
  wear()
  function say(t) {
    const a = t.action
    let label = null, shut = false
    if (a) {
      if (a.k === 'trainer') label = 'Practice fight'
      if (a.k === 'gym') { label = a.gymId in badges ? 'Fight again' : 'Fight'; shut = !B.gymOpen({ badges, run: null }, a.gymId) }
      if (a.k === 'pen') label = 'Your pets'
      if (a.k === 'board') label = 'Leaderboard'
      if (a.k === 'desk') label = 'Ask about live bouts'
    }
    talk.innerHTML = `${t.name ? `<div class="who">${esc(t.name)}</div>` : ''}<p>${esc(t.says)}</p>${shut ? '<p class="dim">Beat the gym before this one first.</p>' : ''}<p class="dim" id="note"></p>`
      + `<div class="row" style="margin:0">${label ? `<button class="btn" id="take" ${shut ? 'disabled' : ''}>${esc(label)}</button>` : ''}<button class="btn" id="close">${a ? 'Not now' : 'OK'}</button></div>`
    talk.hidden = false
    game.pause(true)
    const close = () => { talk.hidden = true; game.pause(false); off() }
    const take = () => {
      if (!a || shut) return close()
      if (a.k === 'trainer') { close(); startPractice(a.trainerId) }
      else if (a.k === 'gym') { close(); startGym(a.gymId) }
      else if (a.k === 'pen') $('#note').textContent = 'In the app this is where you pick your three and see who you’ve caught. For this demo, pick them at the top of the page.'
      else if (a.k === 'board') $('#note').textContent = 'In the app this opens the leaderboard: you and your friends by rating and wins.'
      else $('#note').textContent = 'Coming next: who’s online, challenges at this desk, and a quick clock so you fight there and then.'
    }
    $('#close').onclick = close
    if ($('#take')) $('#take').onclick = take
    // Space or Enter takes the offer, Esc walks away (the key that opened it has to come up first)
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

  // the fights
  const stage = B.createArena($('#cv'), { theme: 'pen', petView: B.stagePet, moveName: (id) => B.moveById(id)?.name })
  let speed = 1
  $('#spd').onclick = () => { speed = speed === 4 ? 1 : speed * 2; $('#spd').textContent = `${speed}x`; stage.setSpeed(speed) }
  let fight = null, playing = false
  const replay = () => (fight.kind === 'gym' ? B.replayGym(fight.run) : B.replayPractice(fight.run))
  const problem = (b, t) => B.turnProblem(b, 'a', t)
  function open(title, theme, ribbon, line) {
    $('#town').hidden = true; $('#fight').hidden = false; game.pause(true)
    $('#title').textContent = title
    stage.setTheme(theme); stage.setRibbon(ribbon)
    const b = replay().bout
    stage.setPets(B.stagePet(B.arenaPet(b, 'a')), B.stagePet(B.arenaPet(b, 'b')))
    $('#say').textContent = line
    view()
  }
  function startPractice(id) {
    const tr = B.trainerById(id)
    fight = { kind: 'practice', who: tr, run: { trainerId: id, team: team(), turns: [] } }
    open(`Practice with ${tr.name}`, tr.arena, `PRACTICE  ·  ${tr.name.toUpperCase()}  ·  NOTHING ON IT  ·  `, `${tr.name}: “${tr.says}”`)
  }
  function startGym(id) {
    const g = B.gymById(id)
    fight = { kind: 'gym', who: g, run: { gymId: id, team: team(), turns: [] } }
    open(`${g.leader}, ${g.place}`, g.arena, `${g.leader.toUpperCase()}  ·  ${g.place.toUpperCase()}  ·  GYM LEADER  ·  `, `${g.leader}: “${g.says}”`)
  }
  function view() {
    const b = replay().bout, pet = B.activePet(b.a)
    if (b.winner) {
      const won = b.winner === 'a'
      if (fight.kind === 'gym' && won) { badges[fight.who.id] = Date.now(); localStorage.setItem(KEY, JSON.stringify(badges)); showBadges() }
      $('#say').textContent = fight.kind === 'gym'
        ? (won ? `You beat ${fight.who.leader}. Badge won: ${fight.who.place}.` : `${fight.who.leader} beat your team. In the app they'd be worn out until a 20-minute ride.`)
        : (won ? `You won. ${fight.who.name}: “${fight.who.lost}”` : `${fight.who.name} won. “${fight.who.won}”`)
      $('#moves').innerHTML = ''
      return
    }
    $('#moves').innerHTML = pet.moves.map((id) => { const m = B.moveById(id), why = problem(b, { kind: 'move', moveId: id })
      return `<button class="mv" data-move="${id}" ${why || playing ? 'disabled' : ''} title="${esc(why || '')}"><b>${esc(m.name)}</b> <span class="dim">${TYPE[m.type]}</span><br><span class="dim">${esc(m.does)}</span></button>` }).join('')
      + b.a.pets.map((p, i) => (i === b.a.active || p.legs <= 0 ? '' : `<button class="mv" data-swap="${i}" ${playing ? 'disabled' : ''}><b>Swap to ${esc(p.name)}</b></button>`)).join('')
      + `<button class="mv" data-rest ${playing ? 'disabled' : ''}><b>Rest</b><br><span class="dim">Grit back</span></button>`
    $('#grit').textContent = `Your Grit ${b.a.grit} / ${B.MAX_GRIT} · Their Grit ${b.b.grit} / ${B.MAX_GRIT} · Round ${b.round}`
    document.querySelectorAll('[data-move]').forEach((el) => (el.onclick = () => turn({ kind: 'move', moveId: el.dataset.move })))
    document.querySelectorAll('[data-swap]').forEach((el) => (el.onclick = () => turn({ kind: 'swap', to: +el.dataset.swap })))
    const rest = document.querySelector('[data-rest]'); if (rest) rest.onclick = () => turn({ kind: 'rest' })
  }
  async function turn(t) {
    if (!fight || playing) return
    const before = replay()
    fight.run = { ...fight.run, turns: [...fight.run.turns, t] }
    const after = replay()
    playing = true; view()
    await stage.play(B.arenaBeats(before.bout, after.logs[after.logs.length - 1] || [], after.bout), 'a')
    stage.sync(B.stagePet(B.arenaPet(after.bout, 'a')), B.stagePet(B.arenaPet(after.bout, 'b')))
    playing = false; view()
  }
  $('#back').onclick = () => { fight = null; $('#fight').hidden = true; $('#town').hidden = false; game.pause(false); $('#say').textContent = '' }
})()
