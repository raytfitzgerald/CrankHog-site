// Spin moves, written by hand. name|kind|power|ask|does
MOVEPACKS.push(['spin', `
Twirl|S|35|20 s at 110 rpm|Light hit, with a little curtsy.
Pirouette|S|50|30 s at 115 rpm, 80 %|Hit that turns to face whoever goes first.
Vortex|S|75|60 s at 115 rpm, 85 %|Hit that pulls the foe's Grit down by 1.
Tornado|S|95|90 s at 115 rpm, 88 %|Huge hit that blows away every weather.
Typhoon|S|110|2:00 at 110 rpm, 90 %|Huge hit, soaking.
Dust devil|S|45|30 s at 120 rpm|Hit. Leaves a little cloud.
Waterspout|S|65|60 s at 115 rpm in the rain|Hit. Double in the rain.
Whirlpool|S|60|45 s at 115 rpm, 85 %|Hit that drags the foe's next move to last.
Maelstrom|S|100|3 × 45 s at 120 rpm, 30 s easy between|Huge hit. The arena floor turns.
Spinning top|S|40|30 s at 125 rpm, steady|Hit. Keeps going until it falls over next round for 10 more.
Gyroscope|G|0|2:00 at 100 rpm, power within 3 %|Your pet can't be knocked over. Blocks a quarter.
Propeller|S|55|45 s at 120 rpm|Hit that lifts your pet off the floor for a round.
Rotor wash|T|0|60 s at 110 rpm|Blows the foe's Guard away.
Ceiling fan|G|0|5:00 at 95 rpm|Cools your team. Blocks a quarter for 2 rounds.
Desk fan|T|0|2:00 at 100 rpm|1 Grit back. Hair blows about.
Wind turbine|S|70|5:00 at 100 rpm, 80 %|Hit, bigger when it's windy.
Windmill|S|50|2:00 at 95 rpm|Hit. Four sails, four little hits.
Pinwheel|S|30|20 s at 120 rpm|Tiny hit. Colourful.
Catherine wheel|S|65|30 s at 130 rpm|Hit, sparks flying everywhere.
Firework spin|S|80|3 × 15 s at 130 rpm, 15 s easy between|Big hit, oohs and aahs.
Carousel|S|45|3:00 at 100 rpm|Hit that comes back round for 15 next round.
Merry-go-round|T|0|2:00 at 105 rpm|Rotates your team. Each pet swaps a move with the next.
Teacups|T|0|60 s at 115 rpm|Both pets are dizzy. Their next moves score lower.
Waltzer|T|0|90 s at 110 rpm|The foe spins out. Skips a round.
Roundabout ride|T|0|60 s at 120 rpm|Your next three moves come in a random order.
Hamster wheel|S|40|5:00 at 105 rpm|Light hit, but it never stops.
Treadmill|S|35|10:00 at 100 rpm indoors|Light hit that repeats every round for 3 rounds.
Washing machine spin|T|0|60 s at 130 rpm|Shuffles the foe's moves.
Tumble dryer|T|0|3:00 at 110 rpm|The foe's next move is fluffy. Half damage.
Salad spinner|T|0|30 s at 130 rpm|Shakes the weather off your pet.
Whisk|S|35|20 s at 125 rpm|Light hit that softens the foe's Guard.
Egg whisk|S|45|30 s at 130 rpm|Hit. Peaks form.
Food processor|S|70|45 s at 130 rpm, 85 %|Hit that chops the foe's next move into small pieces.
Smoothie|T|0|60 s at 120 rpm|2 Grit back. Banana and berry.
Milkshake|T|0|90 s at 115 rpm|Your team gets 1 Grit each. Thick.
Candy floss|G|0|60 s at 120 rpm|Blocks a third. Sticky.
Pottery wheel|G|0|3:00 at 95 rpm, power within 3 %|Your pet makes a pot. Blocks a quarter for 3 rounds.
Lathe|S|55|2:00 at 105 rpm, steady|Hit that shapes the foe's Guard down.
Drill bit|S|60|45 s at 125 rpm, 85 %|Hit that bores through a Guard.
Power drill|S|80|60 s at 125 rpm, 90 %|Big hit that ignores Guard.
Screwdriver|S|40|30 s at 115 rpm|Hit that loosens the foe's next Guard.
Spanner|T|0|60 s at 110 rpm|Tightens your pet's Guard. Next block is a quarter bigger.
Torque setting|T|0|2:00 at 100 rpm, power within 3 %|Your next move scores exactly Perfect if the ask is met.
Ball bearing|G|0|60 s at 110 rpm, smooth|The foe's next hit rolls off. Blocks a third.
Freehub buzz|T|0|Coast for 20 s|Your pet buzzes. The foe is annoyed. Its next move costs 1 more.
Hub whine|T|0|Coast for 30 s|An expensive hub noise. The foe is jealous. It scores lower.
Chain whip|S|50|30 s at 120 rpm|Hit that swaps the foe's next move.
Derailleur shuffle|T|0|60 s, changing gear every 5 s|Your next move counts as any type you like.
Cassette shift|T|0|90 s, cadence held at 100 rpm while power changes|Your next move changes type to beat the foe.
Indexing|T|0|60 s at 95 rpm, power within 2 %|Your next three moves all score one step higher.
Gear inches|T|0|3:00 at 90–100 rpm|Your pet does the maths. Next move costs 1 less.
Single speed|S|55|5:00 at one gear|Hit. No changing your mind.
Fixed gear|S|65|10:00 without coasting|Hit that can't be stopped once it starts.
Track pursuit|S|90|4:00 at 105 rpm, 100 %|Huge hit. Starts on the other side of the arena.
Team pursuit|S|100|4:00 at 105 rpm with friends out|Huge hit, four pets in a line.
Madison|S|70|10 × 30 s at 120 rpm, sling between|Hit, and swap pets with a hand sling.
Points race|S|60|10 × 20 s at 120 rpm, 40 s easy between|Hit, plus 5 for every lap scored.
Scratch race|S|55|10:00 at 100 rpm, ending in 20 s at 130 rpm|Hit that lands last but hardest.
Keirin|S|75|3:00 behind a pacer, then 20 s at 130 rpm|Big hit after the motorbike leaves.
Flying lap|S|60|30 s at 130 rpm, flying start|Hit. Timed to the thousandth.
Standing start|S|65|Stop, then 20 s up to 130 rpm|Hit from nothing.
Banking|G|0|60 s at 110 rpm|Your pet rides high on the banking. Dodges half the next hit.
Blue line|G|0|5:00 at 100 rpm, power within 3 %|Your pet stays on the line. Can't be moved.
Sprinter's lane|S|50|20 s at 125 rpm|Hit that goes along the inside.
Derny|T|0|5:00 at 100 rpm|Your next pet in comes in at speed. Goes first.
Velodrome roof|M|0|10:00 indoors|Something falls from the roof. Lands on a random pet.
Cadence lock|G|0|3:00 at exactly 90 rpm|Your pet's next move can't be changed by a Trick.
Leg blender|S|85|60 s at 135 rpm|Big hit. Your knees are fine. Probably.
Hummingbird hover|G|0|60 s at 125 rpm, 60 %|Your pet hovers. The next Climb move misses it.
Butterfly|G|0|90 s at 100 rpm, light|Floats. Blocks a quarter, stings a little.
Dragonfly|S|50|30 s at 125 rpm|Hit that changes direction mid-air.
Bee sting|S|40|15 s at 130 rpm|Light hit that stings 5 more next round.
Bumblebee|S|45|60 s at 110 rpm, wobbling|Hit. Shouldn't be able to fly.
Wasp spin|S|55|30 s at 125 rpm|Hit, then again for 10.
Moth to a flame|T|0|60 s at 110 rpm in the dark|The foe is drawn in. It goes first and gets hit first.
Firefly|T|0|60 s at 110 rpm after dark|Lights up your team. Everyone's next move scores higher.
Glow worm|G|0|3:00 at 95 rpm after dark|Blocks a quarter, glowing.
Twinkle toes|S|35|20 s at 130 rpm|Light hit, very light on its feet.
Tap dance|S|45|8 × 5 s at 130 rpm|Hit in eight little taps.
Ballet|G|0|2:00 at 100 rpm, power within 3 %|Your pet dodges gracefully. Blocks a third.
Breakdance|S|60|30 s at 130 rpm, standing|Hit that spins on its head.
Moonwalk|T|0|60 s at 90 rpm, very light|Your pet goes backwards. The foe's next move misses.
Disco|T|0|3:00 at 110 rpm|The arena turns into a disco. Spin moves do 10 more for 2 rounds.
Dance floor|G|0|2:00 at 105 rpm|Everyone dances. Nobody gets hit this round. Mostly.
Conga line|T|0|3:00 at 100 rpm with friends out|Your team lines up. Every pet does 5 more.
Rave|S|70|5:00 at 110 rpm, 85 %|Hit with lasers.
Glow stick|T|0|60 s at 115 rpm after dark|1 Grit back. Green.
DJ scratch|T|0|60 s, cadence going up and down|The foe's next move skips.
Turntable|T|0|90 s at 100 rpm|Reverses the order of the next round.
Vinyl|G|0|3:00 at 95 rpm|Your pet plays a record. Blocks a quarter. Warm sound.
Mixtape|M|0|5:00 at 100 rpm|Plays a random track. The track picks the effect.
Jukebox|M|0|2:00 at 105 rpm|Your pet picks a song. It's a random move.
Hula hoop|G|0|60 s at 110 rpm|Your pet spins a hoop. Blocks the next Sprint move.
Yo-yo|S|40|4 × 15 s at 125 rpm, 15 s easy between|Hit that comes back next round.
Boomerang|S|50|60 s at 110 rpm|Hit that comes back next round for half. Catch it.
Frisbee|S|35|20 s at 115 rpm|Light hit that curves.
Spinning plates|T|0|3:00 at 100 rpm, power within 5 %|Keeps your Guard, Trick and weather all going for one more round.
Juggling|T|0|2:00 at 105 rpm|Your pet keeps three moves in the air. Picks one next round.
Plate spinner|T|0|5:00 at 95 rpm|Every effect on your team lasts one round longer.
Roulette wheel|M|0|60 s at 115 rpm|Spins. Red or black. Something happens.
Wheel of fortune|M|0|90 s at 110 rpm|Lands on one of eight effects. One of them is bankrupt.
Slot machine|M|0|30 s at 125 rpm|Three in a row wins a 150 hit. Otherwise a little something.
Fidget spinner|D|0|60 s at 120 rpm|Your pet spins a fidget spinner. Calming.
Spin the globe|M|0|2:00 at 105 rpm|Wherever its finger lands, the arena's weather goes there.
Planet spin|S|90|10:00 at 100 rpm|Huge hit. Took a day.
Orbit|S|60|5:00 at 100 rpm|Hit that comes back round next round.
Satellite|T|0|10:00 at 95 rpm|Your pet sees the whole arena. Next move scores higher.
Space station|G|0|20:00 at 95 rpm|Your pet floats above it all. Blocks a third for 3 rounds.
Galaxy|S|120|30:00 at 100 rpm|Massive hit, very far away.
Spiral arm|S|55|3:00 at 105 rpm|Hit that swings in from the side.
Black hole|T|0|60 s at 125 rpm|Pulls the foe's Guard into nothing.
Event horizon|G|0|3:00 at 110 rpm|Nothing gets past your pet this round.
Comet tail|S|50|60 s at 115 rpm|Hit that leaves a tail for 5 more.
Meteor shower|S|75|5 × 15 s at 125 rpm|Hit, five little rocks.
Shooting star|M|0|20 s at 130 rpm after dark|Make a wish. Sometimes it's granted.
Northern lights|T|0|3:00 at 100 rpm after dark in winter|The arena glows green. Your team's next moves score higher.
Aurora|G|0|5:00 at 100 rpm, after dark|Blocks a third, beautiful.
Silk thread|S|35|60 s at 100 rpm, power within 3 %|Light hit that can't be blocked.
Silk road|S|65|10:00 at 95 rpm|Hit, very smooth.
Velvet glove|G|0|2:00 at 100 rpm, power within 3 %|Blocks a third and the foe doesn't notice.
Satin|T|0|90 s at 100 rpm, smooth|The foe slides. Its next move goes last.
Feather|G|0|60 s at 110 rpm, 55 %|Blocks the next hit under 40.
Featherweight|S|40|30 s at 125 rpm, light|Hit, lighter than air.
Dandelion clock|M|0|60 s at 110 rpm|Blows away. Where the seeds land, something grows.
Thistledown|G|0|90 s at 105 rpm|Floats over the next Strike. Dodges half.
Soap bubble|G|0|60 s at 115 rpm|Your pet floats in a bubble. Blocks the next hit, then pops.
Bubble wrap|G|0|90 s at 110 rpm|Blocks a third. Pop pop pop.
Lava lamp|T|0|5:00 at 95 rpm|The foe is mesmerised. Skips a round.
Kaleidoscope|T|0|2:00 at 105 rpm|The foe sees eight pets. Its next move hits the wrong one.
Hypnotise|T|0|3:00 at 100 rpm|The foe uses its weakest move next.
Mesmerise|T|0|2:00 at 110 rpm, steady|The foe copies your next move.
Dizzy spell|T|0|60 s at 130 rpm|Both pets are dizzy. Their next moves go in a random order.
Vertigo|T|0|90 s at 120 rpm|The foe's next Climb move fails.
Spin doctor|T|0|2:00 at 100 rpm|Turns the foe's last hit into good news. You get 2 Grit.
Spin the story|T|0|3:00 at 100 rpm|The crowd thinks you're winning. Your team scores one step higher.
Head spin|T|0|60 s at 125 rpm|The foe can't tell which pet is which.
Spinning class|S|60|45:00 at 90–100 rpm indoors|Hit. The instructor shouts.
Instructor's shout|T|0|30 s at 125 rpm|Your team does 5 more next round.
Crank arm|S|45|60 s at 100 rpm, 90 %|Hit with a crank.
Pedal flick|S|30|15 s at 130 rpm|Tiny hit, fast.
Toe clip|G|0|60 s at 100 rpm|Your pet is locked in. Can't be knocked off by a Trick.
Clipless|G|0|2:00 at 95 rpm, smooth|Blocks a quarter, clicks in.
Pedal stroke perfect|S|65|3:00 at 95 rpm, power within 2 %|Hit that always scores Perfect.
Round circles|S|50|5:00 at 90 rpm, smooth|Hit. No dead spots.
Squares|D|0|2:00 at 60 rpm|Your pet pedals in squares. It works, just about.
Pedal backwards|D|0|10 s backwards|Your pet pedals backwards. The chain falls off. Back on.
Spin to win|S|80|60 s at 130 rpm, 85 %|Big hit, and the crowd chants.
Spin to lose|D|0|60 s at 130 rpm, 40 %|Your pet spins very fast and goes nowhere.
Hamster sprint|S|50|30 s at 130 rpm|Hit. Cheeks full.
Run on the spot|D|0|60 s at 120 rpm, 40 %|Your pet runs on the spot. Feels good.
Tick tock|S|40|60 s at 120 rpm, steady|Hit that lands on the tick.
Cuckoo clock|S|35|Every 60 s for 5 min, 5 s at 130 rpm|Light hit that pops out at random.
Sand timer|T|0|3:00 at 95 rpm|The foe has one round to act. Then its move is gone.
Clock hands|T|0|12:00 at 95 rpm|Turns the round back. Undo the last hit.
Time loop|M|0|10:00 at 100 rpm|The last round happens again. It might go differently.
Rewind|M|0|60 s at 115 rpm|Takes back one random thing from the bout.
Fast forward|T|0|60 s at 130 rpm|Skips to the next round. The foe's slow moves don't land.
Slow motion|G|0|3:00 at 70 rpm, 70 %|Everything slows. Your pet dodges half the next hit.
Freeze frame|G|0|30 s at 120 rpm, then stop for 10 s|Your pet freezes. Can't be hit this round. Can't hit either.
Pause button|D|0|Stop for 30 s|Nothing happens. On purpose.
Loading spinner|D|0|60 s at 110 rpm|Your pet spins. Still loading. Still loading.
Buffering|D|0|90 s at 100 rpm|Your pet buffers. The crowd waits.
Spinning beachball|D|0|60 s at 115 rpm|Your pet becomes a beachball. Nobody can do anything for a moment. Including you.
Try turning it off and on|M|0|Stop, then 30 s at 120 rpm|Your pet restarts. Comes back as itself, or not.
Blue screen|M|0|60 s at 110 rpm|Everything stops. When it starts again, something has changed.
`])
