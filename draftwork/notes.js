/* Shared notes on draft pages. Anyone with the passcode can add, move, edit and delete notes; everyone sees them. */
(() => {
  const URL = 'https://qdyktdfllnemzkkoxbsd.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_jT1-vLUbLgKRb5OzD4DxCQ_hiGafzxQ'
  const PAGE = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '/') || '/'
  const LS = (k, v) => (v === undefined ? localStorage.getItem('draftnotes.' + k) : v === null ? localStorage.removeItem('draftnotes.' + k) : localStorage.setItem('draftnotes.' + k, v))
  const COLORS = { yellow: ['#fff3b0', '#d9b400'], blue: ['#d6ecff', '#2a7bd0'], green: ['#d9f6df', '#2c8a4a'], pink: ['#ffe0ec', '#c0457a'], orange: ['#ffe3c8', '#d0701c'] }
  const css = `
  .dn-fab{position:fixed;right:18px;bottom:18px;z-index:9000;display:flex;gap:8px;align-items:center;font:600 14px "Atkinson Hyperlegible Next",system-ui,sans-serif}
  .dn-fab button{border:0;border-radius:999px;padding:10px 16px;background:#111d36;color:#eff4fa;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;font:inherit}
  .dn-fab button.on{background:#f2c23a;color:#111d36}
  .dn-fab .dn-n{background:#f2c23a;color:#111d36;border-radius:999px;padding:0 7px;margin-left:6px;font-size:12px}
  body.dn-placing, body.dn-placing *{cursor:crosshair!important}
  .dn-tip{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9001;background:#111d36;color:#eff4fa;padding:8px 14px;border-radius:10px;font:600 14px system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25)}
  .dn-note{position:absolute;z-index:8000;width:260px;border-radius:8px;box-shadow:0 8px 22px rgba(0,0,0,.28);font:14px/1.4 "Atkinson Hyperlegible Next",system-ui,sans-serif;color:#1b2333;border-top:6px solid}
  .dn-note.done{filter:saturate(.35)}
  .dn-note.done .dn-body{color:#5a6478}
  .dn-peek{display:none;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#1b2333}
  .dn-note.dn-min .dn-peek{display:inline}
  .dn-note.dn-min .dn-when,.dn-note.dn-min .dn-reply{display:none}
  .dn-reply{margin:0 8px 8px;padding:6px 8px;background:rgba(255,255,255,.65);border-left:3px solid #2a7bd0;border-radius:6px;font-size:13px;white-space:pre-wrap}
  .dn-reply b{display:block;font-size:12px;color:#2a7bd0}
  .dn-reply button{border:0;background:transparent;cursor:pointer;color:#6a7488;font-size:12px;padding:0;margin-top:2px}
  .dn-note.dn-min{width:auto}
  .dn-note.dn-min .dn-body,.dn-note.dn-min .dn-tools{display:none}
  .dn-head{display:flex;gap:6px;align-items:center;white-space:nowrap;padding:4px 8px;cursor:grab;font-size:12px;color:#4a5468;user-select:none}
  .dn-head b{color:#1b2333}
  .dn-head .sp{flex:1}
  .dn-head button,.dn-tools button{border:0;background:transparent;cursor:pointer;font:inherit;color:#4a5468;padding:2px 4px;border-radius:4px}
  .dn-head button:hover,.dn-tools button:hover{background:rgba(0,0,0,.08)}
  .dn-body{display:block;width:100%;box-sizing:border-box;min-height:44px;max-height:320px;overflow:auto;border:0;background:transparent;resize:none;padding:4px 10px 8px;font:inherit;color:inherit;outline:none}
  .dn-tools{display:flex;gap:4px;align-items:center;padding:0 6px 6px}
  .dn-dot{width:14px;height:14px;border-radius:50%;border:2px solid rgba(0,0,0,.2);padding:0!important}
  .dn-panel{position:fixed;right:18px;bottom:70px;z-index:9000;width:320px;max-height:60vh;overflow:auto;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:14px/1.4 system-ui,sans-serif;color:#1b2333;padding:12px}
  .dn-panel h4{margin:0 0 8px;font:700 15px system-ui,sans-serif}
  .dn-panel input{width:100%;box-sizing:border-box;margin:4px 0 10px;padding:8px;border:1px solid #c9d6e6;border-radius:8px;font:inherit}
  .dn-panel .dn-go{background:#111d36;color:#fff;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit}
  .dn-panel .dn-item{display:block;width:100%;text-align:left;border:0;border-left:4px solid;background:#f4f7fb;margin:0 0 6px;padding:6px 8px;border-radius:6px;cursor:pointer;font:inherit;color:inherit}
  .dn-panel .dn-item small{display:block;color:#6a7488}
  .dn-err{color:#b23b37;font-size:13px;margin-bottom:8px}`
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)

  let notes = [], shown = LS('shown') !== '0', placing = false, err = ''
  const code = () => LS('code'), me = () => LS('name') || ''
  async function rpc(fn, args) {
    const r = await fetch(URL + fn, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: code(), ...args }) })
    const j = await r.json().catch(() => null)
    if (!r.ok) throw new Error((j && (j.message || j.hint)) || 'Notes are unreachable just now')
    if (j && j.error) { if (j.error === 'wrong passcode') { LS('code', null); err = 'That passcode is wrong.' } throw new Error(j.error) }
    return j }

  // where a note sits: a fraction across, and pixels down from the top of its section
  const anchorOf = (el) => { const s = el && el.closest && el.closest('section[id], article[id], [id].dn-anchor'); return s ? s.id : '' }
  const placeOf = (n) => { const a = n.anchor && document.getElementById(n.anchor), r = (a || document.body).getBoundingClientRect(), W = document.documentElement.clientWidth
    return [n.x * W, r.top + scrollY + n.y] }

  const fab = document.createElement('div'); fab.className = 'dn-fab'; document.body.appendChild(fab)
  const layer = document.createElement('div'); document.body.appendChild(layer)
  let panel = null

  function drawFab() {
    fab.innerHTML = code() ? `<button data-k="list" title="Open notes on this page">Notes<span class="dn-n">${tops().filter((n) => !n.done).length} open</span></button><button data-k="show">${shown ? 'Hide notes' : 'Show notes'}</button><button data-k="add" class="${placing ? 'on' : ''}">${placing ? 'Click where it goes' : 'Add a note'}</button>`
      : '<button data-k="login">Notes</button>'
    fab.querySelectorAll('button').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); act(b.dataset.k) })) }
  function act(k) {
    if (k === 'login' || k === 'list') return openPanel()
    if (k === 'show') { shown = !shown; LS('shown', shown ? '1' : '0'); drawNotes(); drawFab() }
    if (k === 'add') { placing = !placing; document.body.classList.toggle('dn-placing', placing); tip(placing ? 'Click anywhere on the page to put a note there. Esc to cancel.' : ''); drawFab() } }
  let tipEl
  const tip = (t) => { if (tipEl) tipEl.remove(); tipEl = null; if (!t) return; tipEl = document.createElement('div'); tipEl.className = 'dn-tip'; tipEl.textContent = t; document.body.appendChild(tipEl) }

  function openPanel() {
    if (panel) { panel.remove(); panel = null; return }
    panel = document.createElement('div'); panel.className = 'dn-panel'; document.body.appendChild(panel)
    if (!code()) {
      panel.innerHTML = `<h4>Notes on this page</h4>${err ? `<div class="dn-err">${err}</div>` : ''}<label>Passcode<input type="password" class="dn-code" autocomplete="off"></label><label>Your name<input class="dn-name" maxlength="40" value="${esc(me())}" placeholder="Ray, Jackson…"></label><button class="dn-go">Open notes</button>`
      const go = async () => { LS('code', panel.querySelector('.dn-code').value.trim()); LS('name', panel.querySelector('.dn-name').value.trim()); err = ''
        try { await load(); panel.remove(); panel = null; drawFab() } catch (e) { LS('code', null); err = e.message === 'wrong passcode' ? 'That passcode is wrong.' : e.message; panel.remove(); panel = null; openPanel() } }
      panel.querySelector('.dn-go').onclick = go; panel.querySelectorAll('input').forEach((i) => (i.onkeydown = (e) => { if (e.key === 'Enter') go() })); panel.querySelector('.dn-code').focus(); return }
    const list = [...tops()].sort((a, b) => (a.done - b.done) || (b.updated_at > a.updated_at ? 1 : -1))
    panel.innerHTML = `<h4>Notes on this page (${list.length})</h4>${list.map((n) => `<button class="dn-item" data-id="${n.id}" style="border-color:${COLORS[n.color][1]}"><small>${esc(n.author || 'Someone')} · ${when(n.updated_at)}${n.done ? ' · resolved' : ''}${repliesTo(n.id).length ? ' · replied' : ''}</small>${esc(n.body.slice(0, 120)) || '<i>Empty</i>'}</button>`).join('') || '<p>No notes yet. Press Add a note and click anywhere.</p>'}
      <p style="font-size:12px;color:#6a7488;margin:8px 0 0">Signed in as ${esc(me() || 'no name')}. <a href="#" class="dn-out">Sign out</a></p>`
    panel.querySelectorAll('.dn-item').forEach((b) => (b.onclick = async () => { const n = notes.find((q) => q.id === b.dataset.id); if (!n) return; if (away(n)) { location.hash = n.anchor.slice(4); await new Promise((r) => setTimeout(r, 150)) } if (!shown) act('show'); const [, y] = placeOf(n); scrollTo({ top: y - 120, behavior: 'smooth' }); const el = layer.querySelector(`[data-id="${n.id}"]`); if (el) { el.classList.remove('dn-min'); opened.add(n.id); el.animate([{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 }) } }))
    panel.querySelector('.dn-out').onclick = (e) => { e.preventDefault(); LS('code', null); notes = []; drawNotes(); panel.remove(); panel = null; drawFab() } }

  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const when = (t) => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 1 ? 'now' : m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) }
  // a reply (reply_to set) shows inside the note it answers, never as a note of its own
  const tops = () => notes.filter((n) => !n.reply_to || !notes.some((q) => q.id === n.reply_to))
  const repliesTo = (id) => notes.filter((n) => n.reply_to === id)
  const opened = new Set()
  const fit = (ta) => { ta.style.height = 'auto'; ta.style.height = Math.min(320, ta.scrollHeight + 2) + 'px' }

  // a note on one Hoggeymon (its section is only there while it's open) shows on that one, not over the rest
  const away = (n) => /^hog-/.test(n.anchor || '') && !document.getElementById(n.anchor)
  const editing = new Set(), timers = {}
  function drawNotes() {
    const here = tops().filter((n) => !away(n)), keep = new Set(here.map((n) => n.id))
    layer.querySelectorAll('.dn-note').forEach((el) => { if (!keep.has(el.dataset.id) || !shown) el.remove() })
    if (!shown) return
    here.forEach((n) => { let el = layer.querySelector(`[data-id="${n.id}"]`)
      if (!el) { el = document.createElement('div'); el.className = 'dn-note'; el.dataset.id = n.id
        el.innerHTML = `<div class="dn-head"><b class="dn-who"></b><span class="dn-when"></span><span class="dn-peek"></span><span class="sp"></span><button data-a="min" title="Fold or open">–</button><button data-a="done" title="Mark resolved (it saves as you type; no need to press this)">Resolve</button><button data-a="del" title="Delete">✕</button></div><textarea class="dn-body" placeholder="Write a note (it saves as you type)"></textarea><div class="dn-replies"></div><div class="dn-tools">${Object.keys(COLORS).map((c) => `<button class="dn-dot" data-c="${c}" style="background:${COLORS[c][0]}" title="${c}"></button>`).join('')}</div>`
        layer.appendChild(el); wire(el) }
      const ta = el.querySelector('.dn-body'); if (!editing.has(n.id) && ta.value !== n.body) ta.value = n.body
      el.querySelector('.dn-peek').textContent = (n.done ? '✓ ' : '') + n.body.split('\n')[0]
      const reps = repliesTo(n.id), box = el.querySelector('.dn-replies'), html = reps.map((q) => `<div class="dn-reply" data-rid="${q.id}"><b>${esc(q.author || 'Someone')} · ${when(q.updated_at)}</b>${esc(q.body.replace(/^Claude:\s*/, ''))}<br><button data-del="${q.id}">Remove reply</button></div>`).join('')
      if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; box.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { notes = notes.filter((q) => q.id !== b.dataset.del); drawNotes(); try { await rpc('draft_note_delete', { p_id: b.dataset.del }) } catch (e) { tip(e.message) } })) }
      if (n.done && !opened.has(n.id) && !editing.has(n.id)) el.classList.add('dn-min')
      if (!el.classList.contains('dn-min')) fit(ta)
      el.querySelector('.dn-who').textContent = n.author || 'Someone'; el.querySelector('.dn-when').textContent = when(n.updated_at)
      el.querySelector('[data-a="done"]').textContent = n.done ? 'Reopen' : 'Resolve'
      el.style.background = COLORS[n.color][0]; el.style.borderTopColor = COLORS[n.color][1]; el.classList.toggle('done', !!n.done)
      if (!el.dataset.drag) { const [x, y] = placeOf(n); el.style.left = Math.min(x, document.documentElement.clientWidth - 240) + 'px'; el.style.top = y + 'px' } }) }

  function save(n, now) { clearTimeout(timers[n.id]); const go = async () => { try { const s = await rpc('draft_note_save', { p_id: n.id, p_page: PAGE, p_anchor: n.anchor, p_x: n.x, p_y: n.y, p_body: n.body, p_author: n.author, p_color: n.color, p_done: n.done }); Object.assign(n, s); drawNotes(); drawFab() } catch (e) { tip(e.message); setTimeout(() => tip(''), 3000) } }
    if (now) go(); else timers[n.id] = setTimeout(go, 600) }

  function wire(el) {
    const N = () => notes.find((q) => q.id === el.dataset.id), ta = el.querySelector('.dn-body')
    ta.onfocus = () => editing.add(el.dataset.id); ta.onblur = () => { editing.delete(el.dataset.id); const n = N(); if (n) save(n, true) }
    ta.oninput = () => { fit(ta); const n = N(); if (!n) return; n.body = ta.value; if (me()) n.author = me(); save(n) }
    el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { const n = N(); n.color = b.dataset.c; drawNotes(); save(n, true) }))
    el.querySelector('[data-a="min"]').onclick = () => { const id = el.dataset.id; if (el.classList.toggle('dn-min')) opened.delete(id); else { opened.add(id); fit(ta) } }
    el.querySelector('[data-a="done"]').onclick = () => { const n = N(); n.done = !n.done; if (n.done) opened.delete(n.id); else opened.add(n.id); el.classList.toggle('dn-min', n.done); drawNotes(); save(n, true) }
    el.querySelector('[data-a="del"]').onclick = async () => { const n = N(); if (n.body && !confirm('Delete this note for everyone?')) return; const reps = repliesTo(n.id); notes = notes.filter((q) => q !== n && q.reply_to !== n.id); drawNotes(); drawFab(); try { for (const q of [n, ...reps]) await rpc('draft_note_delete', { p_id: q.id }) } catch (e) { tip(e.message) } }
    // drag by the head
    const head = el.querySelector('.dn-head')
    head.onpointerdown = (e) => { if (e.target.closest('button')) return; e.preventDefault(); head.setPointerCapture(e.pointerId); el.dataset.drag = '1'
      const sx = e.pageX - el.offsetLeft, sy = e.pageY - el.offsetTop
      head.onpointermove = (m) => { el.style.left = m.pageX - sx + 'px'; el.style.top = m.pageY - sy + 'px' }
      head.onpointerup = () => { head.onpointermove = head.onpointerup = null; delete el.dataset.drag; const n = N(); if (!n) return
        const x = el.offsetLeft, y = el.offsetTop; el.style.display = 'none'; const under = document.elementFromPoint(Math.max(0, x - scrollX), Math.max(0, y - scrollY)); el.style.display = ''
        n.anchor = anchorOf(under) || n.anchor; const a = n.anchor && document.getElementById(n.anchor), top = a ? a.getBoundingClientRect().top + scrollY : 0
        n.x = Math.max(0, Math.min(1, x / document.documentElement.clientWidth)); n.y = y - top; save(n, true) } } }

  document.addEventListener('click', async (e) => { if (!placing || e.target.closest('.dn-fab, .dn-note, .dn-panel')) return
    e.preventDefault(); e.stopPropagation(); placing = false; document.body.classList.remove('dn-placing'); tip('')
    const anchor = anchorOf(e.target), a = anchor && document.getElementById(anchor), top = a ? a.getBoundingClientRect().top + scrollY : 0
    const draft = { anchor, x: Math.max(0, Math.min(1, e.pageX / document.documentElement.clientWidth)), y: e.pageY - top, body: '', author: me(), color: LS('color') || 'yellow', done: false }
    try { const n = await rpc('draft_note_save', { p_id: null, p_page: PAGE, p_anchor: draft.anchor, p_x: draft.x, p_y: draft.y, p_body: '', p_author: draft.author, p_color: draft.color, p_done: false })
      notes.push(n); if (!shown) { shown = true; LS('shown', '1') } drawNotes(); drawFab(); const ta = layer.querySelector(`[data-id="${n.id}"] .dn-body`); if (ta) ta.focus() } catch (er) { tip(er.message); setTimeout(() => tip(''), 3000) }
    drawFab() }, true)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && placing) act('add') })

  async function load() { const got = await rpc('draft_notes', { p_page: PAGE }); notes = (got || []).map((n) => { const mine = notes.find((q) => q.id === n.id); return mine && editing.has(n.id) ? mine : n }); drawNotes(); drawFab() }
  addEventListener('resize', () => drawNotes())
  new ResizeObserver(() => drawNotes()).observe(document.body)
  setInterval(() => { if (code() && !document.hidden) load().catch(() => {}) }, 15000)
  drawFab(); if (code()) load().catch(() => drawFab())
})()
