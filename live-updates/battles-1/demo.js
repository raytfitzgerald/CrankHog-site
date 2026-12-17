// Live demo of the pet battle rules: everything that decides a bout is the app's own
// core code (battles.js is src/core/battles bundled as-is). Only this page's UI is new.
(() => {
  const B = window.Battles
  const $ = (s) => document.querySelector(s)
  const PETS = [
    ['elder', 'Elder dragon', 'climb', [150, 145, 130, 115], 100000],
    ['phoenix', 'Phoenix', 'sprint', [125, 140, 105, 150], 150000],
    ['dragon', 'Dragon', 'climb', [130, 125, 115, 100], 60000],
    ['geese', 'Goose gang', 'sprint', [110, 125, 95, 125], 48000],
    ['ufo', 'UFO', 'spin', [105, 115, 110, 120], 33333],
    ['ghost', 'Friendly ghost', 'diesel', [115, 95, 115, 105], 23000],
    ['drone', 'Paparazzi drone', 'spin', [95, 105, 100, 130], 16000],
    ['ducks', 'Duck family', 'diesel', [120, 95, 110, 100], 14000],
    ['drake', 'Drake', 'climb', [105, 110, 95, 95], 45000],
    ['crab', 'Crab', 'climb', [110, 95, 125, 75], 5500],
    ['dog', 'Sausage dog', 'sprint', [90, 115, 85, 115], 2750],
    ['goose', 'The goose', 'sprint', [90, 110, 80, 110], 7500],
    ['pigeon', 'Pigeon', 'spin', [85, 85, 80, 110], 500],
    ['hatchling', 'Hatchling', 'climb', [75, 80, 70, 75], 30000],
  ]
  const SKILL = { climb: 'threshold-blast', sprint: 'breakaway', diesel: 'second-wind', spin: 'wall-of-legs' }
  const TYPE_NAME = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const movesOf = (t) => [...B.MOVES.filter((m) => m.type === t && m.kind !== 'skill' && !m.free).map((m) => m.id), SKILL[t]]
  const def = (row, level) => ({ id: row[0], name: row[1], type: row[2], base: { legs: row[3][0], punch: row[3][1], guard: row[3][2], snap: row[3][3] }, unlockMin: row[4], level, moves: movesOf(row[2]) })
  const img = (id) => `../../draftwork/pet-battles/pets/${id}-0.png`
  const FTP = 250

  let picked = ['dragon', 'ufo', 'dog']
  let foeBank = {}, bout = null, bank = {}, foeIds = [], log = [], live = false, clean = 1.0, ranked = false, level = 30

  // ---- team picker
  function picker() {
    $('#roster').innerHTML = PETS.map((r) => {
      const on = picked.includes(r[0])
      const st = B.statsAt(def(r, 1).base, ranked ? 50 : level, r[4])
      return `<button class="pk ${on ? 'on' : ''}" data-id="${r[0]}"><img src="${img(r[0])}" alt=""><b>${r[1]}</b><span class="chip t-${r[2]}">${TYPE_NAME[r[2]]}</span><span class="dim">Legs ${st.legs} · Punch ${st.punch} · Guard ${st.guard} · Snap ${st.snap}</span><span class="dim">Unlocks at ${r[4].toLocaleString()} min</span></button>`
    }).join('')
    document.querySelectorAll('.pk').forEach((b) => b.onclick = () => {
      const id = b.dataset.id
      if (picked.includes(id)) picked = picked.filter((x) => x !== id)
      else picked = [...picked, id].slice(-3)
      picker()
    })
    $('#lvl').textContent = ranked ? '50 (ranked)' : level
    $('#xp').textContent = `${Math.round(B.xpForLevel(level) / 60).toLocaleString()} h ridden together to get there`
  }
  $('#level').oninput = (e) => { level = +e.target.value; picker() }
  $('#ranked').onchange = (e) => { ranked = e.target.checked; picker() }

  // ---- bank from a made-up ride
  function rideFor(moves) {
    // 10 min easy, then each move's ask ridden at the middle of its band, 3 min easy between
    const s = []
    const easy = (n) => { for (let i = 0; i < n; i++) s.push({ watts: Math.round(FTP * 0.6 + (Math.random() - 0.5) * 10), rpm: 88 }) }
    easy(600)
    for (const id of moves) {
      const m = B.moveById(id)
      for (const p of m.ask) {
        const hi = p.hi ?? p.lo + 25
        const rpm = p.rpmMin ? p.rpmMin + 4 : p.rpmMax ? p.rpmMax - 5 : 92
        for (let i = 0; i < p.s; i++) s.push({ watts: Math.round((FTP * (p.lo + hi) / 2 / 100) + (Math.random() - 0.5) * 4), rpm })
        for (let i = 0; i < (p.restS ?? 0); i++) s.push({ watts: Math.round(FTP * 0.5), rpm: 85 })
      }
      easy(180)
    }
    easy(300)
    return s
  }
  function team() { return picked.map((id) => PETS.find((r) => r[0] === id)) }
  function allMyMoves() { return [...new Set(team().flatMap((r) => movesOf(r[2])))] }
  $('#ridebtn').onclick = () => {
    if (picked.length < 3) return say('Pick three pets first.')
    const ride = rideFor(allMyMoves())
    const r = B.bankRide(bank, ride, FTP, allMyMoves())
    bank = r.bank
    say(`Rode ${Math.round(ride.length / 60)} min. Banked ${r.banked.length} charge${r.banked.length === 1 ? '' : 's'}: ${r.banked.map((b) => `${B.moveById(b.moveId).name} at ${fmt(b.atS)} (Clean ${b.clean.toFixed(2)})`).join(', ') || 'none (all full)'}.`)
    drawBank()
    draw()
  }
  $('#fillbtn').onclick = () => { if (picked.length < 3) return say('Pick three pets first.'); bank = Object.fromEntries(allMyMoves().map((id) => [id, B.MAX_CHARGES])); say('Bank filled: 3 of every move (for testing).'); drawBank(); draw() }
  $('#emptybtn').onclick = () => { bank = {}; drawBank(); draw() }
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  function drawBank() {
    const ids = picked.length ? allMyMoves() : []
    $('#bank').innerHTML = ids.map((id) => `<span class="bk">${B.moveById(id).name} <b>${B.charges(bank, id)}/${B.MAX_CHARGES}</b></span>`).join('') || '<span class="dim">Pick a team to see its moves.</span>'
  }

  // ---- bout
  $('#startbtn').onclick = () => {
    if (picked.length < 3) return say('Pick three pets first.')
    const cap = ranked ? { level: B.RANKED_LEVEL } : {}
    const mine = team().map((r) => B.petForBout(def(r, level), cap))
    const pool = PETS.filter((r) => !picked.includes(r[0]))
    foeIds = pool.sort(() => Math.random() - 0.5).slice(0, 3).map((r) => r[0])
    const foes = foeIds.map((id) => B.petForBout(def(PETS.find((r) => r[0] === id), level), cap))
    bout = B.newBout(mine, foes)
    foeBank = Object.fromEntries([...new Set(foes.flatMap((p) => p.moves))].map((id) => [id, B.MAX_CHARGES]))
    log = [`Sam banked 3 of each of his moves, the most a move holds.`, `Bout on. Sam sends out ${foes.map((p) => p.name).join(', ')}.`]
    draw()
    $('#arena').scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  $('#live').onchange = (e) => { live = e.target.checked; $('#cleanrow').hidden = !live; draw() }
  $('#clean').oninput = (e) => { clean = +e.target.value; $('#cleanv').textContent = clean.toFixed(2) }

  function foeAction() {
    const side = bout.b
    const pet = B.activePet(side)
    const me = B.activePet(bout.a)
    const opts = pet.moves.filter((id) => B.canUse(side, id) && (B.moveById(id).free || B.charges(foeBank, id) > 0))
    if (!opts.length) return null
    const score = (id) => { const m = B.moveById(id); return m.power ? m.power * B.effectiveness(m.type, me.type) : m.kind === 'guard' ? 25 + (pet.legs < pet.stats.legs * 0.4 ? 40 : 0) : 30 }
    opts.sort((a, b) => score(b) - score(a))
    const id = Math.random() < 0.75 ? opts[0] : opts[Math.floor(Math.random() * opts.length)]
    foeBank = B.spend(foeBank, id) ?? foeBank
    return { moveId: id, clean: +(0.85 + Math.random() * 0.25).toFixed(2), overcooked: Math.random() < 0.1 }
  }

  function words(e) {
    const who = (s) => (s === 'a' ? 'Your' : "Sam's")
    const name = (s, id) => PETS.find((r) => r[0] === id)?.[1] ?? id
    switch (e.k) {
      case 'move': return `${who(e.side)} ${name(e.side, e.pet)} used ${B.moveById(e.move).name} (Clean ${e.clean.toFixed(2)}).`
      case 'rest': return `${who(e.side)} ${name(e.side, e.pet)} ${e.why === 'grit' ? 'had no Grit for it and rested' : 'rested'}.`
      case 'hit': return `  ${e.damage} damage${e.eff > 1 ? ', very effective' : e.eff < 1 ? ', not very effective' : ''}${e.blocked ? ' (guarded)' : ''}.`
      case 'reflect': return `  A quarter came back: ${e.damage}.`
      case 'heal': return `  Team healed ${e.amount} Legs.`
      case 'bonk': return `${who(e.side)} ${name(e.side, e.pet)} bonked.`
      case 'in': return `${who(e.side)} ${name(e.side, e.pet)} comes in.`
      case 'win': return e.side === 'a' ? 'You won the bout.' : 'Sam won the bout.'
      case 'effect': return null
    }
  }

  function use(id) {
    if (!bout || bout.winner) return
    let act
    if (live) act = { moveId: id, clean, overcooked: false }
    else {
      const left = B.spend(bank, id)
      if (!left) return say(`No ${B.moveById(id).name} banked. Ride it to bank one.`)
      bank = left
      act = { moveId: id, clean: 1 }
    }
    const r = B.playRound(bout, act, foeAction())
    bout = r.bout
    log.push(`Round ${bout.round - 1}`, ...r.log.map(words).filter(Boolean))
    drawBank()
    draw()
  }
  function rest() {
    if (!bout || bout.winner) return
    const r = B.playRound(bout, null, foeAction())
    bout = r.bout
    log.push(`Round ${bout.round - 1} (you rested)`, ...r.log.map(words).filter(Boolean))
    draw()
  }
  function swap(i) {
    if (!bout || bout.winner) return
    bout = B.swapIn(bout, 'a', i)
    rest()
  }
  function floor() {
    if (!bout || bout.winner) return
    const r = B.drainFloor(bout, 'a', 5)
    bout = r.bout
    log.push('5 s under the floor: 2 % of Legs a second.', ...r.log.map(words).filter(Boolean))
    draw()
  }

  function plate(side, pet, grit) {
    const pct = Math.round((pet.legs / pet.stats.legs) * 100)
    return `<div class="plate"><img src="${img(pet.id)}" alt=""><div><b>${pet.name}</b> <span class="dim">Lv ${pet.level}</span> <span class="chip t-${pet.type}">${TYPE_NAME[pet.type]}</span>
      <div class="hp"><i style="width:${pct}%;background:${pct < 25 ? 'var(--bad)' : pct < 50 ? 'var(--warn)' : 'var(--good)'}"></i></div>
      <div class="dim">Legs ${pet.legs} / ${pet.stats.legs} · Grit ${grit} / ${B.MAX_GRIT}</div>${side === 'b' ? `<div class="dim">Sam's bank: ${Object.values(foeBank).reduce((a, n) => a + n, 0)} charges left</div>` : ''}</div></div>`
  }
  function draw() {
    if (!bout) { $('#arena').innerHTML = '<p class="dim">Pick a team, bank some moves, then start a bout.</p>'; return }
    const me = B.activePet(bout.a), foe = B.activePet(bout.b)
    const moves = me.moves.map((id) => {
      const m = B.moveById(id)
      const cost = B.costOf(bout.a, m)
      const ch = B.charges(bank, id)
      const ok = B.canUse(bout.a, id) && (live || m.free || ch > 0) && !bout.winner
      return `<button class="mv" data-mv="${id}" ${ok ? '' : 'disabled'}><b>${m.name}</b> <span class="chip t-${m.type}">${TYPE_NAME[m.type]}</span><span class="dim">${m.does}</span><span class="dim">${cost} Grit${m.power ? ` · ${m.power} power` : ''} · ${live ? 'ride it' : m.free ? 'no charge needed' : `${ch} banked`}</span></button>`
    }).join('')
    const bench = bout.a.pets.map((p, i) => i === bout.a.active ? '' : `<button class="sw" data-sw="${i}" ${p.legs > 0 && !bout.winner ? '' : 'disabled'}>Swap to ${p.name} (${Math.round((p.legs / p.stats.legs) * 100)} %)</button>`).join('')
    $('#arena').innerHTML = `
      ${bout.winner ? `<div class="win ${bout.winner}">${bout.winner === 'a' ? 'You won the bout' : 'Sam won the bout'}</div>` : ''}
      <div class="sides">${plate('a', me, bout.a.grit)}<span class="vs">VS</span>${plate('b', foe, bout.b.grit)}</div>
      <div class="moves">${moves}</div>
      <div class="row">${bench}<button class="sw" data-rest>Rest (+2 Grit)</button>${live ? '<button class="sw warn" data-floor>Sit up under the floor for 5 s</button>' : ''}</div>
      <div class="log">${log.slice(-40).map((l) => `<div>${l}</div>`).join('')}</div>`
    document.querySelectorAll('[data-mv]').forEach((b) => b.onclick = () => use(b.dataset.mv))
    document.querySelectorAll('[data-sw]').forEach((b) => b.onclick = () => swap(+b.dataset.sw))
    document.querySelector('[data-rest]').onclick = rest
    const fl = document.querySelector('[data-floor]'); if (fl) fl.onclick = floor
    const lg = $('.log'); lg.scrollTop = lg.scrollHeight
  }
  function say(t) { $('#msg').textContent = t }

  picker(); drawBank(); draw()
})()
