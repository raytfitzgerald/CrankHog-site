// Diesel moves, written by hand. name|kind|power|ask|does
MOVEPACKS.push(['diesel', `
Cruise control|S|50|5:00 at 85–90 %, power within 5 %|Hit that can't miss.
Freight|S|80|10:00 at 90 %|Big hit, delivered next round.
Steam engine|S|70|8:00 at 88 %|Hit that keeps going for 5 more next round.
Locomotive|S|95|15:00 at 90 %|Huge hit. Toot toot.
Overnight sleeper|S|60|20:00 at 75 %|Hit that lands while the foe sleeps.
Grind the miles|S|55|30:00 at 70 %|Hit, and 1 Grit back.
Flywheel|S|65|6:00 at 92 %, power within 3 %|Hit. Gets stronger the longer it spins.
Piston|S|50|10 × 30 s at 95 %, 15 s at 80 %|Hit in rhythm.
Turbine|S|75|10:00 at 90 %, smooth|Hit, and the arena hums.
Coal shovel|S|45|5:00 at 88 %|Hit. Keeps the fire going.
Furnace|S|85|12:00 at 92 %|Big hit, and the arena gets warmer.
Boiler room|S|70|8:00 at 92 % indoors|Hit. Very sweaty.
Barge|S|60|30:00 at 72 %|Hit that pushes through a Guard slowly.
Tanker|S|90|20:00 at 85 %|Huge hit. Takes three rounds to stop.
Supertanker|S|130|60:00 at 80 %|Massive hit. Can't change direction.
Juggernaut|S|110|20:00 at 90 %|Huge hit that can't be blocked.
Convoy|S|65|15:00 at 85 % with a friend riding|Hit, plus 10 for each friend riding now.
Road train|S|80|30:00 at 80 %|Big hit, three trailers long.
Haulage|S|55|10:00 at 85 %|Hit, and your next pet in carries 1 Grit more.
Long haul|S|90|90:00 at 70 %|Huge hit, lands next round.
Diesel engine|S|60|6:00 at 90 %, slow start|Hit. Takes a round to warm up.
Tractor beam|S|50|10:00 at 85 %|Hit that drags the foe to go last.
Tractor pull|S|70|8:00 at 92 %, under 80 rpm|Hit. Very loud.
Combine harvester|S|75|20:00 at 80 %|Hit that cuts down the foe's Guard.
Ploughshare|S|55|10:00 at 85 %|Hit that turns over the foe's weather.
Bulk carrier|S|85|40:00 at 75 %|Big hit, full of grain.
Steady state|S|45|20:00 at 75–80 %|Hit. Nothing exciting. Exactly as planned.
Metronome|S|40|10:00 at 88 %, power within 3 %|Hit that always scores Clean.
Clockwork|S|55|12:00 at 90 %, power within 3 %|Hit that goes at the same moment every round.
Grandfather clock|S|65|30:00 at 78 %, power within 5 %|Hit on the hour. Bong.
Pendulum|S|45|10 × 60 s alternating 90 % and 80 %|Hit that swings back next round for half.
Mile eater|S|70|60:00 at 72 %|Hit. Ate the miles. Wants more.
Odometer|S|60|100 km in one ride|Hit, plus 5 for every 10 km over 100.
Century|S|100|160 km in one ride|Huge hit. Your pet gets a patch.
Metric century|S|75|100 km in one ride|Big hit.
Double century|S|160|320 km in one ride|Massive hit. Your pet has gone a bit quiet.
Audax|S|110|200 km at any pace, with a café stop|Huge hit, stamped at every checkpoint.
Brevet|S|120|300 km within 20 hours|Huge hit. Your pet has a card full of stamps.
Randonneur|T|0|A ride over 200 km|Your team does 10 more for the rest of the week.
Long slow distance|S|60|3 hours at 65 %|Hit. Felt like nothing. Was something.
Engine room|G|0|10:00 at 85 %|Blocks a third. Below decks, where it's warm.
Ballast|G|0|15:00 at 85 %|Your pet can't be knocked off balance. Blocks a quarter for 3 rounds.
Anchor|G|0|10:00 at 80 %|Your pet can't be moved. Blocks half a Trick.
Keel|G|0|20:00 at 78 %, smooth|Your pet stays upright. Blocks wind and weather.
Hull|G|0|30:00 at 75 %|Blocks a third for 4 rounds.
Bulkhead|G|0|8:00 at 90 %|Blocks a hit over 60 down to 60.
Fuel tank|G|0|10:00 at 80 %|3 Grit back, slowly over 3 rounds.
Reserve tank|G|0|60 s at 85 % with your pet under 20 % Legs|Your pet can't be knocked out for a round.
Spare tyre|G|0|5:00 at 80 %|Your pet's next lost Legs come back at the end of the round. Once.
Draft line|G|0|10:00 at 80 % with friends out|Blocks a quarter for every friend riding, up to all of it.
Windbreak|G|0|8:00 at 88 % into a headwind|Blocks half of the next Sprint move.
Hedge shelter|G|0|5:00 at 85 %|Your pet tucks behind a hedge. Blocks a third.
Lee side|G|0|6:00 at 85 %|Blocks every weather effect for 3 rounds.
Caravan|G|0|20:00 at 75 %|Your team travels together. Damage spread across all three.
Wagon circle|G|0|15:00 at 80 %|Blocks a quarter for every pet still in on your team.
Shelter in place|G|0|10:00 at 75 %|Blocks the next two Tricks.
Patience|T|0|30:00 at 70 %|Your next move scores one step higher.
Long game|T|0|60:00 at 70 %|At the end of round 6, your pet does 50.
Slow fuse|T|0|10:00 at 85 %|In 3 rounds, a hit of 80 lands on the foe.
Time bomb|T|0|20:00 at 85 %|In 4 rounds, a hit of 120 lands. Unless the bout ends first.
Compound interest|T|0|10:00 at 80 %|Every Diesel move of yours does 5 more than the last.
Savings account|T|0|20:00 at 75 %|Bank 3 Grit. It comes back with 1 more later.
Pension|T|0|90:00 at 70 %|Your pet gets 1 Grit every round for the rest of the bout.
Pay day|T|0|60:00 ride on a Friday|4 Grit back.
Fuel stop|T|0|Stop for 5 min on a long ride|2 Grit back. Crisps.
Petrol station|T|0|Stop at a petrol station on a ride|3 Grit back. A Scotch egg.
Café stop|T|0|Stop at a café on a ride|Your team gets 1 Grit each. Your pet has a cake.
Musette|T|0|3:00 at 80 %|Grabs a musette. 2 Grit and a sandwich.
Pocket sandwich|T|0|2 hours at 70 %|2 Grit back. It's squashed.
Banana break|T|0|90:00 ride|1 Grit back. Your pet throws the peel at the foe.
Bottle swap|T|0|60 s stopped|Your team swaps Grit evenly.
Saddle sore|T|0|4 hours in the saddle|The foe's next move costs 2 more Grit. It feels your pain.
Tired legs|T|0|Ride the day after a hard day|Your pet's moves cost 1 Grit less but score one step lower. Fair trade.
Back to back|T|0|Ride two days in a row|Your team's Diesel moves do 10 more for a day.
Block week|T|0|5 rides in 7 days|Every move of yours does 5 more this week.
Base miles|T|0|10 hours at 60–75 % in a week|Your team's Legs drain slower for a week.
Training block|T|0|Three weeks of rides building up|Your pets learn faster. 10 % more XP for a week.
Taper|T|0|A week with half your normal riding|Your team starts its next bout with full Grit.
Recovery ride|G|0|30:00 at 50–60 %|Your pet's next lost Legs are halved.
Active recovery|G|0|20:00 at 55 %|Blocks a quarter and 1 Grit back.
Spin out the legs|G|0|10:00 at 55 %, cadence over 95|Your pet loosens up. Next Strike against it scores lower.
Cool down|G|0|10:00 at 50 % after a hard ride|Your pet can't be hit by a Strike over 100 next round.
Long pull home|S|70|20:00 at 85 % on the way home|Hit, with a tailwind.
Headwind home|S|80|20:00 at 88 % into the wind|Big hit. Every rider has had this ride.
Mud guards|G|0|60:00 in the rain|Blocks rain and splash. Your pet stays dry.
Rain cape|G|0|30:00 in the rain|Blocks weather for 3 rounds.
Wet ride|S|55|45:00 in the rain|Hit. Double damage in the rain.
Grim day|S|65|60:00 in rain under 8 °C|Hit. The foe respects you more.
Winter miles|S|75|90:00 under 5 °C|Big hit, and your pet has frosty eyebrows.
Hard man|S|85|2 hours under 3 °C|Big hit. Your pet does not mention the cold.
Wool jersey|G|0|60:00 under 10 °C|Blocks a quarter. Itchy.
Thermal bib|G|0|60:00 under 5 °C|Blocks a third, toasty.
Overshoe|G|0|30:00 in the cold|Your pet's feet stay warm. Blocks a quarter.
Puddle splash|S|35|10:00 in the wet|Light hit, splashes the foe.
Road spray|T|0|20:00 in the rain behind a friend|The foe can't see. Its next move scores lower.
Fenderless|T|0|30:00 in the rain|Your pet gets a stripe up its back. The foe laughs. It loses a round.
Mileage muncher|S|60|5 hours of riding in a week|Hit. Hungry for more.
Engine of the bunch|S|80|30:00 at 85 % with friends out|Big hit. Everyone sits on your wheel.
Front of the bunch|S|65|10:00 at 92 %|Hit, and your team blocks a quarter next round.
Workhorse|S|70|40:00 at 80 %|Hit, and your pet doesn't tire.
Packhorse|S|60|20:00 at 80 % with a heavy bike|Hit, plus 5 for every kilo over 10 on the bike.
Cargo bike|S|55|30:00 at 75 %|Hit, carrying a cargo of something.
Touring bike|S|65|3 hours with luggage|Hit, and a pannier falls on the foe.
Bike packer|S|85|An overnight ride|Big hit. Your pet smells of campfire.
Bivvy|G|0|Ride, sleep outside, ride again|Blocks a third for the whole next bout.
Dawn to dusk|S|120|Ride from sunrise to sunset|Huge hit, lit gold.
Midnight oil|S|60|60:00 after 10 pm|Hit, goes first in the dark.
Insomnia ride|S|50|60:00 between 1 and 4 am|Hit. Nobody else is awake.
Early bird|S|45|60:00 before 6 am|Hit that goes first.
Lunch ride|S|40|45:00 between 12 and 2|Light hit, and your pet has a sandwich.
Commuter|S|35|20:00 each way to work|Light hit, twice a day.
Bike to work|T|0|10 commutes in a month|Your team gets 1 Grit each at the start of every bout.
Cargo run|T|0|Ride to the shops and back|Your pet carries 2 Grit home.
Errand|T|0|20:00 to anywhere useful|1 Grit back. Milk.
Rush hour traffic|G|0|30:00 in town|Blocks a quarter. Lots of stopping.
Tram lines|T|0|20:00 in a city|The foe's next Spin move gets stuck in the tram lines.
Bus lane|S|45|10:00 at 85 % in a city|Hit. Allowed. Probably.
Ring road|S|55|20:00 at 85 % in a loop|Hit that comes back round.
Bypass|T|0|20:00 at 80 %|Your pet skips the foe's next Trick.
Motorway bridge|S|50|10:00 at 85 %, over a motorway|Hit. Trucks honk.
Level crossing|T|0|Stop for 60 s|Both pets wait for a train. Then yours goes first.
Railway path|S|50|30:00 at 75 %, flat and straight|Hit. No hills, no fuss.
Canal towpath|S|45|30:00 at 70 %, flat|Hit. A heron watches.
Lock gate|G|0|Stop for 60 s by water|Your pet waits for the water to level. Blocks the next hit over 50.
Narrowboat|S|40|60:00 at 60 %|Light hit, eventually.
Riverbank|G|0|20:00 by water|Blocks a quarter, peacefully.
Harbour wall|G|0|10:00 at 80 % on the coast|Blocks half the next weather.
Lighthouse beam|T|0|20:00 at 80 % on the coast at dusk|The foe is blinded for a round.
Seafront|S|50|20:00 at 80 % by the sea|Hit, with a bracing wind.
Pier end|D|0|Ride to the end of a pier|Your pet looks at the sea. The sea looks back.
Chip shop|T|0|Ride to a chip shop|2 Grit back. Salt and vinegar.
Ice cream van|T|0|Stop for 2 min on a hot ride|Your team gets 1 Grit. Your pet gets a flake.
Village green|G|0|Stop for 60 s|Your pet sits on the green. Blocks a quarter.
Pub lunch|T|0|Stop for 30 min on a ride|3 Grit back. Your pet is very slow next round.
Tea room|T|0|Stop at a tea room|2 Grit back and a scone. Jam first.
Cream tea|T|0|Stop at a tea room in summer|Your team gets 2 Grit each. Cream first.
Garage sale|M|0|Ride past one|Your pet buys something. It might be useful.
Car boot|M|0|Ride on a Sunday morning|Your pet finds a move at a car boot sale. Random.
Second-hand bike|M|0|A ride on a different bike|Your pet's next move becomes a random move of its type.
Lost property|M|0|60:00 ride|Your pet finds something on the road. It is random.
Postcode lottery|M|0|A ride through three postcodes|One of them wins something.
Weather vane|M|0|30:00 into a changing wind|The wind decides your next move's type.
Wind farm|S|70|30:00 at 85 % near turbines|Hit powered by the wind. Bigger on windy days.
Solar panel|T|0|60:00 in sunshine|1 Grit back every round it's sunny.
Hydro dam|S|90|20:00 at 85 % by a reservoir|Big hit, released all at once.
Power station|S|100|30:00 at 90 %|Huge hit. The arena's lights dim.
Grid|G|0|10:00 at 85 %|Your team shares one Legs bar for a round. Nobody goes out.
Generator|T|0|15:00 at 85 %|Makes 1 Grit a round for 3 rounds.
Battery|T|0|20:00 at 75 %|Stores 3 Grit for later. Comes back when you need it.
Charger|T|0|10:00 at 70 %|Your next pet in starts fully charged.
Extension lead|T|0|15:00 at 80 %|Your next move reaches the foe's next pet too.
Jump start|T|0|5:00 at 90 %|A pet out of legs gets 5 % back. Once a bout.
Long division|S|55|20:00 at 80 %|Hit that splits across two rounds.
Spreadsheet|T|0|10:00 at 85 %, power within 3 %|Your next move scores exactly Clean, no more, no less.
Excel model|T|0|20:00 at 85 %|Predicts the foe's next move. Shows it to you.
Pivot table|T|0|10:00 at 80 %|Turns the foe's last move round. It does half the damage.
Rounding error|T|0|60 s at 99 %|The foe's next hit is rounded down by 10.
Tax return|T|0|60:00 ride on a weekday|You get back the Grit you spent last round.
Paperwork|D|0|30:00 at 75 %|Your pet fills in a form. Nothing happens.
Out of office|D|0|60:00 on a weekday|Your pet sets an out of office. Nobody reads it.
Reply all|D|0|10:00 at 80 %|Your pet replies to everyone. The crowd groans.
Meeting that could be an email|D|0|60:00 at 60 %|Very long. Nothing happens.
Read the manual|D|0|20:00 at 75 %|Your pet reads the trainer's manual. Page 1 of 300.
Mow the lawn|D|0|30:00 at 70 %|Your pet mows a stripe in the arena floor. Lovely stripes.
Wash the bike|D|0|Stop for 10 min after a ride|The bike sparkles. Nothing else.
Lube the chain|D|0|Stop for 2 min|Your pet lubes its chain. Smells nice.
Check the forecast|D|0|10:00 at 75 %|Your pet checks the forecast. It changed again.
Count sheep|D|0|30:00 at 65 %|Your pet counts sheep. Gets to 412.
Dad joke|D|0|20:00 at 75 %|Your pet tells a dad joke. The foe groans. That's all.
Philosophise|D|0|60:00 at 65 %|Your pet ponders why we ride. It doesn't decide.
Hum the theme tune|D|0|20:00 at 80 %|You know the one.
Overthink it|D|0|10:00 at 85 %|Your pet overthinks its next move. It's still the same move.
Wait for the gruppetto|D|0|Stop for 60 s|Your pet waits. Nobody comes.
Talk about tyre pressure|D|0|15:00 at 80 %|For a whole round. Hookless. Tubeless. Psi. Bar.
Explain FTP to a relative|D|0|20:00 at 85 %|Nobody understood. Including your pet.
Slow puncture|M|0|30:00 at 80 %|Something is slowly happening to one pet. You find out which later.
Diesel fumes|M|0|20:00 at 85 %|A random pet coughs and loses its next move.
Crossroads|M|0|30:00 at 80 %|Your pet picks a road. Each road does something different.
Mystery tour|M|0|A ride where you don't plan the route|Your pet comes back with something random.
Lost in the lanes|M|0|90:00 on roads you haven't ridden|Your pet gets lost and comes back stronger or confused.
Signpost|M|0|60:00 ride|The sign points somewhere. Your pet goes. Something happens there.
`])
