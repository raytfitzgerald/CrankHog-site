// Two phones playing one head-to-head bout. The bout, turns, checks and replay are the
// app's own core code (battles.js). The "server" below stands in for the database
// functions on the pet-battles branch (pet_bout_ask, _answer, _turn, _result, _timeout,
// my_pet_bouts) and keeps the same rules: a side's turn is hidden until both are in.
(() => {
  const B = window.Battles
  const $ = (s, el = document) => el.querySelector(s)
  const TYPE_NAME = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const img = (id) => `../../draftwork/pet-battles/pets/${id.replace('pet.', '')}-0.png`
  const NAME = { ray: 'Ray', sam: 'Sam' }
  const fullBank = () => Object.fromEntries(B.BANKABLE.map((id) => [id, 2]))

  // ---- stand-in database
  let now, bout, turns, events, phones
  function reset() {
    now = Date.parse('2026-12-18T12:00:00Z')
    bout = null
    turns = []
    events = []
    phones = {
      ray: { team: ['pet.dragon', 'pet.ufo', 'pet.dog'], level: 30, bank: fullBank(), msg: '' },
      sam: { team: ['pet.ghost', 'pet.crab', 'pet.goose'], level: 30, bank: fullBank(), msg: '' },
    }
    draw()
  }
  const team = (p) => p.team.map((id) => ({ id, level: p.level }))
  const db = {
    ask(me, friend, t, ranked) {
      bout = { id: 'b1', a: me, b: friend, a_team: t, b_team: null, ranked, turn_s: +$('#clock').value, status: 'asked', round: 1, due_at: now + 7 * 864e5, winner: null, ended: null, a_says: null, b_says: null }
      events.push(`${NAME[me]} asked ${NAME[friend]} for a bout`)
    },
    answer(me, t) {
      if (bout.b !== me || bout.status !== 'asked') throw new Error("That bout isn't waiting on you.")
      Object.assign(bout, t ? { b_team: t, status: 'on', due_at: now + bout.turn_s * 1000 } : { status: 'declined' })
      events.push(t ? `${NAME[me]} took the bout` : `${NAME[me]} turned it down`)
    },
    turn(me, round, t) {
      const side = bout.a === me ? 'a' : 'b'
      if (bout.status !== 'on' || bout.a_says || bout.b_says) throw new Error('That bout is over.')
      if (bout.due_at < now) throw new Error('Time ran out on this turn.')
      if (round !== bout.round) throw new Error('That round has been played.')
      if (turns.some((x) => x.round === round && x.side === side)) throw new Error("You've already gone this round.")
      turns.push({ round, side, turn: t })
      events.push(`round ${round}: ${NAME[me]}'s turn is in (hidden)`)
      if (turns.filter((x) => x.round === round).length === 2) { bout.round++; bout.due_at = now + bout.turn_s * 1000; events.push(`round ${round}: both in, both turns shown, round ${bout.round} starts`) }
    },
    result(me, winner) {
      if (bout.status !== 'on') return bout.status
      bout[bout.a === me ? 'a_says' : 'b_says'] = winner
      if (bout.a_says && bout.b_says) Object.assign(bout, bout.a_says === bout.b_says ? { status: 'over', winner: bout.a_says, ended: 'won' } : { status: 'disputed' })
      events.push(`${NAME[me]}'s phone says ${NAME[winner === 'a' ? bout.a : bout.b]} won${bout.status === 'over' ? '; both agree, bout over' : ''}`)
      return bout.status
    },
    timeout() {
      if (!bout || !['asked', 'on'].includes(bout.status) || bout.due_at >= now) return
      if (bout.status === 'asked') { bout.status = 'gone'; events.push('nobody answered in a week: the ask goes'); return }
      const went = turns.filter((x) => x.round === bout.round).map((x) => x.side)
      if (went.length === 1) Object.assign(bout, { status: 'over', winner: went[0], ended: 'timeout' })
      else bout.status = 'gone'
      events.push(went.length === 1 ? `time ran out: ${NAME[bout[went[0]]]} went, so ${NAME[bout[went[0]]]} wins` : 'time ran out with nobody gone: no winner')
    },
    mine(me) {
      if (!bout) return []
      const side = bout.a === me ? 'a' : 'b'
      const rounds = []
      for (let r = 1; r < bout.round; r++) rounds.push([turns.find((x) => x.round === r && x.side === 'a').turn, turns.find((x) => x.round === r && x.side === 'b').turn])
      const mine = turns.find((x) => x.round === bout.round && x.side === side)
      return B.readBoutRows([{ ...bout, due_at: new Date(bout.due_at).toISOString(), rounds, mine: mine ? mine.turn : null, theirs_in: turns.some((x) => x.round === bout.round && x.side !== side) }])
    },
  }

  // ---- a phone
  function act(me, f) {
    try { f(); phones[me].msg = '' } catch (e) { phones[me].msg = e.message }
    draw()
  }
  function words(e, mySide, them) {
    const who = (s) => (s === mySide ? 'Your' : `${them}'s`)
    const nm = (id) => B.petKind(id)?.name ?? id
    switch (e.k) {
      case 'move': return `${who(e.side)} ${nm(e.pet)} used ${B.moveById(e.move).name}.`
      case 'rest': return `${who(e.side)} ${nm(e.pet)} rested.`
      case 'hit': return `  ${e.damage} damage${e.eff > 1 ? ', very effective' : e.eff < 1 ? ', not very effective' : ''}${e.blocked ? ' (guarded)' : ''}.`
      case 'reflect': return `  A quarter came back: ${e.damage}.`
      case 'heal': return `  Team healed ${e.amount} Legs.`
      case 'bonk': return `${who(e.side)} ${nm(e.pet)} bonked.`
      case 'in': return `${who(e.side)} ${nm(e.pet)} comes in.`
      case 'win': return e.side === mySide ? 'You won the bout.' : `${them} won the bout.`
      default: return null
    }
  }
  function plate(pet, grit, label) {
    const pct = Math.round((pet.legs / pet.stats.legs) * 100)
    return `<div class="plate"><img src="${img(pet.id)}" alt=""><div><b>${label} ${pet.name}</b> <span class="dim">Lv ${pet.level}</span> <span class="chip t-${pet.type}">${TYPE_NAME[pet.type]}</span>
      <div class="hp"><i style="width:${pct}%;background:${pct < 25 ? 'var(--bad)' : pct < 50 ? 'var(--warn)' : 'var(--good)'}"></i></div>
      <div class="dim">Legs ${pet.legs} / ${pet.stats.legs} · Grit ${grit} / ${B.MAX_GRIT}</div></div></div>`
  }
  function picker(me) {
    const p = phones[me]
    return `<div class="pick">${B.PET_KINDS.map((k) => `<button class="pk ${p.team.includes(k.id) ? 'on' : ''}" data-pick="${k.id}"><img src="${img(k.id)}" alt=""><span>${k.name}</span><span class="chip t-${k.type}">${TYPE_NAME[k.type]}</span></button>`).join('')}</div>
      <label class="dim">Level <input type="range" min="1" max="100" value="${p.level}" data-level> <b>${p.level}</b></label>`
  }
  function phone(me) {
    const p = phones[me], el = $(`#p-${me}`), friend = me === 'ray' ? 'sam' : 'ray', them = NAME[friend]
    const row = db.mine(me)[0]
    const view = row ? B.boutView(row, me) : null
    let html = `<h3>${NAME[me]}'s phone</h3>`
    if (!row || ['declined', 'gone'].includes(row.status) && !view?.bout) {
      html += `<div class="status">${row ? (row.status === 'declined' ? `${them} turned it down.` : 'That bout went: nobody played.') : 'No bout yet.'}</div>
        ${picker(me)}<div class="row"><button class="btn pri" data-ask>Ask ${them} for a bout</button></div>`
    } else if (view.next === 'answer') {
      html += `<div class="status go">${them} wants a bout${row.ranked ? ' (ranked)' : ''}. Pick your three.</div>${picker(me)}
        <div class="row"><button class="btn pri" data-take>Take it</button><button class="btn" data-decline>Turn it down</button></div>`
    } else if (!view.bout) {
      html += `<div class="status wait">Waiting on ${them} to answer.</div>`
    } else {
      const b = view.bout, mine = b[view.side], theirs = b[view.side === 'a' ? 'b' : 'a']
      const left = Math.max(0, (row.dueAt - now) / 1000), due = left >= 3600 ? `${Math.round(left / 3600)} h` : left >= 60 ? `${Math.round(left / 60)} min` : `${Math.round(left)} s`
      const st = row.status === 'over' ? (row.winner === view.side ? `You won${row.ended === 'timeout' ? ` (${them} ran out of time)` : ''}.` : `${them} won${row.ended === 'timeout' ? ' (you ran out of time)' : ''}.`)
        : row.status === 'disputed' ? 'The two phones disagree: it counts for nobody.'
        : view.next === 'report' ? 'Telling the database who won...'
        : view.next === 'go' ? `Round ${row.round}: your turn${row.theirsIn ? `. ${them} has gone` : ''}. ${due} left.`
        : `Round ${row.round}: waiting on ${them}. ${due} left.`
      html += `<div class="status ${view.next === 'go' ? 'go' : 'wait'}">${st}</div>
        ${plate(B.activePet(theirs), theirs.grit, `${them}'s`)}${plate(B.activePet(mine), mine.grit, 'Your')}`
      if (view.next === 'go') {
        const pet = B.activePet(mine)
        html += `<div class="moves">${pet.moves.map((id) => {
          const m = B.moveById(id), why = B.turnProblem(b, view.side, { kind: 'move', moveId: id }, p.bank)
          return `<button class="mv" data-mv="${id}" ${why ? `disabled title="${why}"` : ''}><b>${m.name}</b> <span class="chip t-${m.type}">${TYPE_NAME[m.type]}</span><br><span class="dim">${B.costOf(mine, m)} Grit${m.power ? ` · ${m.power} power` : ''} · ${m.free ? 'free' : `${B.charges(p.bank, id)} banked`}</span></button>`
        }).join('')}</div>
        <div class="row">${mine.pets.map((x, i) => i === mine.active ? '' : `<button class="sw" data-sw="${i}" ${x.legs > 0 ? '' : 'disabled'}>Swap to ${x.name}</button>`).join('')}<button class="sw" data-rest>Rest</button></div>`
      } else if (row.mine) {
        html += `<div class="dim">You picked: ${row.mine.kind === 'move' ? B.moveById(row.mine.moveId).name : row.mine.kind === 'swap' ? `swap to ${mine.pets[row.mine.to].name}` : 'rest'}. ${them} can't see it yet.</div>`
      }
      const lines = view.logs.flatMap((l, i) => [`Round ${i + 1}`, ...l.map((e) => words(e, view.side, them)).filter(Boolean)])
      html += `<div class="log">${lines.slice(-30).join('\n') || 'No rounds played yet.'}</div>`
    }
    html += `<p class="dim" style="color:var(--warn)">${p.msg}</p>`
    el.innerHTML = html
    const lg = $('.log', el); if (lg) lg.scrollTop = lg.scrollHeight
    el.querySelectorAll('[data-pick]').forEach((x) => x.onclick = () => {
      const id = x.dataset.pick
      p.team = p.team.includes(id) ? p.team.filter((t) => t !== id) : [...p.team, id].slice(-3)
      draw()
    })
    const lv = $('[data-level]', el); if (lv) lv.onchange = () => { p.level = +lv.value; draw() }
    const need3 = () => { if (p.team.length !== 3) throw new Error('Pick three pets.') }
    const ask = $('[data-ask]', el); if (ask) ask.onclick = () => act(me, () => { need3(); turns = []; db.ask(me, friend, team(p), $('#ranked').checked) })
    const take = $('[data-take]', el); if (take) take.onclick = () => act(me, () => { need3(); db.answer(me, team(p)) })
    const dec = $('[data-decline]', el); if (dec) dec.onclick = () => act(me, () => db.answer(me, null))
    const go = (t) => act(me, () => {
      if (t.kind === 'move' && !B.moveById(t.moveId).free) p.bank = B.spend(p.bank, t.moveId) ?? p.bank
      db.turn(me, row.round, t)
    })
    el.querySelectorAll('[data-mv]').forEach((x) => x.onclick = () => go({ kind: 'move', moveId: x.dataset.mv }))
    el.querySelectorAll('[data-sw]').forEach((x) => x.onclick = () => go({ kind: 'swap', to: +x.dataset.sw }))
    const rs = $('[data-rest]', el); if (rs) rs.onclick = () => go({ kind: 'rest' })
    return view
  }
  function draw() {
    for (const me of ['ray', 'sam']) {
      const row = db.mine(me)[0], view = row && B.boutView(row, me)
      if (view && view.next === 'report') db.result(me, view.bout.winner) // the phone reports as soon as its replay ends
    }
    phone('ray'); phone('sam')
    const pending = bout ? turns.filter((x) => x.round === bout.round).map((x) => `  round ${x.round}, side ${x.side}: ${JSON.stringify(x.turn)}  (hidden from the other side)`) : []
    $('#server').textContent = (bout ? `pet_bouts: status ${bout.status}, round ${bout.round}, due ${new Date(bout.due_at).toISOString().slice(0, 16).replace('T', ' ')} UTC${bout.winner ? `, winner ${bout.winner} (${bout.ended})` : ''}\n` : 'pet_bouts: empty\n') +
      (pending.length ? `pet_bout_turns this round:\n${pending.join('\n')}\n` : '') + '\n' + events.slice(-12).join('\n')
  }
  $('#skip').onclick = () => { now += (bout ? (bout.status === 'asked' ? 7 * 864e5 : bout.turn_s * 1000) : 0) + 1000; db.timeout(); draw() }
  $('#reset').onclick = reset
  reset()
})()
