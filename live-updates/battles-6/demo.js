// The arena on its own page. The rules, the leaders' turns and the beats are the app's own core code; the arena and
// the pets' drawings are the app's own too (battles.js is built from the pet-battles branch).
(() => {
  const B = window.Battles
  const $ = (q) => document.querySelector(q)
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const opts = (list) => list.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')
  const pets = B.PET_KINDS.map((k) => [k.id, k.name])
  ;['#p1', '#p2', '#p3'].forEach((q, i) => { $(q).innerHTML = opts(pets); $(q).value = ['pet.dog', 'pet.crab', 'pet.pigeon'][i] })
  $('#gym').innerHTML = opts(B.GYMS.map((g) => [g.id, `${g.leader}, ${g.place} (Lv ${g.level})`]))
  $('#arena').innerHTML = opts([['', 'The gym’s own'], ...B.ARENA_THEMES.map((t) => [t.id, t.name])])
  const stage = B.createArena($('#cv'), { theme: 'pen', petView: B.stagePet, moveName: (id) => B.moveById(id)?.name })
  let speed = 1
  $('#spd').onclick = () => { speed = speed === 4 ? 1 : speed * 2; $('#spd').textContent = `${speed}x`; stage.setSpeed(speed) }
  let run = null, shown = null, playing = false

  function view() {
    const r = run && B.replayGym(run)
    if (!r) { $('#moves').innerHTML = ''; $('#grit').textContent = ''; return }
    const b = r.bout, pet = B.activePet(b.a)
    if (b.winner) { $('#say').textContent = b.winner === 'a' ? 'You beat the leader.' : 'The leader won. Pick again and have another go.'; $('#moves').innerHTML = ''; return }
    $('#moves').innerHTML = pet.moves.map((id) => { const m = B.moveById(id), why = B.turnProblem(b, 'a', { kind: 'move', moveId: id })
      return `<button class="mv" data-move="${id}" ${why || playing ? 'disabled' : ''} title="${esc(why || '')}"><b>${esc(m.name)}</b> <span class="dim">${TYPE[m.type]}</span><br><span class="dim">${esc(m.does)}</span></button>` }).join('')
      + b.a.pets.map((p, i) => (i === b.a.active || p.legs <= 0 ? '' : `<button class="mv" data-swap="${i}" ${playing ? 'disabled' : ''}><b>Swap to ${esc(p.name)}</b></button>`)).join('')
      + `<button class="mv" data-rest ${playing ? 'disabled' : ''}><b>Rest</b><br><span class="dim">Grit back</span></button>`
    $('#grit').textContent = `Your Grit ${b.a.grit} / ${B.MAX_GRIT} · Their Grit ${b.b.grit} / ${B.MAX_GRIT} · Round ${b.round}`
    document.querySelectorAll('[data-move]').forEach((el) => (el.onclick = () => turn({ kind: 'move', moveId: el.dataset.move })))
    document.querySelectorAll('[data-swap]').forEach((el) => (el.onclick = () => turn({ kind: 'swap', to: +el.dataset.swap })))
    const rest = document.querySelector('[data-rest]'); if (rest) rest.onclick = () => turn({ kind: 'rest' })
  }
  async function turn(t) {
    if (!run || playing) return
    const before = B.replayGym(run)
    run = { ...run, turns: [...run.turns, t] }
    const after = B.replayGym(run)
    playing = true; view()
    await stage.play(B.arenaBeats(before.bout, after.logs[after.logs.length - 1] || [], after.bout), 'a')
    stage.sync(B.stagePet(B.arenaPet(after.bout, 'a')), B.stagePet(B.arenaPet(after.bout, 'b')))
    playing = false; view()
  }
  function start() {
    const lvl = Math.max(1, Math.min(100, +$('#lvl').value || 1))
    const g = B.gymById($('#gym').value)
    run = { gymId: g.id, team: ['#p1', '#p2', '#p3'].map((q) => ({ id: $(q).value, level: lvl })), turns: [] }
    stage.setTheme($('#arena').value || g.arena)
    stage.setRibbon(`${g.leader.toUpperCase()}  ·  ${g.place.toUpperCase()}  ·  GYM LEADER  ·  `)
    const b = B.replayGym(run).bout
    stage.setPets(B.stagePet(B.arenaPet(b, 'a')), B.stagePet(B.arenaPet(b, 'b')))
    $('#say').textContent = `${g.leader}: “${g.says}”`
    view()
  }
  // every move once: a pet of the move's type uses it on a crab that only rests
  async function reel() {
    if (playing) return
    run = null; view(); playing = true
    stage.setTheme($('#arena').value || 'pen'); stage.setRibbon('EVERY MOVE  ·  ')
    const lvl = 40
    for (const m of B.MOVES) {
      const kind = m.free ? 'pet.ducks' : B.PET_KINDS.find((k) => k.type === m.type).id
      const mine = { ...B.petForBout(B.petDef(kind, lvl)), moves: [m.id] }
      const foe = B.petForBout(B.petDef('pet.crab', lvl))
      let bout = B.newBout([mine], [foe]); bout = { ...bout, a: { ...bout.a, grit: B.MAX_GRIT } }
      stage.setPets(B.stagePet(B.arenaPet(bout, 'a')), B.stagePet(B.arenaPet(bout, 'b')))
      $('#say').textContent = `${m.name}: ${m.does}`
      const r = B.playRound(bout, { moveId: m.id, clean: 1 }, null)
      await stage.play(B.arenaBeats(bout, r.log.filter((e) => e.k !== 'win' && e.k !== 'in' && e.k !== 'bonk'), { ...r.bout, winner: null }), 'a')
    }
    $('#say').textContent = 'That’s all 21.'; playing = false
  }
  $('#go').onclick = start
  $('#reel').onclick = reel
  start()
})()
