// crankhog.app's live hero: the Pixel Road itself (core/pixel-road), one rider for each person riding CrankHog now,
// Sir Loin, and the Drill Sergeant from Home's infield (core/avatar/coach-talk) marching the verge and shouting.
// Bundled for the site with esbuild; the numbers come from site_pulse() (counts only).
import { ART_H, createWorld, CLEAR, nightAmount, pixelLayout, PX_PER_M, Raster, renderFrame, seedFromId, SpriteCache, type CastInput, type FrameCaches } from '../src/core/pixel-road'
import { alpha, blue, green, hex, pack, red } from '../src/core/pixel-road/color'
import { CoachClock, COACH_SCENE, drawCoachScene } from '../src/core/avatar/coach-talk'
import { COACH_AVATARS } from '../src/core/avatar/coaches'
import { DEFAULT_OUTFIT, resolveLook } from '../src/core/wardrobe/outfit'
import { itemsFor } from '../src/core/wardrobe/catalog'
import { SKIN_TONES, HAIR_COLOURS } from '../src/core/wardrobe/body'
import type { Look } from '../src/core/wardrobe'

const URL = 'https://qdyktdfllnemzkkoxbsd.supabase.co/rest/v1/rpc/site_pulse'
const KEY = 'sb_publishable_jT1-vLUbLgKRb5OzD4DxCQ_hiGafzxQ'

interface Pulse { riding_now: number; on_now: number; rides_today: number; hours_today: number; km_today: number; riders_week: number }

const root = document.querySelector<HTMLElement>('[data-live]')!
const canvas = root.querySelector('canvas')!
const bubble = root.querySelector<HTMLElement>('.coach-bubble')!
const q = new URLSearchParams(location.search)
const DEMO = q.has('demo') ? Math.max(0, Math.min(12, Number(q.get('demo')) || 6)) : null
const STILL = q.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches

/** Grass below the road for the coach to march on, art px. */
const VERGE = 66
const caches: FrameCaches = { sprites: new SpriteCache(64), sky: new Map() }
const world = createWorld(seedFromId('crankhog.app'))
const SPEED_MS = 8.5

// ---- anonymous riders: kits picked from the wardrobe anyone can earn by riding, never a real rider's
let seed = 11
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)]!
const open = (slot: Parameters<typeof itemsFor>[0]) => itemsFor(slot).filter((i) => i.unlock.kind !== 'secret' && i.unlock.kind !== 'bought' && i.unlock.kind !== 'mission').map((i) => i.id)
const ACCENTS = ['#1e59cd', '#e0383b', '#2c8a4a', '#f2c23a', '#7a4fd0', '#ec7a1c', '#1b1d22', '#4fb3d9', '#d7263d', '#f2f2ee']
function kit(): Look {
  const outfit = { ...DEFAULT_OUTFIT, helmet: pick(open('helmet')), jersey: pick(open('jersey')), pants: pick(open('pants')), bike: pick(open('bike')), eyewear: rnd() < 0.5 ? pick(open('eyewear')) : 'eyewear.none' }
  const body = { sex: rnd() < 0.5 ? 'male' : 'female', skin: pick(SKIN_TONES).colour, hair: pick(HAIR_COLOURS).colour } as Look['body']
  return resolveLook(outfit, pick(ACCENTS), body)
}

interface Rider { look: Look | null; kind: 'friend' | 'hog'; home: number; x: number; phase: number; cadence: number; wob: number; leaving: boolean }
const riders: Rider[] = [{ look: null, kind: 'hog', home: 0.62, x: 0.62, phase: 0, cadence: 1.55, wob: 2, leaving: false }]
let firstPlace = true
function setRiding(n: number): void {
  const now = riders.filter((r) => r.kind === 'friend' && !r.leaving)
  for (let i = now.length; i < n; i++) riders.push({ look: kit(), kind: 'friend', home: 0, x: -0.15 - (i - now.length) * 0.08, phase: rnd() * 6, cadence: 1.35 + rnd() * 0.4, wob: rnd() * 9, leaving: false })
  now.slice(n).forEach((r) => (r.leaving = true))
  const on = riders.filter((r) => !r.leaving)
  on.forEach((r, i) => {
    r.home = 0.14 + ((i + 0.5) / on.length) * 0.78
    if (firstPlace) r.x = r.home
  })
  firstPlace = false
}

// ---- the coach
const coach = COACH_AVATARS['drill-sergeant']
const clock = new CoachClock(7, performance.now())
let line = ''

// ---- the frame
const ctx = canvas.getContext('2d')!
let layout = pixelLayout(root.clientWidth, devicePixelRatio || 1)
let artW = layout.artW
let H = ART_H + VERGE
let image = new ImageData(artW, H)
let road = new Raster(artW, ART_H)
function resize(): void {
  layout = pixelLayout(root.clientWidth, devicePixelRatio || 1)
  artW = layout.artW
  H = ART_H + VERGE
  image = new ImageData(artW, H)
  road = new Raster(artW, ART_H)
  canvas.width = artW
  canvas.height = H
  canvas.style.aspectRatio = `${artW} / ${H}`
}
resize()
addEventListener('resize', () => {
  if (pixelLayout(root.clientWidth, devicePixelRatio || 1).artW !== artW) resize()
})

const GRASS = [hex('#4f8a3a'), hex('#5c9a43'), hex('#447a33'), hex('#68a84c')]
const GRASS_NIGHT = [hex('#1d3a2a'), hex('#22432f'), hex('#183225'), hex('#284c35')]
const KERB = hex('#c9ccd1')
function verge(out: Uint32Array, camM: number, night: number): void {
  const g = night > 0.5 ? GRASS_NIGHT : GRASS
  const shift = Math.floor(camM * PX_PER_M)
  for (let y = ART_H; y < H; y++) {
    const row = y - ART_H
    for (let x = 0; x < artW; x++) {
      const wx = x + shift
      const n = ((wx * 374761393 + row * 668265263) ^ (wx * row)) >>> 0
      let c = g[0]!
      if (row < 2) c = KERB
      else if (n % 23 === 0) c = g[1]!
      else if (n % 29 === 0) c = g[2]!
      else if (n % 211 === 0) c = g[3]!
      out[y * artW + x] = c
    }
  }
}
function paste(out: Uint32Array, art: { w: number; h: number; px: Uint32Array }, ox: number, oy: number): void {
  for (let y = 0; y < art.h; y++) {
    const Y = oy + y
    if (Y < 0 || Y >= H) continue
    for (let x = 0; x < art.w; x++) {
      const X = ox + x
      if (X < 0 || X >= artW) continue
      const p = art.px[y * art.w + x]!
      const a = alpha(p)
      if (!a) continue
      const i = Y * artW + X
      if (a === 255) out[i] = p
      else {
        const q = out[i]!
        const t = a / 255
        out[i] = pack(Math.round(red(q) * (1 - t) + red(p) * t), Math.round(green(q) * (1 - t) + green(p) * t), Math.round(blue(q) * (1 - t) + blue(p) * t))
      }
    }
  }
}

let camM = 2_000
let coachFeet = { x: 0, y: 0 }
const place = { lat: 40, lon: -new Date().getTimezoneOffset() / 4 }
function frame(now: number, dt: number): void {
  camM += dt * SPEED_MS
  const t = now / 1000
  const night = nightAmount(Date.now(), place)
  riders.forEach((r) => {
    if (r.leaving) r.x += dt * 0.08
    else {
      const goal = r.home + Math.sin(t * 0.22 + r.wob) * 0.035
      r.x += (goal - r.x) * Math.min(1, dt * 0.5)
    }
  })
  for (let i = riders.length - 1; i >= 0; i--) if (riders[i]!.leaving && riders[i]!.x > 1.15) riders.splice(i, 1)
  const cast: CastInput[] = riders
    .map((r) => {
      const x = Math.round(r.x * artW)
      return { kind: r.kind, x, crankRad: t * r.cadence * Math.PI * 2 + r.phase, wheelM: camM + x / PX_PER_M, standing: false, ...(r.look ? { look: r.look } : {}), ride: { effort: 0.7, speedKmh: SPEED_MS * 3.6, moving: true, still: STILL } }
    })
    .sort((a, b) => (a.kind === 'hog' ? 1 : 0) - (b.kind === 'hog' ? 1 : 0))
  renderFrame(road, { world, artW, riderX: Math.round(artW * 0.4), cameraM: camM, animS: STILL ? 0 : t, weather: CLEAR, night, cast, boards: null }, caches)
  const out = new Uint32Array(image.data.buffer)
  out.set(road.px)
  verge(out, camM, night)
  // the coach: across the verge's width, a little up and down it
  const m = clock.at(now, { still: STILL, textLength: line.length })
  const fx = Math.round(artW * (0.5 + m.x * 0.42))
  const fy = Math.round(H - 3 - (1 - m.y) * 6)
  const art = drawCoachScene(coach.look, coach.face, m, now)
  paste(out, art, fx - Math.round(COACH_SCENE.w / 2), fy - COACH_SCENE.feet)
  ctx.putImageData(image, 0, 0)
  coachFeet = { x: fx, y: fy }
  bubble.textContent = line.slice(0, Math.max(0, m.shown)).toUpperCase()
  bubble.classList.toggle('on', m.shown > 0 && now < sayUntil)
  placeBubble()
}

function placeBubble(): void {
  const s = canvas.clientWidth / artW
  // beside the coach's head, on whichever side has room, so it never covers the road
  const headY = (coachFeet.y - COACH_SCENE.feet + 22) * s
  const right = coachFeet.x < artW * 0.55
  const x = (coachFeet.x + (right ? 26 : -26)) * s
  bubble.classList.toggle('from-right', !right)
  bubble.style.left = `${right ? x : Math.max(8, x - bubble.offsetWidth)}px`
  bubble.style.top = `${Math.max(canvas.clientHeight * 0.62, headY - bubble.offsetHeight / 2)}px`
}

// ---- what he shouts
let pulse: Pulse | null = null
const GENERIC = [
  'Nobody ever got faster on the couch.',
  'That is not a hill. That is a suggestion.',
  'Your trainer called. It misses you.',
  'Cadence up. Excuses down.',
  'You already bought the bike. Ride it.',
  'Sir Loin is not slowing down for you.',
  'No subscription. No excuses.',
  'Zone 2 is not a nap.',
  'Free app. Expensive legs.',
]
function live(): string[] {
  if (!pulse) return []
  const n = pulse.riding_now
  const out = n === 0 ? ['Nobody is out right now. Sir Loin is winning by default.', 'Empty road. Go take it.'] : n === 1 ? ['One rider out right now. Be the second.', 'One of you is riding. The rest of you, I can see you.'] : [`${n} riders out right now. Where are you?`, `${n} of you are riding. The rest of you, I can see you.`]
  if (pulse.rides_today > 1) out.push(`${pulse.rides_today} rides done today. Add yours.`)
  if (pulse.riders_week > 1) out.push(`${pulse.riders_week} riders this week. Fall in.`)
  return out
}
let said = 0
let deck: string[] = []
let sayUntil = 0
function shout(): void {
  const l = live()
  if (!deck.length) deck = [...GENERIC].sort(() => Math.random() - 0.5)
  line = said++ % 2 === 0 && l.length ? l[Math.floor(Math.random() * l.length)]! : deck.pop()!
  const now = performance.now()
  const took = clock.say(line, now, { gesture: Math.random() < 0.6 ? 'megaphone' : undefined })
  sayUntil = now + took + 1500
  setTimeout(shout, took + 3200)
}

// ---- the numbers
const fmt = (v: number | null | undefined, d = 0) => (v == null ? '–' : Number(v).toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d }))
function show(p: Pulse): void {
  pulse = p
  const set = (k: string, v: string) => root.querySelectorAll(`[data-n="${k}"]`).forEach((e) => (e.textContent = v))
  set('riding', fmt(p.riding_now))
  set('on', fmt(p.on_now))
  set('rides', fmt(p.rides_today))
  set('hours', fmt(p.hours_today, 1))
  set('week', fmt(p.riders_week))
  root.querySelectorAll('[data-riding-word]').forEach((e) => (e.textContent = p.riding_now === 1 ? 'rider out right now' : 'riders out right now'))
  root.classList.toggle('is-live', p.riding_now > 0)
  setRiding(Math.min(12, p.riding_now))
}
async function load(): Promise<void> {
  if (DEMO !== null) return show({ riding_now: DEMO, on_now: DEMO + 4, rides_today: 23, hours_today: 21.5, km_today: 612, riders_week: 41 })
  try {
    const r = await fetch(URL, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' })
    if (!r.ok) throw new Error(String(r.status))
    const [p] = (await r.json()) as Pulse[]
    if (p) show(p)
  } catch {
    root.classList.add('is-offline')
  }
}

setRiding(0)
void load()
if (DEMO === null) setInterval(() => !document.hidden && load(), 60_000)
setTimeout(shout, 1200)

let visible = true
new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting)).observe(canvas)
let last: number | null = null
const loop = (now: number) => {
  requestAnimationFrame(loop)
  if (document.hidden || !visible) return void (last = null)
  if (last !== null && now - last < 30) return
  const dt = last === null ? 0 : Math.min(0.1, (now - last) / 1000)
  last = now
  frame(now, STILL ? 0 : dt)
}
requestAnimationFrame(loop)
