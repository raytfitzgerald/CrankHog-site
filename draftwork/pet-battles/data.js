const TYPES = { sprint: 'Sprint', climb: 'Climb', diesel: 'Diesel', spin: 'Spin' }
const chip = (t) => `<span class="chip t-${t}"><svg><use href="#i-${t}"/></svg>${TYPES[t]}</span>`
const FTP = { ray: 290, sam: 185 }
const w = (lo, hi, f) => hi ? `${Math.round(f * lo / 100)}–${Math.round(f * hi / 100)} W` : `${Math.round(f * lo / 100)}+ W`

// name, type, kind, grit, power, ask, lo, hi (% FTP), cadence note, does
const MOVES = [
  ['Snap', 'sprint', 'Strike', 2, 40, '8 s at 150 % or more', 150, 0, '', 'Quick hit.'],
  ['Jump', 'sprint', 'Strike', 4, 65, '15 s at 130 % or more', 130, 0, '', 'Solid hit.'],
  ['Double kick', 'sprint', 'Strike', 6, 90, '2 × 8 s at 150 %, 20 s easy between', 150, 0, '', 'Two hits.'],
  ['Rattle', 'sprint', 'Trick', 3, 0, '12 s at 140 % or more', 140, 0, '', "Foe's next move costs 2 more Grit."],
  ['Root', 'climb', 'Strike', 3, 55, '40 s at 105–115 %, under 75 rpm', 105, 115, '', 'Steady hit.'],
  ['Grind down', 'climb', 'Strike', 5, 80, '60 s at 100–108 %, under 70 rpm', 100, 108, '', "Hit, and foe's Guard down a step."],
  ['Dig in', 'climb', 'Guard', 3, 0, '45 s at 95–105 %, under 75 rpm', 95, 105, '', 'Blocks half of this round.'],
  ['Switchback', 'climb', 'Trick', 3, 0, '3 × (10 s at 120 %, 10 s at 90 %)', 120, 0, '', "Foe's Snap down for 2 rounds."],
  ['Steady drip', 'diesel', 'Strike', 1, 35, '60 s at 85–92 %', 85, 92, '', 'Light hit, 1 Grit back.'],
  ['Long pull', 'diesel', 'Strike', 5, 75, '60 s at 92–98 %, smooth', 92, 98, '', 'Hit that ignores Rattle.'],
  ['Draft', 'diesel', 'Guard', 0, 0, '60 s at 55–70 %, smooth', 55, 70, '', 'Half damage, 2 Grit back.'],
  ['Tempo wall', 'diesel', 'Guard', 3, 0, '60 s at 80–90 %', 80, 90, '', 'Sends back a quarter of the hit.'],
  ['Whirl', 'spin', 'Strike', 2, 45, '30 s at 105 rpm or more, 75–90 %', 75, 90, '', 'Hit.'],
  ['Cyclone', 'spin', 'Strike', 5, 75, '45 s at 110 rpm or more, 85–95 %', 85, 95, '', 'Hit, goes first.'],
  ['Spin-up', 'spin', 'Trick', 2, 0, '3 × 8 s up to 120 rpm', 0, 0, '', 'Snap up for 2 rounds.'],
  ['Smooth operator', 'spin', 'Guard', 3, 0, '60 s at 95–100 rpm, power within 5 %', 0, 0, '', 'Guard up for 2 rounds.'],
]

// name, feat, how measured, ask in bout, does
const SKILLS = [
  ['Threshold blast', 'Twenty at threshold', 'Hold 100 % of FTP or more for 20:00 in one ride.', '2:00 at 100–105 %', '150 power, ignores Guard.', 'climb'],
  ['Breakaway', 'Lights out', 'Beat your own 90-day best 15 s power.', '15 s flat out, 90 % of that best', '130 power, always goes first.', 'sprint'],
  ['Breakthrough', 'New you', 'A new 20-minute best in W/kg, over your 90-day best.', '60 s at your new best W/kg', 'Your next two hits count double.', 'sprint'],
  ['Second wind', 'Three hours', 'One ride of 3 hours or more.', '2:00 at 75–85 %', 'Every pet on your team gets 40 % of its Legs back.', 'diesel'],
  ['Wall of legs', '1,000 m up', '1,000 m of climbing in one ride, counted only while the trainer follows the road or outdoors. Or, in any mode: 40 minutes at 88 to 105 % under 75 rpm in one ride.', '60 s at 105 %, under 70 rpm', 'Blocks every hit for 2 rounds.', 'climb'],
  ['Cadence storm', 'Spin to win', 'Hold 120 rpm or more for 60 s.', '3 × 10 s at 125 rpm', 'Three hits of 40.', 'spin'],
  ['Night shift', 'Ten after dark', '10 rides that start after 9 pm.', '60 s at 88–95 %', "Foe can't score better than Clean for 2 rounds.", 'spin'],
  ['Tusk call', 'Hogfather escaped', 'Escape the Hogfather in a boar chase.', '30 s at 120 %', 'A wild boar charges: 100 power, Climb.', 'climb'],
]

// line, type, unlock, stages [id, name, blurb], feat to reach stage 3
const LINES = [
  ['Boars', 'climb', 'Escape a piglet in a boar chase', [['hoglet', 'Hoglet', 'Striped, small, already cross.'], ['tusker', 'Tusker', 'The mane comes in. So do the tusks.'], ['razorback', 'Razorback', 'A ridge like a saw and eyes like brake lights.']], 'Twenty at threshold: 20:00 at FTP'],
  ['Goats', 'climb', 'Finish a journey climb', [['kidlet', 'Kidlet', 'Wobbly legs, no fear of heights.'], ['billy', 'Billy', 'Eats gel wrappers. Climbs anything.'], ['summit', 'Summit', 'Snow on its back, horns like switchbacks.']], '1,000 m up in one ride'],
  ['Clouds', 'sprint', 'A 10 s sprint over 150 %', [['puff', 'Puff', 'Holds its breath to look bigger.'], ['gale', 'Gale', 'Leaves streaks behind it on the flat.'], ['squall', 'Squall', 'Thunder on the jump. Rain on everyone else.']], 'Lights out: a new 15 s best'],
  ['Embers', 'sprint', 'Ride 10 minutes over FTP in one ride', [['fizzle', 'Fizzle', 'The burn in your legs, with a face.'], ['scorch', 'Scorch', 'Glows hotter the harder you go.'], ['redline', 'Redline', 'Lives at the top of the zone chart.']], 'New you: a 20-minute W/kg best'],
  ['Bottles', 'diesel', 'A ride of 2 hours', [['drip', 'Drip', 'Always there when you need it.'], ['bidon', 'Bidon', 'Squeezes itself when it gets excited.'], ['icebox', 'Icebox', 'The feed zone, on legs.']], 'Three hours in one ride'],
  ['Snails', 'diesel', 'A week of 5 rides', [['gloop', 'Gloop', 'Its shell is an energy gel. Do not ask.'], ['shellrock', 'Shellrock', 'Wears its shell like a helmet. Visor down.'], ['turbosnail', 'Turbo snail', 'Still a snail. Now with a rocket.']], 'Ride 4 weeks in a row, 3 rides a week'],
  ['Cogs', 'spin', 'Hold 110 rpm for 30 s', [['nutlet', 'Nutlet', 'Fell off a bike. Decided to stay.'], ['cogling', 'Cogling', 'Spins when it is happy. Always happy.'], ['chainwyrm', 'Chainwyrm', 'A chain that grew a sprocket for a head.']], 'Spin to win: 60 s at 120 rpm'],
  ['Owls', 'spin', 'A ride that starts after 9 pm', [['hootlet', 'Hootlet', 'Mostly eyes.'], ['hootspin', 'Hootspin', 'Turns its head all the way round on every pedal stroke.'], ['lampowl', 'Lampowl', 'Two headlamps for eyes. Rides the night shift.']], 'Ten after dark'],
]

// the app's own pets, drawn by the app's own code (core/avatar/pets.ts) at 0, 25 and 50 treats
// track: [kind, name, minutes to unlock]
const OLD_LINES = [
  ['The egg', 'climb', 'The minutes ladder\'s one real evolution: the egg in your back pocket hatches on a 90-minute ride once 30,000 minutes are in, then grows with your minutes.', [['hatchling', 'Hatchling', '30,000 min'], ['drake', 'Drake', '45,000 min'], ['dragon', 'Dragon', '60,000 min'], ['elder', 'Elder dragon', '100,000 min']], 'Grind down'],
  ['The goose', 'sprint', 'It brings friends.', [['goose', 'The goose', '7,500 min'], ['geese', 'Goose gang', '48,000 min']], 'Rattle'],
]
// kind, name, type, minutes, battle evolution idea [name, feat]
const OLD_SINGLES = [
  ['pigeon', 'Pigeon', 'spin', '500 min', ['Racing pigeon', '60 s at 110 rpm']],
  ['dog', 'Sausage dog', 'sprint', '2,750 min', ['Sausage rocket', 'a new 15 s best']],
  ['crab', 'Crab', 'climb', '5,500 min', ['King crab', '1,000 m up in one ride']],
  ['ducks', 'Duck family', 'diesel', '14,000 min', ['Flotilla', 'a 3-hour ride (one more duckling a bout won)']],
  ['drone', 'Paparazzi drone', 'spin', '16,000 min', ['Chase drone', '120 rpm for 60 s']],
  ['ghost', 'Friendly ghost', 'diesel', '23,000 min', ['Ghost rider', 'ten rides after dark']],
  ['ufo', 'UFO', 'spin', '33,333 min', ['Mothership', 'twenty at threshold']],
  ['phoenix', 'Phoenix', 'sprint', '150,000 min', ['None: it is reborn after every bout it loses', '']],
  ['shark', 'Tralalero', 'diesel', 'secret', ['Stays secret', '']],
  ['croc', 'Bombardiro', 'sprint', 'secret', ['Stays secret', '']],
]

const RANKS = [['Neo-pro', '< 1,100'], ['Domestique', '1,100'], ['Rouleur', '1,300'], ['Puncheur', '1,500'], ['Capitano', '1,700'], ['Patron', '1,900+']]

const CALLS = [
  ['Name', 'Pet battles, "the Pen" for the arena and "bouts" for fights? Or something of yours.'],
  ['Where it lives', 'A Pen tab in Community (what I mocked), or its own sidebar item under People.'],
  ['Stage 1 scope', 'Mail bouts with friends first, live bouts after. Or straight to live.'],
  ['Strangers', 'An open ladder with riders who aren\'t friends is new for CrankHog. Opt-in only, or friends and crews only?'],
  ['ERG assist', 'Allowed with Clean capped at 1.0 (mocked), or Level only?'],
  ['Hogbucks', 'Bouts pay for their minutes like any ride, plus 30 for a win (150 a day at most). Bets on bouts like the crew book, or keep money out?'],
  ['Existing pets', 'Type every pet riders already own (mocked) so day one has teams, or new pets only?'],
  ['Tiers', 'Five Cats by team power with the 90 % squeeze in ranked (mocked). Tighter squeeze for more upsets, or looser for more say from levels?'],
  ['Recovery', 'An hour of easy riding heals a pet fully, easy minutes counting double (proposed). Faster or slower, and should a rest day with good sleep heal a little?'],
  ['Getting pets', 'Starters, feats and wild pets for battles with the minutes ladder left alone (my pick), or pull the first four ladder pets closer too?'],
  ['Catching', 'Encounters past 10 km, about one ride in four, 24 hours to battle, Hog balls 100 Hogbucks (five for 400, ten held at most). Pets riders already have stay theirs. Change any number?'],
  ['Looks', 'A free collar in any colour, the rest 120 to 200 Hogbucks or earned. Or all free?'],
  ['Win bonus', 'Hogbucks for a ranked win on top of the minutes, or rating only?'],
  ['Pen workouts', 'Ship the five schools, three rank camps and the trials as CrankHog workouts in the library, or have the coach slot them into plans too?'],
  ['Heart-rate only riders', 'Riders without power could fight in Zone asks with longer windows, later. In or out for now?'],
]

// ---------- levels 1 to 100 ----------
// base stats [Legs, Punch, Guard, Snap]; level 100 is twice the base
const BASES = [
  ['elder', 'Elder dragon', 'climb', [150, 145, 130, 115], 'png'],
  ['phoenix', 'Phoenix', 'sprint', [125, 140, 105, 150], 'png'],
  ['dragon', 'Dragon', 'climb', [130, 125, 115, 100], 'png'],
  ['geese', 'Goose gang', 'sprint', [110, 125, 95, 125], 'png'],
  ['ufo', 'UFO', 'spin', [105, 115, 110, 120], 'png'],
  ['redline', 'Redline', 'sprint', [90, 140, 80, 135], 'px'],
  ['squall', 'Squall', 'sprint', [95, 130, 85, 135], 'px'],
  ['turbosnail', 'Turbo snail', 'diesel', [130, 85, 135, 95], 'px'],
  ['chainwyrm', 'Chainwyrm', 'spin', [105, 110, 100, 130], 'px'],
  ['lampowl', 'Lampowl', 'spin', [110, 105, 110, 120], 'px'],
  ['razorback', 'Razorback', 'climb', [120, 125, 105, 90], 'px'],
  ['summit', 'Summit', 'climb', [125, 95, 125, 95], 'px'],
  ['icebox', 'Icebox', 'diesel', [135, 90, 125, 90], 'px'],
  ['ghost', 'Friendly ghost', 'diesel', [115, 95, 115, 105], 'png'],
  ['drone', 'Paparazzi drone', 'spin', [95, 105, 100, 130], 'png'],
  ['ducks', 'Duck family', 'diesel', [120, 95, 110, 100], 'png'],
  ['drake', 'Drake', 'climb', [105, 110, 95, 95], 'png'],
  ['crab', 'Crab', 'climb', [110, 95, 125, 75], 'png'],
  ['dog', 'Sausage dog', 'sprint', [90, 115, 85, 115], 'png'],
  ['goose', 'The goose', 'sprint', [90, 110, 80, 110], 'png'],
  ['tusker', 'Tusker (stage 2)', 'climb', [95, 100, 85, 75], 'px'],
  ['pigeon', 'Pigeon', 'spin', [85, 85, 80, 110], 'png'],
  ['hatchling', 'Hatchling', 'climb', [75, 80, 70, 75], 'png'],
  ['hoglet', 'Hoglet (stage 1)', 'climb', [70, 75, 65, 60], 'px'],
]
const UNLOCK_MIN = { pigeon: 500, dog: 2750, crab: 5500, goose: 7500, ducks: 14000, drone: 16000, ghost: 23000, hatchling: 30000, ufo: 33333, drake: 45000, geese: 48000, dragon: 60000, elder: 100000, phoenix: 150000 }
// every pet starts at level 1; its level 1 stats are a share of its level 100 stats (2 × base), bigger the longer it takes to unlock
const l1share = (k) => Math.min(1, 0.07 + 0.6 * Math.sqrt((UNLOCK_MIN[k] || 0) / 150000))
const statAt = (b, L, k) => Math.round(2 * b * (l1share(k) + (1 - l1share(k)) * (L - 1) / 99))
// move ranks: [rank, level, power ×, longer ask]
const RANKS_MV = [['I', 'when learned', '× 1.0', 'the ask as listed'], ['II', 'level 25', '× 1.15', '+10 s'], ['III', 'level 50', '× 1.3', '+20 s, or one more rep'], ['IV', 'level 75', '× 1.5', '+30 s, or two more reps']]

// ---------- Pen workouts ----------
// name, minutes, type (or 'mix'), blocks [seconds, % FTP, type|null], what it teaches, rule
const PEN_WORKOUTS = [
  ['Sprint school', 45, 'sprint', [[600, 55], [15, 140, 'sprint'], [180, 50], [15, 140, 'sprint'], [180, 50], [15, 140, 'sprint'], [180, 50], [15, 140, 'sprint'], [240, 50], [8, 160, 'sprint'], [120, 50], [8, 160, 'sprint'], [120, 50], [8, 160, 'sprint'], [120, 50], [8, 160, 'sprint'], [500, 50]], ['Snap', 'Jump', 'Double kick', 'Rattle'], '4 × 15 s at 140 %, then 4 × 8 s at 160 %, long and easy between'],
  ['The grinder', 60, 'climb', [[600, 55], [360, 104, 'climb'], [240, 55], [360, 104, 'climb'], [240, 55], [360, 104, 'climb'], [240, 55], [360, 104, 'climb'], [600, 50]], ['Root', 'Grind down', 'Dig in', 'Switchback'], '4 × 6 min at 100–108 %, 65–70 rpm'],
  ['Diesel shed', 75, 'diesel', [[600, 55], [720, 90, 'diesel'], [300, 55], [720, 90, 'diesel'], [300, 55], [720, 90, 'diesel'], [300, 55], [600, 62, 'diesel'], [540, 50]], ['Steady drip', 'Long pull', 'Tempo wall', 'Draft'], '3 × 12 min at 85–95 %, smooth, and 10 min of Draft to finish'],
  ['Spin class', 45, 'spin', [[600, 55], [120, 80, 'spin'], [120, 82, 'spin'], [120, 85, 'spin'], [120, 88, 'spin'], [180, 55], [120, 80, 'spin'], [120, 82, 'spin'], [120, 85, 'spin'], [120, 88, 'spin'], [180, 55], [8, 70, 'spin'], [60, 55], [8, 70, 'spin'], [60, 55], [8, 70, 'spin'], [600, 50]], ['Whirl', 'Cyclone', 'Spin-up', 'Smooth operator'], 'Cadence ladders 95, 105, 110, 120 rpm, 2 min a rung'],
  ['Cross training', 60, 'mix', [[600, 55], [15, 140, 'sprint'], [180, 50], [15, 140, 'sprint'], [240, 50], [300, 104, 'climb'], [240, 55], [480, 90, 'diesel'], [240, 55], [240, 85, 'spin'], [240, 55], [600, 50]], ['One move of another type, for every pet'], 'A block of each type; each pet picks one off-type move'],
]
const RANK_WORKOUTS = [
  ['Rank II camp', 60, 'Level 25', 'The type\'s school, every effort 10 % longer.'],
  ['Rank III camp', 75, 'Level 50', 'Longer again, with over-unders: 2 min at 95 %, 1 min at 110 %.'],
  ['Rank IV camp', 90, 'Level 75', 'The hard one. Ride it clean and every move of that type hits half again as hard.'],
]
const TRIAL_WORKOUTS = [
  ['Trial: The twenty', 60, 'Threshold blast', '20:00 at 100–103 % after a long warm-up'],
  ['Trial: Lights out', 40, 'Breakaway', 'Three 15 s sprints with full rest, the best one counts'],
  ['Trial: Spin to win', 40, 'Cadence storm', '60 s at 120 rpm, three tries'],
]

const TIERS = [['Cat 5', 'under 900', 'New teams; stage 1 and 2 pets', 'up to level 30 or so'], ['Cat 4', '900 to 1,500', 'Stage 3 pets coming in', 'levels 30 to 50'], ['Cat 3', '1,500 to 2,100', 'Full lines, ranks II and III', 'levels 50 to 75'], ['Cat 2', '2,100 to 2,600', 'Rank IV moves, the Drake and Dragon', 'levels 75 to 95'], ['Cat 1', '2,600 and up', 'Where the Elder dragon and Phoenix live', 'near level 100']]
const ODDS = [['Top of the tier (100 %)', 42], ['97.5 %', 30], ['95 %', 20], ['92.5 %', 12], ['Bottom of the tier (90 %)', 6]]
const HEAL = [['Zone 1–2, easy', 60], ['Zone 3, tempo', 120], ['Zone 4–5, hard', 240], ['On the bench', 240]]

const LADDER = [['pigeon', 'Pigeon', 500], ['dog', 'Sausage dog', 2750], ['crab', 'Crab', 5500], ['goose', 'The goose', 7500], ['ducks', 'Duck family', 14000], ['drone', 'Paparazzi drone', 16000], ['ghost', 'Friendly ghost', 23000], ['hatchling', 'Hatchling', 30000], ['ufo', 'UFO', 33333], ['drake', 'Drake', 45000], ['geese', 'Goose gang', 48000], ['dragon', 'Dragon', 60000], ['elder', 'Elder dragon', 100000], ['phoenix', 'Phoenix', 150000]]
const FIRST_MONTH = [['Day 1', 'Picks Puff, the Sprint starter', 1], ['Ride 2, day 3', 'Holds 110 rpm for 30 s on a spin-up: a Nutlet turns up', 2], ['Day 6', 'First Saturday ride goes 2 hours: a Drip', 3], ['Week 2', 'The Pigeon, at 500 minutes. A team of three to choose from four', 4], ['Week 3', 'A wild Kidlet in the hedge, followed home', 5], ['Week 4', 'First climb in a journey: no new pet (already has a Kidlet), but Puff reaches level 16 and becomes Gale', 5]]
