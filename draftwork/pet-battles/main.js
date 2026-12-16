{
const $ = (s, r = document) => r.querySelector(s)
const ico = (id, st = '') => `<svg class="ico" style="${st}"><use href="#i-${id}"/></svg>`
const pet = (id, scale = 4, flip = false, ghost = false) => `<canvas data-pet="${id}" data-scale="${scale}"${flip ? ' data-flip="1"' : ''}${ghost ? ' data-ghost="1"' : ''}></canvas>`
const hp = (p) => `<div class="hp"><i class="${p < 25 ? 'low' : p < 50 ? 'mid' : ''}" style="width:${p}%"></i></div>`
const grit = (n) => `<div class="grit">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`
const NAV = [['Home', 'top'], ['Trough', 'top'], ['Calendar', 'Plan'], ['Workouts', 'Plan'], ['Builder', 'Plan'], ['Routes', 'Plan'], ['History', 'Progress'], ['Fitness', 'Progress'], ['Coach', 'People'], ['Community', 'People']]
const side = (on) => {
  let g = ''
  const items = NAV.map(([n, grp]) => { const head = grp !== 'top' && grp !== g ? `<div class="eb g">${grp}</div>` : ''; g = grp; return head + `<a class="${n === on ? 'on' : ''}"><svg class="ico" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/></svg>${n}</a>` }).join('')
  return `<aside class="side"><div class="wm">CrankHog</div><div class="tl"></div><div class="ridebtn">Ride</div><nav class="nav">${items}</nav><div class="sp"></div><nav class="nav" style="border-top:1px solid var(--ln);padding-top:8px"><a>Devices</a><a>Settings</a><a><span class="face" style="width:22px;height:22px;font-size:11px">R</span>Ray</a></nav></aside>`
}
const tabs = (list, on) => `<div class="tabs">${list.map((t) => `<span class="${t === on ? 'on' : ''}">${t}</span>`).join('')}</div>`
const plate = (name, pid, lvl, legs, max, g, side = 'l') => `<div class="nb" style="min-width:250px"><div class="row" style="gap:8px"><b class="d" style="font-size:17px">${name}</b><span style="font-size:12px;opacity:.8">${pid} · Lv ${lvl}</span><span class="sp"></span>${chip(TYPEOF[pid])}</div><div style="margin:6px 0 4px">${hp(Math.round((legs / max) * 100))}</div><div class="row" style="font-size:12px"><span>Legs ${legs} / ${max}</span><span class="sp"></span>${g != null ? grit(g) : ''}</div></div>`
const TYPEOF = {}
LINES.forEach(([, t, , st]) => st.forEach(([id, n]) => { TYPEOF[n] = t; TYPEOF[id] = t }))
TYPEOF.Goose = TYPEOF.Goose || 'sprint'
const bench = (ids, out = []) => `<div class="row" style="gap:4px">${ids.map((id) => `<div class="petbox" style="width:34px;height:30px;${out.includes(id) ? 'opacity:.35' : ''}">${pet(id, 1)}</div>`).join('')}</div>`
const rideTop = (txt, right = '') => `<div class="row" style="padding:12px 20px;border-bottom:1px solid var(--ln);background:var(--p1)"><span class="eb" style="color:var(--acc)">Live bout</span><b>${txt}</b><span class="sp"></span>${right}<span class="btn sm">${ico('eye')} 3</span><span class="btn sm">Pause</span></div>`
const hud = (pw, cad, hr, t, band) => `<div class="hud">
  <div><div class="eb">Power</div><div class="big" style="font-size:54px">${pw}<span class="unit">W</span></div>${band ? `<div class="faint" style="font-size:12px">${band}</div>` : ''}</div>
  <div><div class="eb">Cadence</div><div class="big" style="font-size:54px">${cad}<span class="unit">rpm</span></div></div>
  <div><div class="eb">Heart rate</div><div class="big" style="font-size:54px;color:${hr > 160 ? '#e88826' : '#37b858'}">${hr}<span class="unit">bpm</span></div><div class="faint" style="font-size:12px">${hr > 160 ? 'Z4 Threshold' : 'Z3 Aerobic'}</div></div>
  <div><div class="eb">Bout</div><div class="big" style="font-size:54px">${t}</div></div></div>`
const arena = (h, me, foe, extra = '', night = false) => `<div class="scene" style="height:${h}px"><canvas class="bg" data-scene="${night ? 'night' : 'arena'}" data-h="${h}"></canvas>
  <div class="pet" style="left:15%;bottom:18px">${pet(me, 7)}</div><div class="pet" style="right:17%;top:${h * 0.16}px">${pet(foe, 5, true)}</div>${extra}</div>`

const M = {}
M.pick = () => `<div class="app" style="flex-direction:column">${rideTop('Ray vs Sam · Round 4 of 14', '<span class="faint">Pick in</span><b class="d" style="font-size:22px;color:var(--warn)">0:11</b>')}
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
${arena(330, 'razorback', 'squall', `<div style="position:absolute;left:16px;top:14px">${plate('Sam', 'Squall', 34, 88, 142, null)}<div style="margin-top:6px">${bench(['squall', 'turbosnail', 'cogling'])}</div></div><div style="position:absolute;right:16px;bottom:14px">${plate('Gristle', 'Razorback', 36, 121, 168, 6)}<div style="margin-top:6px;display:flex;justify-content:flex-end">${bench(['razorback', 'lampowl', 'bidon'])}</div></div>`)}
<div class="row" style="align-items:stretch;gap:10px">
${[['Root', 'climb', 3, '40 s · 305–334 W · under 75 rpm', '55 power'], ['Grind down', 'climb', 5, '60 s · 290–313 W · under 70 rpm', '80 power, Guard down'], ['Dig in', 'climb', 3, '45 s · 276–305 W · under 75 rpm', 'Blocks half'], ['Draft', 'diesel', 0, '60 s · 160–203 W · smooth', 'Half damage, +2 Grit']].map(([n, t, g, a, d], i) => `<div class="mv ${i === 0 ? 'sel' : ''}" style="flex:1"><span class="k">${i + 1}</span><div class="row" style="gap:8px"><b class="d" style="font-size:19px">${n}</b>${chip(t)}</div><div class="dimt">${a}</div><div class="row faint" style="font-size:12px"><span>${d}</span><span class="sp"></span><span>${g} Grit</span></div></div>`).join('')}
<div class="mv off" style="flex:1.1;border-style:dashed"><span class="k">5</span><div class="row" style="gap:8px"><b class="d" style="font-size:19px">Threshold blast</b>${ico('lock')}</div><div class="dimt">2:00 · 290–305 W</div><div class="faint" style="font-size:12px">Power skill · needs 8 Grit (you have 6)</div></div>
</div>
${hud(142, 84, 131, '9:42')}
<div class="row faint" style="font-size:13px"><span>Coasting easy while you pick. Squall is Sprint: neutral against your Razorback.</span><span class="sp"></span><span>Keys 1 to 5 · or tap</span></div>
</div></div>`

M.effort = () => `<div class="app" style="flex-direction:column">${rideTop('Ray vs Sam · Round 4 of 14', '<span class="faint">Both picked</span>')}
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
<div class="row" style="align-items:stretch;gap:12px">
 <div style="flex:1.35">${arena(250, 'razorback', 'squall', `<div style="position:absolute;left:14px;top:12px" class="nb"><b>Sam is riding Jump</b> <span style="opacity:.8">· 15 s at 130 %</span><div class="row" style="margin-top:4px;font-size:12px;gap:8px"><span>Clean so far</span><div class="hp" style="width:110px"><i style="width:82%;background:#77c3ff"></i></div><b>0.94</b></div></div>`)}</div>
 <div class="pc" style="flex:1;display:flex;flex-direction:column;gap:12px">
  <div class="row"><b class="d" style="font-size:26px">Root</b>${chip('climb')}<span class="sp"></span><b class="d" style="font-size:34px">0:23</b></div>
  <div class="dimt">40 s at 105–115 % of 290 W, under 75 rpm</div>
  <div style="position:relative;height:56px;margin-top:6px">
   <div style="position:absolute;inset:18px 0;background:var(--p3);border-radius:6px"></div>
   <div style="position:absolute;top:12px;bottom:12px;left:38%;width:24%;background:rgba(55,184,88,.35);border:2px solid #37b858;border-radius:6px"></div>
   <div style="position:absolute;top:2px;bottom:2px;left:51%;width:4px;background:var(--ink);border-radius:2px"></div>
   <div class="faint" style="position:absolute;left:38%;bottom:-16px;font-size:12px;transform:translateX(-50%)">305</div><div class="faint" style="position:absolute;left:62%;bottom:-16px;font-size:12px;transform:translateX(-50%)">334</div>
   <div class="faint" style="position:absolute;left:82%;bottom:-16px;font-size:12px">Overcooked 367+</div>
  </div>
  <div class="row" style="margin-top:12px;gap:18px"><div><div class="eb">In band</div><b class="d" style="font-size:24px">94 %</b></div><div><div class="eb">Cadence</div><b class="d" style="font-size:24px">71 <span class="faint" style="font-size:13px">≤ 75</span></b></div><div><div class="eb">Clean</div><b class="d" style="font-size:24px;color:var(--good)">1.08</b></div><div><div class="eb">Surge</div><b class="d" style="font-size:24px">0 <span class="faint" style="font-size:13px">over 4.8 W/kg</span></b></div></div>
  <div class="pc2 dimt" style="font-size:13px">Hold it there. 23 seconds and it lands at 1.08.</div>
 </div>
</div>
${hud(318, 71, 164, '10:21', 'Band 305–334 W')}
<div class="pc2 row" style="gap:10px">${ico('clock')}<span>After this: 30 s easy while the round plays out. Then pick round 5.</span><span class="sp"></span>${grit(6)}<span class="faint">Grit 6</span></div>
</div></div>`

M.resolve = () => `<div class="app" style="flex-direction:column">${rideTop('Ray vs Sam · Round 4 of 14', '<span class="faint">Easy for</span><b class="d" style="font-size:22px">0:24</b>')}
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
${arena(380, 'razorback', 'squall', `
<div style="position:absolute;left:16px;top:14px">${plate('Sam', 'Squall', 34, 57, 142, null)}</div>
<div style="position:absolute;right:16px;bottom:14px">${plate('Gristle', 'Razorback', 36, 96, 168, 8)}</div>
<div class="d" style="position:absolute;right:23%;top:40px;font-size:40px;color:#fff;text-shadow:0 3px 0 #111d36">−31</div>
<div class="d" style="position:absolute;left:22%;top:140px;font-size:34px;color:#fff;text-shadow:0 3px 0 #111d36">−25</div>`)}
<div class="row" style="gap:10px;align-items:stretch">
 <div class="pc" style="flex:1"><div class="eb">Gristle went second (Snap 61 vs 74)</div><p style="margin-top:6px;font-size:16px"><b>Root</b> landed at <b class="goodt">1.08 clean</b>: 94 % in band, steady. Neutral against Squall. <b>31 damage.</b></p><p class="faint" style="margin-top:6px">+2 Grit for the round, +1 for clean.</p></div>
 <div class="pc" style="flex:1"><div class="eb">Squall went first</div><p style="margin-top:6px;font-size:16px"><b>Jump</b> landed at <b class="warnt">0.92</b>: faded in the last 4 s. Neutral. <b>25 damage.</b></p><p class="faint" style="margin-top:6px">Sam went 14 % over the band: Overcooked, their next move costs 1 more Grit.</p></div>
</div>
${hud(131, 80, 158, '11:05')}
</div></div>`

M.skill = () => `<div class="app" style="flex-direction:column">${rideTop('Ray vs Sam · Round 9 of 14', '<span class="eb" style="color:var(--gold)">Power skill</span>')}
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
<div class="row" style="align-items:stretch;gap:12px">
 <div style="flex:1.2">${arena(300, 'lampowl', 'turbosnail', `<div style="position:absolute;inset:0;background:radial-gradient(circle at 28% 70%,rgba(242,194,58,.35),transparent 45%)"></div><div style="position:absolute;left:14px;top:12px">${plate('Sam', 'Turbo snail', 33, 102, 150, null)}</div>`, true)}</div>
 <div class="pc" style="flex:1;display:flex;flex-direction:column;gap:12px;border-color:#a8770f">
  <div class="row"><b class="d" style="font-size:28px">Threshold blast</b><span class="sp"></span><b class="d" style="font-size:34px">0:38</b></div>
  <div class="dimt">2:00 at 100–105 % of 290 W · 290–305 W</div>
  <div class="row" style="gap:6px"><div style="flex:1"><div class="eb">Window 1</div><div class="bar" style="height:12px"><i style="width:100%;background:#f2c23a"></i></div></div><div style="flex:1"><div class="eb">Window 2</div><div class="bar" style="height:12px"><i style="width:37%;background:#f2c23a"></i></div></div></div>
  <div class="row" style="gap:18px"><div><div class="eb">In band</div><b class="d" style="font-size:24px">97 %</b></div><div><div class="eb">Clean</div><b class="d" style="font-size:24px;color:var(--good)">1.12</b></div><div><div class="eb">Lands for</div><b class="d" style="font-size:24px">about 58</b></div></div>
  <p class="dimt">Unlocked on 9 December: 20:14 at 101 % on the Tuesday threshold ride. 150 power, ignores Guard. Once a bout.</p>
 </div>
</div>
${hud(298, 88, 171, '19:12', 'Band 290–305 W')}
</div></div>`

const PNGK = new Set(['crab', 'croc', 'dog', 'dragon', 'drake', 'drone', 'ducks', 'elder', 'geese', 'ghost', 'goose', 'hatchling', 'phoenix', 'pigeon', 'shark', 'ufo'])
const apet = (k, look = '', col = '', px = 4, more = '') => `<canvas data-apet="${k}" data-src="${PNGK.has(k) ? 'png' : 'px'}"${look ? ` data-look="${look}" data-col="${col}"` : ''} data-px="${px}"${more}></canvas>`
const hogball = (z = 40) => `<svg viewBox="0 0 20 20" width="${z}" height="${z}" style="image-rendering:pixelated;shape-rendering:crispEdges;display:block"><rect x="6" y="1" width="8" height="1" fill="#1a1d24"/><rect x="4" y="2" width="12" height="2" fill="#4c5d75"/><rect x="3" y="4" width="14" height="4" fill="#6b7a90"/><rect x="2" y="8" width="16" height="3" fill="#f2c23a"/><rect x="2" y="11" width="16" height="1" fill="#a8770f"/><rect x="3" y="12" width="14" height="4" fill="#4c5d75"/><rect x="4" y="16" width="12" height="2" fill="#32425a"/><rect x="6" y="18" width="8" height="1" fill="#1a1d24"/><rect x="7" y="7" width="6" height="5" fill="#ffe08a"/><rect x="8" y="9" width="1" height="1" fill="#1a1d24"/><rect x="11" y="9" width="1" height="1" fill="#1a1d24"/><rect x="5" y="4" width="3" height="1" fill="#9aadc4"/></svg>`

M.wild = () => `<div class="app" style="flex-direction:column">
<div class="row" style="padding:12px 20px;border-bottom:1px solid var(--ln);background:var(--p1)"><b>Sweet spot 3 × 12</b><span class="faint">· Interval 2 of 3</span><span class="sp"></span><span class="btn sm">Pause</span></div>
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
<div class="scene" style="height:400px"><canvas class="bg" data-scene="road" data-h="400"></canvas>
 <div class="pet" style="left:52%;bottom:66px">${pet('razorback', 3)}</div>
 <div class="pet" style="left:33%;bottom:62px">${apet('goose', '', '', 4)}</div>
 <div class="pet" style="left:31.5%;bottom:132px"><span class="nb" style="font-size:12px;padding:3px 8px;border-color:#a8770f;color:#fdc357">Wild Goose · Lv 18</span></div>
 <div class="pc" style="position:absolute;right:18px;top:16px;width:330px;display:flex;gap:12px;align-items:center;padding:12px 14px"><div class="petbox" style="width:54px;height:50px">${apet('goose', '', '', 2)}</div><div><b>A Goose came out of the hedge</b><p class="dimt" style="font-size:13px">It's following you. Battle it after your ride.</p></div></div>
</div>
<div class="row" style="gap:10px">${[['Interval', '7:40', ''], ['Target', '255–273', 'W'], ['Power', '266', 'W'], ['Distance', '18.4', 'km']].map(([l, v, u]) => `<div class="pc" style="flex:1"><div class="eb">${l}</div><div class="big" style="font-size:44px">${v}<span class="unit">${u}</span></div></div>`).join('')}</div>
<div class="pc2 dimt">Nothing to do on the bike: it follows you to the end of the ride. Pets turn up only past 10 km, at random, and only ones your minutes have made possible.</div>
</div></div>`

M.afterride = () => `<div class="app" style="position:relative">${side('Ride')}<div class="main"><div class="row"><h4>Sweet spot 3 × 12</h4><span class="faint">Saved · 1:04:12 · 31.8 km · 72 TSS</span><span class="sp"></span><span class="btn sm">View ride</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
 <div class="pc"><div class="eb">Your team</div>${[['razorback', 'Gristle', 36, 'Healed to full · +22 XP'], ['lampowl', 'Lamp', 33, 'Legs 72 → 100 %'], ['bidon', 'Squirt', 21, 'Legs 38 → 91 %']].map(([k, n, l, t]) => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--ln)"><div class="petbox" style="width:50px;height:40px">${pet(k, 1.4)}</div><b>${n}</b><span class="faint">Lv ${l}</span><span class="sp"></span><span class="dimt" style="font-size:13px">${t}</span></div>`).join('')}</div>
 <div class="pc" style="border-color:#a8770f;background:linear-gradient(180deg,#2a2614,var(--p1))"><div class="row"><span class="eb" style="color:#fdc357">Followed you home</span><span class="sp"></span><b class="d warnt" style="font-size:20px">23:59</b><span class="faint" style="font-size:12px">left</span></div>
  <div class="row" style="gap:16px;margin:12px 0"><div class="petbox" style="width:120px;height:100px">${apet('goose', '', '', 4, ' data-fit="84"')}</div><div><b class="d" style="font-size:26px">Wild Goose</b><div class="faint">Lv 18 · ${chip('sprint')}</div><p class="dimt" style="margin-top:8px;font-size:14px">Came out of the hedge at 12.6 km. Beat it within 24 hours and a Hog ball keeps it.</p></div></div>
  <div class="row" style="gap:8px"><span class="btn pri">Battle it</span><span class="btn">Later</span><span class="btn" style="color:var(--faint)">Let it go</span><span class="sp"></span>${hogball(26)}<span class="dimt">3 Hog balls</span></div></div>
</div>
<div class="toast" style="right:24px;bottom:24px;width:340px"><div class="row"><span class="eb">CrankHog</span><span class="sp"></span><span class="faint" style="font-size:12px">now</span></div><b>A Goose followed you home</b><p class="dimt" style="font-size:13px">23 h left to battle it. It's waiting in your field.</p></div>
</div></div>`

M.wildbattle = () => `<div class="app" style="flex-direction:column;position:relative"><div class="row" style="padding:12px 20px;border-bottom:1px solid var(--ln);background:var(--p1)"><span class="eb" style="color:#fdc357">Wild battle</span><b>Wild Goose · Lv 18</b><span class="sp"></span><span class="faint">Turn 4 · off the bike</span><span class="btn sm">Run</span></div>
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px">
<div class="scene" style="height:330px"><canvas class="bg" data-scene="arena" data-h="330"></canvas>
 <div class="pet" style="left:14%;bottom:20px">${pet('razorback', 6)}</div><div class="pet" style="right:18%;top:56px">${apet('goose', '', '', 6, ' data-flip="1"')}</div>
 <div style="position:absolute;left:16px;top:16px">${plate('Wild Goose', 'Goose', 18, 31, 210, 4)}</div><div style="position:absolute;right:16px;bottom:16px">${plate('Gristle', 'Razorback', 36, 288, 340, 6)}</div>
 <div class="nb" style="position:absolute;left:50%;top:44%;transform:translateX(-50%);font-size:15px">Gristle used <b>Grind down</b>. It's very effective.</div>
</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr) 170px;gap:10px">${MOVES.filter((m) => m[1] === 'climb').slice(0, 4).map((m, i) => `<div class="mv ${i === 1 ? 'sel' : ''}"><span class="k">${i + 1}</span><b>${m[0]}</b>${chip('climb')}<span class="faint" style="font-size:12px">Rank II</span></div>`).join('')}<div class="mv"><b>Team</b><span class="faint" style="font-size:12px">Lamp, Squirt</span></div></div>
<div class="pc2 dimt">Tap a move, see it land. Move strength is your pet's level and rank, from your riding; no watts needed now. About two minutes.</div>
</div></div>`

M.caught = () => `<div class="app" style="position:relative">${side('Community')}<div class="main"></div><div class="scrim" style="background:rgba(10,16,32,.86)"></div>
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:60px">
 <div style="text-align:center"><div style="position:relative;width:240px;height:200px;margin:0 auto">
  <div style="position:absolute;left:0;top:60px;opacity:.3">${apet('goose', '', '', 4, ' data-fit="110"')}</div>
  <div style="position:absolute;left:130px;top:80px">${hogball(80)}</div>
  ${[[120, 70], [210, 60], [200, 160], [110, 170]].map(([x, y]) => `<i style="position:absolute;left:${x}px;top:${y}px;width:6px;height:6px;background:#f2c23a"></i>`).join('')}
 </div><div class="eb" style="color:#fdc357;margin-top:14px">Caught</div><h4 style="font-size:34px;margin-top:6px">The Goose is yours</h4><p class="dimt">Hog balls left: 2</p></div>
 <div class="dlg" style="position:static;width:420px"><h5>Name your Goose</h5><div style="margin:12px 0;padding:10px 12px;border:1px solid var(--acc);border-radius:6px;background:var(--p2);font-size:16px">Honk<span style="color:var(--acc)">|</span></div>
  <div class="eb">Give it a look</div><div class="row" style="gap:8px;margin:10px 0 14px">${[['', ''], ['collar', 'gold'], ['bandana', 'red'], ['scarf', 'blue'], ['cap', 'green']].map(([l, c], i) => `<div class="petbox" style="width:68px;height:62px;${i === 2 ? 'box-shadow:0 0 0 2px var(--acc) inset' : ''}">${apet('goose', l, c, 2)}</div>`).join('')}</div>
  <p class="faint" style="font-size:13px">You have another Goose, Lv 31 Mabel. A look tells them apart.</p>
  <div class="row" style="margin-top:16px"><span class="sp"></span><span class="btn">Later</span><span class="btn pri">Put it in my field</span></div></div>
</div></div>`

M.trough = () => { const owned = [['pigeon', 'Pigeon', 2], ['dog', 'Sausage dog', 1], ['crab', 'Crab', 1], ['goose', 'Goose', 1]]
  const road = [['ducks', 'Ducklings'], ['drone', 'Drone']]
  const hidden = ['ghost', 'hatchling', 'ufo', 'drake', 'geese', 'dragon']
  const card = (inner, st = '') => `<div class="pc" style="padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px;${st}">${inner}</div>`
  return `<div class="app">${side('Trough')}<div class="main"><div class="row"><h4>The Trough</h4><span class="sp"></span><span class="nb" style="color:#f2c23a">4,210 Hogbucks</span></div>${tabs(['Pets', 'Hog balls', 'Looks', 'Your road', 'Coach', 'Silly'], 'Pets')}
<div class="row" style="gap:16px;align-items:stretch">
 <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
  ${owned.map(([k, n, c]) => card(`<div style="height:70px;display:grid;place-items:center">${apet(k, '', '', 3, ' data-fit="76"')}</div><b>${n}</b><span class="goodt" style="font-size:12px">Caught${c > 1 ? ` × ${c}` : ''}</span>`)).join('')}
  ${road.map(([k, n]) => card(`<div style="height:70px;display:grid;place-items:center">${apet(k, '', '', 3, ' data-fit="76"')}</div><b>${n}</b><span class="warnt" style="font-size:12px">Out on the road</span>`, 'border-color:#a8770f')).join('')}
  ${hidden.map((k) => card(`<div style="height:70px;display:grid;place-items:center">${apet(k, '', '', 3, ' data-sil="1" data-fit="76"')}</div><b class="faint">???</b><span class="faint" style="font-size:12px">Keep riding</span>`, 'opacity:.7')).join('')}
 </div>
 <div class="pc" style="width:250px;display:flex;flex-direction:column;gap:10px"><div class="eb">Hog balls</div><div class="row">${hogball(56)}<div><b class="d" style="font-size:22px">3 of 10</b><div class="faint" style="font-size:12px">One a catch</div></div></div>
  <div class="row"><span>One</span><span class="sp"></span><span class="btn sm">100</span></div><div class="row"><span>Five</span><span class="sp"></span><span class="btn sm pri">400</span></div>
  <p class="faint" style="font-size:12px">Pets aren't for sale. "Out on the road" means it can turn up on your rides now. Greyed ones need more riding; we don't say how much.</p></div>
</div></div></div>` }

M.looks = () => `<div class="app">${side('Community')}<div class="main"><div class="row"><span class="faint">Your field ›</span><h4>Pigeons</h4><span class="faint">3 caught</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">${[['Gus', 14, 'bandana', 'red', 'Bandana, red'], ['Ruth', 9, 'bell', 'sky', 'Bell collar, sky'], ['Pidge', 2, 'cap', 'green', 'Little cap, green']].map(([n, l, lk, c, t], i) => `<div class="pc" style="text-align:center;${i === 2 ? 'border-color:var(--acc)' : ''}"><span class="nb" style="font-size:12px;padding:3px 8px">${n} · ${l}</span><div style="height:130px;display:grid;place-items:center">${apet('pigeon', lk, c, 7)}</div><b>${n}</b><div class="faint" style="font-size:13px">${t}</div></div>`).join('')}</div>
<div class="pc"><div class="row"><b>Pidge's look</b><span class="sp"></span><span class="faint" style="font-size:13px">Looks never change stats</span></div>
 <div class="row" style="gap:10px;margin-top:12px">${ACC.LOOKS.map(([id, n, how]) => `<div style="text-align:center;width:104px"><div class="petbox" style="height:70px;${id === 'cap' ? 'box-shadow:0 0 0 2px var(--acc) inset' : ''}">${apet('pigeon', id, id === 'cap' ? 'green' : 'gold', 3)}</div><div style="font-size:13px;margin-top:4px"><b>${n}</b></div><div class="faint" style="font-size:11px">${how}</div></div>`).join('')}</div>
 <div class="row" style="gap:6px;margin-top:12px"><span class="faint" style="font-size:13px">Colour</span>${Object.values(ACC.COLS).map((c, i) => `<i style="width:22px;height:22px;border-radius:4px;background:${c};${i === 3 ? 'box-shadow:0 0 0 2px #eff4fa' : ''}"></i>`).join('')}</div></div>
</div></div>`

M.phone = () => `<div class="app phone">
<div class="row" style="padding:14px 16px;border-bottom:1px solid var(--ln);background:var(--p1)"><b>Ray vs Sam</b><span class="faint">· R4/14</span><span class="sp"></span><b class="d" style="font-size:20px;color:var(--warn)">0:09</b></div>
<div style="padding:12px;display:flex;flex-direction:column;gap:10px">
${plate('Sam', 'Squall', 34, 88, 142, null)}
<div class="scene" style="height:210px"><canvas class="bg" data-scene="arena" data-h="210"></canvas><div class="pet" style="left:8%;bottom:10px">${pet('razorback', 4)}</div><div class="pet" style="right:10%;top:20px">${pet('squall', 3, true)}</div></div>
${plate('Gristle', 'Razorback', 36, 121, 168, 6)}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['Root', 'climb', '40 s · 305–334 W'], ['Grind down', 'climb', '60 s · 290–313 W'], ['Dig in', 'climb', '45 s · 276–305 W'], ['Draft', 'diesel', '60 s · easy']].map(([n, t, a], i) => `<div class="mv ${i === 0 ? 'sel' : ''}" style="min-height:76px"><b class="d" style="font-size:18px">${n}</b>${chip(t)}<span class="dimt" style="font-size:12px">${a}</span></div>`).join('')}</div>
<div class="mv off" style="border-style:dashed"><b class="d">Threshold blast</b><span class="faint" style="font-size:12px">Needs 8 Grit</span></div>
<div class="row" style="gap:8px">${[['W', '142'], ['rpm', '84'], ['bpm', '131']].map(([u, v]) => `<div class="pc" style="flex:1;padding:10px"><div class="big" style="font-size:32px">${v}<span class="unit">${u}</span></div></div>`).join('')}</div>
</div></div>`

const cmTabs = tabs(['Feed', 'Inbox', 'Friends', 'Boards', 'Crews', 'Pen'], 'Pen')
const teamCard = (id, name, sp, lvl, legs) => `<div class="pc2" style="display:flex;gap:12px;align-items:center"><div class="petbox" style="width:96px;height:80px">${pet(id, 2)}</div><div class="col" style="gap:4px;flex:1"><div class="row" style="gap:8px"><b class="d" style="font-size:18px">${name}</b><span class="faint">${sp}</span></div><div class="row" style="gap:8px">${chip(TYPEOF[id])}<span class="faint">Lv ${lvl}</span></div>${hp(legs)}</div></div>`
M.hub = () => `<div class="app">${side('Community')}<div class="main"><h4>Community</h4>${cmTabs}
<div style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px;flex:1">
 <div class="col" style="gap:14px">
  <div class="pc col"><div class="row"><h5>Your team</h5><span class="sp"></span><span class="btn sm">Change team</span></div>
   ${teamCard('razorback', 'Gristle', 'Razorback', 36, 100)}${teamCard('lampowl', 'Lamp', 'Lampowl', 33, 100)}${teamCard('bidon', 'Bidon', 'Bidon', 24, 100)}</div>
  <div class="pc row" style="gap:16px"><div style="width:58px;height:58px;border-radius:50%;background:var(--p3);display:grid;place-items:center">${ico('trophy', 'width:28px;height:28px;color:#f2c23a')}</div><div><div class="eb">Season · December</div><b class="d" style="font-size:26px">Rouleur II</b><div class="faint">1,412 · 21 won, 9 lost · 88 to Puncheur</div></div><span class="sp"></span><span class="btn pri">Find a ranked bout</span></div>
 </div>
 <div class="col" style="gap:14px">
  <div class="pc"><h5 style="margin-bottom:6px">Up for a bout</h5><div class="lst">${[['S', 'Sam', 'Riding now · open to a bout', true], ['J', 'Jo', 'On CrankHog', true], ['W', 'Will', 'Active 2 h ago', false], ['P', 'Priya', 'Active 1 day ago', false]].map(([f, n, s, dot]) => `<div><span class="face ${dot ? 'dot' : ''}">${f}</span><div style="flex:1"><b>${n}</b><div class="faint" style="font-size:12px">${s}</div></div>${n === 'Sam' ? '<span class="btn sm pri">Live bout</span>' : ''}<span class="btn sm">${ico('mail')}Mail</span></div>`).join('')}</div></div>
  <div class="pc"><h5 style="margin-bottom:6px">Your bouts</h5><div class="lst">
   <div>${ico('mail')}<div style="flex:1"><b>Mail bout with Jo</b><div class="faint" style="font-size:12px">Your turn · ride your plan by Thursday 18:00</div></div><span class="btn sm pri">Ride it</span></div>
   <div>${ico('users')}<div style="flex:1"><b>Tuesday Hammers league</b><div class="faint" style="font-size:12px">Week 2 · 3 of 5 bouts done · you're 2nd</div></div><span class="btn sm">Open</span></div>
   <div>${ico('check')}<div style="flex:1"><b>Beat Will, 2 pets to 1</b><div class="faint" style="font-size:12px">Yesterday · +14 · Gristle hit Perfect twice</div></div><span class="btn sm">Replay</span></div>
  </div></div>
 </div>
</div></div></div>`

M.challenge = () => `<div class="app" style="position:relative">${side('Community')}<div class="main"><h4>Community</h4>${cmTabs}</div>
<div class="scrim"></div><div class="dlg" style="left:310px;top:60px;width:620px">
 <div class="row"><span class="face dot">S</span><h4>Challenge Sam</h4><span class="sp"></span><span class="faint">Riding now</span></div>
 <div class="col" style="margin-top:16px;gap:14px">
  <div><div class="eb" style="margin-bottom:6px">Format</div><div class="seg"><span class="on">Live: ride together now</span><span>Mail: each rides within 48 h</span></div></div>
  <div><div class="eb" style="margin-bottom:6px">Length</div><div class="seg"><span>1 pet · about 15 min</span><span class="on">3 pets · about 25 min</span><span>3 pets, long · 35 min</span></div></div>
  <div><div class="eb" style="margin-bottom:6px">Your team</div><div class="row" style="gap:8px">${['razorback', 'lampowl', 'bidon', 'cogling'].map((id, i) => `<div class="petbox" style="width:84px;height:72px;${i < 3 ? 'outline:2px solid var(--acc)' : 'opacity:.6'}">${pet(id, 2)}</div>`).join('')}${['goose', 'dragon'].map((k) => `<div class="petbox" style="width:84px;height:72px;opacity:.6"><img src="pets/${k}-25.png" alt="" style="max-width:76px;max-height:64px"></div>`).join('')}</div></div>
  <div class="row"><div class="sw"></div><div><b>Ranked</b><div class="faint" style="font-size:13px">Pets set to level 50. Moves both your Pen ratings.</div></div></div>
  <div class="pc2" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${[['Battle FTP', '290 W', 'set 285, estimate 290'], ['The ride', '25 min', 'about 14 efforts'], ['Load', 'about 40', 'TSS']].map(([l, v, s]) => `<div><div class="eb">${l}</div><b class="d" style="font-size:22px">${v}</b><div class="faint" style="font-size:12px">${s}</div></div>`).join('')}</div>
  <div class="pc2 row" style="gap:16px"><span class="eb">Ranked · Cat 3</span><span>Sam is 120 above you</span><span class="sp"></span><span>Win <b class="goodt">+21</b></span><span>Lose <b class="badt">−11</b></span></div>
  <div class="row"><span class="faint" style="font-size:13px">Sam sees your name, team and rank. Your watts stay yours.</span><span class="sp"></span><span class="btn">Cancel</span><span class="btn pri">Send challenge</span></div>
 </div></div></div>`

M.pet = () => `<div class="app">${side('Community')}<div class="main"><div class="row"><span class="faint">Pen ›</span><h4>Gristle</h4><span class="faint">Razorback</span><span class="sp"></span><span class="btn sm">Rename</span><span class="btn sm pri">Wear in the Locker</span></div>
<div style="display:grid;grid-template-columns:400px 1fr;gap:16px;flex:1">
 <div class="col" style="gap:14px"><div class="petbox" style="height:250px;background:var(--p1);border:1px solid var(--ln)">${pet('razorback', 7)}</div>
  <div class="pc col" style="gap:8px"><div class="row">${chip('climb')}<b class="d" style="font-size:20px">Level 36</b><span class="sp"></span><span class="faint">2,140 min ridden together</span></div><div class="bar"><i style="width:62%;background:var(--acc)"></i></div><div class="faint" style="font-size:12px">412 XP to level 37 · 21 won, 9 lost</div>
  ${[['Legs', 168, 84], ['Punch', 74, 74], ['Guard', 81, 81], ['Snap', 61, 61]].map(([n, v, p]) => `<div class="stat"><span class="dimt">${n}</span><div class="bar"><i style="width:${p}%;background:#37b858"></i></div><b class="d">${v}</b></div>`).join('')}</div>
 </div>
 <div class="col" style="gap:14px">
  <div class="pc"><h5 style="margin-bottom:10px">Moves</h5><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['Root', 'climb', '40 s at 105–115 %, under 75 rpm'], ['Grind down', 'climb', '60 s at 100–108 %, under 70 rpm'], ['Dig in', 'climb', '45 s at 95–105 %, under 75 rpm'], ['Draft', 'diesel', '60 s at 55–70 %, smooth']].map(([n, t, a]) => `<div class="mv"><div class="row" style="gap:8px"><b class="d" style="font-size:17px">${n}</b>${chip(t)}</div><span class="dimt" style="font-size:13px">${a}</span></div>`).join('')}
  <div class="mv" style="grid-column:span 2;border-color:#a8770f"><div class="row" style="gap:8px">${ico('star', 'color:#f2c23a')}<b class="d" style="font-size:17px">Threshold blast</b><span class="faint">Power skill</span></div><span class="dimt" style="font-size:13px">2:00 at 100–105 % · 150 power, ignores Guard · from Twenty at threshold</span></div></div>
  <p class="faint" style="margin-top:8px;font-size:13px">Next move at level 40: Switchback.</p></div>
  <div class="pc"><h5 style="margin-bottom:10px">Line</h5><div class="row" style="gap:10px;align-items:stretch">${[['hoglet', 'Hoglet', 'Found 2 Nov · escaped a piglet'], ['tusker', 'Tusker', 'Level 16 · 19 Nov'], ['razorback', 'Razorback', 'Level 32 + 20:00 at FTP · 9 Dec']].map(([id, n, s], i) => `${i ? '<div style="align-self:center" class="faint">›</div>' : ''}<div class="pc2" style="flex:1;text-align:center"><div class="petbox" style="height:84px;background:none">${pet(id, 2)}</div><b>${n}</b><div class="faint" style="font-size:12px">${s}</div></div>`).join('')}</div></div>
 </div>
</div></div></div>`

const ALL = LINES.flatMap(([, , , st]) => st.map((s) => s[0]))
const FOUND = new Set(['hoglet', 'tusker', 'razorback', 'puff', 'drip', 'bidon', 'nutlet', 'cogling', 'hootlet', 'hootspin', 'lampowl', 'gloop', 'kidlet', 'fizzle'])
M.dex = () => `<div class="app">${side('Community')}<div class="main"><div class="row"><h4>Field guide</h4><span class="faint">14 of 24 found</span><span class="sp"></span><div class="seg" style="width:340px"><span class="on">All</span><span>Sprint</span><span>Climb</span><span>Diesel</span><span>Spin</span></div></div>
<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:8px">${ALL.map((id, i) => { const f = FOUND.has(id); const n = LINES.flatMap((l) => l[3]).find((s) => s[0] === id)[1]; return `<div class="pc" style="padding:10px;text-align:center"><div class="petbox" style="height:74px">${pet(id, 2, false, !f)}</div><div class="faint" style="font-size:11px;margin-top:6px">No. ${String(i + 1).padStart(2, '0')}</div><b>${f ? n : 'Not found'}</b><div style="margin-top:4px">${f ? chip(TYPEOF[id]) : '<span class="faint" style="font-size:12px">Keep riding</span>'}</div></div>` }).join('')}</div>
</div></div>`

M.feats = () => `<div class="app" style="position:relative">${side('Community')}<div class="main"><div class="row"><span class="faint">Pen ›</span><h4>Power skills</h4><span class="faint">4 of 8 unlocked</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[
  ['Threshold blast', 'Twenty at threshold', 'Done 9 Dec: 20:14 at 101 %', 100],
  ['Breakaway', 'Lights out', 'Your 15 s best: 712 W · beat it', 0],
  ['Breakthrough', 'New you', '20-min best 4.03 W/kg · 90-day best 4.07', 96],
  ['Second wind', 'Three hours', 'Longest this year: 3:24 · done', 100],
  ['Wall of legs', '1,000 m up', 'Best: 812 m on Alpe stretch', 81],
  ['Cadence storm', 'Spin to win', 'Best: 41 s at 120 rpm', 68],
  ['Night shift', 'Ten after dark', '10 of 10 · done', 100],
  ['Tusk call', 'Hogfather escaped', 'Escaped the razorback; the Hogfather waits', 50],
].map(([s, f, d, p]) => `<div class="pc row" style="gap:12px"><div style="width:44px;height:44px;border-radius:8px;background:${p === 100 ? '#3a3010' : 'var(--p2)'};display:grid;place-items:center">${ico(p === 100 ? 'star' : 'lock', p === 100 ? 'color:#f2c23a;width:22px;height:22px' : 'color:var(--faint)')}</div><div style="flex:1"><div class="row" style="gap:8px"><b class="d" style="font-size:18px">${s}</b><span class="faint">${f}</span></div><div class="dimt" style="font-size:13px">${d}</div>${p < 100 ? `<div class="bar" style="margin-top:6px;height:6px"><i style="width:${p}%;background:var(--acc)"></i></div>` : ''}</div></div>`).join('')}</div>
</div>
<div class="toast" style="right:24px;bottom:24px;width:380px;display:flex;gap:12px;border-color:#a8770f">${ico('star', 'color:#f2c23a;width:24px;height:24px')}<div><b>Power skill unlocked: Threshold blast</b><p class="dimt" style="font-size:13px;margin-top:2px">20:14 at 101 % of FTP. Your Tusker can evolve too.</p><div class="row" style="margin-top:8px;gap:8px"><span class="btn sm pri">Equip</span><span class="btn sm">Later</span></div></div></div></div>`

M.evolve = () => `<div class="app" style="position:relative">${side('Home')}<div class="main"></div><div class="scrim" style="background:rgba(10,16,32,.86)"></div>
<div style="position:absolute;left:208px;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px">
 <div class="eb">After Tuesday's ride</div><h4 style="font-size:36px">Your Tusker is ready to evolve</h4>
 <div class="row" style="gap:40px;align-items:center"><div style="opacity:.55">${pet('tusker', 6)}</div><div class="d" style="font-size:40px;color:var(--faint)">›</div><div style="filter:drop-shadow(0 0 24px rgba(242,194,58,.55))">${pet('razorback', 8)}</div></div>
 <p class="dimt" style="max-width:520px;text-align:center;font-size:16px">Level 32, and you held 101 % of FTP for 20:14. Razorback: Legs +22, Punch +11, and it learns Grind down.</p>
 <div class="row"><span class="btn">Not yet</span><span class="btn pri">Evolve</span></div>
</div></div>`

M.summary = () => { const r = [1.02, .96, 1.08, 1.08, .74, 1.1, .88, 1.15, 1.12, 1.04, .98]; const s = [.9, 1.05, .92, .92, 1.0, .85, .96, .8, .9, .7, .77]
  return `<div class="app">${side('History')}<div class="main"><div class="row"><span class="faint">History ›</span><h4>Bout with Sam</h4><span class="faint">Today, 18:40 · live · ranked</span><span class="sp"></span><span class="btn sm">Replay</span><span class="btn sm">Share to crew</span></div>
<div class="pc row" style="gap:24px;background:linear-gradient(90deg,rgba(106,221,136,.12),transparent 60%)"><div><div class="eb">Result</div><b class="d" style="font-size:34px;color:var(--good);white-space:nowrap">Won, 2 pets left</b></div><div class="row" style="gap:6px">${['razorback', 'lampowl', 'bidon'].map((id, i) => `<div class="petbox" style="width:70px;height:58px;${i === 2 ? 'opacity:.4' : ''}">${pet(id, 1)}</div>`).join('')}<span class="faint" style="margin:0 8px">vs</span>${['squall', 'turbosnail', 'cogling'].map((id) => `<div class="petbox" style="width:70px;height:58px;opacity:.4">${pet(id, 1)}</div>`).join('')}</div><span class="sp"></span><div><div class="eb">Pen rating</div><b class="d" style="font-size:28px">1,433 <span class="goodt" style="font-size:16px">+21</span></b></div></div>
<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;flex:1">
 <div class="pc"><div class="row"><h5>Clean, round by round</h5><span class="sp"></span><span class="row faint" style="font-size:12px;gap:6px"><i style="width:10px;height:10px;background:var(--acc);display:inline-block;border-radius:2px"></i>You<i style="width:10px;height:10px;background:#8c69c5;display:inline-block;border-radius:2px;margin-left:8px"></i>Sam</span></div>
  <div style="display:flex;align-items:flex-end;gap:10px;height:300px;margin-top:14px;border-bottom:1px solid var(--ln2);position:relative"><div style="position:absolute;left:0;right:0;bottom:${(1 / 1.2) * 100}%;border-top:1px dashed var(--ln2)"></div>${r.map((v, i) => `<div style="flex:1;display:flex;gap:2px;align-items:flex-end;height:100%"><i style="flex:1;height:${(v / 1.2) * 100}%;background:var(--acc);border-radius:2px 2px 0 0"></i><i style="flex:1;height:${(s[i] / 1.2) * 100}%;background:#8c69c5;border-radius:2px 2px 0 0"></i></div>`).join('')}</div>
  <div style="display:flex;gap:10px;margin-top:4px">${r.map((_, i) => `<span class="faint" style="flex:1;text-align:center;font-size:11px">${i + 1}</span>`).join('')}</div>
  <p class="faint" style="font-size:12px;margin-top:8px">Dashed line: Clean 1.0. Round 8: Perfect. Round 9: Threshold blast for 58.</p></div>
 <div class="col" style="gap:12px">
  <div class="pc" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['Time', '27:40'], ['Load', '41 TSS'], ['NP', '268 W'], ['Efforts', '11']].map(([l, v]) => `<div><div class="eb">${l}</div><b class="d" style="font-size:24px">${v}</b></div>`).join('')}</div>
  <div class="pc"><div class="lst"><div><span class="faint" style="flex:1">Pen rating</span><b class="goodt">+21</b><span class="faint">upset: Sam was 120 above you</span></div><div><span class="faint" style="flex:1">Hogbucks</span><b>+62</b><span class="faint">for the minutes</span></div><div><span class="faint" style="flex:1">Gristle</span><b style="white-space:nowrap">Legs 64 %</b><span class="faint">about 20 easy min to full, then XP</span></div><div><span class="faint" style="flex:1">Lamp</span><b style="white-space:nowrap">Legs 38 %</b><span class="faint">about 40 easy min to full</span></div><div><span class="faint" style="flex:1">Battle FTP</span><b>290 W</b><span class="faint">unchanged</span></div></div></div>
 </div>
</div></div></div>` }

M.mail = () => { const plan = [['Root', 'climb'], ['Root', 'climb'], ['Grind down', 'climb'], ['Draft', 'diesel'], ['Grind down', 'climb'], ['Dig in', 'climb'], ['Threshold blast', 'climb'], ['Draft', 'diesel'], ['Root', 'climb'], ['Root', 'climb']]; const hts = { Root: 110, 'Grind down': 104, Draft: 62, 'Dig in': 100, 'Threshold blast': 102 }
  return `<div class="app">${side('Community')}<div class="main"><div class="row"><span class="faint">Pen ›</span><h4>Mail bout with Jo</h4><span class="faint">Ride by Thursday 18:00 · Jo has ridden theirs</span></div>
<div style="display:grid;grid-template-columns:1fr 1.1fr;gap:16px;flex:1">
 <div class="pc col" style="gap:6px"><div class="row"><h5>Your plan for Gristle</h5><span class="sp"></span><span class="faint" style="font-size:12px">Lamp and Bidon follow theirs</span></div>
 ${plan.slice(0, 8).map(([m, t], i) => `<div class="row pc2" style="padding:7px 10px"><span class="faint" style="width:56px">Round ${i + 1}</span><b style="flex:1">${m}</b>${chip(t)}<span class="faint">▾</span></div>`).join('')}
 <div class="faint" style="font-size:12px">+ 6 more rounds</div></div>
 <div class="col" style="gap:14px">
  <div class="pc"><h5 style="margin-bottom:8px">Rules</h5><div class="lst"><div><span style="flex:1">If Gristle's Legs are under 30 %</span><b>Draft</b></div><div><span style="flex:1">If Jo's pet is Spin</span><b>Grind down</b></div><div><span style="flex:1">If Grit is 8 or more</span><b>Threshold blast</b></div><div class="acct">Add a rule</div></div></div>
  <div class="pc"><div class="row"><h5>Your plan as a workout</h5><span class="sp"></span><span class="faint">about 31 min · 12 efforts</span></div>
   <div style="display:flex;align-items:flex-end;gap:3px;height:110px;margin-top:12px">${plan.map(([m]) => `<i style="flex:3;height:${hts[m] * 0.8}%;background:${m === 'Draft' ? '#2997fe' : m === 'Threshold blast' ? '#f2c23a' : '#37b858'};border-radius:2px 2px 0 0"></i><i style="flex:2;height:40%;background:var(--p3)"></i>`).join('')}</div>
   <p class="faint" style="font-size:12px;margin-top:8px">The rules can change a round, so the workout is the plan as written. The database plays both rides out once you've ridden.</p></div>
  <div class="row"><span class="sp"></span><span class="btn">Save plan</span><span class="btn pri">Ride it now</span></div>
 </div></div></div></div>` }

M.ladder = () => `<div class="app">${side('Community')}<div class="main"><h4>Community</h4>${cmTabs}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1">
 <div class="col" style="gap:14px"><div class="pc col" style="gap:12px;align-items:center;text-align:center;padding:28px"><div class="seg" style="width:260px"><span class="on">Ranked</span><span>Unranked</span></div><div class="eb">Cat 3 · team power 1,840 of 2,100</div><b class="d" style="font-size:30px">Looking for a bout</b><div class="d" style="font-size:52px">0:42</div><div class="dimt">Rouleur II · 1,412 · Cat 3 only · looking 1,262 to 1,562</div><div class="row" style="gap:8px">${[['Gristle','100'],['Bleat','72'],['Pinch','58']].map(([n,l]) => `<span class="pc2" style="padding:4px 10px;font-size:12px">${n} · Legs ${l} %</span>`).join('')}</div><div class="bar" style="width:70%"><i style="width:55%;background:var(--acc)"></i></div><p class="faint" style="font-size:13px">Warm up while you wait: matches go only to riders who are pedalling. After 2 minutes you'll be offered a mail bout instead.</p><span class="btn">Stop looking</span></div>
 <div class="pc"><h5>Season rewards</h5><p class="dimt" style="margin-top:6px">Puncheur by 31 December: the Pen pennant for your profile frame, and a title.</p></div></div>
 <div class="pc"><div class="row"><h5>Friends this season</h5><span class="sp"></span><div class="seg" style="width:180px"><span class="on">Friends</span><span>Crew</span></div></div><div class="lst" style="margin-top:6px">${[['P', 'Priya', 'Capitano I', '1,733'], ['R', 'Ray', 'Rouleur II', '1,412'], ['S', 'Sam', 'Rouleur I', '1,371'], ['J', 'Jo', 'Domestique III', '1,208'], ['W', 'Will', 'Domestique I', '1,122'], ['D', 'Dana', 'Neo-pro', '1,040']].map(([f, n, r, v], i) => `<div style="${n === 'Ray' ? 'background:var(--p2);margin:0 -8px;padding:9px 8px;border-radius:6px' : ''}"><b class="d" style="width:20px">${i + 1}</b><span class="face">${f}</span><b style="flex:1">${n}</b><span class="faint">${r}</span><b class="d">${v}</b></div>`).join('')}</div></div>
</div></div></div>`

M.crew = () => { const names = ['Ray', 'Sam', 'Jo', 'Priya', 'Will']; const res = [[null, 'W', '·', 'L', 'W'], ['L', null, 'W', '·', 'W'], ['·', 'L', null, 'W', '·'], ['W', '·', 'L', null, 'W'], ['L', 'L', '·', 'L', null]]
  return `<div class="app">${side('Community')}<div class="main"><div class="row"><h4>Tuesday Hammers</h4><span class="sp"></span></div>${tabs(['Home', 'Book', 'Board', 'Smack', 'Pen'], 'Pen')}
<div style="display:grid;grid-template-columns:1.3fr 1fr;gap:16px;flex:1">
 <div class="pc"><div class="row"><h5>League · week of 15 December</h5><span class="sp"></span><span class="faint">10 bouts · 6 done · ends Sunday 23:59</span></div>
 <table style="margin-top:12px;font-size:14px;width:100%"><tr><th></th>${names.map((n) => `<th style="text-align:center">${n}</th>`).join('')}<th style="text-align:right">Won</th></tr>${names.map((n, i) => `<tr><td><b>${n}</b></td>${res[i].map((v) => `<td style="text-align:center;${v === null ? 'background:var(--p2)' : ''}" class="${v === 'W' ? 'goodt' : v === 'L' ? 'badt' : 'faint'}">${v === 'W' ? 'Won' : v === 'L' ? 'Lost' : v === '·' ? 'To ride' : ''}</td>`).join('')}<td style="text-align:right" class="d">${res[i].filter((v) => v === 'W').length}</td></tr>`).join('')}</table></div>
 <div class="col" style="gap:14px"><div class="pc row" style="gap:14px"><div class="petbox" style="width:90px;height:76px">${pet('summit', 2)}</div><div><div class="eb">Pet of the week so far</div><b class="d" style="font-size:20px">Priya's Summit</b><div class="faint" style="font-size:13px">3 bouts, Clean 1.06 average</div></div></div>
 <div class="pc"><h5>Your bouts left</h5><div class="lst" style="margin-top:6px"><div><span class="face">J</span><b style="flex:1">Jo</b><span class="btn sm pri">Plan and ride</span></div></div></div>
 <div class="pc2 dimt" style="font-size:13px">The winner's crew banner flies the Pen pennant next week. Results post to the smack board.</div></div>
</div></div></div>` }

M.watch = () => `<div class="app" style="flex-direction:column"><div class="row" style="padding:12px 20px;border-bottom:1px solid var(--ln);background:var(--p1)"><span class="faint">Watching</span><b>Ray vs Sam · Round 6 of 14</b><span class="sp"></span><span class="faint">${ico('eye')} 3 watching</span></div>
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;flex:1">
${arena(420, 'razorback', 'squall', `<div style="position:absolute;left:16px;top:14px">${plate('Sam', 'Squall', 34, 57, 142, null)}</div><div style="position:absolute;right:16px;bottom:14px">${plate('Ray · Gristle', 'Razorback', 36, 96, 168, null)}</div>
<div style="position:absolute;left:44%;top:18px;display:flex;gap:18px">${['J', 'W', 'P'].map((f) => `<div style="background:#fff;border-radius:20px;padding:4px 10px 4px 4px;display:flex;gap:6px;align-items:center;color:#111d36;font-weight:700"><span class="face" style="width:24px;height:24px;font-size:11px;background:#d8e1e9">${f}</span>${f === 'J' ? 'Dig in, Ray' : ''}</div>`).join('')}</div>`)}
<div class="row" style="gap:12px"><div class="pc" style="flex:1"><div class="eb">Ray · Grind down</div><div class="row" style="gap:8px;margin-top:4px"><div class="bar" style="flex:1"><i style="width:88%;background:var(--acc)"></i></div><b class="d">Clean 1.04</b></div></div><div class="pc" style="flex:1"><div class="eb">Sam · Draft</div><div class="row" style="gap:8px;margin-top:4px"><div class="bar" style="flex:1"><i style="width:92%;background:#8c69c5"></i></div><b class="d">Clean 1.00</b></div></div></div>
<div class="row" style="gap:8px"><div class="pc2" style="flex:1;color:var(--faint)">Cheer for Ray or Sam</div><span class="btn">Send</span><span class="faint" style="font-size:13px">Dares, pranks and coach swaps are off during a bout.</span></div>
</div></div>`

M.settings = () => `<div class="app">${side('Settings')}<div class="main"><h4>Settings</h4>${tabs(['Athlete & FTP', 'Coach', 'Journeys', 'Community', 'Connections', 'AI', 'Account'], 'Community')}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
 <div class="pc col" style="gap:10px"><h5>Pet battles</h5>
  ${[['Open to bouts', 'Friends can challenge you, and see you in Up for a bout.', true], ['Open ladder', 'Ranked bouts with riders who aren\'t friends. They see your first name, avatar, pets and rank.', false], ['ERG assist', 'The trainer holds each band for you. Clean tops out at 1.0, and no surges.', false], ['Coach picks when I don\'t', 'If the pick window runs out, your coach picks the move.', true], ['Show my watts to opponents', 'Off: they see how clean you are, never your watts.', false]].map(([t, d, on]) => `<div class="row" style="align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--ln)"><div style="flex:1"><b>${t}</b><div class="faint" style="font-size:13px">${d}</div></div><div class="sw ${on ? '' : 'off'}"></div></div>`).join('')}
 </div>
 <div class="pc col" style="gap:10px"><h5>Battle FTP: 290 W</h5><p class="dimt">The highest of these. Every band in a bout is a share of it.</p>
  <div class="lst">${[['Set in Athlete & FTP', '285 W', ''], ['Best efforts, 90 days', '290 W', 'used'], ['intervals.icu eFTP', '281 W', '']].map(([a, b, c]) => `<div><span style="flex:1">${a}</span><b class="d">${b}</b><span class="${c ? 'goodt' : 'faint'}" style="width:40px;font-size:12px">${c}</span></div>`).join('')}</div>
  <div class="pc2"><b>Sandbag guard</b><p class="dimt" style="font-size:13px;margin-top:4px">Ride over 108 % of battle FTP for 8 minutes in one bout and it goes up for the rest of the bout and after. Nothing else happens. It never goes down by itself.</p></div>
 </div>
</div></div></div>`

const pimg = (k, fed, z) => `<img src="pets/${k}-${fed}.png" alt="" style="image-rendering:pixelated;zoom:${z};display:block">`
const TCOL = { sprint: '#e88826', climb: '#37b858', diesel: '#2997fe', spin: '#a26ad5' }
const wkChart = (blocks, W = 520, H = 90, stroke = false) => { const T = blocks.reduce((a, b) => a + b[0], 0); let x = 0
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block" preserveAspectRatio="none">${blocks.map(([s, p, t]) => { const w = (s / T) * W, h = Math.min(H, (p / 170) * H), r = `<rect x="${x.toFixed(1)}" y="${(H - h).toFixed(1)}" width="${Math.max(1.2, w - 0.6).toFixed(1)}" height="${h.toFixed(1)}" fill="${t ? TCOL[t] : '#4c5d75'}" rx="1"/>`; x += w; return r }).join('')}<line x1="0" x2="${W}" y1="${H - H / 1.7}" y2="${H - H / 1.7}" stroke="#eff4fa" stroke-opacity=".35" stroke-dasharray="4 4"/></svg>` }
const mvChip = (n, t, r) => `<span class="pc2" style="padding:5px 10px;display:inline-flex;gap:6px;align-items:center;border:1px solid ${TCOL[t]}"><b>${n}</b>${r ? `<span class="faint" style="font-size:12px">${r}</span>` : ''}</span>`

M.lv100 = () => { const b = BASES[0][3], L = 100
  return `<div class="app">${side('Community')}<div class="main"><div class="row"><span class="faint">Pen ›</span><h4>Old Smoke</h4><span class="faint">Elder dragon</span><span class="sp"></span><span class="btn sm">Rename</span><span class="btn sm pri">Wear in the Locker</span></div>
<div style="display:grid;grid-template-columns:420px 1fr;gap:16px;flex:1">
 <div class="col" style="gap:14px"><div class="petbox" style="height:260px;background:var(--p1);border:1px solid var(--ln)">${pimg('elder', 25, 1.25)}</div>
  <div class="pc col" style="gap:8px"><div class="row">${chip('climb')}<b class="d" style="font-size:22px;color:var(--warn)">Level 100</b><span class="sp"></span><span class="faint">1,040 h ridden together</span></div><div class="bar"><i style="width:100%;background:var(--warn)"></i></div><div class="faint" style="font-size:12px">Top level · 212 won, 61 lost · the highest Legs of any pet</div>
  ${['Legs', 'Punch', 'Guard', 'Snap'].map((n, i) => `<div class="stat"><span class="dimt">${n}</span><div class="bar"><i style="width:${(statAt(b[i], L) / 300) * 100}%;background:#37b858"></i></div><b class="d">${statAt(b[i], L)}</b></div>`).join('')}</div>
 </div>
 <div class="col" style="gap:14px">
  <div class="pc"><h5 style="margin-bottom:10px">Moves</h5><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['Grind down', 'climb', '90 s at 100–108 %, under 70 rpm', 120], ['Root', 'climb', '70 s at 105–115 %, under 75 rpm', 83], ['Dig in', 'climb', '75 s at 95–105 %, under 75 rpm', 0], ['Long pull', 'diesel', '90 s at 92–98 %, smooth', 113]].map(([n, t, a, p]) => `<div class="mv"><div class="row" style="gap:8px"><b class="d" style="font-size:17px">${n}</b>${chip(t)}<span class="sp"></span><b class="d" style="color:var(--warn)">IV</b></div><span class="dimt" style="font-size:13px">${a}${p ? ` · ${p} power` : ' · blocks half'}</span></div>`).join('')}
  <div class="mv" style="grid-column:span 2;border-color:#a8770f"><div class="row" style="gap:8px">${ico('star', 'color:#f2c23a')}<b class="d" style="font-size:17px">Wall of legs</b><span class="faint">Power skill</span></div><span class="dimt" style="font-size:13px">60 s at 105 %, under 70 rpm · blocks every hit for 2 rounds · from 1,000 m up</span></div></div>
  <p class="faint" style="margin-top:8px;font-size:13px">Every move at rank IV.</p></div>
  <div class="pc"><h5 style="margin-bottom:10px">The egg line</h5><div class="row" style="gap:8px;align-items:stretch">${[['hatchling', 'Hatchling', '30,000 min'], ['drake', 'Drake', '45,000 min'], ['dragon', 'Dragon', '60,000 min'], ['elder', 'Elder dragon', '100,000 min']].map(([k, n, s], i) => `${i ? '<div style="align-self:center" class="faint">›</div>' : ''}<div class="pc2" style="flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><div style="height:74px;display:grid;place-items:end center">${pimg(k, 25, 0.55)}</div><b style="font-size:13px">${n}</b><div class="faint" style="font-size:11px">${s}</div></div>`).join('')}</div></div>
 </div>
</div></div></div>` }

M.penlib = () => { const sel = PEN_WORKOUTS[1]
  return `<div class="app" style="position:relative">${side('Workouts')}<div class="main"><div class="row"><h4>Workouts</h4><span class="sp"></span><span class="btn sm">New workout</span></div>
${tabs(['All', 'Favourites', 'Endurance', 'Threshold', 'VO2', 'Pets'], 'Pets')}
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${PEN_WORKOUTS.concat([['Rank II camp', 60, 'climb', [[600, 55], [400, 104, 'climb'], [240, 55], [400, 104, 'climb'], [240, 55], [400, 104, 'climb'], [240, 55], [400, 104, 'climb'], [600, 50]], ['Ranks up Climb moves'], '']]).map(([n, m, t, bl, teach]) => `<div class="pc col" style="gap:8px;${n === sel[0] ? 'border-color:var(--acc)' : ''}"><div class="row"><b class="d" style="font-size:18px">${n}</b><span class="sp"></span>${t === 'mix' ? '<span class="faint">Mixed</span>' : chip(t)}</div>${wkChart(bl, 300, 54)}<div class="faint" style="font-size:12px">${m} min · teaches ${teach.join(', ')}</div></div>`).join('')}</div>
</div>
<div class="scrim"></div>
<div class="dlg" style="left:290px;top:70px;width:780px"><div class="row"><h4>${sel[0]}</h4>${chip('climb')}<span class="faint">${sel[1]} min · TSS about 72</span><span class="sp"></span><span class="faint">✕</span></div>
 <div style="margin:14px 0 6px">${wkChart(sel[3], 730, 110)}</div><div class="faint" style="font-size:13px">${sel[5]}, 4 min easy between. Your bands: 290–313 W.</div>
 <div class="pc2" style="margin-top:14px"><div class="eb" style="margin-bottom:8px">Teaches</div><div class="row" style="flex-wrap:wrap;gap:8px">${sel[4].map((n) => mvChip(n, 'climb', 'rank I')).join('')}</div></div>
 <div class="pc2" style="margin-top:10px"><div class="eb" style="margin-bottom:8px">Who learns</div><div class="row" style="gap:14px">${[['razorback', 'Gristle', 'Root, Switchback'], ['kidlet', 'Bleat', 'all four'], ['crab', 'Pinch', 'Grind down, Dig in']].map(([k, n, w]) => `<div class="row" style="gap:8px"><div class="petbox" style="width:60px;height:50px">${k === 'crab' ? pimg('crab', 0, 0.6) : pet(k, 1)}</div><div><b>${n}</b><div class="faint" style="font-size:12px">${w}</div></div></div>`).join('')}<div class="row" style="gap:8px"><div class="petbox" style="width:60px;height:50px"><img src="pets/elder-0.png" alt="" style="image-rendering:pixelated;max-width:54px;max-height:44px"></div><div><b>Old Smoke</b><div class="faint" style="font-size:12px">knows them all</div></div></div></div></div>
 <div class="row" style="margin-top:16px"><span class="faint" style="font-size:13px">Passes at Clean 0.85 on three of the four efforts.</span><span class="sp"></span><span class="btn">Add to calendar</span><span class="btn pri">Ride it</span></div>
</div></div>` }

M.learned = () => `<div class="app" style="position:relative">${side('Ride')}<div class="main"><div class="row"><h4>Sprint school</h4><span class="faint">Saved · 45:12 · 31 TSS</span><span class="sp"></span><span class="btn sm">View ride</span></div>
<div class="pc">${wkChart(PEN_WORKOUTS[0][3], 1080, 80)}<div class="row" style="margin-top:8px;gap:6px">${['1.04', '1.08', '0.97', '1.11', '0.92', '1.06', '0.81', '1.02'].map((c, i) => `<span class="pc2" style="padding:4px 7px;font-size:11px;white-space:nowrap;${+c < 0.85 ? 'color:var(--bad)' : ''}">${i < 4 ? '15 s' : '8 s'} · Clean ${c}</span>`).join('')}<span class="sp"></span><b class="goodt">7 of 8 passed</b></div></div>
<div class="pc" style="border-color:#a8770f"><div class="row"><span class="eb" style="color:#f2c23a">Pen workout passed</span><h5>4 moves learned across your team</h5><span class="sp"></span><span class="faint">+45 Hogbucks for the minutes</span></div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px">${[['png', 'dog', 'Banger', 'Sausage dog · Lv 41', [['Jump', 'I'], ['Double kick', 'I']]], ['png', 'geese', 'The Committee', 'Goose gang · Lv 63', [['Rattle', 'I'], ['Snap', 'up to III']]], ['px', 'gale', 'Zip', 'Gale · Lv 22', [['Snap', 'I'], ['Jump', 'I'], ['Rattle', 'I']]], ['px', 'fizzle', 'Burnie', 'Fizzle · Lv 9', [['Snap', 'I'], ['Double kick', 'I']]]].map(([src, k, n, s, mv]) => `<div class="pc2 col" style="gap:8px;align-items:center;text-align:center"><div style="height:110px;display:grid;place-items:end center">${src === 'png' ? pimg(k, 25, 0.8) : pet(k, 3)}</div><b class="d" style="font-size:18px">${n}</b><span class="faint" style="font-size:12px">${s}</span><div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center">${mv.map(([m, r]) => mvChip(m, 'sprint', r)).join('')}</div></div>`).join('')}</div>
 <p class="faint" style="font-size:13px;margin-top:12px">The Goose gang is level 63, so it already had Snap and its rank III camp was done: this ride ranked Snap up as well.</p></div>
<div class="row"><span class="faint">Next for your team: The grinder teaches Climb moves to Gristle and Pinch.</span><span class="sp"></span><span class="btn">Add The grinder to Thursday</span></div>
</div></div>`

/* -------- render everything -------- */
document.querySelectorAll('[data-mock]').forEach((el) => { el.innerHTML = M[el.dataset.mock]() })
if ($('#looks')) $('#looks').innerHTML = ACC.LOOKS.map(([id, n, how], i) => `<div class="card">${apet(i % 2 ? 'hoglet' : 'pigeon', id, ['red', 'blue', 'gold', 'purple', 'green', 'sky', '', ''][i], 4, ' data-fit="110"')}<b>${n}</b><div class="faint" style="font-size:13px">${how}</div></div>`).join('')
ACC.paintAll()

$('#fair-pair').innerHTML = `<h3>Same ask, two riders</h3><p class="faint">Root: 40 s at 105–115 % of battle FTP, under 75 rpm.</p>
${[['Ray', 290, 72, '4.0'], ['Sam', 185, 68, '2.7']].map(([n, f, kg, wk]) => `<div style="margin:14px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${n} · ${f} W · ${wk} W/kg</b><span class="num">${Math.round(f * 1.05)}–${Math.round(f * 1.15)} W</span></div><div style="position:relative;height:26px;margin-top:6px;background:var(--panel3);border-radius:6px"><div style="position:absolute;left:${(f * 1.05) / 4}%;width:${(f * 0.1) / 4}%;top:0;bottom:0;background:var(--climb);border-radius:4px"></div></div></div>`).join('')}
<div style="display:flex;justify-content:space-between;color:var(--faint);font-size:13px"><span>0 W</span><span>200</span><span>400 W</span></div>
<p style="margin-top:12px">Both bands are the same width in % of FTP. Both riders who sit in theirs for 40 seconds score Clean 1.0, and the move does the same damage.</p>`

$('#moves tbody').innerHTML = MOVES.map(([n, t, k, g, p, a, lo, hi, , d]) => `<tr><td><b>${n}</b></td><td>${chip(t)}</td><td>${k}</td><td class="num">${g}</td><td class="num">${p || ''}</td><td>${a}</td><td class="num">${lo ? w(lo, hi, FTP.ray) : 'any'}</td><td class="num">${lo ? w(lo, hi, FTP.sam) : 'any'}</td><td>${d}</td></tr>`).join('')

$('#skillgrid').innerHTML = SKILLS.map(([s, f, how, ask, does, t]) => `<div class="card"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px"><svg class="ico" style="width:18px;height:18px;stroke:var(--gold);fill:none;stroke-width:2"><use href="#i-star"/></svg><h3 style="margin:0">${s}</h3>${chip(t)}</div><p><b>Feat: ${f}.</b> ${how}</p>${typeof earnTag === 'function' ? earnTag([{ 'Wall of legs': 'felt', 'Night shift': 'fun' }[s] || 'effort']) : ''}<p style="margin:0" class="faint">In a bout: ${ask}. ${does}</p></div>`).join('')

$('#lines').innerHTML = LINES.map(([line, t, unlock, st, feat]) => `<div class="card" style="display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:16px;align-items:center" data-line>
<div><h3 style="margin-bottom:8px">${line}</h3>${chip(t)}<p class="faint" style="margin:10px 0 0;font-size:14px">First found: ${unlock}.</p></div>
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;align-items:end">${st.map(([id, n, b], i) => `<div style="text-align:center"><div style="display:grid;place-items:end center;height:150px">${pet(id, 4)}</div><b class="num" style="font-size:20px">${n}</b><div class="faint" style="font-size:13px">${b}</div><div class="eb" style="margin-top:4px">${i === 0 ? 'Stage 1' : i === 1 ? 'Level 16' : 'Level 32 + ' + feat}</div></div>`).join('')}</div></div>`).join('')

const png = (k, fed, z) => `<img src="pets/${k}-${fed}.png" alt="" style="image-rendering:pixelated;zoom:${z};display:block">`
$('#oldlines').innerHTML = OLD_LINES.map(([line, t, blurb, st, mv]) => `<div class="card"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${line}</h3>${chip(t)}<span class="faint" style="font-size:14px">Signature move: ${mv}</span></div><p class="faint" style="margin:6px 0 12px;font-size:14px">${blurb}</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:end">${st.map(([k, n, mins]) => `<div style="text-align:center"><div style="display:grid;place-items:end center;height:110px">${png(k, 25, 1)}</div><b class="num" style="font-size:19px">${n}</b><div class="eb">${mins}</div></div>`).join('')}</div></div>`).join('')
$('#oldsingles').innerHTML = OLD_SINGLES.map(([k, n, t, mins, [evo, feat]]) => `<div class="card"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${n}</h3>${chip(t)}<span class="faint" style="font-size:14px">${mins}</span></div>
<div style="display:flex;gap:16px;align-items:flex-end;margin-top:12px;min-height:96px">${[[0, 'New'], [25, '25 treats'], [50, '50, crowned']].map(([fed, l]) => `<div style="text-align:center;display:flex;flex-direction:column;align-items:center">${png(k, fed, 0.8)}<div class="eb" style="margin-top:4px;white-space:nowrap">${l}</div></div>`).join('')}</div>
<p style="margin:10px 0 0;font-size:14px"><b>Battle evolution idea:</b> ${evo}${feat ? `, after ${feat}` : ''}.</p></div>`).join('')

/* levels */
{ const K = ['elder', 'phoenix', 'ducks', 'razorback', 'pigeon'], C = { elder: '#37b858', phoenix: '#e88826', ducks: '#2997fe', razorback: '#fdc357', pigeon: '#a26ad5' }, N = { elder: 'Elder dragon', phoenix: 'Phoenix', razorback: 'Razorback line (Hoglet, Tusker at 16, Razorback at 32)', pigeon: 'Pigeon', ducks: 'Duck family' }
  const B = Object.fromEntries(BASES.map((r) => [r[0], r[3][0]])), legs = (k, L) => k === 'egg' ? statAt(B.elder, L, 'elder') : k === 'razorback' ? (L < 16 ? statAt(B.hoglet, L, 'hoglet') : L < 32 ? statAt(B.tusker, L, 'tusker') : statAt(B.razorback, L, 'razorback')) : statAt(B[k], L, k)
  const x0 = 46, y0 = 266, W = 450, H = 246, X = (L) => x0 + (L / 100) * W, Y = (v) => y0 - (v / 320) * H
  let s = ''; [0, 100, 200, 300].forEach((v) => { s += `<line x1="${x0}" x2="${x0 + W}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" stroke-opacity=".15"/><text x="${x0 - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">${v}</text>` })
  ;[1, 25, 50, 75, 100].forEach((L) => { s += `<text x="${X(L)}" y="${y0 + 18}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">${L}</text>` })
  s += `<text x="${x0 + W}" y="${y0 + 32}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">Level</text>`
  K.forEach((k) => { let d = ''; for (let L = 1; L <= 100; L++) d += `${L === 1 ? 'M' : 'L'}${X(L).toFixed(1)} ${Y(legs(k, L)).toFixed(1)}`; s += `<path d="${d}" fill="none" stroke="${C[k]}" stroke-width="${k === 'elder' ? 3.5 : 2.2}" stroke-linejoin="round"/>`; s += `<text x="${X(100) + 4}" y="${Y(legs(k, 100)) + (k === 'phoenix' ? -2 : k === 'razorback' ? 10 : 4)}" font-size="12" fill="currentColor">${legs(k, 100)}</text>` })
  $('#lvchart').innerHTML = s
  $('#lvkey').innerHTML = K.map((k) => `<span style="display:inline-flex;gap:6px;align-items:center"><i style="width:14px;height:4px;border-radius:2px;background:${C[k]}"></i>${N[k]}</span>`).join('') }
$('#mvranks tbody').innerHTML = RANKS_MV.map(([r, l, p, a]) => `<tr><td><b class="num" style="font-size:18px">${r}</b></td><td>${l}</td><td class="num">${p}</td><td>${a}</td></tr>`).join('')
$('#lvtable tbody').innerHTML = BASES.map(([k, n, t, b, src]) => { const st = b.map((v) => statAt(v, 100)); return `<tr><td style="width:70px"><div style="height:44px;display:grid;place-items:center">${src === 'png' ? `<img src="pets/${k}-0.png" alt="" style="image-rendering:pixelated;max-height:42px;max-width:64px">` : pet(k, 1)}</div></td><td><b>${n}</b></td><td>${chip(t)}</td>${st.map((v) => `<td class="num">${v}</td>`).join('')}<td class="num"><b>${st.reduce((a, c) => a + c, 0)}</b></td><td class="num">${b.reduce((a, x) => a + statAt(x, 1, k), 0)}</td></tr>` }).join('')

/* Pen workouts */
$('#penwk').innerHTML = PEN_WORKOUTS.map(([n, m, t, bl, teach, how]) => `<div class="card"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">${n}</h3>${t === 'mix' ? '<span class="faint">Mixed types</span>' : chip(t)}<span class="faint" style="margin-left:auto">${m} min</span></div>
<div style="margin:12px 0 8px;background:var(--panel2);border-radius:8px;padding:8px">${wkChart(bl, 520, 80)}</div><p class="faint" style="font-size:14px;margin:0 0 10px">${how}.</p>
<div style="display:flex;flex-wrap:wrap;gap:6px">${teach.map((x) => `<span class="chip" style="background:var(--panel2);color:var(--ink)">${x}</span>`).join('')}</div></div>`).join('')
$('#rankwk').innerHTML = RANK_WORKOUTS.map(([n, m, l, d]) => `<div style="background:var(--panel2);border-radius:8px;padding:10px 12px"><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b>${n}</b><span class="faint" style="font-size:13px">${m} min · ${l}</span></div><div style="font-size:14px;margin-top:4px">${d}</div></div>`).join('') + '<p class="faint" style="font-size:14px;margin:0">One camp a type, so four of each rank. Ride the Climb camp and every Climb move of every pet at that level ranks up.</p>'
$('#trialwk').innerHTML = TRIAL_WORKOUTS.map(([n, m, sk, d]) => `<div style="background:var(--panel2);border-radius:8px;padding:10px 12px"><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b>${n}</b><span class="faint" style="font-size:13px">${m} min</span></div><div style="font-size:14px;margin-top:4px">${d}. Unlocks <b>${sk}</b>.</div></div>`).join('')

/* ranked and recovery */
$('#tiers tbody').innerHTML = TIERS.map(([t, p, a, l]) => `<tr><td><b class="num" style="font-size:18px">${t}</b></td><td class="num">${p}</td><td>${a}</td><td class="faint">${l}</td></tr>`).join('')
$('#odds').innerHTML = ODDS.map(([l, v]) => `<div style="display:grid;grid-template-columns:minmax(0,180px) 1fr 44px;gap:10px;align-items:center;margin:8px 0;font-size:14px"><span>${l}</span><div class="bar"><i style="width:${v * 2}%;background:var(--accent)"></i></div><b class="num">${v} %</b></div>`).join('') + '<p class="faint" style="font-size:13px;margin:6px 0 0">Even teams win 42 % rather than 50 % here because a drawn bout counts as neither.</p>'
$('#healbars').innerHTML = HEAL.map(([l, m]) => `<div style="display:grid;grid-template-columns:minmax(0,130px) 1fr 70px;gap:10px;align-items:center;margin:6px 0;font-size:14px"><span>${l}</span><div class="bar"><i style="width:${(m / 240) * 100}%;background:var(--good,#37b858)"></i></div><span class="num">${m >= 120 ? m / 60 + ' h' : m + ' min'}</span></div>`).join('') + '<p class="faint" style="font-size:13px;margin:4px 0 0">Time from bonked to full.</p>'

/* unlocks, stakes */
{ const hrs = (m) => (m / 60).toLocaleString('en-GB', { maximumFractionDigits: 0 }), at = (m, h) => { const w = m / 60 / h; return w < 10 ? `${Math.ceil(w)} weeks` : w < 104 ? `${Math.round(w / 4.35)} months` : `${(w / 52).toFixed(1)} years` }
  const pw1 = (k) => { const b = BASES.find((r) => r[0] === k)[3]; return b.reduce((a, x) => a + statAt(x, 1, k), 0) }
  $('#ladder tbody').innerHTML = LADDER.map(([k, n, m], i) => `<tr><td style="width:70px"><img src="pets/${k}-0.png" alt="" style="image-rendering:pixelated;max-height:40px;max-width:64px"></td><td><b>${n}</b></td><td class="num">${m.toLocaleString('en-GB')}</td><td class="num">${hrs(m)}</td><td>${at(m, 3)}</td><td>${at(m, 5)}</td><td>${at(m, 8)}</td><td class="num">${i + 1}${i === 2 ? ' <span class="faint">(first full team)</span>' : ''}</td><td class="num">${pw1(k)}</td></tr>`).join('') }
$('#firstmonth').innerHTML = FIRST_MONTH.map(([d, t, n]) => `<div style="display:grid;grid-template-columns:minmax(0,120px) 1fr auto;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line,#d5dde8)"><b class="num">${d}</b><span>${t}</span><span class="faint" style="white-space:nowrap">${n} ${n === 1 ? 'pet' : 'pets'}</span></div>`).join('')
{ const K = 32, row = (g) => { const e = 1 / (1 + Math.pow(10, -g / 400)); return [Math.round(K * (1 - e)), Math.round(K * e)] }
  $('#stakestbl tbody').innerHTML = [0, 100, 200, 300, 400, 600].map((g) => { const [f, u] = row(g); return `<tr><td class="num">${g ? g + ' points' : 'Even'}</td><td class="num">+${f} / −${f}</td><td class="num">+${u} / −${u}</td></tr>` }).join('') }
$('#ranks').innerHTML = RANKS.map(([n, v], i) => `<div style="background:var(--panel2);border-radius:8px;padding:10px"><div class="eb">${v}</div><b class="num" style="font-size:20px">${n}</b><div class="bar" style="margin-top:6px;height:6px"><i style="width:${(i + 1) * 16.6}%;background:var(--accent)"></i></div></div>`).join('')
$('#calls').innerHTML = CALLS.map(([t, d]) => `<div class="card"><h3>${t}</h3><p style="margin:0">${d}</p></div>`).join('')

/* type wheel */
{ const svg = $('#wheel'), pos = { sprint: [180, 50], diesel: [310, 170], climb: [180, 290], spin: [50, 170] }, col = { sprint: '#e88826', climb: '#37b858', diesel: '#2997fe', spin: '#a26ad5' }
  const arrows = [['sprint', 'diesel'], ['diesel', 'climb'], ['climb', 'spin'], ['spin', 'sprint']]
  let s = '<defs>' + Object.entries(col).map(([t, c]) => `<marker id="ah-${t}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="${c}"/></marker>`).join('') + '</defs>'
  arrows.forEach(([a, b]) => { const [x1, y1] = pos[a], [x2, y2] = pos[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), k = 52 / L; s += `<path d="M${x1 + dx * k} ${y1 + dy * k} L${x2 - dx * k} ${y2 - dy * k}" stroke="${col[a]}" stroke-width="4" fill="none" marker-end="url(#ah-${a})"/>` })
  Object.entries(pos).forEach(([t, [x, y]]) => { s += `<circle cx="${x}" cy="${y}" r="44" fill="${col[t]}"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Saira" font-weight="700" font-size="20" fill="#111d36">${TYPES[t]}</text>` })
  svg.innerHTML = s }

/* scenes, in the Pixel Road's manner */
function scene(cv) {
  if ((cv.dataset.scene === 'arena' || cv.dataset.scene === 'night') && window.ARENA) return ARENA.still(cv)
  const W = 240, H = Math.round((W * +cv.dataset.h) / Math.max(1, cv.parentElement.clientWidth || 1000))
  cv.width = W; cv.height = Math.max(40, H); const x = cv.getContext('2d'), h = cv.height
  const kind = cv.dataset.scene, night = kind === 'night'
  const sky = night ? ['#141b3a', '#1c2650', '#283567', '#36457a'] : ['#5fa8e8', '#7dbcee', '#9ccff2', '#bfe1f6']
  sky.forEach((c, i) => { x.fillStyle = c; x.fillRect(0, (i * h * 0.5) / 4, W, h) })
  if (night) { x.fillStyle = '#f4f1e6'; for (let i = 0; i < 40; i++) x.fillRect((i * 53) % W, (i * 29) % Math.round(h * 0.4), 1, 1); x.fillRect(190, 10, 8, 8) }
  else { x.fillStyle = '#ffffff'; [[30, 14, 22], [130, 22, 30], [200, 10, 18]].forEach(([a, b, c]) => { x.fillRect(a, b, c, 4); x.fillRect(a + 4, b - 3, c - 8, 3) }) }
  const hill = (base, amp, f, ph, col) => { x.fillStyle = col; for (let i = 0; i < W; i++) { const y = Math.round(base - amp * (0.5 + 0.5 * Math.sin(i * f + ph)) - amp * 0.3 * Math.sin(i * f * 2.7 + ph)); x.fillRect(i, y, 1, h - y) } }
  hill(h * 0.5, h * 0.14, 0.03, 1, night ? '#2b3558' : '#7fa7c9')
  hill(h * 0.6, h * 0.1, 0.05, 3, night ? '#1e3a3a' : '#4f9a5a')
  x.fillStyle = night ? '#1d3326' : '#6dbb5c'; x.fillRect(0, Math.round(h * 0.62), W, h)
  x.fillStyle = night ? '#18291f' : '#5aa84d'; for (let y = Math.round(h * 0.66); y < h; y += 6) for (let i = (y % 12) / 2; i < W; i += 14) x.fillRect(i, y, 6, 1)
  if (kind === 'road') { x.fillStyle = '#4a4f5c'; x.fillRect(0, Math.round(h * 0.78), W, Math.round(h * 0.12)); x.fillStyle = '#f4f1e6'; for (let i = 0; i < W; i += 16) x.fillRect(i, Math.round(h * 0.84), 8, 1); x.fillStyle = '#3e7a3a'; for (let i = 0; i < W; i += 9) x.fillRect(i, Math.round(h * 0.7), 7, Math.round(h * 0.08)) }
  else { x.fillStyle = night ? '#28402f' : '#8acb6e'; const pad = (cx, cy, rx, ry) => { for (let j = -ry; j <= ry; j++) { const k = Math.sqrt(1 - (j * j) / (ry * ry)); x.fillRect(Math.round(cx - rx * k), Math.round(cy + j), Math.round(2 * rx * k), 1) } }
    pad(W * 0.27, h * 0.9, W * 0.17, h * 0.05); pad(W * 0.74, h * 0.6, W * 0.13, h * 0.04) }
}
const drawAll = () => { document.querySelectorAll('canvas[data-pet]').forEach(PX.draw); document.querySelectorAll('canvas[data-scene]').forEach(scene) }

/* fit each mockup to its column */
const fit = () => document.querySelectorAll('.fit').forEach((f) => { const a = f.firstElementChild; if (!a) return; const W = a.offsetWidth, H = a.offsetHeight; f.style.maxWidth = W + 'px'; if (W < 600) f.style.margin = '0 auto'; const s = Math.min(1, f.clientWidth / W); a.style.transform = `scale(${s})`; f.style.height = H * s + 'px' })
drawAll(); fit()
const ro = new ResizeObserver(fit); ro.observe(document.body)
document.fonts && document.fonts.ready.then(fit)
}
