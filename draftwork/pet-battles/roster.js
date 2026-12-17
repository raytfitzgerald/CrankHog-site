/* The new ladder: 100 new pets among the 12 we have, on a front-loaded minutes curve, each drawn by code. */
// id, name, type, body, [colour, accent], features, blurb
const NEW_PETS = [
  ['dustbunny', 'Dust Bunny', 'diesel', 'blob', ['#9aa3b0', '#cfd6df'], 'longears sleepy', 'Lives under your trainer. Grows every time you skip vacuuming.'],
  ['sockrat', 'Sockrat', 'sprint', 'quad', ['#eff4fa', '#e0383b'], 'roundears stripes tail', 'Made of the sock that went missing in the wash. Smells fast.'],
  ['gelslug', 'Gel Slug', 'diesel', 'snake', ['#f0a03a', '#fff1c4'], 'antennae drip', 'Ate a whole energy gel. Has not stopped since.'],
  ['spokeworm', 'Spoke Worm', 'spin', 'snake', ['#c99a6b', '#eac39a'], 'stripes', 'Threads itself through your spokes. Says it helps.'],
  ['tubetoad', 'Tube Toad', 'climb', 'blob', ['#2b2f3c', '#f2c23a'], 'patch', 'An inner tube with seven patches and a bad attitude.'],
  ['prestabeetle', 'Presta Beetle', 'spin', 'bug', ['#3a4152', '#c9d6e6'], 'antennae shine', 'Bends if you look at it wrong. Never hold the valve like that.'],
  ['lintling', 'Lintling', 'spin', 'blob', ['#77c3ff', '#d7ecfa'], 'fluff', 'Belly-button lint from a century ride. Somehow alive.'],
  ['sweatbee', 'Sweat Bee', 'sprint', 'bug', ['#f2c23a', '#1a1d24'], 'stripes wings drip', 'Finds you at minute three of every hard interval.'],
  ['chamoismole', 'Chamois Mole', 'climb', 'quad', ['#7a5a3c', '#e8c9a0'], 'goggles', 'Digs in. Will not discuss where the chamois came from.'],
  ['cleatcricket', 'Cleat Cricket', 'sprint', 'bug', ['#37b858', '#1a1d24'], 'antennae cleats', 'Clicks in and out all night. You will never find it.'],
  ['bartapemoth', 'Bar Tape Moth', 'spin', 'bug', ['#eff4fa', '#1e59cd'], 'bigwings antennae stripes', 'Eats the bar tape, starting with the end you never taped down.'],
  ['bonkmouse', 'Bonk Mouse', 'diesel', 'quad', ['#9aa3b0', '#e8b38a'], 'roundears tail dizzy', 'Ran out of cheese at 80 km. It is fine. It is not fine.'],
  ['lycracat', 'Lycra Cat', 'sprint', 'quad', ['#1e59cd', '#77c3ff'], 'ears tail helmet', 'In a skinsuit for a ride to the shops.'],
  ['potholefrog', 'Pothole Frog', 'climb', 'blob', ['#4f9a5a', '#a8f0b8'], 'puddle', 'Waits in the one pothole you can never see in the rain.'],
  ['feedmonkey', 'Feed Zone Monkey', 'diesel', 'quad', ['#7a5232', '#e8c9a0'], 'roundears tail banana', 'Hands you a banana at 40 km/h. Throws the peel at your rivals.'],
  ['rollerbat', 'Roller Bat', 'spin', 'bird', ['#4b3a6b', '#a26ad5'], 'bigwings ears upside', 'Hangs from your bars. Spins your rollers at night.'],
  ['chafehog', 'Chafehog', 'climb', 'quad', ['#6b4a32', '#e8c9a0'], 'quills angry', 'Prickly in all the wrong places. Bring the cream.'],
  ['tailferret', 'Tailwind Ferret', 'sprint', 'quad', ['#c9a06b', '#f4f1e6'], 'long tail streaks', 'Only shows up when the wind is behind you. Takes all the credit.'],
  ['wheelleech', 'Wheelsucker Leech', 'diesel', 'snake', ['#2f4a3a', '#6dbb5c'], 'sleepy', 'Sits on your wheel for 90 km. Sprints past at the sign.'],
  ['segsquirrel', 'Segment Squirrel', 'sprint', 'quad', ['#b0562c', '#f4d2b0'], 'ears bushy', 'Hoards segments like nuts. Remembers every one you took off it.'],
  ['metromantis', 'Metronome Mantis', 'spin', 'bug', ['#6dbb5c', '#2f6f3a'], 'antennae arms', 'Ticks at exactly 90 rpm. Judges you when you drop to 85.'],
  ['headhare', 'Headwind Hare', 'diesel', 'quad', ['#a7a199', '#eae4da'], 'longears flat streaks', 'Ears flat, eyes narrow. Has been into the wind since Tuesday.'],
  ['gravelgecko', 'Gravel Gecko', 'climb', 'quad', ['#c9a66b', '#8a6a3c'], 'spots tail dust', 'Loves gravel. Leaves a little cloud wherever it goes.'],
  ['puddlepenguin', 'Puddle Penguin', 'diesel', 'bird', ['#1a1d24', '#eff4fa'], 'belly drip', 'Rides in the wet without fenders. Smug about it.'],
  ['repeatram', 'Hill Repeat Ram', 'climb', 'quad', ['#eae4da', '#a8770f'], 'bighorns fluff', 'Up the hill. Down the hill. Up the hill. Every Tuesday.'],
  ['kudoskoala', 'Kudos Koala', 'diesel', 'quad', ['#8e98a6', '#cfd6df'], 'roundears fluff thumbs', 'Gives kudos to everything. Even your commute.'],
  ['tubelessturtle', 'Tubeless Turtle', 'climb', 'shell', ['#4f8a4a', '#eff4fa'], 'drip', 'Sealant leaks from every seam. Has not flatted in years.'],
  ['virtualvole', 'Virtual Vole', 'spin', 'quad', ['#77c3ff', '#1e59cd'], 'roundears grid', 'Made of wireframe. Has never seen real weather.'],
  ['pacelemmings', 'Paceline Lemmings', 'diesel', 'quad', ['#e88826', '#f4d2b0'], 'roundears trio', 'Three of them, nose to tail, rotating every thirty seconds.'],
  ['restsloth', 'Rest Day Sloth', 'diesel', 'quad', ['#8a6a4a', '#d9c0a0'], 'sleepy hang', 'Its training plan is all rest days. Somehow it is getting faster.'],
  ['intiguana', 'Interval Iguana', 'sprint', 'quad', ['#37b858', '#e88826'], 'stripes quills tail', 'Changes colour every interval. Red at the end, always.'],
  ['wattweasel', 'Watt Weasel', 'sprint', 'quad', ['#7a5232', '#f4f1e6'], 'long tail angry', 'Steals watts from your power meter when you look away.'],
  ['colmarmot', 'Col Marmot', 'climb', 'quad', ['#9a7a52', '#e8d2b0'], 'roundears whistle', 'Whistles at you from every hairpin above 2,000 m.'],
  ['leadlynx', 'Leadout Lynx', 'sprint', 'quad', ['#c9a06b', '#5b3a22'], 'ears tufts spots', 'Drops you off at 200 m to go. Peels off. Takes no credit.'],
  ['domdonkey', 'Domestique Donkey', 'diesel', 'quad', ['#8e98a6', '#eff4fa'], 'longears bottles', 'Carries six bottles back up the race. Never complains. Sometimes complains.'],
  ['soigneurseal', 'Soigneur Seal', 'diesel', 'blob', ['#6b7a90', '#c9d6e6'], 'towel whiskers', 'Waits past the line with a towel and a recovery drink.'],
  ['echeloneel', 'Echelon Eel', 'diesel', 'snake', ['#2997fe', '#9fd2ff'], 'fins', 'Swims diagonally across the road. Knows the wind better than you.'],
  ['bunnyhop', 'Bunnyhop', 'sprint', 'quad', ['#eff4fa', '#c9d6e6'], 'longears air', 'Clears the pothole. Lands it. Does it again for no reason.'],
  ['crosscrane', 'Crosswind Crane', 'spin', 'bird', ['#eff4fa', '#e0383b'], 'tall cap', 'Leans into the crosswind at an angle that should not work.'],
  ['cobblearmadillo', 'Cobble Armadillo', 'climb', 'shell', ['#8e98a6', '#5d6a86'], 'cobbles', 'Shaped exactly like a cobblestone. Rattles your fillings out.'],
  ['flammefox', 'Flamme Rouge Fox', 'sprint', 'quad', ['#e0383b', '#f4f1e6'], 'ears bushy flag', 'Carries the 1 km to go flag. Starts sprinting at 2.'],
  ['lanternfly', 'Lanterne Rouge Firefly', 'diesel', 'bug', ['#3a3550', '#ff5a4a'], 'wings glow antennae', 'Always last. Always finishes. The crowd loves it most.'],
  ['bidonbadger', 'Bidon Badger', 'diesel', 'quad', ['#1a1d24', '#eff4fa'], 'stripe bottle', 'Fills your bottles while you are not looking. Badger-flavoured.'],
  ['switchsnake', 'Switchback Snake', 'climb', 'snake', ['#4f9a5a', '#c9e8a0'], 'zigzag', 'Climbs in hairpins. Cannot go in a straight line, even on the flat.'],
  ['tucktoucan', 'Aero Tuck Toucan', 'sprint', 'bird', ['#1a1d24', '#e88826'], 'bigbeak tuck', 'All the aero in its beak. Descends like it owes money.'],
  ['discbeetle', 'Disc Wheel Beetle', 'sprint', 'bug', ['#1a1d24', '#6b7a90'], 'disc', 'Rolls a disc wheel everywhere. Whomp. Whomp. Whomp.'],
  ['cassettepillar', 'Cassette Caterpillar', 'spin', 'snake', ['#c9b47a', '#6b5a2a'], 'segments antennae', 'Twelve segments. Shifts between them with a little clunk.'],
  ['derdragonfly', 'Derailleur Dragonfly', 'spin', 'bug', ['#2997fe', '#d7ecfa'], 'bigwings long', 'Hovers by your rear mech. Fixes the indexing. Breaks it again.'],
  ['caveBear', 'Pain Cave Bear', 'climb', 'quad', ['#5b3a22', '#a8774a'], 'roundears angry towel', 'Lives in the room with the trainer and one fan. Never leaves.'],
  ['cageparrot', 'Bottle Cage Parrot', 'spin', 'bird', ['#37b858', '#e0383b'], 'beak talk', 'Repeats every line the coach says. Louder.'],
  ['pelopine', 'Peloton Porcupine', 'diesel', 'quad', ['#6b5a4a', '#e8d2b0'], 'quills bunch', 'Every quill is a rider. It moves as one. It brakes as one.'],
  ['solowolverine', 'Solo Break Wolverine', 'sprint', 'quad', ['#3a2a22', '#c99a6b'], 'stripe angry', 'Attacked at kilometre zero. Will be caught at 199.'],
  ['snackraccoon', 'Snack Raccoon', 'diesel', 'quad', ['#8e98a6', '#1a1d24'], 'roundears mask bushy banana', 'Raids your jersey pockets at every stop. Leaves the wrappers.'],
  ['tempotortoise', 'Tempo Tortoise', 'diesel', 'shell', ['#6b8a3a', '#c9b47a'], 'helmet', 'Never surges. Never fades. Finishes ahead of everyone who did.'],
  ['kickcheetah', 'Kickdown Cheetah', 'sprint', 'quad', ['#f2c23a', '#1a1d24'], 'ears spots tail streaks', 'Zero to seventy in one pedal stroke. Needs a nap after.'],
  ['polkaleopard', 'Polka Dot Leopard', 'climb', 'quad', ['#eff4fa', '#e0383b'], 'ears polka tail', 'Its spots are red. It has never ridden the flat.'],
  ['pointsmantis', 'Green Jersey Mantis', 'sprint', 'bug', ['#37b858', '#a8f0b8'], 'antennae arms', 'Counts points at every intermediate sprint. Out loud.'],
  ['stagecamel', 'Stage Race Camel', 'diesel', 'quad', ['#c9a06b', '#8a6a3c'], 'humps', 'Two humps, two bottles, twenty-one days.'],
  ['alpeibex', 'Alpine Ibex', 'climb', 'quad', ['#a7865a', '#e8d2b0'], 'bighorns beard', 'Twenty-one hairpins before breakfast. Stands on cliffs to show off.'],
  ['trackstork', 'Trackstand Stork', 'spin', 'bird', ['#eff4fa', '#e88826'], 'tall oneleg', 'Balances at every red light. Will not unclip. Ever.'],
  ['velviper', 'Velodrome Viper', 'sprint', 'snake', ['#1e59cd', '#e0383b'], 'trackstripes', 'Coiled on the banking. Strikes from the sprinters line.'],
  ['hourhorse', 'Hour Record Horse', 'diesel', 'quad', ['#7a5232', '#3a2a22'], 'mane watch', 'Goes round and round for exactly one hour. Then wants a carrot.'],
  ['tunnelwalrus', 'Wind Tunnel Walrus', 'diesel', 'blob', ['#8a6a5a', '#eff4fa'], 'tusks helmet whiskers', 'Spent its savings on a teardrop helmet. Worth it.'],
  ['icebear', 'Ice Bath Bear', 'diesel', 'quad', ['#eff4fa', '#9fd2ff'], 'roundears cold', 'Sits in the ice bath after every ride. Says it is lovely.'],
  ['hcyak', 'Hors Catégorie Yak', 'climb', 'quad', ['#4a3a2a', '#c9b47a'], 'shaggy horns', 'Only rides climbs too steep to be given a category.'],
  ['pavetroll', 'Pavé Troll', 'climb', 'blob', ['#7d8796', '#5d6a86'], 'cobbles angry big', 'Lives under the cobbled sector. Charges a toll in teeth.'],
  ['wattrhino', 'Watt Bomb Rhino', 'sprint', 'quad', ['#8e98a6', '#5d6a86'], 'horn angry big', '1,500 watts and no plan for after the line.'],
  ['gruppettogorilla', 'Gruppetto Gorilla', 'diesel', 'quad', ['#2b2f3c', '#6b7a90'], 'roundears big', 'Herds the slow group home inside the time cut. A hero.'],
  ['descentfalcon', 'Descent Falcon', 'sprint', 'bird', ['#7a5232', '#f4f1e6'], 'bigwings dive', 'Goes downhill faster than is legal or wise.'],
  ['hammerman', 'The Man with the Hammer', 'diesel', 'blob', ['#5d6a86', '#2b2f3c'], 'hammer angry big', 'Waits at kilometre 140. You will meet him. Everyone does.'],
  ['snowleopard', 'Snow Line Leopard', 'climb', 'quad', ['#dfe6ee', '#7d8796'], 'ears spots tail cold', 'Only found above the snow line. Unbothered by the cold.'],
  ['punckraken', 'Puncture Kraken', 'spin', 'blob', ['#6b4a8a', '#a26ad5'], 'tentacles angry', 'Every thorn, glass shard and staple on the road is one of its teeth.'],
  ['thermcondor', 'Thermal Condor', 'climb', 'bird', ['#1a1d24', '#eff4fa'], 'ruff bigwings', 'Never pedals uphill. Just finds a warm patch of air and waits.'],
  ['echelonorca', 'Echelon Orca', 'diesel', 'fish', ['#1a1d24', '#eff4fa'], 'belly fin', 'Hunts in pods of six. Puts you in the gutter.'],
  ['bidondjinn', 'Domestique Djinn', 'diesel', 'blob', ['#2997fe', '#f2c23a'], 'djinn bottle', 'Came out of a bidon. Grants three bottles. Only bottles.'],
  ['torqueminotaur', 'Torque Minotaur', 'climb', 'quad', ['#6b3a22', '#e8c9a0'], 'bighorns angry big', 'Pushes 53 × 11 up the steepest wall in the maze.'],
  ['pelohydra', 'Peloton Hydra', 'diesel', 'snake', ['#37b858', '#c9e8a0'], 'heads3', 'Drop one rider, two more come back on.'],
  ['jaunelion', 'Maillot Jaune Lion', 'sprint', 'quad', ['#f2c23a', '#a8770f'], 'mane tail big', 'Wears yellow every single day. Nobody has the heart to tell it.'],
  ['cadqilin', 'Cadence Qilin', 'spin', 'quad', ['#f2c23a', '#2997fe'], 'horn mane scales', 'Each hoof turns at 120 rpm. Leaves tiny cogs in the grass.'],
  ['colgriffin', 'Col Griffin', 'climb', 'bird', ['#c99a3a', '#eff4fa'], 'bigwings ears big', 'Half eagle, half lion, all KOM points.'],
  ['thunderbird', 'Storm Thunderbird', 'sprint', 'bird', ['#1e59cd', '#f2c23a'], 'bigwings bolt big', 'Its sprint makes thunder. Its gloat makes rain.'],
  ['lapleviathan', 'Lap Leviathan', 'diesel', 'fish', ['#1e59cd', '#77c3ff'], 'fin big', 'Swam a million laps of a velodrome that was never there.'],
  ['switchsasquatch', 'Switchback Sasquatch', 'climb', 'quad', ['#6b4a32', '#a8774a'], 'shaggy big', 'Blurry in every photo. Holds every climbing record on the mountain.'],
  ['summityeti', 'Summit Yeti', 'climb', 'quad', ['#eff4fa', '#9fd2ff'], 'shaggy horns big', 'Waits at the top of every climb with a hot drink and no words.'],
  ['sprintunicorn', 'Sprint Unicorn', 'sprint', 'quad', ['#eff4fa', '#77c3ff'], 'horn mane tail big', 'Real, but only appears in the last 200 m.'],
  ['bonkbasilisk', 'Bonk Basilisk', 'spin', 'snake', ['#4a3a6b', '#f2c23a'], 'crown angry', 'One look and your legs turn to stone. Eat something.'],
  ['velosphinx', 'Velocipede Sphinx', 'diesel', 'quad', ['#c9a06b', '#1e59cd'], 'headdress big', 'Asks you a riddle about gear ratios. Wrong answer: another lap.'],
  ['cogcolossus', 'Cassette Colossus', 'spin', 'blob', ['#c9b47a', '#6b5a2a'], 'cog big', 'A giant made of every cog you ever wore out.'],
  ['kjkaiju', 'Kilojoule Kaiju', 'sprint', 'quad', ['#37b858', '#a8f0b8'], 'quills angry big', 'Burns 5,000 kJ just standing up. Eats the feed zone.'],
  ['tailwyvern', 'Tailwind Wyvern', 'sprint', 'bird', ['#2997fe', '#d7ecfa'], 'bigwings horn tail big', 'Brings the tailwind with it. Takes it away when it leaves.'],
  ['dompegasus', 'Domestique Pegasus', 'diesel', 'quad', ['#eff4fa', '#c9d6e6'], 'wings mane big', 'Flies bottles to the front. Still has to ride back.'],
  ['tourbehemoth', 'Grand Tour Behemoth', 'diesel', 'quad', ['#6b7a90', '#c9d6e6'], 'tusks big', 'Three weeks, 3,400 km. Does it every year for fun.'],
  ['nightkitsune', 'Night Ride Kitsune', 'spin', 'quad', ['#e88826', '#f4f1e6'], 'ears tails9 glow', 'Grows a tail for every ride after dark. Has nine.'],
  ['summitseraph', 'Summit Seraph', 'climb', 'blob', ['#eff4fa', '#f2c23a'], 'bigwings halo big', 'Lifts you over the last kilometre. You will swear it was your legs.'],
  ['ouroboros', 'Ouroboros of Laps', 'spin', 'snake', ['#f2c23a', '#a8770f'], 'ring', 'The lap that never ends. Started before the first bicycle.'],
  ['kraken', 'Chainring Kraken', 'spin', 'blob', ['#2b4a6b', '#77c3ff'], 'tentacles cog big', 'Lives at the bottom of the sea, pulling every chain in the world.'],
  ['peaktitan', 'Peak Titan', 'climb', 'blob', ['#5d6a86', '#eff4fa'], 'snowcap big angry', 'A mountain that got up and went for a ride.'],
  ['hogspirit', 'Spirit of the Hog', 'diesel', 'quad', ['#f2c23a', '#fff6d6'], 'roundears glow halo big', 'Ancient. Golden. Not Sir Loin, but they have met.'],
  ['watthorse', 'Watts of the Apocalypse', 'sprint', 'quad', ['#1a1d24', '#e0383b'], 'mane flame big', 'One of four. Nobody has met the other three and lived.'],
  ['cosmicbike', 'Cosmic Velocipede', 'spin', 'blob', ['#1a1d4a', '#a26ad5'], 'stars ring big', 'A galaxy shaped like a penny-farthing. Rides between the stars.'],
]
// the pets the app already has, and where they sit on the new ladder (index among all 112)
const OLD_AT = [[3, 'pigeon', 'Pigeon', 'spin'], [10, 'dog', 'Sausage dog', 'sprint'], [17, 'crab', 'Crab', 'climb'], [24, 'goose', 'The goose', 'sprint'], [33, 'ducks', 'Duck family', 'diesel'], [40, 'drone', 'Paparazzi drone', 'spin'],
  [48, 'ghost', 'Friendly ghost', 'diesel'], [56, 'hatchling', 'Hatchling', 'climb'], [63, 'ufo', 'UFO', 'spin'], [74, 'drake', 'Drake', 'climb'], [80, 'geese', 'Goose gang', 'sprint'], [90, 'dragon', 'Dragon', 'climb'], [105, 'elder', 'Elder dragon', 'climb'], [113, 'phoenix', 'Phoenix', 'sprint']]

const ROSTER = (() => {
  const list = []; let n = 0
  const total = NEW_PETS.length + OLD_AT.length
  for (let i = 0; i < total; i++) { const o = OLD_AT.find((x) => x[0] === i); if (o) list.push({ old: true, id: o[1], n: o[2], t: o[3] }); else { const p = NEW_PETS[n++]; if (p) list.push({ old: false, id: p[0], n: p[1], t: p[2], body: p[3], col: p[4], f: p[5].split(' '), blurb: p[6] }) } }
  // minutes: pets unlocked grow with the cube root of minutes ridden, so most come early
  const nice = (m) => { const s = m < 100 ? 10 : m < 1000 ? 25 : m < 10000 ? 250 : 1000; return Math.max(30, Math.round(m / s) * s) }
  list.forEach((p, i) => { p.i = i; p.min = i === list.length - 1 ? 150000 : nice(150000 * Math.pow((i + 1) / list.length, 3)) })
  list.forEach((p, i) => { if (i && p.min <= list[i - 1].min) p.min = list[i - 1].min + (p.min < 1000 ? 10 : 250) })
  return list
})()

/* ---------- drawing a pet from its parts, at 32 × 32 ---------- */
const PETART = (() => {
  const N = 32
  const shade = (hex, f) => { const v = parseInt(hex.slice(1), 16), c = [v >> 16, (v >> 8) & 255, v & 255].map((x) => Math.max(0, Math.min(255, Math.round(f > 1 ? x + (255 - x) * (f - 1) : x * f)))); return `rgb(${c})` }
  function draw(p) {
    const G = Array.from({ length: N }, () => Array(N).fill(null)), f = new Set(p.f), big = f.has('big'), tier = p.i / ROSTER.length
    const sz = big ? 1 : 0.86 + 0.14 * Math.min(1, tier * 1.4)
    const X = (x) => 16 + (x - 16) * sz, Y = (y) => 30 - (30 - y) * sz
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) G[y][x] = c }
    const ell = (cx, cy, rx, ry, c, half) => { cx = X(cx); cy = Y(cy); rx *= sz; ry *= sz; for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const d = ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2; if (d <= 1 && (!half || (half === 'top' ? y <= cy : y >= cy))) set(x, y, typeof c === 'function' ? c(x, y, cx, cy) : c) } }
    const rect = (x, y, w, h, c) => { for (let j = 0; j < Math.max(1, Math.round(h * sz)); j++) for (let i = 0; i < Math.max(1, Math.round(w * sz)); i++) set(X(x) + i, Y(y) + j, c) }
    const line = (x1, y1, x2, y2, c) => { const n = Math.max(Math.abs(X(x2) - X(x1)), Math.abs(Y(y2) - Y(y1)), 1); for (let i = 0; i <= n; i++) set(X(x1) + ((X(x2) - X(x1)) * i) / n, Y(y1) + ((Y(y2) - Y(y1)) * i) / n, c) }
    const [B, A] = p.col, D = shade(B, 0.7), L = shade(B, 1.35), AD = shade(A, 0.75)
    const body = (cx, cy, rx, ry) => ell(cx, cy, rx, ry, (x, y, ccx, ccy) => (y > ccy + ry * sz * 0.45 ? D : y < ccy - ry * sz * 0.5 && x < ccx ? L : B))
    // anchors per shape: head centre and radius, back of the body, belly
    let H = [22, 15, 4.5], back = [8, 19], top = 13, feet = 28
    const legs = (xs, y0, y1, c = D) => xs.forEach((x) => rect(x, y0, 2, y1 - y0, c))
    const tailAt = () => back
    const kind = p.body
    if (f.has('trio')) { [[6, 0.55], [15, 0.6], [24, 0.65]].forEach(([x], k) => { ell(x, 23, 4, 3, B); ell(x + 3, 21, 2.5, 2.2, B); set(X(x + 4), Y(20.5), '#111d36'); rect(x - 2, 26, 1, 2, D); rect(x + 1, 26, 1, 2, D); set(X(x + 1), Y(19), A) }) }
    else if (kind === 'blob') { if (f.has('tentacles')) for (let i = 0; i < 5; i++) { const x0 = 8 + i * 4; line(x0, 24, x0 - 2 + (i % 2) * 4, 30, D); line(x0 + 1, 24, x0 - 1 + (i % 2) * 4, 30, B) }
      body(16, 20, 10, 9); H = [18, 17, 9]; back = [6, 20]; top = 11; if (!f.has('tentacles')) { rect(10, 28, 3, 1, D); rect(19, 28, 3, 1, D) } }
    else if (kind === 'quad') { const hang = f.has('hang')
      if (f.has('long')) { body(14, 20, 11, 4); legs([5, 8, 19, 22], 23, 28) } else if (f.has('air')) { body(14, 17, 9, 5); legs([7, 19], 20, 24) } else { body(14, 20, 9, 5.5); legs([8, 11, 17, 20], 23, 28) }
      if (f.has('humps')) { ell(10, 14, 3.5, 3, B, 'top'); ell(17, 14, 3.5, 3, B, 'top') }
      ell(24, f.has('air') ? 12 : 15, 5, 4.5, (x, y, cx, cy) => (y < cy - 2 && x < cx ? L : y > cy + 2 ? D : B)); H = [24, f.has('air') ? 12 : 15, 5]; back = [5, 18]; top = 14
      ell(28, H[1] + 1.5, 2, 1.6, shade(B, 0.85)); set(X(29.5), Y(H[1] + 1), '#111d36')
      if (hang) { line(2, 6, 30, 6, '#6b5a4a'); line(12, 7, 12, 14, D); line(20, 7, 20, 14, D) } }
    else if (kind === 'bird') { if (f.has('tall')) { legs([12, 16], 22, 30, '#e88826'); body(14, 16, 6, 5); ell(21, 6, 3.5, 3.2, B); line(18, 9, 16, 12, B); line(19, 9, 17, 12, B); H = [21, 6, 3.5] }
      else { if (f.has('oneleg')) legs([14], 23, 29, '#e88826'); else legs([12, 16], 24, 28, '#e88826'); body(14, 19, 8, 6); ell(21, 12, 4.5, 4.2, (x, y, cx, cy) => (y < cy - 1 && x < cx ? L : B)); H = [21, 12, 4.5] }
      const bk = f.has('bigbeak') ? 6 : 3; for (let i = 0; i < bk; i++) rect(H[0] + H[2] - 0.5 + i, H[1] - 0.5 + i * 0.2, 1, Math.max(1, 2 - i * 0.25), i === 0 ? AD : A)
      ell(12, 18, 5, 3.5, D); back = [5, 19]; top = 13 }
    else if (kind === 'snake') { const zig = f.has('zigzag'), ring = f.has('ring')
      if (ring) { for (let a = 0; a < 6.28; a += 0.06) ell(16 + Math.cos(a) * 9, 17 + Math.sin(a) * 9, 3, 3, Math.sin(a * 6) > 0 ? B : A); H = [24, 10, 3.5]; ell(24, 10, 3.5, 3.2, L) }
      else { for (let x = 3; x <= 23; x += 0.5) { const y = zig ? 22 - (Math.abs(((x / 4) % 2) - 1) - 0.5) * 8 : 23 + Math.sin(x / 3) * 2; ell(x, y, 2.6, 2.6, f.has('segments') && Math.floor(x / 2) % 2 ? D : f.has('trackstripes') ? ['#1e59cd', '#e0383b', '#eff4fa', '#77c3ff'][Math.floor(x / 2) % 4] : f.has('stripes') && Math.floor(x) % 3 === 0 ? A : B) }
        ell(26, 18, 4, 3.6, (x, y, cx, cy) => (y < cy - 1 ? L : B)); H = [26, 18, 4] }
      if (f.has('heads3')) { line(20, 20, 18, 10, B); ell(18, 9, 3, 2.6, B); set(X(19.5), Y(8.5), '#111d36'); line(22, 20, 27, 9, B); ell(28, 8, 3, 2.6, B); set(X(29.5), Y(7.5), '#111d36') }
      back = [3, 23]; top = 16 }
    else if (kind === 'bug') { if (f.has('disc')) { ell(9, 18, 8, 8, '#1a1d24'); ell(9, 18, 6, 6, '#3a4152'); ell(9, 18, 1.5, 1.5, '#c9d6e6') }
      for (let i = 0; i < 3; i++) { line(12 + i * 4, 23, 10 + i * 4 + (f.has('cleats') ? 0 : 0), 28, '#111d36'); if (f.has('cleats')) rect(9 + i * 4, 28, 3, 1, '#e0383b') }
      body(15, 20, 8, 5); ell(24, 19, 3.8, 3.5, (x, y, cx, cy) => (y < cy - 1 ? L : B)); H = [24, 19, 3.8]; back = [7, 20]; top = 15
      if (f.has('arms')) { line(23, 22, 27, 15, A); line(27, 15, 28, 19, A) } }
    else if (kind === 'shell') { rect(8, 25, 2, 3, D); rect(19, 25, 2, 3, D); ell(14, 24, 11, 2.5, shade(A, 0.9))
      ell(14, 22, 10, 9, (x, y, cx, cy) => (f.has('cobbles') ? ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? B : D) : (x + y) % 5 === 0 ? D : y < cy - 5 ? L : B), 'top')
      ell(26, 21, 3.5, 3, shade(A, 0.95)); H = [26, 21, 3.5]; back = [4, 22]; top = 13 }
    else if (kind === 'fish') { body(15, 17, 11, 6.5); for (let i = 0; i < 6; i++) line(5 - i * 0.2, 17, 1, 11 + i * 2.4, D); ell(14, 20, 8, 3, (x, y) => (y > 19 ? A : B)); H = [22, 15, 5]; back = [3, 17]; top = 10
      if (f.has('fin')) { for (let i = 0; i < 6; i++) line(12 + i, 11, 12 + i * 0.5, 5 + i * 0.4, D) } }
    // features
    const [hx, hy, hr] = H
    const eye = (x, y) => { const mood = f.has('sleepy') ? 'sleepy' : f.has('angry') ? 'angry' : f.has('dizzy') ? 'dizzy' : ''
      if (mood === 'sleepy') { rect(x - 1, y, 3, 1, '#111d36') } else if (mood === 'dizzy') { set(X(x), Y(y), '#111d36'); set(X(x + 1), Y(y - 1), '#111d36'); set(X(x - 1), Y(y + 1), '#111d36') }
      else { rect(x - 1, y - 1, 2, 2, '#fff'); set(X(x), Y(y - 0.5), '#111d36'); if (mood === 'angry') line(x - 2, y - 2.5, x + 1, y - 1.5, '#111d36') } }
    if (!f.has('trio') && p.body !== 'snake' || p.body === 'snake') { if (!f.has('trio')) { if (f.has('goggles')) { rect(hx - 1, hy - 2, 6, 3, '#111d36'); rect(hx, hy - 1.5, 2, 2, '#77c3ff'); rect(hx + 3, hy - 1.5, 2, 2, '#77c3ff') } else eye(hx + hr * 0.35, hy - hr * 0.2) } }
    if (f.has('ears')) { line(hx - 3, hy - hr + 1, hx - 2, hy - hr - 3, B); line(hx - 2, hy - hr + 1, hx - 1, hy - hr - 2, B); line(hx + 1, hy - hr + 1, hx + 2, hy - hr - 3, B); line(hx + 2, hy - hr + 1, hx + 2.5, hy - hr - 2, A) }
    if (f.has('tufts')) { set(X(hx - 2), Y(hy - hr - 4), '#111d36'); set(X(hx + 2), Y(hy - hr - 4), '#111d36') }
    if (f.has('longears')) { const flat = f.has('flat'); if (flat) { line(hx - 2, hy - hr + 1, hx - 9, hy - hr - 1, B); line(hx - 2, hy - hr + 2, hx - 9, hy - hr, A) } else { rect(hx - 3, hy - hr - 7, 2, 8, B); rect(hx - 2.5, hy - hr - 6, 1, 6, A); rect(hx, hy - hr - 6, 2, 7, B) } }
    if (f.has('roundears')) { ell(hx - 3, hy - hr + 0.5, 2, 2, B); ell(hx + 2, hy - hr + 0.5, 2, 2, B); set(X(hx - 3), Y(hy - hr + 0.5), A) }
    if (f.has('horns')) { line(hx - 2, hy - hr, hx - 3, hy - hr - 3, '#eae4da'); line(hx + 1, hy - hr, hx + 2, hy - hr - 3, '#eae4da') }
    if (f.has('bighorns')) { for (let a = 0; a < 5.2; a += 0.25) set(X(hx - 1 + Math.cos(a) * 3), Y(hy - 2 + Math.sin(a) * 3), a > 4 ? '#8a7656' : '#c9b48a') }
    if (f.has('horn')) { for (let i = 0; i < 6; i++) rect(hx + 1 + i * 0.6, hy - hr - i, 1, 1, i % 2 ? '#f2c23a' : '#fff6d6') }
    if (f.has('beard')) { rect(hx + 1, hy + hr - 1, 2, 3, A) }
    if (f.has('mane')) { for (let a = 1.2; a < 4.9; a += 0.3) ell(hx + Math.cos(a) * (hr + 1), hy + Math.sin(a) * (hr + 1), 1.6, 1.6, A) }
    if (f.has('tail')) { const [tx, ty] = tailAt(); line(tx, ty, tx - 5, ty - 5, D); line(tx - 5, ty - 5, tx - 6, ty - 8, f.has('stripes') ? A : D) }
    if (f.has('bushy')) { const [tx, ty] = tailAt(); ell(tx - 3, ty - 5, 3, 5, B); ell(tx - 3, ty - 8, 2, 2, A) }
    if (f.has('tails9')) { const [tx, ty] = tailAt(); for (let i = 0; i < 5; i++) { ell(tx - 2 - i, ty - 3 - i * 1.6, 2, 3, B); set(X(tx - 3 - i), Y(ty - 6 - i * 1.6), A) } }
    if (f.has('wings')) ell(14, top + 4, 5, 3, L)
    if (f.has('bigwings')) { for (let i = 0; i < 9; i++) line(13, top + 3, 4 + i * 1.6, top - 8 + Math.abs(i - 4) * 0.6, i % 2 ? A : L); ell(13, top + 3, 3, 2, D) }
    if (f.has('antennae')) { line(hx, hy - hr, hx - 2, hy - hr - 4, '#111d36'); line(hx + 1, hy - hr, hx + 3, hy - hr - 4, '#111d36'); set(X(hx - 2), Y(hy - hr - 5), A); set(X(hx + 3), Y(hy - hr - 5), A) }
    if (f.has('spots')) for (let i = 0; i < 7; i++) set(X(8 + ((i * 5) % 13)), Y(top + 4 + ((i * 3) % 5)), f.has('polka') ? '#e0383b' : A)
    if (f.has('polka')) for (let i = 0; i < 8; i++) { const x = 7 + ((i * 7) % 15), y = top + 3 + ((i * 5) % 6); rect(x, y, 2, 2, '#e0383b') }
    if (f.has('stripes') && p.body !== 'snake') for (let x = 9; x < 21; x += 4) rect(x, top + 2, 1, 6, A)
    if (f.has('stripe')) rect(hx - 1, hy - hr, 6, 1.5, '#eff4fa')
    if (f.has('quills')) for (let x = 5; x < 22; x += 2) line(x, top + 2, x - 2, top - 3 - (x % 4), x % 4 ? D : A)
    if (f.has('shaggy')) for (let x = 5; x < 23; x += 2) line(x, top + 2, x - 1, top + 9, D)
    if (f.has('fluff')) for (let i = 0; i < 6; i++) set(X(8 + i * 3), Y(top + (i % 2)), L)
    if (f.has('scales')) for (let x = 8; x < 20; x += 3) for (let y = top + 3; y < top + 9; y += 3) set(X(x), Y(y), A)
    if (f.has('grid')) { for (let x = 6; x < 23; x += 3) line(x, top + 1, x, top + 10, A); for (let y = top + 2; y < top + 11; y += 3) line(6, y, 22, y, A) }
    if (f.has('cobbles') && p.body !== 'shell') for (let i = 0; i < 6; i++) rect(7 + ((i * 5) % 16), top + 4 + ((i * 3) % 7), 2, 1, A)
    if (f.has('belly')) ell(hx - 7, hy + 6, 5, 4, A)
    if (f.has('mask')) { rect(hx - 1, hy - 2, 6, 2, A) }
    if (f.has('whiskers')) { line(hx + hr, hy + 1, hx + hr + 3, hy, '#111d36'); line(hx + hr, hy + 2, hx + hr + 3, hy + 3, '#111d36') }
    if (f.has('tusks')) { rect(hx + hr - 2, hy + hr - 1, 1, 4, '#f4f1e6'); rect(hx + hr, hy + hr - 1, 1, 4, '#f4f1e6') }
    if (f.has('helmet')) { ell(hx - 1, hy - hr * 0.5, hr + 1, hr * 0.7, A, 'top'); line(hx - hr - 1, hy - hr * 0.4, hx - hr - 5, hy - hr * 0.2, A) }
    if (f.has('cap')) { rect(hx - 2, hy - hr - 1, 4, 1.5, A) }
    if (f.has('crown') || f.has('headdress')) { const c = f.has('headdress') ? A : '#f2c23a'; rect(hx - 3, hy - hr - 2, 6, 2, c); for (let i = 0; i < 3; i++) set(X(hx - 3 + i * 2.5), Y(hy - hr - 3), c); if (f.has('headdress')) { rect(hx - 4, hy - hr, 1.5, 6, c); rect(hx + 3, hy - hr, 1.5, 6, c) } }
    if (f.has('halo')) for (let a = 0; a < 6.28; a += 0.3) set(X(hx + Math.cos(a) * 4), Y(hy - hr - 3 + Math.sin(a) * 1.2), '#f2c23a')
    if (f.has('snowcap')) ell(hx, hy - hr + 1, hr, 3, '#eff4fa', 'top')
    if (f.has('glow')) { ell(back[0] + 1, back[1], 3, 3, A); set(X(back[0]), Y(back[1] - 1), '#fff6d6') }
    if (f.has('flame')) for (let i = 0; i < 6; i++) line(hx - 4 + i, hy - hr, hx - 5 + i - (i % 2), hy - hr - 4 - (i % 3), i % 2 ? '#f2c23a' : '#e88826')
    if (f.has('banana')) { line(hx + hr, hy + 3, hx + hr + 4, hy + 1, '#f2c23a'); set(X(hx + hr + 4), Y(hy), '#7a5232') }
    if (f.has('bottle') || f.has('bottles')) { const n = f.has('bottles') ? 3 : 1; for (let i = 0; i < n; i++) { rect(9 + i * 4, top - 5, 3, 6, '#77c3ff'); rect(9.5 + i * 4, top - 6, 2, 1, '#eff4fa') } }
    if (f.has('flag')) { line(hx + 3, hy + 2, hx + 3, hy - 9, '#eff4fa'); rect(hx + 4, hy - 9, 5, 4, '#e0383b') }
    if (f.has('hammer')) { line(hx + 6, hy + 6, hx + 6, hy - 9, '#8a6a4a'); rect(hx + 3, hy - 12, 7, 4, '#5d6a86'); rect(hx + 3, hy - 12, 7, 1, '#9aa3b0') }
    if (f.has('towel')) { rect(hx - 4, hy + hr - 1, 7, 2, '#eff4fa'); rect(hx - 4, hy + hr + 1, 2, 3, '#eff4fa') }
    if (f.has('watch')) { ell(hx + 6, hy + 4, 2.2, 2.2, '#eff4fa'); set(X(hx + 6), Y(hy + 3), '#111d36'); set(X(hx + 7), Y(hy + 4), '#111d36') }
    if (f.has('patch')) { rect(9, top + 4, 4, 3, A); rect(18, top + 7, 3, 2, A) }
    if (f.has('drip')) { rect(back[0] + 3, back[1] + 5, 1, 2, '#9fd2ff'); rect(hx - 4, hy + 4, 1, 2, '#9fd2ff') }
    if (f.has('dust') || f.has('streaks')) for (let i = 0; i < 4; i++) rect(1 + (i % 2), 20 + i * 2, 3 + (i % 3), 1, f.has('dust') ? '#c9b48a' : '#eff4fa')
    if (f.has('puddle')) ell(16, 29, 13, 1.6, '#4c95d6')
    if (f.has('cold')) for (let i = 0; i < 5; i++) set(X(4 + i * 6), Y(4 + (i % 2) * 3), '#d7ecfa')
    if (f.has('thumbs')) { rect(hx + hr + 1, hy, 2, 3, B); rect(hx + hr + 1, hy - 2, 1, 2, B) }
    if (f.has('whistle')) { set(X(hx + hr + 1), Y(hy + 1), '#eff4fa'); set(X(hx + hr + 3), Y(hy - 1), '#eff4fa'); set(X(hx + hr + 4), Y(hy - 3), '#eff4fa') }
    if (f.has('talk')) { rect(hx + hr + 2, hy - 8, 6, 4, '#eff4fa'); set(X(hx + hr + 3), Y(hy - 4), '#eff4fa') }
    if (f.has('tuck') || f.has('dive')) { /* the body already leans */ }
    if (f.has('bolt')) { line(26, 2, 23, 8, '#f2c23a'); line(23, 8, 27, 8, '#f2c23a'); line(27, 8, 24, 14, '#f2c23a') }
    if (f.has('ruff')) for (let a = 1.5; a < 4.7; a += 0.35) set(X(hx + Math.cos(a) * (hr + 1)), Y(hy + 2 + Math.sin(a) * 2), '#eff4fa')
    if (f.has('djinn')) { for (let y = 24; y < 31; y++) rect(13 - (30 - y) * 0.2, y, 5 - (30 - y) * 0.3, 1, A) }
    if (f.has('cog')) for (let a = 0; a < 6.28; a += 0.52) rect(16 + Math.cos(a) * 11 - 1, 20 + Math.sin(a) * 10 - 1, 2, 2, A)
    if (f.has('ring') && p.body !== 'snake') for (let a = 0; a < 6.28; a += 0.12) set(X(16 + Math.cos(a) * 14), Y(20 + Math.sin(a) * 4), A)
    if (f.has('stars')) for (let i = 0; i < 9; i++) set(X(4 + ((i * 11) % 24)), Y(10 + ((i * 7) % 16)), i % 2 ? '#fff6d6' : '#dcb8ff')
    if (f.has('shine')) { set(X(12), Y(top + 3), '#fff'); set(X(13), Y(top + 3), '#fff') }
    if (f.has('upside')) { /* bats hang: drawn upright, the bar does the talking */ line(10, 2, 24, 2, '#6b7a90') }
    if (f.has('bunch')) { /* quills already */ }
    // outline in Night
    const out = Array.from({ length: N }, (_, y) => G[y].slice())
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!G[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => G[y + dy] && G[y + dy][x + dx])) out[y][x] = '#111d36'
    const c = document.createElement('canvas'); c.width = N; c.height = N; const g = c.getContext('2d')
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (out[y][x]) { g.fillStyle = out[y][x]; g.fillRect(x, y, 1, 1) }
    return c
  }
  const cache = {}
  const of = (p) => (cache[p.id] = cache[p.id] || draw(p))
  function paint(root = document) {
    root.querySelectorAll('canvas[data-npet]').forEach((cv) => { const p = ROSTER.find((q) => q.id === cv.dataset.npet) || (typeof FEATS !== 'undefined' ? FEATS : []).find((q) => q.id === cv.dataset.npet); if (!p) return; const src = of(p), z = +(cv.dataset.z || 3)
      cv.width = 32 * z; cv.height = 32 * z; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0, 32 * z, 32 * z)
      if ('sil' in cv.dataset) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2b3a52'; g.fillRect(0, 0, cv.width, cv.height) } })
  }
  return { draw, of, paint }
})()

/* ---------- the page section ---------- */
function rosterView() {
  const el = document.getElementById('rosterlist'); if (!el) return
  const H = [[60, 'The first hour'], [300, 'The first week'], [1300, 'The first month'], [3900, 'The first three months'], [15600, 'The first year'], [46800, 'Years two and three'], [150000, 'The long road']]
  let from = 0
  el.innerHTML = H.map(([to, title]) => { const pets = ROSTER.filter((p) => p.min > from && p.min <= to); const f0 = from; from = to; if (!pets.length) return ''
    return `<h3 style="margin:28px 0 4px">${title} <span class="faint" style="font-size:15px;font-weight:400">· ${pets.length} pets · up to ${to.toLocaleString('en-US')} min, about ${to < 300 ? Math.round(to / 60 * 10) / 10 + ' h' : to < 1300 ? '1 week' : to < 15600 ? (Math.round(to / 1300) === 1 ? '1 month' : Math.round(to / 1300) + ' months') : Math.round(to / 15600 * 10) / 10 + ' years'} at 5 h a week</span></h3>
    <div class="rgrid">${pets.map((p) => `<div class="rcard${p.old ? ' old' : ''}"><div class="rart">${p.old ? `<img src="pets/${p.id}-0.png" alt="">` : `<canvas data-npet="${p.id}" data-z="3"></canvas>`}</div>
      <div class="rtop"><b>${p.n}</b>${chip(p.t)}</div><div class="rmeta">#${p.i + 1} · ${p.min.toLocaleString('en-US')} min${p.id === 'hatchling' ? ' + a 90-min ride' : ''}${p.old ? ' · <span class="acct">in the app now</span>' : ''}</div>${p.blurb ? `<p>${p.blurb}</p>` : ''}</div>`).join('')}</div>` }).join('')
  // the curve
  const svg = document.getElementById('rostercurve'); if (svg) { const W = 640, Hh = 220, mx = 150000, xs = (m) => 40 + (Math.sqrt(m / mx)) * (W - 60), ys = (n) => Hh - 30 - (n / ROSTER.length) * (Hh - 50)
    const pts = ROSTER.map((p, i) => `${xs(p.min).toFixed(1)},${ys(i + 1).toFixed(1)}`).join(' ')
    const ticks = [[300, '1 wk'], [1300, '1 mo'], [3900, '3 mo'], [15600, '1 yr'], [46800, '3 yr'], [150000, '10 yr']]
    svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`)
    svg.innerHTML = `${ticks.map(([m, l]) => `<line x1="${xs(m)}" x2="${xs(m)}" y1="20" y2="${Hh - 30}" stroke="currentColor" opacity=".12"/><text x="${xs(m)}" y="${Hh - 12}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">${l}</text>`).join('')}
      ${[0, 28, 57, 85, 114].map((n) => `<text x="32" y="${ys(n) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">${n}</text>`).join('')}
      <polyline points="${pts}" fill="none" stroke="#2997fe" stroke-width="2.5"/>
      ${ROSTER.filter((p) => p.old).map((p) => `<circle cx="${xs(p.min)}" cy="${ys(p.i + 1)}" r="3.5" fill="#e88826"/>`).join('')}
      <text x="${W - 20}" y="40" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">Time at 5 h a week (square-root scale)</text>
      <g transform="translate(${W - 200},54)"><line x1="0" x2="18" y1="0" y2="0" stroke="#2997fe" stroke-width="2.5"/><text x="24" y="4" font-size="12" fill="currentColor">pets possible</text><circle cx="9" cy="18" r="3.5" fill="#e88826"/><text x="24" y="22" font-size="12" fill="currentColor">a pet in the app now</text></g>` }
  PETART.paint(el)
}
