/* 100 pets unlocked by what you do, not how long. Once unlocked, each turns up on the road at its own rate. */
// rarity: how many ridden minutes, on average, between sightings once it's unlocked
const RARITY = { c: ['Common', 60], u: ['Uncommon', 180], r: ['Rare', 600], e: ['Epic', 1500], l: ['Legendary', 4000] }
// theme, [id, name, type, body, [colour, accent], features, unlock, rarity, blurb]
const FEAT_THEMES = [
  ['Weather', 'Ride in it and it finds you.', [
    ['drizzlenewt', 'Drizzle Newt', 'diesel', 'quad', ['#4c95d6', '#9fd2ff'], 'long tail drip', 'A ride where it rained (by your weather)', 'c', 'Only comes out in the wet. Thinks you look great soaked.'],
    ['fogmoth', 'Fog Moth', 'spin', 'bug', ['#b9c2cf', '#eff4fa'], 'bigwings antennae sleepy', 'A ride in fog', 'u', 'You never see it arrive. You never see it leave.'],
    ['gustgull', 'Gust Gull', 'sprint', 'bird', ['#eff4fa', '#f2c23a'], 'bigwings angry', 'A ride with wind over 30 km/h', 'c', 'Screams into the wind. Steals chips from the feed zone.'],
    ['heatlizard', 'Heatwave Lizard', 'climb', 'quad', ['#e88826', '#f2c23a'], 'spots tail quills', 'A ride over 32 °C', 'u', 'Does push-ups on hot tarmac. Mocks your sweat.'],
    ['frostbiteferret', 'Frostbite Ferret', 'diesel', 'quad', ['#d7ecfa', '#77c3ff'], 'long tail cold', 'A ride below 0 °C', 'u', 'Wears your spare gloves. Both of them.'],
    ['hailhog', 'Hailstone Hoglet', 'climb', 'quad', ['#c9d6e6', '#eff4fa'], 'roundears cold spots', 'A ride with hail', 'r', 'Bounces off your helmet. Very sorry. Does it again.'],
    ['rainbowcarp', 'Rainbow Carp', 'spin', 'fish', ['#2997fe', '#f2c23a'], 'fin stripes', 'Rain and sun on the same ride', 'r', 'Swims up the rainbow. Leaves a little puddle at the top.'],
    ['thunderyak', 'Thunderclap Yak', 'sprint', 'quad', ['#3a4152', '#f2c23a'], 'shaggy horns bolt big', 'A ride in a thunderstorm (we will not say well done)', 'e', 'Arrives with a bang. Leaves you checking your tyres.'],
    ['snowangel', 'Snow Angel', 'diesel', 'blob', ['#eff4fa', '#9fd2ff'], 'bigwings halo cold', 'A ride in the snow', 'r', 'Made of every snow angel you never made because you were riding.'],
    ['mistralmink', 'Mistral Mink', 'sprint', 'quad', ['#5b3a22', '#e8c9a0'], 'long tail streaks', 'Ride 2 hours into a headwind', 'r', 'Rides the wind like a wave. Uses you as a surfboard.'],
  ]],
  ['After dark', 'Night rides and strange hours.', [
    ['moonmoth', 'Moonlight Moth', 'spin', 'bug', ['#dcb8ff', '#fff6d6'], 'bigwings glow antennae', 'A ride that starts after 10 pm', 'c', 'Follows your rear light home.'],
    ['insomniowl', 'Insomniowl', 'spin', 'bird', ['#4a3a6b', '#f2c23a'], 'ears dizzy', 'A ride between 1 am and 4 am', 'r', 'Has not slept since the trainer came into the house.'],
    ['dawnlark', 'Dawn Lark', 'sprint', 'bird', ['#f2c23a', '#e88826'], 'talk', 'Finish a ride before 6 am', 'u', 'Sings at sunrise. Sings louder if you hit snooze.'],
    ['headlampcrab', 'Headlamp Hermit', 'climb', 'shell', ['#8a6a4a', '#fff6d6'], 'glow', 'Five rides with lights on', 'u', 'Lives in an old bike light. Charges by USB.'],
    ['nightjar', 'Nightjar Nibbler', 'diesel', 'bird', ['#3a3550', '#77c3ff'], 'sleepy', 'A ride over a full moon', 'r', 'Only ever eats the last gel. At night. In secret.'],
    ['vampirebat', 'Count Cadula', 'spin', 'bird', ['#1a1d24', '#e0383b'], 'bigwings ears angry', 'Ride on Halloween', 'e', 'Drinks only electrolytes. Hates sunrise rides.'],
    ['ghostrider2', 'Commuter Ghost', 'diesel', 'blob', ['#dfe6ee', '#9aa3b0'], 'sleepy', 'Ride to work 20 times', 'u', 'Haunts the bike lane at 7:42 every morning.'],
    ['starsnail', 'Starshell Snail', 'spin', 'shell', ['#1a1d4a', '#fff6d6'], 'stars', 'A night ride over 2 hours', 'e', 'Its shell is the sky, slightly slower.'],
  ]],
  ['Climbing', 'Up is the only direction.', [
    ['switchgoat', 'Hairpin Kid', 'climb', 'quad', ['#eae4da', '#8a7656'], 'horns beard', 'Ride a climb with 10 hairpins', 'c', 'Has never seen a straight road. Is suspicious of them.'],
    ['everestbear', 'Everesting Bear', 'climb', 'quad', ['#5b3a22', '#eff4fa'], 'roundears snowcap big', 'Climb 8,848 m in one ride', 'l', 'Went up the same hill until it was a mountain.'],
    ['gradientgnome', 'Gradient Gnome', 'climb', 'blob', ['#e0383b', '#eff4fa'], 'cap beard', 'Ride a stretch over 15 %', 'u', 'Paints the percentages on the road. Rounds them up.'],
    ['summitpuffin', 'Summit Puffin', 'climb', 'bird', ['#1a1d24', '#e88826'], 'bigbeak', 'Ride above 2,000 m', 'r', 'Sits on the summit sign. Will not move for your photo.'],
    ['kidneyslug', 'Big Ring Slug', 'climb', 'snake', ['#6b8a3a', '#c9e8a0'], 'angry', 'Climb 10 minutes under 60 rpm', 'u', 'Refuses to shift. Refuses to apologise.'],
    ['descendingdove', 'Descending Dove', 'sprint', 'bird', ['#eff4fa', '#c9d6e6'], 'dive', 'Top speed over 70 km/h', 'r', 'Peaceful on the way up. Absolutely not on the way down.'],
    ['granfondogolem', 'Gran Fondo Golem', 'climb', 'blob', ['#7d8796', '#c9b48a'], 'cobbles big', 'Ride 3,000 m of climbing in one ride', 'e', 'Built from every rock on a hilly fondo.'],
    ['crestcrest', 'False Flat Fox', 'diesel', 'quad', ['#c99a3a', '#f4f1e6'], 'ears bushy sleepy', 'Ride 20 km at 1 to 3 %', 'u', 'Looks flat. Is not flat. It knows.'],
    ['kommole', 'KOM Mole', 'climb', 'quad', ['#3a2a22', '#e0383b'], 'roundears polka', 'Beat your own best on a climb', 'u', 'Digs under the summit so you finish a bit higher.'],
    ['cablecarcat', 'Cable Car Cat', 'diesel', 'quad', ['#9aa3b0', '#e0383b'], 'ears tail hang', 'A ride up a climb with a ski lift', 'r', 'Took the lift. Says it rode. Has the photo to prove neither.'],
  ]],
  ['Fast things', 'Speed, sprints and showing off.', [
    ['jetjerboa', 'Jet Jerboa', 'sprint', 'quad', ['#c9a06b', '#77c3ff'], 'longears tail air streaks', 'Hit 1,000 W', 'u', 'Bounces off the road. Has never touched the ground twice.'],
    ['peakpowerpika', 'Peak Pika', 'sprint', 'quad', ['#e8c9a0', '#e88826'], 'roundears angry', 'A new best 5 s power', 'c', 'Tiny. Furious. Briefly the strongest thing alive.'],
    ['sonicsnail', 'Sonic Snail', 'sprint', 'shell', ['#2997fe', '#e0383b'], 'helmet streaks', 'Average over 40 km/h for 10 km', 'e', 'Slowest thing on Earth until it gets on a bike.'],
    ['tttapir', 'Time Trial Tapir', 'sprint', 'quad', ['#3a4152', '#eff4fa'], 'helmet stripe', 'Ride a 40 km time trial', 'r', 'Its nose is an aero fairing. Took the bike fit very seriously.'],
    ['drafthedgehog', 'Slipstream Hedgehog', 'diesel', 'quad', ['#6b4a32', '#77c3ff'], 'quills streaks', 'Ride in a group for an hour', 'u', 'Tucks in behind anything. Including you. Including buses.'],
    ['sprintshrimp', 'Mantis Shrimp', 'sprint', 'bug', ['#e0383b', '#37b858'], 'arms antennae', 'Win a sprint against a friend', 'r', 'Punches harder than anything its size. Mostly punches bikes.'],
    ['rocketroo', 'Rocket Roo', 'sprint', 'quad', ['#b0562c', '#f2c23a'], 'longears tail flame', 'Five sprints over 150 % in one ride', 'u', 'Takes off from a standing start. Every time.'],
    ['nitronewt', 'Nitro Newt', 'sprint', 'quad', ['#37b858', '#e88826'], 'long flame', 'A new best 1 minute power', 'u', 'Lit the fuse. Forgot to plan the bit after.'],
    ['gravelgator', 'Gravel Gator', 'climb', 'quad', ['#4f8a4a', '#c9b48a'], 'long quills dust', 'A 50 km ride on unsealed roads', 'r', 'Rolls in gravel to keep cool. Rolls in mud for fun.'],
    ['velocisloth', 'Veloci-Sloth', 'sprint', 'quad', ['#8a6a4a', '#e0383b'], 'sleepy streaks', 'A sprint at the end of a 4-hour ride', 'e', 'Slow for four hours. Fastest in the world for nine seconds.'],
  ]],
  ['Data nerds', 'For riders who look at the graphs.', [
    ['powercurvepython', 'Power Curve Python', 'diesel', 'snake', ['#2997fe', '#77c3ff'], 'grid', 'Set three new bests in one week', 'r', 'Shaped exactly like your power curve. Grows when you do.'],
    ['ftpfalcon', 'FTP Falcon', 'climb', 'bird', ['#7a5232', '#f2c23a'], 'bigwings crown', 'Pass an FTP test with a new FTP', 'u', 'Swoops down the moment your number goes up.'],
    ['ctlcrocodile', 'Fitness Crocodile', 'diesel', 'quad', ['#4f8a4a', '#2997fe'], 'long quills', 'Reach your highest fitness yet', 'r', 'Slow, patient, always climbing. Like the line on the chart.'],
    ['tsstoad', 'Stress Toad', 'climb', 'blob', ['#6b8a3a', '#e0383b'], 'angry', 'A ride over 300 TSS', 'e', 'Puffs up with every point of training stress.'],
    ['zone2zebra', 'Zone 2 Zebra', 'diesel', 'quad', ['#eff4fa', '#1a1d24'], 'stripes mane sleepy', 'Ride 2 hours all in Zone 2', 'u', 'Will not go faster. Cannot be made to go faster. Is fine.'],
    ['cadencecuckoo', 'Cadence Cuckoo', 'spin', 'bird', ['#8a6a4a', '#f2c23a'], 'talk', 'Average 95 rpm for a whole ride', 'c', 'Pops out every 60 pedal strokes to check on you.'],
    ['npnarwhal', 'Normalized Narwhal', 'diesel', 'fish', ['#c9d6e6', '#2997fe'], 'horn', 'Normalized power within 2 % of average for an hour', 'r', 'Perfectly smooth. Suspiciously smooth.'],
    ['hrvhamster', 'HRV Hamster', 'diesel', 'quad', ['#e8c9a0', '#6add88'], 'roundears', 'Seven nights of good sleep in a row', 'u', 'Runs its wheel exactly as hard as your body allows.'],
    ['spreadsheetspider', 'Spreadsheet Spider', 'spin', 'bug', ['#1a1d24', '#37b858'], 'grid antennae', 'Export 10 rides', 'u', 'Has a tab for everything. Colour-coded.'],
    ['wkgweevil', 'W/kg Weevil', 'climb', 'bug', ['#5b3a22', '#f2c23a'], 'antennae shine', 'A new best 20-minute W/kg', 'r', 'Weighs nothing. Lifts everything. Very smug.'],
  ]],
  ['Crew and friends', 'Better together, mostly.', [
    ['highfivehyena', 'High Five Hyena', 'sprint', 'quad', ['#c9a06b', '#5b3a22'], 'ears spots talk', 'Get waved at by 10 watchers', 'u', 'Laughs at every joke. High-fives the crowd.'],
    ['kudoskangaroo', 'Kudos Kangaroo', 'diesel', 'quad', ['#b0562c', '#f4f1e6'], 'longears tail thumbs', 'Give 100 kudos', 'c', 'Its pouch is full of thumbs up.'],
    ['groupridegnu', 'Group Ride Gnu', 'diesel', 'quad', ['#6b5a4a', '#c9b48a'], 'horns trio', 'Ride with 3 friends at once', 'u', 'Travels in herds. Argues about the route.'],
    ['crewcrow', 'Crew Crow', 'spin', 'bird', ['#1a1d24', '#77c3ff'], 'talk', 'Post 50 times on the smack board', 'u', 'Caws at your crew-mates. Remembers every grudge.'],
    ['bettingbeaver', 'Bookie Beaver', 'sprint', 'quad', ['#7a5232', '#f2c23a'], 'roundears tusks', 'Run the crew book for a race', 'r', 'Chews through the odds. Builds a dam of IOUs.'],
    ['duelduck', 'Duelling Duck', 'sprint', 'bird', ['#eff4fa', '#e0383b'], 'cap angry', 'Win 5 duels', 'u', 'Slaps you with a glove. Then challenges you.'],
    ['ghostpacer', 'Ghost Pacer', 'diesel', 'blob', ['#b9c2cf', '#77c3ff'], 'helmet', 'Race a friend\'s ghost and win', 'r', 'Made of a friend\'s old ride. Still faster on Tuesdays.'],
    ['wingmanwombat', 'Wingman Wombat', 'diesel', 'quad', ['#6b5a4a', '#c9d6e6'], 'roundears towel', 'Ride with the same friend 10 times', 'u', 'Always on your left. Always has a spare tube.'],
    ['cheerchinchilla', 'Cheer Chinchilla', 'spin', 'quad', ['#b9c2cf', '#f2c23a'], 'roundears fluff flag', 'Watch 10 friends ride live', 'c', 'Shouts "allez" at everything. Even at the kettle.'],
    ['podiumpeacock', 'Podium Peacock', 'sprint', 'bird', ['#2997fe', '#37b858'], 'bigwings crown', 'Win a crew race', 'e', 'Shows off its feathers on the podium. And at the café.'],
  ]],
  ['Kit and gear', 'Born from the stuff in your garage.', [
    ['chainlube', 'Chain Lube Leech', 'spin', 'snake', ['#1a1d24', '#c9b47a'], 'shine', 'Ride 1,000 km on one bike', 'c', 'Wet lube. Dry lube. Mostly it is just lube.'],
    ['spareboxbat', 'Spare Parts Bat', 'spin', 'bird', ['#4b3a6b', '#c9d6e6'], 'bigwings ears', 'Fix a flat mid-ride (pause over 5 minutes with no power)', 'u', 'Sleeps in your saddle bag. Bites when you reach for the tube.'],
    ['tyrelevertick', 'Tyre Lever Tick', 'climb', 'bug', ['#2997fe', '#eff4fa'], 'antennae', 'Ride on three different bikes', 'u', 'Clings to rims. Pops off at the worst moment.'],
    ['powermeterpanda', 'Power Meter Panda', 'diesel', 'quad', ['#eff4fa', '#1a1d24'], 'roundears mask', 'Pair a new power meter', 'c', 'Calibrates itself by sitting down. Very accurate. Very sleepy.'],
    ['smarttrainersquid', 'Smart Trainer Squid', 'spin', 'blob', ['#5d6a86', '#77c3ff'], 'tentacles grid', '100 rides in ERG', 'r', 'Holds your watts steady with eight arms.'],
    ['cleatcockroach', 'Lost Cleat Bolt', 'climb', 'bug', ['#9aa3b0', '#3a4152'], 'shine', 'Ride 500 times', 'e', 'The cleat bolt you dropped in 2019. Survived everything.'],
    ['fanfrog', 'Fan Frog', 'diesel', 'blob', ['#37b858', '#eff4fa'], 'puddle', 'Ride indoors 30 times', 'c', 'Sits in front of the fan. Croaks on high.'],
    ['nbp1', 'N+1 Narwhal', 'diesel', 'fish', ['#77c3ff', '#f2c23a'], 'horn fin', 'Add a fifth bike in the Locker', 'r', 'Always wants one more. Has a spreadsheet of reasons.'],
    ['aerohelmetibis', 'Teardrop Ibis', 'sprint', 'bird', ['#eff4fa', '#1e59cd'], 'tall helmet', 'Wear an aero helmet in the Locker for 20 rides', 'u', 'Its head is a wind tunnel result.'],
    ['sockheightheron', 'Sock Height Heron', 'spin', 'bird', ['#eff4fa', '#e0383b'], 'tall stripes', 'Change your socks in the Locker 10 times', 'c', 'Knows the correct sock height. Will tell you.'],
  ]],
  ['Food', 'Fuel, cake and coffee stops.', [
    ['espressoeel', 'Espresso Eel', 'sprint', 'snake', ['#5b3a22', '#e8c9a0'], 'dizzy', 'A ride that stops at a café', 'c', 'One shot and it is gone. Comes back for another.'],
    ['croissantcrab', 'Croissant Crab', 'climb', 'shell', ['#e8b35a', '#c9861e'], 'cobbles', 'A Sunday ride over 80 km', 'u', 'Flaky outside. Hard shell. Very French.'],
    ['gelgoblin', 'Gel Goblin', 'diesel', 'blob', ['#6add88', '#f2c23a'], 'drip angry', 'Log 100 gels', 'u', 'Sticky. Everywhere. Never finishes a pack.'],
    ['bananabat', 'Banana Split Bat', 'spin', 'bird', ['#f2c23a', '#7a5232'], 'bigwings', 'Eat a banana mid-ride (say so in your notes)', 'c', 'Folds itself into a peel when it sleeps.'],
    ['ricecakeroo', 'Rice Cake Roo', 'diesel', 'quad', ['#eff4fa', '#c9b47a'], 'longears tail', 'Ride 5 hours', 'r', 'Wrapped in foil. Fits in your back pocket. Mostly.'],
    ['cakestopcat', 'Cake Stop Cat', 'diesel', 'quad', ['#e8c9a0', '#e0383b'], 'ears tail crown', 'Ride 100 km and stop for cake', 'u', 'Sits on the counter. Points at the biggest slice.'],
    ['pickleturtle', 'Pickle Juice Turtle', 'climb', 'shell', ['#6b8a3a', '#c9e8a0'], 'drip', 'A cramp and you rode on (a stop over 1 min in the last hour of a 4-hour ride)', 'r', 'Sour. Salty. Saves you on hot days.'],
    ['porridgepug', 'Porridge Pug', 'diesel', 'quad', ['#c9b47a', '#5b3a22'], 'roundears sleepy', 'Ride before breakfast 10 times', 'u', 'Warm. Lumpy. Fuels you to the first hill.'],
    ['mochimole', 'Mochi Mole', 'spin', 'blob', ['#eff4fa', '#37b858'], 'roundears', 'Ride in 3 countries', 'e', 'Soft, round, and a long way from home.'],
    ['bonkbagel', 'Bonk Bagel', 'diesel', 'blob', ['#c9861e', '#eff4fa'], 'ring dizzy', 'Bonk and finish anyway (heart rate drop with power under 50 % for 10 min)', 'r', 'Has a hole in the middle, like your legs at 150 km.'],
  ]],
  ['Seasons and days', 'The calendar has pets in it.', [
    ['newyearnewt', 'Resolution Newt', 'diesel', 'quad', ['#f2c23a', '#eff4fa'], 'long stars', 'Ride on 1 January', 'u', 'Very motivated. For about a fortnight.'],
    ['valentinevulture', 'Lovebird Tandem', 'spin', 'bird', ['#e0383b', '#eff4fa'], 'trio', 'Ride with a friend on 14 February', 'r', 'Two birds, one bike, one argument about the route.'],
    ['springlamb', 'Spring Classic Lamb', 'climb', 'quad', ['#eae4da', '#37b858'], 'fluff cobbles', 'Ride 10 times in April', 'u', 'Born on the cobbles. Fluffier than it is fast.'],
    ['solsticesun', 'Solstice Sunbug', 'sprint', 'bug', ['#f2c23a', '#e88826'], 'bigwings glow', 'Ride the longest day of the year', 'e', 'Stays out from sunrise to sunset. Only once a year.'],
    ['tourtoad', 'Tour Couch Toad', 'diesel', 'blob', ['#f2c23a', '#1a1d24'], 'sleepy', 'Ride every day of a July grand tour week', 'r', 'Watches every stage. Rides every stage. Same sofa.'],
    ['leafpeeper', 'Leaf Peeper', 'spin', 'bird', ['#e88826', '#b0562c'], 'bigwings', 'Ride 10 times in October', 'u', 'Made of autumn leaves. Crunches when it lands.'],
    ['pumpkinpig', 'Pumpkin Piglet', 'climb', 'quad', ['#e88826', '#37b858'], 'roundears angry', 'Ride on 31 October', 'r', 'Carved itself. Proud of the result.'],
    ['turkeytrot', 'Turkey Trotter', 'diesel', 'bird', ['#8a6a4a', '#e0383b'], 'bigwings', 'Ride on a holiday morning', 'u', 'Rides early so it can eat later. Eats later.'],
    ['festivefir', 'Festive Fir', 'diesel', 'blob', ['#37b858', '#f2c23a'], 'stars snowcap', 'Ride on 25 December', 'e', 'A tree that went for a spin. Still has the lights on.'],
    ['rudolf', 'Red Light Reindeer', 'spin', 'quad', ['#7a5232', '#e0383b'], 'bighorns glow', 'Ride 7 nights in December', 'r', 'Its nose is a rear light. On flashing.'],
  ]],
  ['Completely random', 'No reason. Just vibes.', [
    ['toastertoucan', 'Toaster Toucan', 'sprint', 'bird', ['#9aa3b0', '#e88826'], 'bigbeak', 'Ride exactly 42 km', 'r', 'Pops up at the worst time. Smells of toast.'],
    ['palindromepig', 'Palindrome Pig', 'spin', 'quad', ['#f2c23a', '#e88826'], 'roundears', 'Ride a palindrome distance (e.g. 12.21 km)', 'r', 'Gip emordnilap. Golden, so not Sir Loin.'],
    ['mondaymole', 'Monday Mole', 'diesel', 'quad', ['#3a2a22', '#77c3ff'], 'roundears sleepy goggles', 'Ride every Monday for a month', 'u', 'Does not want to be here. Shows up anyway.'],
    ['oddsock', 'Odd Sock Octopus', 'spin', 'blob', ['#a26ad5', '#f2c23a'], 'tentacles stripes', 'Wear two different socks in the Locker', 'c', 'Eight arms, eight different socks. Proud of it.'],
    ['traffictortoise', 'Traffic Light Tortoise', 'diesel', 'shell', ['#37b858', '#e0383b'], 'glow', 'Pause 20 times in one ride', 'u', 'Stops at every light. Including green ones.'],
    ['seagullofdoom', 'Seagull of Doom', 'sprint', 'bird', ['#eff4fa', '#f2c23a'], 'angry bigwings', 'A ride by the sea', 'u', 'It wants your chips. It will get your chips.'],
    ['pothaha', 'Pothole Hippo', 'climb', 'quad', ['#8e98a6', '#c9d6e6'], 'roundears big puddle', 'Ride over 100 km in one week, every week for a month', 'e', 'Sits in the road for a week at a time. The council has been told.'],
    ['catchwords', 'Captain Obvious', 'spin', 'blob', ['#1e59cd', '#eff4fa'], 'cap talk', 'Read 100 coach lines', 'c', 'Says the gradient is steep. On the steep bit.'],
    ['spaghettisnake', 'Spaghetti Junction', 'spin', 'snake', ['#f2c23a', '#e0383b'], 'zigzag', 'A ride that crosses itself 10 times', 'r', 'Got lost on purpose. Found itself, eventually.'],
    ['meteorite', 'Meteor Hamster', 'sprint', 'quad', ['#e88826', '#f2c23a'], 'roundears flame streaks', 'A ride during a meteor shower', 'l', 'Fell from the sky into a hamster wheel. Has not stopped.'],
    ['bigfootcleat', 'Bigfoot', 'climb', 'quad', ['#6b4a32', '#a8774a'], 'shaggy big', 'Ride 50 km off-road at night', 'l', 'Blurry in every photo. Always in your rear camera.'],
    ['mimicbottle', 'Bottle Mimic', 'climb', 'blob', ['#77c3ff', '#e0383b'], 'tusks angry bottle', 'Leave a bottle cage empty for 10 rides (say so in notes)', 'r', 'Looks like a bottle. Is not a bottle. Do not drink.'],
    ['cosmiccyclops', 'Cyclops of Cadence', 'spin', 'blob', ['#a26ad5', '#f2c23a'], 'horn big', 'Ride at exactly 100 rpm for 10 minutes', 'e', 'One eye, one rhythm, one hundred.'],
    ['ducklingdrafter', 'Duckling Train', 'diesel', 'bird', ['#f2c23a', '#e88826'], 'trio', 'Lead a group ride for an hour', 'u', 'Follows whoever goes first. Today, that is you.'],
    ['legendaryhog', 'The Golden Trotter', 'climb', 'quad', ['#f2c23a', '#fff6d6'], 'roundears crown glow big', 'Escape the Hogfather three times', 'l', 'A boar of pure gold. Sir Loin will not talk about it.'],
    ['beardedvulture', 'Broom Wagon Vulture', 'diesel', 'bird', ['#3a2a22', '#e8c9a0'], 'ruff bigwings sleepy', 'Finish last in a crew race', 'r', 'Circles the back of the race. Kind, in its own way.'],
    ['tinytiger', 'Tiny Tiger', 'sprint', 'quad', ['#e88826', '#1a1d24'], 'ears stripes tail', 'A ride under 5 minutes', 'c', 'Very fierce. Very small. Very short rides.'],
    ['quantumquokka', 'Quantum Quokka', 'spin', 'quad', ['#c9a06b', '#a26ad5'], 'roundears stars', 'Ride on two devices at once', 'l', 'Is riding and not riding until you open the app.'],
    ['lostcomet', 'Lost Wheel Comet', 'sprint', 'blob', ['#77c3ff', '#eff4fa'], 'ring stars streaks', 'A ride over 300 km', 'l', 'A wheel that came off in 1903 and is still rolling.'],
    ['crankcroc', 'Crank Croc', 'climb', 'quad', ['#4f8a4a', '#9aa3b0'], 'long cog angry', 'Ride 1,000 times', 'l', 'Has crank arms for jaws. Turns everything it bites.'],
  ]],
]
const FEATS = FEAT_THEMES.flatMap(([theme, , list]) => list.map(([id, n, t, body, col, f, unlock, rar, blurb], k) => ({ id, n, t, body, col, f: f.split(' '), unlock, rar, blurb, theme, i: { c: 20, u: 45, r: 70, e: 95, l: 112 }[rar] + (k % 3), feat: true })))

function featView() {
  const el = document.getElementById('featlist'); if (!el) return
  const counts = Object.fromEntries(Object.keys(RARITY).map((r) => [r, FEATS.filter((p) => p.rar === r).length]))
  document.getElementById('featrar').innerHTML = Object.entries(RARITY).map(([r, [n, m]]) => `<div class="rcard"><div class="rtop"><b>${n}</b><span class="rar r-${r}">${counts[r]} pets</span></div><div class="rmeta">About once every ${m < 120 ? m + ' minutes' : Math.round(m / 60) + ' hours'} ridden</div></div>`).join('')
  el.innerHTML = FEAT_THEMES.map(([theme, sub]) => { const pets = FEATS.filter((p) => p.theme === theme)
    return `<h3 style="margin:28px 0 2px">${theme} <span class="faint" style="font-size:15px;font-weight:400">· ${sub}</span></h3><div class="rgrid">${pets.map((p) => `<div class="rcard"><div class="rart"><canvas data-npet="${p.id}" data-z="3"></canvas></div>
      <div class="rtop"><b>${p.n}</b>${chip(p.t)}</div><div class="unl"><span class="faint">Unlock:</span> ${p.unlock}</div><div class="rmeta"><span class="rar r-${p.rar}">${RARITY[p.rar][0]}</span> about once every ${RARITY[p.rar][1] < 120 ? RARITY[p.rar][1] + ' min' : Math.round(RARITY[p.rar][1] / 60) + ' h'}</div>${earnTag(FEAT_EARN[p.id])}<p>${p.blurb}</p></div>`).join('')}</div>` }).join('')
  PETART.paint(el)
}

function earnTag(e) { if (!e) return ''; const [n, why] = EARN[e[0]]; return `<div class="earnrow"><span class="earn e-${e[0]}" title="${why}">${n}</span>${e[1] ? ` <span class="faint" style="font-size:12px">${e[1]}</span>` : ''}</div>` }
