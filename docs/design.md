# Pocket Planet: design notes

A zen idle game in the browser. It began from Garden Galaxy's concept (visitors leave currency, currency buys random drops, you arrange the drops) and now differs in three ways: arrangement creates scenes, you aim where a capsule lands, and the island plays its own music. These notes describe the isometric prototype as it stood on 19 November 2026.

## Decisions so far

- **Platform:** browser, three.js, one self-contained page.
- **Setting:** a pocket planet. The first prototype was a sphere you spin. The second, which is the one being developed, is a floating island on a square grid with an isometric camera. Both are published as artifacts.
- **Catalogue:** 104 finds in 8 sets of 13. Each set has 7 common, 3 uncommon, 2 rare and 1 legendary.
- **Rule for high rarity:** every rare and legendary has a power of its own plus its own animation.
- **What sets it apart:** scenes, aimed capsules, and the island's own soundtrack, each described below. The verb is meant to be "compose", not "collect".
- **Direction of travel:** selling and the rares that only tweak odds are the most borrowed parts, and are candidates to drop later.

## The loop

1. Travelers drift down on dandelion seeds, walk the grid to things they like, and leave stardust beside them.
2. Sweeping the pointer over stardust gathers it.
3. "Call a capsule" starts aiming. You pick a free tile, see which sets are most likely there, and confirm. The capsule's colour shows its rarity as it falls, and a tap opens it.
4. Finds are dragged between tiles, turned, stored in the satchel, or sold.
5. Ground tiles also come from capsules and are placed on the island's edge, which is how the island grows.

## Scenes

A scene is a recipe of three or four finds. When they touch, diagonals included, the scene comes alive: its tiles glow, small creatures or weather gather over it, travelers favour it, and everything in it pays double. Scenes marked night are only alive after dark, or inside an Eclipse parasol's shade.

Scenes are discovered, not listed. The Almanac shows a riddle and the number of things for each undiscovered scene. When all but one ingredient are touching, the game says so once. Each discovery pays 30 stardust.

| Scene | Made of | Alive |
| --- | --- | --- |
| Honey run | Beehive, Daisy patch, Tulip patch | any time |
| Shady nap | Hammock, Round tree, Berry bush | any time |
| Campfire stories | Campfire, Log bench, Tent | night |
| Trailhead | Signpost, Cairn, Luggage | any time |
| Night market | Paper lanterns, Crate, Gumball machine | night |
| Fairy ring | Glowcaps, Night fern, Dusk lily | night |
| Owl’s watch | Owl perch, Birch, Moon rock | night |
| Vigil | Candle stone, Stone lantern, Cairn | night |
| Duck pond | Duck, Reeds, Lily pads | any time |
| Beach day | Beach umbrella, Sandcastle, Shells | any time |
| Message by sea | Paper boat, Mailbox, Driftwood | any time |
| Stargazers’ hill | Telescope, Planet globe, Crater rock | night |
| Launch pad | Toy rocket, Antenna, Listening dish | any time |
| Weather station | Weather vane, Windsock, Pennant | any time |
| Bamboo court | Bamboo, Deer scarer, Stone lantern | any time |
| Autumn path | Maple, Stepping stones, Arched bridge | any time |
| Still corner | Bonsai, Moss rock, Boulder | any time |
| Birthday | Balloon bunch, Bunting, Toy blocks | any time |
| Windy day | Kite, Pinwheel, Bubble machine | any time |
| Playroom | Rocking horse, Jack-in-the-box, Toy blocks | any time |
| Blossom viewing | Blossom tree, Log bench, Paper lanterns | any time |
| Moon viewing | Tea table, Moonflower, Star lamp | night |
| Wishing place | Star well, Star in a jar, Candle stone | night |
| Koi garden | Lucky koi, Arched bridge, Stone lantern | any time |
| Hill shrine | Vermilion gate, Stepping stones, Candle stone | any time |
| Midway | Prize booth, Gumball machine, Bubble machine | any time |
| Explorer’s camp | Tent, Campfire, Luggage, Telescope | night |

## Aimed capsules

Rarity is rolled first, as before. The set is then chosen by weight, and the weights come from where the capsule lands:

| Source | Weight added to that set |
| --- | --- |
| Every set, to start | 1 |
| The tile it lands on | 6 |
| Each of the 8 neighbouring tiles | 0.5 |
| Each find on a neighbouring tile | 1.5 |
| Night garden, when called after dark | 2.5 |
| Wayfinder's favoured set | doubled |

Capsules can land on water, which is how to pull Shore finds. Free capsules, such as the Comet catcher's, pick their own tile.

## The island plays itself

A line of light sweeps across the island, one column per step, and each find it crosses plays a note.

- **Time** is the column. The loop is as long as the island is wide, with a minimum of 8 steps.
- **Pitch** is the row, read from a ten-note pentatonic scale.
- **Voice** is the set: Meadow is a soft mallet, Camp a low pluck, Night garden a bell, Shore a water drop, Wayfarer a wood tick, Stone garden a singing bowl, Stargazer a high glass tone, Fairground a music box.
- **Rarity** sets loudness. Legendaries play two notes. A living scene adds a rising four-note figure.
- **Night** moves the key from C major pentatonic to A minor pentatonic, lowers the drone, and slows the tempo.
- At most four finds sound per column, and commons rest one pass in four, so a full island stays sparse.

Music has its own switch beside the sound switch.

## Day and night

One day lasts five minutes, about a third of it night. Things marked night wake after dark, and travelers pay double for them while awake.

## Numbers in the prototype

| Thing | Value |
| --- | --- |
| Grid | 18 by 18, starting island of 32 tiles |
| Capsule odds | common 70%, uncommon 22%, rare 6.5%, legendary 1.5% |
| Guarantees | every 9th capsule is at least rare; every 45th is legendary |
| Ground tiles | twice the weight of other commons in their set |
| Capsule price | 10, rising by 3 every 4 capsules, capped at 60 |
| Stardust per visit | common 1, uncommon 2, rare 4, legendary 8; doubled in a living scene |
| Traveler multipliers | peach 1, lilac 2, golden 3, moon rabbit 5 |
| Travelers at once | 1 plus one per 4 things placed, up to 6 |
| Sale price | common 3, uncommon 7, rare 25, legendary 80 |
| Set reward | 80 stardust |
| Scene reward | 30 stardust |
| Away income | 0.006 stardust a second per traveler slot, capped at 6 hours |

These were tuned to show the loop quickly. A real idle pace would be several times slower.

## Catalogue

### Meadow

- **Common:** Grass tile, Clover tile, Round tree, Berry bush, Daisy patch, Tulip patch, Hedge
- **Uncommon:** Birch, Sunflower patch, Beehive
- **Rare: Blossom tree.** Travelers who stop here leave two stardust instead of one.
- **Rare: Great oak.** Room for one more traveler at a time.
- **Legendary: Seedmother.** Plants a free Meadow flower on a nearby tile every minute and a half.

### Camp

- **Common:** Dirt path tile, Log bench, Tent, Stump stool, Firewood, Crate, Signpost
- **Uncommon:** Campfire (night), Lantern post (night), Hammock
- **Rare: Tea table.** A traveler who takes tea here turns golden and leaves triple stardust until they go.
- **Rare: Cocoa cart.** Capsules cost a fifth less.
- **Legendary: Hot-air balloon.** Every two minutes it flies off and returns with three extra travelers.

### Night garden

- **Common:** Moss tile, Glowcaps (night), Night fern (night), Candle stone (night), Dusk lily (night), Owl perch (night), Paper lanterns (night)
- **Uncommon:** Moonflower (night), Firefly jar (night), Star lamp (night)
- **Rare: Sleeping star.** Travelers pay triple, not double, to see night things awake.
- **Rare: Eclipse parasol.** Keeps the eight tiles around it in permanent night, so night things there never sleep.
- **Legendary: Moon gate.** Opens at night. Moon rabbits hop through and leave five times the stardust.

### Shore

- **Common:** Water tile, Sand tile, Lily pads (floats), Reeds (floats), Shells, Driftwood, Beach umbrella
- **Uncommon:** Paper boat (floats), Duck (floats), Sandcastle
- **Rare: Lucky koi.** Rare and legendary finds are half again as likely.
- **Rare: Fountain.** Each thing on the eight tiles around it is worth one more stardust.
- **Legendary: Sky whale.** A whale swims the sky around your island and showers stardust once a lap.

### Wayfarer

- **Common:** Stone path tile, Cairn, Milestone, Fence, Mailbox, Pennant, Luggage
- **Uncommon:** Telescope, Weather vane, Windsock
- **Rare: Wayfinder.** Pick a set, and capsules bring it twice as often.
- **Rare: Star postbox.** Stardust arrives twice as fast while you are away.
- **Legendary: Little lighthouse.** Travelers arrive twice as often, and two more can visit at once.

### Stone garden

- **Common:** Raked gravel tile, Boulder, Stepping stones, Bamboo, Stone lantern (night), Bonsai, Moss rock
- **Uncommon:** Maple, Deer scarer, Arched bridge
- **Rare: Singing bowl.** Ring it to gather every bit of stardust on the island at once.
- **Rare: Vermilion gate.** Golden travelers come three times as often.
- **Legendary: Sun-and-moon dial.** Turn it to bring night or day whenever you like.

### Stargazer

- **Common:** Starry slate tile, Crater rock, Antenna, Star in a jar (night), Toy rocket, Planet globe, Moon rock (night)
- **Uncommon:** Orrery, Listening dish, Meteor (night)
- **Rare: Star well.** Fills with stardust on its own. Scoop it out whenever you like.
- **Rare: Wish lantern.** Capsules are twice as likely to hold something you have not found.
- **Legendary: Comet catcher.** Every two and a half minutes it pulls down a comet, and a free capsule with it.

### Fairground

- **Common:** Checker tile, Balloon bunch, Bunting, Toy blocks, Rocking horse, Pinwheel, Gumball machine
- **Uncommon:** Kite, Jack-in-the-box, Bubble machine
- **Rare: Lucky die.** One capsule in six holds a second find.
- **Rare: Prize booth.** Everything you sell is worth twice as much.
- **Legendary: Carousel.** Play it, and every traveler dances and drops stardust on the beat.

## Future work

### Travelers with wishes

Today travelers are interchangeable. In this idea each one arrives wanting something specific, such as tea beside water at night or a place to watch the stars with a fire going. Granting the wish earns a keepsake and a return visit, and the traveler becomes someone you recognise.

- It builds directly on scenes: most wishes would be a scene, or a scene under a condition such as night or beside water.
- It gives the island short-term goals without adding a currency.
- The risk is that it is the least distinctive of the ideas considered, since other cozy games already do visitors with requests. It should wait until scenes have proved themselves.
- Open questions: how a wish is shown without a quest log, what a keepsake is (a find, a scene hint, a new traveler type), and whether ungranted wishes ever expire.

### The island closes into a planet

The long arc. The island keeps growing until its edges meet and it becomes a whole small planet, which gives a zen game an ending and finally earns the name.

- The spinnable sphere from the first prototype is the natural end state, so the two prototypes become the start and finish of one game.
- Open questions: what triggers closing (tile count, sets completed, scenes found), whether the grid maps onto a cube that rounds off or onto a true sphere, what the player does after it closes, and whether a second planet can be started with something carried over.
- It would need the save to outlive one browser first.

### Smaller items

- Stacking things on tables, slopes and stairs, which Garden Galaxy has.
- Finds that block other finds from appearing.
- A save beyond the browser's own storage.
- Mixing and mastering the music by ear. Its levels have been measured but nobody has listened to it critically yet.
