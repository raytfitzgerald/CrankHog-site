// Catching on one phone. Who turns up, the wild fight, the pen and the Hog ball
// are the app's own core code (battles.js, src/core/battles/catching.ts). The
// piggy bank and the Trough are stand-ins.
(() => {
  const B = window.Battles
  const $ = (s) => document.querySelector(s)
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const img = (id) => `../../draftwork/pet-battles/pets/${id.replace('pet.', '')}-0.png`
  const LOOK = { plain: '', collar: 'in a collar', bandana: 'in a bandana', bell: 'with a bell', bow: 'with a bow', cap: 'in a cap', scarf: 'in a scarf' }
  let s
  function reset() {
    s = { now: Date.parse('2026-12-18T12:00:00Z'), pen: B.EMPTY_PEN, team: [], bank: {}, balls: 0, hogbucks: 1000, rides: 0, fighting: null, said: '', lastMet: null }
    draw()
  }
  const picks = () => s.team.map((uid) => s.pen.pets.find((p) => p.uid === uid)).filter(Boolean).map(B.pickOf)
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const left = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min` }

  function ride() {
    const km = +$('#km').value
    s.rides++
    s.now += 3 * 3600e3
    const id = `demo-ride-${s.rides}-${Math.random().toString(36).slice(2, 8)}`
    const wasT = Object.keys(s.pen.tired ?? {}).length
    const r = B.penAfterRide(s.pen, { id, km, endedAt: s.now, real: true, movingMin: km * 2.4 }, +$('#minutes').value, picks(), s.now)
    s.pen = r.pen
    const kind = r.met && B.petKind(r.met.kind)
    s.said = (wasT && !s.pen.tired && km * 2.4 >= B.TIRED_RIDE_MIN ? 'Your team is rested. ' : '') + (km < B.ENCOUNTER_FROM_KM ? `A ${km} km ride. Nothing comes out before 10 km.` : kind ? `A wild ${kind.name} came out at ${r.met.atKm} km and followed you home.` : `A ${km} km ride. Nothing turned up this time.`)
    draw()
  }
  const plate = (pet, grit, label) => {
    const pct = Math.round((Math.max(0, pet.legs) / pet.stats.legs) * 100)
    return `<div class="plate"><img src="${img(pet.id)}" alt=""><div><b>${esc(label)} ${esc(pet.name)}</b> <span class="dim">${TYPE[pet.type]}</span>
      <div class="hp"><i style="width:${pct}%;background:var(--${pct < 25 ? 'bad' : pct < 50 ? 'warn' : 'good'})"></i></div>
      <span class="dim">Legs ${Math.max(0, pet.legs)} / ${pet.stats.legs} · Grit ${grit} / ${B.MAX_GRIT}</span></div></div>`
  }
  function words(e) {
    const nm = (id) => B.petKind(id)?.name ?? id
    const who = (side) => (side === 'a' ? 'Your' : 'The wild')
    switch (e.k) {
      case 'move': return `${who(e.side)} ${nm(e.pet)} used ${B.moveById(e.move)?.name ?? e.move}.`
      case 'rest': return `${who(e.side)} ${nm(e.pet)} rested.`
      case 'hit': return `  ${e.damage} damage${e.eff > 1 ? ', very effective' : e.eff < 1 ? ', not very effective' : ''}.`
      case 'bonk': return `${who(e.side)} ${nm(e.pet)} bonked.`
      case 'in': return `${who(e.side)} ${nm(e.pet)} comes in.`
      case 'win': return e.side === 'a' ? 'You won.' : 'It beat your team.'
      default: return null
    }
  }
  function fightHtml(e) {
    const r = B.replayWild(e)
    if (!r) return ''
    const b = r.bout
    const me = b.a
    const pet = B.activePet(me)
    const moves = pet.moves.map((id) => {
      const m = B.moveById(id)
      const why = B.turnProblem(b, 'a', { kind: 'move', moveId: id }, s.bank)
      return `<button class="mv" data-move="${id}" ${why ? `disabled title="${esc(why)}"` : ''}><b>${m.name}</b> <span class="dim">${TYPE[m.type]}</span><br><span class="dim">${B.costOf(me, m)} Grit${m.power ? ` · ${m.power} power` : ''} · ${m.free ? 'free' : `${B.charges(s.bank, id)} banked`}</span></button>`
    }).join('')
    const swaps = me.pets.map((p, i) => (i === me.active ? '' : `<button class="btn" data-swap="${i}" ${p.legs <= 0 ? 'disabled' : ''}>Swap to ${esc(p.name)}</button>`)).join('')
    const log = r.logs.flatMap((l, i) => [`Round ${i + 1}`, ...l.map(words).filter(Boolean)]).slice(-40).join('\n')
    return `<h3>Round ${b.round}</h3>${plate(B.activePet(b.b), b.b.grit, 'The wild')}${plate(pet, me.grit, 'Your')}
      <div class="moves">${moves}</div><div class="row">${swaps}<button class="btn" data-rest>Rest</button></div>${log ? `<div class="log">${esc(log)}</div>` : ''}`
  }
  function draw() {
    const open = s.pen.encounters.filter((e) => B.isOpen(e, s.now))
    const hasStarter = s.pen.pets.some((p) => p.uid === 'starter')
    const banked = Object.values(s.bank).reduce((a, n) => a + n, 0)
    let h = `<div class="say">${esc(s.said)}</div><p class="dim">${s.hogbucks} Hogbucks · ${s.balls} Hog ball${s.balls === 1 ? '' : 's'} <button class="btn" id="buy">Buy a Hog ball (150)</button> · ${banked} charges banked</p>`
    if (!hasStarter) {
      h += `<h3>Pick your starter (joins at level ${B.STARTER_LEVEL})</h3><div class="pick">${B.STARTERS.map((id) => { const k = B.petKind(id); return `<button class="pk" data-starter="${id}"><img src="${img(id)}" alt=""><span>${k.name}</span><span class="dim">${TYPE[k.type]}</span></button>` }).join('')}</div>`
    }
    if (open.length) {
      h += `<h3>Followed you home</h3>` + open.map((e) => {
        const k = B.petKind(e.kind)
        const won = e.state === 'won'
        return `<div class="wild"><img src="${img(e.kind)}" alt=""><div style="flex:1"><b>A wild ${k.name}</b> <span class="dim">${TYPE[k.type]} · came out at ${e.atKm} km · ${left(e.endsAt - s.now)} left</span></div>
          ${won ? `<input placeholder="${k.name}" maxlength="24" data-name="${e.rideId}" style="width:9em"><button class="btn" data-keep="${e.rideId}">Keep it with a Hog ball</button>` : `<button class="btn" data-fight="${e.rideId}" ${s.team.length === 3 ? '' : 'disabled title="Pick your three first"'}>${s.fighting === e.rideId ? 'Start over' : e.turns.length ? 'Carry on' : 'Fight'}</button>`}
          <button class="btn" data-go="${e.rideId}">Let it go</button></div>`
      }).join('')
    }
    const f = open.find((e) => e.rideId === s.fighting && e.state === 'open')
    if (f) h += fightHtml(f)
    h += `<h3>Your pen</h3>`
    h += s.pen.pets.length ? `<p class="dim">Tap three to bring them.</p><div class="pick">${s.pen.pets.map((p) => { const k = B.petKind(p.kind); return `<button class="pk ${s.team.includes(p.uid) ? 'on' : ''}" data-team="${p.uid}" ${B.isTired(s.pen, p.uid) ? 'disabled title="Tired: ride 20 minutes"' : ''}><img src="${img(p.kind)}" alt=""><span><b>${esc(p.name)}</b></span><span class="dim">${p.name === k.name ? "" : k.name + " · "}Lv ${B.levelForXp(p.xp)} ${LOOK[p.look]}</span>${B.isTired(s.pen, p.uid) ? '<span class="dim">Tired: ride 20 min</span>' : ''}</button>` }).join('')}</div>` : '<p class="dim">Nobody yet.</p>'
    if (s.pen.pets.length && s.pen.pets.length < 3) h += `<p class="dim">You need three to fight. In the app a development build lends you more; here, the demo lends you two more starters.</p><button class="btn" id="lend">Lend me two</button>`
    const seen = s.pen.encounters.filter((e) => !B.isOpen(e, s.now) && e.state !== 'caught').length
    if (seen) h += `<p class="dim">${seen} wandered off or let go.</p>`
    $('#phone').innerHTML = h
  }
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('button')
    if (!t) return
    s.said = ''
    const d = t.dataset
    if (t.id === 'buy') { if (s.hogbucks >= 150) { s.hogbucks -= 150; s.balls++ } else s.said = 'Not enough Hogbucks.' }
    if (t.id === 'lend') {
      for (const id of B.STARTERS.filter((k) => !s.pen.pets.some((p) => p.kind === k)).slice(0, 2)) {
        const c = { uid: `lent-${id}`, kind: id, name: B.defaultName(s.pen.pets, id), look: B.nextLook(s.pen.pets, id), xp: B.xpForLevel(B.STARTER_LEVEL), caughtAt: s.now }
        s.pen = { ...s.pen, pets: [...s.pen.pets, c] }
      }
    }
    if (d.starter) { s.pen = B.pickStarter(s.pen, d.starter, s.now).pen; s.team = ['starter'] }
    if (d.team) s.team = s.team.includes(d.team) ? s.team.filter((u) => u !== d.team) : [...s.team, d.team].slice(-3)
    if (d.fight) {
      const e = s.pen.encounters.find((x) => x.rideId === d.fight)
      if (s.fighting === d.fight || !e.turns.length) s.pen = { ...s.pen, encounters: s.pen.encounters.map((x) => (x === e ? B.fightWith(x, picks()) : x)) }
      s.fighting = d.fight
    }
    if (d.go) s.pen = B.letGo(s.pen, d.go)
    if (d.keep) {
      if (s.balls <= 0) s.said = 'You need a Hog ball. Buy one above.'
      else {
        const r = B.keepCaught(s.pen, d.keep, s.now, document.querySelector(`[data-name="${d.keep}"]`)?.value)
        if (r.problem) s.said = r.problem
        else { s.balls--; s.pen = r.pen; s.said = `${r.caught.name} joined your pen at level ${B.levelForXp(r.caught.xp)}.` }
      }
    }
    if (d.move || d.swap !== undefined || 'rest' in d) {
      const turn = d.move ? { kind: 'move', moveId: d.move } : d.swap !== undefined ? { kind: 'swap', to: +d.swap } : { kind: 'rest' }
      const e = s.pen.encounters.find((x) => x.rideId === s.fighting)
      const r = B.takeWildTurn(e, turn, s.bank, s.now)
      if (r.problem) s.said = r.problem
      else {
        if (turn.kind === 'move') s.bank = B.spend(s.bank, turn.moveId) ?? s.bank
        s.pen = { ...s.pen, encounters: s.pen.encounters.map((x) => (x === e ? r.encounter : x)) }
        if (r.encounter.state === 'won') { s.said = 'You beat it. Keep it with a Hog ball.'; s.fighting = null }
        if (r.lost) {
          s.pen = B.tireTeam(s.pen, s.team, s.now)
          s.team = []
          s.fighting = null
          s.said = 'It beat your team. They’re worn out until you ride 20 minutes (any ride over about 8 km here), then try again before it wanders off.'
        }
      }
    }
    draw()
  })
  $('#ride').onclick = (ev) => { ev.stopPropagation(); ride() }
  $('#bank').onclick = (ev) => { ev.stopPropagation(); for (const id of B.BANKABLE) s.bank = { ...s.bank, [id]: Math.min(B.MAX_CHARGES, B.charges(s.bank, id) + 1) }; s.said = 'A ride banked one charge of every move.'; draw() }
  $('#later').onclick = (ev) => { ev.stopPropagation(); s.now += 12 * 3600e3; s.said = 'Twelve hours later.'; draw() }
  $('#reset').onclick = (ev) => { ev.stopPropagation(); reset() }
  reset()
})()
