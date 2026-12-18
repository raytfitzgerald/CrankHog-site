// Gym leaders on one phone. The gyms, the leaders' turns and the badges are the
// app's own core code (battles.js, src/core/battles/gyms.ts).
(() => {
  const B = window.Battles
  const $ = (q) => document.querySelector(q)
  const TYPE = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
  const img = (id) => `../../draftwork/pet-battles/pets/${id.replace('pet.', '')}-0.png`
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  let s
  const fill = () => Object.fromEntries(B.BANKABLE.map((id) => [id, 2]))
  function reset() { s = { gyms: B.NO_GYMS, team: ['pet.crab', 'pet.dog', 'pet.pigeon'], bank: fill(), said: '' }; draw() }
  const picks = () => s.team.map((id) => ({ id, level: Math.max(1, Math.min(100, +$('#lvl').value || 1)) }))
  const plate = (pet, grit, label) => {
    const pct = Math.round((Math.max(0, pet.legs) / pet.stats.legs) * 100)
    return `<div class="plate"><img src="${img(pet.id)}" alt=""><div><b>${esc(label)} ${esc(pet.name)}</b> <span class="dim">${TYPE[pet.type]} · Lv ${pet.level}</span>
      <div class="hp"><i style="width:${pct}%;background:var(--${pct < 25 ? 'bad' : pct < 50 ? 'warn' : 'good'})"></i></div>
      <span class="dim">Legs ${Math.max(0, pet.legs)} / ${pet.stats.legs} · Grit ${grit} / ${B.MAX_GRIT}</span></div></div>`
  }
  function words(e, leader) {
    const nm = (id) => B.petKind(id)?.name ?? id
    const who = (side) => (side === 'a' ? 'Your' : `${leader}’s`)
    switch (e.k) {
      case 'move': return `${who(e.side)} ${nm(e.pet)} used ${B.moveById(e.move)?.name ?? e.move}.`
      case 'rest': return `${who(e.side)} ${nm(e.pet)} rested.`
      case 'hit': return `  ${e.damage} damage${e.eff > 1 ? ', very effective' : e.eff < 1 ? ', not very effective' : ''}.`
      case 'bonk': return `${who(e.side)} ${nm(e.pet)} bonked.`
      case 'in': return `${who(e.side)} ${nm(e.pet)} comes in.`
      default: return null
    }
  }
  function draw() {
    const banked = Object.values(s.bank).reduce((a, n) => a + n, 0)
    let h = `<div class="say">${esc(s.said)}</div><p class="dim">${Object.keys(s.gyms.badges).length} of ${B.GYMS.length} badges · ${banked} charges banked</p>`
    const run = s.gyms.run
    const g = run && B.gymById(run.gymId)
    if (g) {
      const r = B.replayGym(run)
      const b = r.bout
      const pet = B.activePet(b.a)
      const moves = pet.moves.map((id) => {
        const m = B.moveById(id)
        const why = B.turnProblem(b, 'a', { kind: 'move', moveId: id }, s.bank)
        return `<button class="mv" data-move="${id}" ${why ? `disabled title="${esc(why)}"` : ''}><b>${m.name}</b> <span class="dim">${TYPE[m.type]}</span><br><span class="dim">${B.costOf(b.a, m)} Grit${m.power ? ` · ${m.power} power` : ''} · ${m.free ? 'free' : `${B.charges(s.bank, id)} banked`}</span></button>`
      }).join('')
      const swaps = b.a.pets.map((p, i) => (i === b.a.active ? '' : `<button class="btn" data-swap="${i}" ${p.legs <= 0 ? 'disabled' : ''}>Swap to ${esc(p.name)}</button>`)).join('')
      const log = r.logs.flatMap((l, i) => [`Round ${i + 1}`, ...l.map((e) => words(e, g.leader)).filter(Boolean)]).slice(-40).join('\n')
      h += `<h3>${g.leader}, ${g.place}. Round ${b.round}</h3>${r.logs.length ? '' : `<p class="dim">“${esc(g.says)}”</p>`}
        ${plate(B.activePet(b.b), b.b.grit, `${g.leader}’s`)}${plate(pet, b.a.grit, 'Your')}
        <div class="moves">${moves}</div><div class="row">${swaps}<button class="btn" data-rest>Rest</button><button class="btn" data-out>Walk out</button></div>${log ? `<div class="log">${esc(log)}</div>` : ''}`
    } else {
      h += `<h3>Your three</h3><div class="pick">${B.PET_KINDS.map((k) => `<button class="pk ${s.team.includes(k.id) ? 'on' : ''}" data-team="${k.id}"><img src="${img(k.id)}" alt=""><span>${k.name}</span><span class="dim">${TYPE[k.type]}</span></button>`).join('')}</div>`
      h += `<h3>The gyms</h3>` + B.GYMS.map((x) => {
        const open = B.gymOpen(s.gyms, x.id), won = x.id in s.gyms.badges
        return `<div class="wild"><div style="display:flex;gap:2px">${x.team.map((id) => `<img src="${img(id)}" alt="">`).join('')}</div><div style="flex:1"><b>${x.place}</b> <span class="dim">· ${x.leader} · ${TYPE[x.type]} · level ${x.level}${won ? ' · badge won' : ''}</span></div>
          <button class="btn" data-gym="${x.id}" ${open && s.team.length === 3 ? '' : 'disabled'}>${won ? 'Fight again' : open ? 'Fight' : 'Locked'}</button></div>`
      }).join('')
    }
    $('#phone').innerHTML = h
  }
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('button')
    if (!t || !$('#phone').contains(t)) return
    s.said = ''
    const d = t.dataset
    if (d.team) s.team = s.team.includes(d.team) ? s.team.filter((u) => u !== d.team) : [...s.team, d.team].slice(-3)
    if (d.gym) { const r = B.enterGym(s.gyms, d.gym, picks()); if (r.problem) s.said = r.problem; else s.gyms = r.gyms }
    if ('out' in d) s.gyms = { ...s.gyms, run: null }
    if (d.move || d.swap !== undefined || 'rest' in d) {
      const turn = d.move ? { kind: 'move', moveId: d.move } : d.swap !== undefined ? { kind: 'swap', to: +d.swap } : { kind: 'rest' }
      const g = B.gymById(s.gyms.run.gymId)
      const r = B.takeGymTurn(s.gyms, turn, s.bank, Date.now())
      if (r.problem) s.said = r.problem
      else {
        if (turn.kind === 'move') s.bank = B.spend(s.bank, turn.moveId) ?? s.bank
        s.gyms = r.gyms
        if (r.result === 'won') s.said = `You beat ${g.leader}. Badge won: ${g.place}.`
        if (r.result === 'lost') s.said = `${g.leader} beat your team. Bank more charges and come back.`
      }
    }
    draw()
  })
  $('#bank').onclick = () => { for (const id of B.BANKABLE) s.bank = { ...s.bank, [id]: Math.min(B.MAX_CHARGES, B.charges(s.bank, id) + 1) }; s.said = 'A ride banked one charge of every move.'; draw() }
  $('#reset').onclick = reset
  reset()
})()
