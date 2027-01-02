# Bubble Town

An underwater colony game that runs entirely in the browser. One HTML file, no build step,
no dependencies, no tracking, nothing stored anywhere but the player's own device.

Built to run on **iPadOS 12** as well as current browsers, which means:

- a shim that translates touch events into Pointer Events, since Safari had no Pointer
  Events before iOS 13 and every control in the game depends on them
- fixed-pixel CSS fallbacks behind an `@supports` guard, for Safari versions without
  `clamp()`, `inset` or flexbox `gap`
- reduced particle counts and a pixel ratio capped at 1 on those devices, so a 2013 A7
  is not asked to fill a retina canvas

## Playing it

Open `index.html`. Pick a diver and you land in the backyard. Tap to dig beside the pool
until you hit water, then choose:

- **Dig the tunnels**: dig down through the ground to Bubble Town. Collect pearls, gems,
  shells and fossils, BONK the mud bugs into bubbles, and watch out for loose rocks.
  On Easy there is nothing to lose; on Advanced you have three hearts.
  A glowing crack in the right-hand wall leads sideways into the **Glow Maze**, a secret cave:
  collect every glow speck while pufferfish chase you, and grab a big pearl to turn the tables.
- **Dive right in**: straight down the shaft into the sea.

In Bubble Town, each dome opens behind a Russian word door. **Coral Run** (the crab dome) is a
whole side-scrolling world: run, double jump, bump clam blocks for pearls, bounce on
sponges, ride driftwood rafts, stomp or BONK crabs and jellies, and reach the Bubble Gate.

The **Snow Palace** dome holds **Crystal Drop**, a falling-blocks puzzle under sunken onion
domes, played to Russian music (the Sugar Plum Fairy from *The Nutcracker*, and the folk song
Korobeiniki). Each cleared row is counted in Russian. On Easy, a full well gets half washed away
instead of ending the game.

**The boat** floats at the top of the sea: swim up under its hull and climb the ladder onto an open
sea you can sail anywhere, seen from above (tap where to go) or in first person at the wheel. Dock at
five islands (Home Dock, Treasure Isle, Fisher's Port with a boat shop, Lighthouse Rock, Turtle Beach),
fish at bubbling spots for a fish book in English and Russian, photograph dolphins, the whale, turtles,
seals and gulls, race the buoys, and light the lighthouse to sail at sunset.

**At night** the boat shows tonight's real sky; tap 🔭 to drag around the stars and learn ten
constellations in English and Russian. The boat also has a radio (Bubble FM), a GPS with directions,
and a fish finder.

**Home and town:** there is a house beside the pool. Tap it to get in the car, or sail the boat to the
harbor on the coast and drive from there. The car drives itself along the roads to anywhere you tap
(📍 Places lists them all), or steer it yourself. Market Street has a **school** (counting, sums and
Russian numbers), a **church** (a Psalm verse each day, a candle to light, and bells to ring back in
order), a **grocery store** (shopping lists in Russian and English), a **dentist** (scrub away the
sugar bugs), an **ice-cream shop**, a **park** and **Gus's Gas** for when the tank runs low. Friendly
neighbors on Maple Lane each have a favor to ask (find Mrs. Rosa's cat, bring Grandpa Ivan bread, find
the twins' ball), Mo the mail carrier brings a Russian postcard every day, and every neighbor helped
counts on the treasure chart. Neighbors' lines are read aloud for younger players.

**A living town** (`townlife.js`, kept apart from `index.html` so a mistake in it cannot stop the game):
get out of the car and walk, triple jump, or ride a scooter. People stroll, chat, hop out of the way and
say hello; cars, a bus, a fire truck and an ice cream truck drive the roads; day turns to evening and the
lamps come on. Cones, boxes and snowmen can be knocked over and always pop back up. Things happen every
minute or so: carolers, a lost puppy, somebody with a ❗ who needs a hand. **Jobs** (pizza delivery, helping
Santa) and favors earn kindness stars, and five stars make a parade. The **memory book** keeps every first
time, and people in town bring those memories up when you talk to them.

From December 1 to January 7 it is **Christmas**: snow, lights, a tree, a manger by the church, and snowballs.
Until December 31 Santa flies over town, lands on roofs and goes down chimneys (the ones the girls built, if they
built one), and leaves a present to open each day. To try another date, set `Life.date` in the console.

**The lemonade business:** build a stand on a busy sidewalk, stand behind it and pour. After 12 cups you can
hire a helper, who sells while you play and is paid by the hour. Pick lemons at the greenhouse, buy them, or
hire a picker. Choose the price. Each stand has a circle of customers; where circles overlap they turn red,
because those stands share the same customers. The panel shows money in, lemons, wages, stands and profit.
One town hour is one minute, and helpers keep working for up to eight hours while the game is closed.
The numbers are at the top of the LEMONADE section.

**The girls' houses:** two houses on Maple Lane, across from ours, belong to the two divers, one each.
Drive up and tap 🚪 Go into, or tap our house in the backyard and choose Visit the houses. The owner has
three tabs. **Build**: pick a room (living room, bedroom, kitchen, bathroom, playroom, hallway) and drag on
the lawn to lay its floor; take floor away, move the front door, add chimneys. The outside of the house
takes its shape from the rooms, and the town map shows that shape too. **Decorate**: furniture (tap the
floor to place, drag to move, tap to turn), rugs, pictures on the walls, wall colors and floors for each
room. **Outside**: the finished house with its roof, windows and door, and paint for the walls and roof.
**Play** (the first tab, and open to visitors too) freezes the design and puts the diver in the house:
tap the floor and she walks there, around the furniture and through the doorways; tap a thing and she
walks up and uses it. She sleeps in the bed, takes a bubble bath, sits on the sofa and watches TV (three
channels), cooks at the stove (five recipes, then eats at the table), reads four short books from the
bookshelf (with read-aloud), grabs a snack from the fridge, plays the piano, changes outfit at the
dresser, and more.
⟲ Turn spins the view a quarter turn; ↩ Undo steps back. Each girl can visit the other's house but not
change it, and on connected iPads she sees her sister's changes arrive. Windows are placed automatically.
The designer is `house.js`, kept apart from `index.html` so a mistake in it cannot stop the game.

**Together in a house:** iPads linked with the family code see each other inside the houses too. When two
have the same house open, each girl walks around in it on both screens, with a name tag; they can share a
sofa, one waits for a bed that is taken, a tap on someone walks over and gives a hug, and the wave, heart
and talk buttons work there. The owner's changes show at once. The other girl's garage is not shared live.

**One city:** everybody in the family builds the same city. Roads and lots are kept per iPad and sent between
linked iPads; the newest change to a spot wins, and if two people built on the same spot while apart, one gets
her bricks back. Each girl earns and spends her own bricks, and only the one who built something can take it down.
A visiting friend keeps a city of her own. See the top of `city.js`.

**Name tags:** an emoji, plus a short first name for the girls. Tap a tag and a card says who or what it is, out
loud, with a button to go there. The words are in `tags.js`.

**Finding each other:** 👭 on the first page and in town opens one card (`link.js`) that says whether the iPads are
linked and what to do if not, takes you to your sister, or asks her to come to town. An address ending in
`#family=CODE` sets the family code, so one QR code can join every iPad. Never put a real code in this repo.
Links go straight from iPad to iPad; there is no relay (PeerJS's free ones are gone), so a network that keeps its
devices apart will block them. The card says so, and `bubbletown.ice` can hold a relay of your own.

**Garages:** drive at a garage door and you are inside. Your car rolls to its place, then you walk around on foot
(touch the floor). Linked players in the same garage see each other.

**The gym:** `gym.js`. Two partners on a mat show real jiu-jitsu, judo and kickboxing moves step by step, from any side
(drag to look around). A move is a list of steps in `MOVES`, and a step is a pose: where the hips, hands and feet are.
Elbows and knees bend to fit. Learning a move or winning the name game earns a stripe, and four stripes lead to the next
belt. `BELTS` holds the order; a school with belts of its own adds them there. The four submissions always end with a tap
and letting go, and always say to practice only with a real coach.

**Walking and matches in the gym:** `spar.js`. Touch the floor to walk, and go to Mia, Diego, Ruby, Coach Leo or a linked
sister for a friendly match. Both pick a move in secret; `TECH` says which move beats which from each position, and why.
Eight rounds, with points like a real match, or a submission and a tap. An opponent shows a hint before moving (Mia's is always
true, Coach Leo's is not), and Coach Leo explains the best answer. "My plan" is a girl's own chain of moves, starred in
every match. Linked iPads send only the picks (`mat` messages) and both work out the same result.

**Santa's sleigh:** `santa.js`, only in December. "Ride with Santa" is in the town buttons, in Missions and at the airport. The child sits
next to Santa, flies with the stick, and drops a present down each chimney (in the easy game the sleigh finds the way and drops them).
Santa asks how many are given or left, and names the compass direction. He also flies next to the airplane for a while. A sister on the
other iPad sees the sleigh in her own sky. It borrows the airplane's hooks (`window.Plane`), so there is nothing else to connect.

**Sounds:** `sounds.js` makes the car horns, steam whistle, siren, bells and airplane engine from scratch. No sound files.

**Roads:** every road has a green bike lane (`b` in `SPEC`, city.js). Bicycles ride in it and stop at red lights. People stand 9 to 12
steps back from the curb. The car finds the middle of its lane when the stick is held lightly, and a bump only counts on the street
or when the car has left its lane.

**The airport:** `plane.js`, at the top of Main Street. Children learn the parts, dials, controls and signs of a Cessna 172, then
take off, fly the traffic pattern and land on runway 27, or fly anywhere over their own town. The dials use a 172S's real
speeds in knots. The world is small, so 1,000 feet is only 450 steps up and turns are quicker than real ones. Captain Amy helps lots, some or
not at all; nobody can crash. The picture is `Town3D.fly`. Progress is saved in `save.town.life.air`. A game, not flight training.

**Playing together:** in the Home dome, make a family code on one iPad and type it on the others.
Each iPad picks a different player: Diver One, Diver Two, **Papa**, **Mama** (grown-ups have their own
look and saves), or **A friend** (a visiting friend's iPad asks for the code on the title screen; several
friends can join, each iPad is its own friend). Everyone sees each other in Bubble Town and on the sea,
has a radar of where the others are (or what they are doing), can send waves and hearts, hop aboard
someone's boat, and talk through the iPads like walkie-talkies: hold 🎙️, or just talk when together in
the game. The iPads find each other through PeerJS's free public broker (a small introduction only);
game data and voice then go directly between them with WebRTC, so it works across the internet too.
On very strict networks a relay (TURN) may be needed: put a JSON list of ICE servers in
`localStorage['bubbletown.ice']`. Nothing is recorded. `vendor/peerjs.safari12.js` is PeerJS (MIT)
rebuilt for Safari 12.

**The treasure chart** (⭐ Chart) counts everything ever found: pearls, jewels, fossils and shells,
fish, photos, constellations, Russian letters, songs and adventures, with bronze, silver and gold
medals. Medals unlock prizes to wear (flower clip, sunglasses, tiara, captain's hat, crown).
Below it is a **good-habits chart** for real life (brushing teeth morning and bedtime, playing outside,
reading, helping): the child taps "I did it!" and a grown-up confirms, either with a grown-up PIN on
that iPad (set the first time behind a sum) or by tapping Yes on Papa's or Mama's own iPad. Stickers
give pearls, five in a day is a Super Day, and a week in a row earns a jewel.

**Keeping progress safe:** saves live on each iPad. Play from the Home Screen icon (Safari may clear
sites not opened for a week; Home Screen apps are kept). Connected family iPads each keep a copy of
the others' progress and give it back if one iPad loses it, and the Home dome has a backup code to copy
and paste back. After a long break the game says welcome back (with a gift after a week away).

**The shark**, once tamed, is a friend to ride, do tricks with, race through hoops (levels, more
pearls, and new outfits for her), and dress up in the Home dome.

**The Music Dome** has Follow the lights (colour keys for little ones), Read the note (staff-reading
levels), Learn a song (a scrolling staff that waits for each note; it can listen to a real piano)
and Free play.
The keys stay still: one place on the keyboard for a whole song and for a whole reading level (the widest level has two,
with eight notes in each). When they must move, `moveKeys()` slides them with a sign, and the window on the small piano
above moves too. If the player slides away from the note, the lower or higher button turns orange and nothing jumps.
The right letter in another octave is not a mistake; the game says which way to look.

**Cover Studio** (`studio/`) is a separate tool for grown-ups: it turns your own recordings into
piano sheet music. See `studio/README.md`.

Swim up the ladder at the top of the sea (or tap **⬆ Backyard**) to climb
back out and dig again.

Divers are called "Diver One" and "Diver Two" until you name them. Tap the pencil next to a
name to change it. Names and all save data live in `localStorage` on that device and are
never sent anywhere.

## On an iPad

Open the page in Safari, tap Share, then **Add to Home Screen**. It launches full screen
with no browser chrome.

## A way out of everything

Every screen that opens over the game shows the same coral **✕ Leave** button in the top left corner,
and it stays put while the panel scrolls (`EXITS`, `exitUi` and `exitNow` in `index.html`). A new
screen gets it automatically; add its close button to `EXITS` if closing needs more than going back.

## Missions

⭐ Missions in town (see MISSIONS in `townlife.js`) each hide a little learning, set by the diver's
difficulty: bus driver (counting), ice cream truck (money), save the cat (adding), paper route by
bicycle (odd, even, what comes next), cookie mystery (ruling things out) and Russian words (reading).
A wrong answer gives a hint and costs nothing. Houses on Maple Lane are numbered odd on one side and
even on the other.

## Roads, driving and views (test version)

- `city.js` holds the roads (2 and 4 lanes, turn lanes, double yellow lines), traffic lights, stop signs, crosswalks, the safe driving rules, and the city planner.
- Safe driving earns bricks. A rumble means the car is out of its lane. Missions has a "Driving school".
- Bricks build new roads and buildings: tap **Build**, or go to a yellow sign at the edge of town.
- `town3d.js` draws the town in 3D with plain WebGL. The view button switches between behind the car, through your own eyes, and from above. If an iPad cannot keep up, the picture softens, and then the flat town is used.
- The ball: tap it, or tap **Get the ball**, and it rolls back.
- The first page and the backyard use the same clock and season as the town.

## Parking lots and the town plan (test version)

- `parking.js` holds every lot: its pavement, driveway, stalls and the places it serves (`L` at the top). `city.js` paints them, `town3d.js` adds signs and flower beds.
- A car that drives itself parks in a free stall near the door, and backs out again when it leaves. Linked players get different stalls. The buttons for the places next to a lot work from inside it.
- Stopping straight between the lines earns 2 bricks. The littlest driver gets help lining up. The blue stall is for people who use a wheelchair, and the game says so.
- Beach, Hilltop, Hill Road and Market Street East parking appear when the road beside them is built. They serve the buildings the girls make.
- The plan: Market Street runs all the way across town, and Sunset Lane joins Maple Lane, Market Street and Coast Road, so there is always more than one way to go. Shops share lots beside or behind them. Nothing the girls built has moved.

## Car shop and garages (test version)

- `garage.js` holds the car shop on Coast Road (five cars, test drives, saving up for one, bicycle and scooter upgrades, things for the garage) and a garage beside each girl's house, where everything can be dragged, turned and painted.
- Cars cost lemonade coins. What a girl owns is saved in `save.town.life.veh`.
- The jeep and the pickup truck are faster than other cars off the road.

## Pet shop and pets (test version)

- `pets.js`. The girls build the shop with Ms. Nadia (`KINDS.pets` in `city.js`, 12 bricks), then tap "Visit the pet shop" next to it.
- `KINDS` in `pets.js` lists the animals: name, price, colors, food and a fact. `art` draws each one flat and `mesh` makes the 3D one.
- "Draw a new pet" opens the drawing pad. The drawing swims in the aquarium, with a star on it, and can be bought for 3 coins. A linked sister sees it too, with a heart.
- Pets cost lemonade coins, about a third on easy. She pays by putting the right coins on the counter.
- Pets live in her house. Tap one to feed, brush or play. More hearts teach it to spin and flip. Pets never get sick or leave; a hungry one only asks for food.
- One pet can come along in town, at home and under the sea. Away from its own air or water it rides in a bubble.
- Saved in `save.town.life.pets`, at most 8. Linked iPads get a copy (`send`, `got`).

## Voices and ice cream (test version)

`voices.js` gives everybody their own voice: `CAST` lists each person with a man's or woman's voice,
the voices to try first, a pitch and a speed. The voices are the ones built into the iPad, so nothing
is downloaded and nothing leaves the device. A downloaded Enhanced or Premium voice is used when the
browser offers it. `sayEn(text, who)` speaks: `who` is a name from the cast or the person drawn on a
panel, and nobody means the storyteller. A new character needs one line in `CAST`. People walking by
get a voice from their name. Russian words are read by the Russian voice.

Sunny's shop has five flavors and six toppings (sauce, sprinkles, nuts, gummy bears, whipped cream,
a cherry). Toppings are free, each has its Russian word, and the cone is eaten bite by bite.

## Secret ways to the sea (test version)

- `deep.js` joins the town and the sea. Four manhole covers and the duck pond each have a green pipe under the sea, so they are shortcuts across town as well. The list is `HOLES`.
- Lie down in a bed and pick a dream (`DREAMS`): the sea, Coral Run, the Glow Maze, the Snow Palace or a dance show. No letter door. When it ends she wakes up next to the same bed. A linked sister sees her asleep.
- The bathtub goes down to the sea and back to the same bathroom.
- One trip at a time is kept in `trip`, so the car and the house are where she left them. The first cover shows a safety note: never open a real one.

## Record store (test version)

`records.js` is a shop on Market Street, between the gym and the car shop. Four album covers hang on the
wall. Tap one, pick a song, and it plays on a record player (the arm swings over, the needle drops, a soft
crackle) or a CD player. `ALB` lists the albums; each song is a 90 second clip, `music/<album id><number>.m4a`,
with the cover in `music/<album id>.jpg`. The game plays the files itself, so there is no login, no ad and no
music service involved. Add only songs that are already released.

Two girls in the store see each other dance, and "Listen with" joins the other one's song at the same moment.
`Voices.say` stays quiet while a song plays. Favorites are kept in `save.town.life.records`. The store
shares the gym's parking lot.

For grown-ups there is a chip that opens Spotify, behind a small sum. It is a plain link and not
Spotify's own player on purpose: Spotify's developer policy does not allow its content in a game or in
a service made for children. Do not add the embed here.

## Art shop (test version)

`art.js`. She paints a picture or draws a pet, names it, picks a price and puts it on an easel in her
front yard (three at a time). Paper and paint cost a little. A low price sells sooner, a high price
takes longer but earns more. The neighbor pays, and she counts the coins (easy) or works out the change
(advanced); a right first answer earns a tip. If she does not come, the neighbor leaves the money, and
at most two things sell while nobody plays. Coins are the same ones as the lemonade stand, and "My shops"
shows both businesses. Linked iPads see each other's easels and can buy: the buyer only pays when the
art arrives, and every drawing from another iPad is checked first. A picture can hang in the house
(Decorate, Pictures), and a drawn pet can move in. A work that is sold comes off the wall.

## When 3D is slow or fails (test version)

A slow iPad gets a softer 3D picture in five steps. Only under about 7 pictures a second does it go to the
flat town, and then a "3D" button stays in the corner; tapping it keeps 3D on no matter how slow. If the
iPad drops the 3D picture for lack of memory, the game starts it again by itself. `Town3D.why()` has the
reason, and the button says it when 3D cannot start.

## Room for the driveways (test version)

Maple Lane runs at y 440, the north houses and the home garage sit 110 further up, and Main Street
starts at y 70, so every house has a front yard and every garage a real driveway (roads with `drive:1`).
The world now goes up to y -30. Lemonade stands saved in the old yards are moved once (`biz.yard`).

## Help with the questions, and Russian (test version)

`help.js` keeps a child who cannot read from getting stuck. At every letter door, in the Russian words
mission and at school, the right answer starts to glow after 5 seconds (8 for reading a word in the harder
mode), and "Help me" reads the word aloud with its picture. A letter answered with help counts half, so it
comes back once more. Home has a family setting, "Russian practice", kept on the device in
`bubbletown.russian`: every letter door, as a bonus (a "Just go in" button), or English only (English letters
at the doors, no Russian in the shops, school or missions).

## Police and the police station (test version)

`police.js`. Driving through a red light or a stop sign, a bump, or long speeding brings Officer Grace. Her car stops the
driver, she walks up, says which rule was broken and asks one question about it.
Teaching comes before punishment:
- A card at the bottom shows the next light or stop sign early, says what to do and counts down to green. While the helper
  is on (always on easy, else until the practice drive is passed, and whenever there are marks) the car slows down by
  itself for red lights, people and speed signs. She still has to stop it herself.
- Order: 2 friendly reminders (3 on easy), a stop with "Light school" (`school()`), a practice drive of 4 good things,
  tickets of 3 and 5 coins (2 and 3 on easy), then the station: 20 seconds (15) and 10 coins (6). After the station she
  practices again.
- What the light said at the white line is what counts, so entering on yellow is fine. So is turning right on red after a
  full stop with the signal on. Easy: bumps and speeding do not count.
- Nobody gets stuck: with too few coins she washes the police car instead. A borrowed car is never taken away.
- Good driving removes marks (one for every 5 good moves), and so does "Practice the rules" at the station.
- Leaving the game does not cancel a ticket. Saved in `save.town.life.cop`.

## The Comet and other times (test version)

`times.js` (trips, people, jobs), `timeland.js` (the valley, the cave, more in old Florida) and `timeroad.js` (racing home, flying),
drawn by `era` in `town3d.js`. The Comet is a silver car of our own design, 120 coins at Mr. Omar's shop. Tap "Set the time",
pick a place, and drive fast enough. You come back to the spot you left. Speeds in miles per hour, easy mode in parentheses:

| Where | Speed |
|---|---|
| Coast Road | 30 (25), the limit there is 30, so nobody has to speed |
| Highway, main road | 50 (45) |
| Big Oval | 120 (100) |
| Dirt track | 35 (30) |

- Dinosaurs, 67 million years ago: bring back eggs, feed a Triceratops, tiptoe past a sleeping T. rex. Over the river is the valley of
  Stomper, a T. rex who is awake. Hide in ferns, a hollow log or the cave. If he finds you, he sniffs and sneezes, and you fly to the
  cave. Nobody gets hurt. In the cave: singing crystals (a memory game) and a wall to paint. The paintings stay (`life.time.wall`).
- Florida 600 years ago, with the Calusa people: shells for a net, sharing fish fairly, a canoe ride, paddling to four nets, pulling a net
  at the right number, and finding the animal in a piece of wood. Facts are from the
  [Florida Museum](https://www.floridamuseum.ufl.edu/earth-systems/blog/tell-me-about-the-calusa-tribe/) and the
  [National Park Service](https://www.nps.gov/bicy/learn/historyculture/native-people.htm). Before leaving, the game says
  that the Seminole and Miccosukee people live in Florida today. Keep that, and keep the clothes plain. No masks, no invented words.
- The far future, "one that we imagined": the Comet flies through eight rings, then lands for batteries for a robot, writing a small
  program, and planets from a star deck. "Fly the Comet" takes off again.
- Race home: a road beside a running T. rex, or a beach with dolphins, while a counter runs up to today. Hands off still gets you home.
- Each activity pays 4 coins the first time and 1 after that; all of them in one place pay 10 more.
- A phone booth on Coast Road tells jokes. When a linked player is in another time, it takes you there (no car, so no race and no flying).

## The playground (test version)

`play.js`. In the park: a slide, three swings, a seesaw, a merry-go-round, and ducks to feed (then count them). Swings go higher when
you pump at the right moment, and jumps are measured in feet. The seesaw counts by ones (easy) or by 2, 3, 5 or 10. Town children play
there in the daytime, and a sister on the other iPad can share the seesaw, swings and merry-go-round. At the end of index.html a small
check loads the page again (twice at most) if a file got lost on slow Wi-Fi.

## Everybody picks a look, and the hair salon (test version)

`looks.js`. Boy or girl, skin, hair style and color, glasses, beard, suit. Saved in `save.lk` and sent to linked iPads as `lk`.
New players pick before the first dive; later it is under "My look" on the title page and in the town menu. The hair salon on
Market Street has new hairstyles and a stylist game (listen to the customer, pick the right hair, earn tips).

## Less on the screen (test version)

`menu.js`. In the town only two small buttons stay: the menu and the map. What you can do right here is a big button at the bottom.
Pearls, bricks and kindness show for a few seconds when they change.
- Tap a building or its sign: the car drives there, parks, you hop out, walk to the door and go in (`Menu.goIn`).
- After parking, or after the car drove you to a place, you hop out by yourself. Tap your car to get in or out.
- The map fills the screen on a phone. Slide it with a finger, pinch or use + and − (`zoomTo` in map.js).
- The parade is almost three minutes: both ways on Market Street, with a wait at the start so everybody can come. `pd` in `myState`
  is its clock, so linked iPads see the same one. Watching pays candy coins. It can also be started from Missions for 10 coins.

## Sounds all over town (test version)

`amb.js`. Looks at the town ten times a second and sets the volume of a few sounds that go on: your engine, the closest car, a train
going by, wind (sleigh, bicycle, plane), waves, the boat. Footsteps, rustling trees, friends talking, birds and door bells happen now
and then. The carolers are a four voice choir and the parade has a band (`SONG` in amb.js: note, beats, chord; all old public tunes).
Everything gets quieter while somebody speaks. "Sounds are on / off" is in the town menu and stays saved on that iPad.
There is no background song.

## A front desk in every building (test version)

`desks.js`. Each building you can put on a lot has somebody at a front desk and two things to do (`W` in desks.js). `Desk.open(kind)`.
The first win of the day pays 4 coins, later ones 1. The garden bed grows one step each day it gets water and never dies.
A new kind in `KINDS` (city.js) needs an entry in `W`, or it only shows its text card. Pet shop has its own file.

## The train (test version)

`train.js`. A loop outside the whole town, with a farm, a tunnel and a bridge over the sea. Two trains, Rosie and Blueberry,
run from the clock (`Date.now()`), so linked iPads agree without sending anything but the seat (`tr` in `myState`).
- Three stations: Sunset (west, over the crossing on Station Road), Meadow (east) and Harbor (end of the pier).
- Tickets cost 1, 2 or 3 coins. With too few coins she rides free as Mr. Whistler's helper.
- The crossing closes about 6 seconds ahead. Cars cannot pass a closed gate, and anyone on the tracks is moved off.
- Three views: from the seat, beside the train, and from above. Questions on the way: count the cows, what makes steam,
  which way is north. All three stations pay 10 coins once. Saved in `save.town.life.rail`.
- `Train._()` has test helpers: `jump(seconds)` and `board(station, to)`. They only move the clock on that iPad.

## Town map (test version)

`map.js` replaces the long list behind Places. Every place has a picture on a drawn map with road names, a
compass, a one block scale and a red arrow for "you are here". Tapping a picture says its name, its direction,
how many blocks and how long, and dots the way along the roads. New roads and buildings appear by themselves.
A new place in `PLACES` is on the map right away; `SHORT` holds the shorter labels.

## Ice skating (`rink.js`)

In December, January and February the swimming pool is an ice rink. Go to the pool, or use **Ice skating** in the town menu (a town without a pool gets a guest visit). The other months the pool is for swimming, as before; `Rink.winter()` decides.

- Push and glide. JUMP, and tap again in the air for more turns (360, 720, 1080 degrees). SPIN, then ARMS IN to spin faster. Swan glide. Beginners hold on to a penguin and cannot fall.
- What to do: a skating show with three judges, number skate, hockey, the ice machine (percent), hot chocolate.
- Linked friends see each other on the ice (`ik` in `myState`). Without 3D there is a flat picture.

## Two volumes

Menu, **Sounds** (also on the first page): Background sounds and Game sounds, each Off, Quiet or Normal, saved on that iPad (`bubbletown.sound`). Everything goes through `Audio_.bus('bg')` or `Audio_.bus('game')`; wrap a call in `Audio_.behind(fn)` to make it a background sound.

## The highway (`highway.js`)

**Loop 1** goes around the whole town, always clockwise, so every exit is on the right. Get on at a green **HIGHWAY** sign (four in town), from the map, or from **Highway** in the menu. The gas is automatic and stays under the limit. The stick changes lanes, down brakes, PASS goes a little faster. The car keeps its distance and will not move over onto somebody, so nobody crashes.

- Exits: 1 Raceway, 2 Airport, 3 School, 4 Ocean Drive, 5 Gym. Miss one and go around again.
- Exit 4 climbs a round ramp over the highway to **Ocean Drive**, a slow coast road with five things to photograph (8 coins for all five).
- Games: find the exit, a highway lesson (merge, pass on the left, go back right, exit), count the buses.
- Linked friends see each other. Shared state: `hw`. Data: `save.town.life.hwy`.
- Roads are lists of points (`roads`); a car is a road, a distance along it, and a sideways offset. A new exit is one line in `EX`.

## The raceway (`race.js`)

North end of Sunset Lane, or **Raceway** in the town menu. Two tracks, and no tickets: the speedway (steep corners, three laps) and the off-road trail (hills, jumps, mud, water, two laps). The gas is automatic; steer with the stick, pull it down to brake, tap TURBO.

- Games: a race against neighbors, a speed test, a star hunt, and number signs (drive through the right answer).
- **Steering help** is a lot, a little or none. The younger mode starts with a lot: the car follows the track by itself.
- **Make it faster** spends coins on the engine, the tires and the shape, and says why each one helps.
- Linked friends see each other. When one taps Race, the other gets a **Race with** button.
- Data: `save.town.life.race`. Shared state: `rk`. The track is a ring of points (`ring`), so a new track needs only a list of points and a mesh.

## Holidays (`holiday.js`)

The holiday shop is on Market Street. Children buy decorations with coins and put them up in their own yard; linked friends see them. The first one is free. The calendar works out every date for any year. The plan for the rest of the year is in [HOLIDAYS.md](HOLIDAYS.md).

- Christmas decorations stay up from December 1 to January 7.
- On December 31 and January 1 the town counts down at its own midnight, with fireworks. The **Fireworks** button starts the show at any time on those days.
- To see another day, add `?day=1231` (month and day) to the address.
- Data: `save.town.life.holi`. Shared state: `hd` (yard) and `fw` (the show).

## Lantern Reef, the underwater town (`reef.js`)

The **Sea elevator** by the harbor goes down to it, and so does a pipe near the domes in the sea. The menu has it as **Lantern Reef**.

- Three buildings: a hotel with a window full of fish, the Kelp Kitchen, and a computer house cooled with cold sea water. The warm water heats the hotel pool.
- Nine jobs: room numbers, find the animal, serve the guests and add up the bill, dinner, run the cooling pump, teach a small computer to tell two kinds of fish apart, pick kelp, clean up litter, and deliver parcels by submarine. All nine give a bonus.
- Teaching the computer is real: it averages the examples it was given. Wrong examples make it guess wrong, and it asks for a check.
- Mayor Opal sells bigger buildings. Each one earns coins every day.
- Lie down in the hotel bed to make it night.
- Data: `save.town.life.reef`. Shared state: `rf`.

## The clear spring and the gold (`reef.js`, `timeland.js`)

"Long ago in Florida" has a clear spring to swim in. The manatees are told as they are. The two mermaids are a fairy tale, and the game says so; they are kept apart from the Calusa people on the beach.

The mermaids have a chest of gold. Bury it at one of three red X marks on the beach (left, middle or right), go home, and dig under the backyard: it is on the same side, deep down. Data: `save.town.life.time.gold` (`st` 1 carrying, 2 buried, 3 found).

## Hair and shapes (`looks.js`)

`FOR` lists the hair styles for girls, boys, men and women. Boys and men have short styles, and men have a flat top. A saved style that is not on the list becomes short hair.

## Taxiing (`plane.js`)

After any landing (the runway, a street, the grass) the airplane can taxi. **Taxi to parking** shows yellow dots, found by `roundabout()`, which goes around every building and prefers roads. **Taxi anywhere** leaves the way to her. Full throttle takes off again. With the power back, she can land on any street or field; Amy climbs over buildings and stays off the sea and the hills. `driveBar()` stays hidden in the airplane and the gym, so the town's buttons cannot cover the dials.

## Off-road, jumping and shocks (`wild.js`, `race.js`, `town3d.js`)
- **Drive anywhere at the raceway.** Nobody is sent back. Off the track she is slower and loses 3 points a second; a big shortcut costs points too. A "Back to the track" button appears if she needs it. With Steering help on "A lot" the car still stays near the trail.
- **Mud:** a slide in the mud earns drift points and fills the turbo.
- **In the air** the wheels do not steer. Only the easy level and "A lot" of help still allow it.
- **JUMP button** in the car (key: J). It clears the white fences beside the rails, parked cars and other racers.
- **Open country:** west, north and east of the rails, and the beach down to the shallow water. Dirt hills, straw, cows. "Back to town" brings the car home, and a car that drives itself finds its own way.
- **Trains and people:** whoever walks on the rails is moved off before the train comes (`Train.close_`). A car on the rails can be hit, see "The big town".
- **Wheels and springs:** `rideCar()` draws the body and each wheel by itself. `feel()` works out steering, lean and bounce from how a car moves, so it works for every car.
- **Town steering** turns about twice as sharply, and the car slows by itself with the wheel turned hard.

## Runway, raceway gate, roofs, and one sea

- **Runway:** `Wild.strip` and `Wild.pull`. About 74 to 110 mph, depending on the car. The top speed falls near the end, so the car always stops in time. The best speed is in `save.town.life.runway`.
- **Raceway gate:** the gate is open. Behind it the road splits: left is the off-road trail, right is the speedway, straight on is the field. `Race.roll(id)` keeps her car and her speed. A sign with a house beside each track leads back to the gate (`way(t)` in race.js).
- **Roofs:** a second jump in the air (car, 215) reaches every flat roof. Roof heights are `TOPS` in wild.js and `top` on each solid. `Wild.roof(x, y, h)` is the floor for cars and for people on foot. There are 8 named roofs, kept in `save.town.life.roofs`.
- **Lantern Reef doors:** walking into a door is enough, in both directions (`doorway` in reef.js).
- **One sea:** the pipe to the reef is gone. The reef's houses are drawn at the bottom of the sea with the domes. Swimming down to them calls `Deep.below`, swimming up out of the reef calls `Deep.rise`, and `Deep.snap` melts one picture into the other. The elevator only goes to the harbor.

## The big town (`metro.js`, `trouble.js`, `lab.js`)

- **Land and roads (`metro.js`):** the land is about x -4000..7900, y -5400..3200. `ROAD` holds every new road, ramp, loop, the freeway ring (`ring`), the bay bridge with its rails (`rail`), the speedway and the off-road trail (from `Race.track`). `P` holds the 15 new places. The world is drawn in chunks, only near ones. `Metro.way` finds the way for a car that drives itself, `Metro.on` says if a point is on a road.
- **Load order:** race, trouble, metro, lab. map.js loads before metro.js finishes its work, so map.js may use Metro only when it is opened.
- **Trouble (`trouble.js`):** damage (0 to 100), crashes, rolling over (`TIP` is the speed where a kind of car starts to tip; easy mode never rolls), the barn that breaks, the tunnel, sea rescue, the tow truck, Rusty's Repair Shop, and the tow truck job. Nobody is ever hurt.
- **Trains (`train.js`):** the driver sees a car on the rails, whistles and brakes. A train is heavy, so it can still hit the car. Then the train needs repair as well (`fixTrain`). The closed gate can be pushed through on the realistic level only.
- **Inside the places (`lab.js`):** the space lab, the launch pad, the bottling plant (8 steps, `Lab._.s`), and the other shops, schools and churches. `stage()` in trouble.js draws every small game and fits it to a phone.
- **Pedals:** `Race.data().ped` turns the gas and brake pedals on.
- **Signs:** words are flat strokes on the sign (`Mesh.text`). A street sign close to the camera turns to glass.
- **Jobs:** `Life.startJob` starts a mission from another file.

## The old wizard's staff, Town Smash, and the arcade (`beast.js`, `smash.js`)

- **The staff (`beast.js`):** it is hidden in the cave of the dinosaur time. With it she trades places with a dinosaur. Mango, the giant ape, joins after his banana quest. A creature that steps on the time machine lands in Bubble Town (`Smash.open(k, 'time')`).
- **Town Smash (`smash.js`):** a 3D game with its own copy of the town, so nothing in the real town changes. 31 buildings count for 100%, the big town is extra. Only robots are in the way. Energy runs out on the realistic level only.
- **The arcade:** `Arcade.run` says which game is on, `Arcade.back()` returns to the machines. The other games are the same ones as elsewhere in the game. `COST` holds the prices. Without coins, she can clean the machines (`Jobs.clean`).

## Highway trips and traffic (`trip.js`, `metro.js`)

- **Traffic:** `traffic()` fills the freeway, `streets()` drives on every other big road and picks a way at each corner (`nodes()`). A blocked car waits a moment, then goes around.
- **Fairground Road and Mountain Road** lead to the fair, the drive-in, the rest stop, the camp and the farm. Their buildings are in `MP` (metro.js), everything around them and inside them is in `trip.js`.
- **The big wheel** is a real ride: `Trip.on`, drawn with `Town3D.fly`.

## Money (`jobs.js`, `race.js`)

- **Races:** `PRIZE` is 30, 18 and 10 coins, plus `DAILY` 10 for the first win of the day on each track. Many shortcuts over the grass halve it.
- **Job center (`jobs.js`):** `LIST` holds every paid job and its pay. New ones here: car wash, taxi, trash truck. `Life.work(k)` starts the driving jobs of townlife.js, `Looks.work()` the salon.

## Moon town (`moon.js`)

- **Getting there:** "Fly to the moon" at the launch pad and the Space Lab, or Moon town in the menu. `Moon.start` asks, `go('up')` flies, `go('land')` starts at the landing. `S.fly.p` is up, land or home.
- **Silver Crater:** outside is one place (x 0 to 2400), the three houses are `ROOM` 1 to 3 far away at x 4000, 5200 and 6400. `G` is the pull of the moon. `CR` and `RIM` make the craters: `gh(x, y)` is the height of the ground, so a rim throws the buggy up.
- **Who helps whom:** `NPC` and `ACTS`. A job pays 8 coins the first time, 5 once a day, 2 after that, and 20 for helping everybody. Easy mode catches the little helpers without a perfect jump and brakes by itself while landing.
- **Friends:** `mn` in `myState` is x, y, angle, height and 1 for the buggy or 2 for sitting.
- **True facts only:** Apollo 8, 11, 14 and 15 are told as they happened. Check before adding more.

## The December 27 release: cars, truck, fair, space, films, rooms, Valentine, keys

- **Cars (`cars.js`):** the different cars in traffic. Freeway ramps are longer and have no walls to hit. Exits have a number, and the green sign says when to move right (`hud` in metro.js).
- **Big truck (`truck.js`):** `Rig.start` at the bottling plant. Load the trailer, drive it to a shop, back up. The grocery store then has bottles on its shelf (`Life.saved().shelf2`).
- **Fair (`rides.js`):** loop, swings, spinner, carousel horses, and the ball on a string. All of them teach why a turn pushes you outward and what really pulls you in.
- **Space (`space.js`):** the Mars rover with its helicopter, and the rocket ride to the station and back. `Space.out` is 1 while she is in the rocket.
- **Films (`story.js`):** `FILMS` are made of scenes `[words, seconds, draw]`. A film opens after its event happened in the game (`Story.add`, `Story.mem`). The crash camera keeps the last two crashes. The film studio reads a title and makes a film of it (`HERO`, `PLACE`, `PLOT`).
- **Rooms (`inside.js`):** `ROOM` holds nine rooms with their spots. The older panel of a building is one spot in its room. `DOOR` says who lives behind which door, `ERR` holds the errands across the town. Without 3D, the old panels open as before.
- **Hosts:** all of these run in `Trip.host({begin, tick, draw, A, B, down, quit, end})` in trip.js.
- **Valentine's Day (`valentine.js`):** February 6 to 14. `THINGS` with `v:1` are its yard decorations. A card to a linked friend is `va` in `myState`: numbers only, the words come from the list in the file.
- **Keyboard (`keys.js`):** labels show when a key is pressed or there is no touch screen, and disappear on a touch. `map()` gives every visible button its key. H shows them all.

## Mars, power, science and flying together

- **Mars (`mars.js`):** the whole planet, 30 steps for one degree, x is the longitude east and y counts from the north pole. `SITE` holds sixteen robots and five places at their real coordinates (Schiaparelli stands a little to the side, because it is almost next to Opportunity). `raw(x, y)` makes the heights, `gh(x, y)` reads the drawn net. `think()` is the self-driving: nine curves, the best one wins. `G` is the pull: about one third of the Earth, the moon has one sixth. Friends: `mr`.
- **Power (`power.js`):** Moonlight Tide Station on Bay Road, the power line and the transformer yard by the old town. In Town Smash the yard is a building with `pow:1`, and `zap()` in smash.js makes the sparks.
- **Science (`science.js`):** `Sci.road()` is the way to Mars (sun sail with metallic glass foam struts, four rockets that share fuel, rocket hops, fuel out of ice, new worlds), `Sci.lab()` the research lab. `hopMin` is the real flight time of the shortest throw between two cities.
- **Surfing (`surf.js`):** Dune Lane Surf School, on the open beach west of the train loop. `wave(n, t)` comes from the clock, so linked iPads see the same waves. `BOARD.long` is the easy way, `BOARD.short` the hard one. `POSE` holds the body positions, `surfer()` draws a body with knees and elbows. `winter()` (December to March) brings the wetsuit. Easy mode never falls. Friends: `sg`.
- **Rocket (`space.js`):** `rocketRide('')` is easy, `'real'` by hand, `'pilot'` with a friend, `'co'` the friend. The pilot's game does the thinking and sends it as `sf` = ['p', …]. The co-pilot sends ['c', pilot, stick x, stick y, presses]. `Space.control()` is mission control, live when a friend flies.
