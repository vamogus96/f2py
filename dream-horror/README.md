# Hollow Lullaby — first-person 3D dream horror (browser prototype)

Single-page Three.js game. Textures, models and audio are all procedural, so there are no assets to download.

## Run
**Everything except online play** works from any static server or by opening `index.html`.
**Online multiplayer** needs the bundled relay (it also serves the game):
```
cd dream-horror
npm install        # installs `ws`
node server.js     # http://localhost:8787  (set PORT=… to change)
```
Open `http://<host>:8787` on every machine, click **Void battle**, choose a side, enter the same room name and **Join online**.
Up to 8 pilots per room. The relay only forwards messages (no anti-cheat); hits are decided by the player who is hit.

Other ways to run the static game:
```
cd dream-horror
python3 -m http.server 8000     # then open http://localhost:8000
```
(Opening `index.html` directly also works.) Use headphones.

Debug: `index.html?debug#ch=2` jumps to a chapter (0 bedroom, 1 hallway, 5 Bureau, 2 house, 3 sleeper, 4 Verdant demo, 6 combat sessions, 7 daytime, 8 pirate dream, 9 void battle).
Add `seed=1234` to the query string to replay a specific dream session.

**The world and its story are in [`WORLD.md`](WORLD.md)**: the Oxygen Tax, inflation, the Concord Greening Loans that grow poor volunteers into crops, and Aurel's tinnitus resonance.

## Controls
WASD move · Shift run · mouse look (arrow keys also work) · **E** interact · **F** flashlight · hold **Q** close your eyes · hold **R** listen (tinnitus)

In the Oxygen Tax Bureau: click the buttons or press **1** approve · **2** deny · **3** refer.

## 2147: Poors, Fool Night and the space pirates
Timeline after 2100: the **Concord** was founded in 2100 (Year 47 = 2147). The Ressel family were engineers until the **2131 Automation Purge**.
They now live in **Poors**, a city bolted to the twilight boundary of **Fool Night**, defended only by Free Fleet pirates and mercenaries. See [`WORLD.md`](WORLD.md).

- **Daytime: the Ressels (menu button).** Plan a day from 06:00 to the 22:00 curfew:
  - **Jobs by level:** *low* scrap sorting (no skills), *medium* lathe orders and PCB repairs (need L1), *high* Spire Tower engineering contract (L2 in both, 50% pay without a licence).
  - **The bus:** departures every 20 min, fares by distance, strikes, fines. Or walk.
  - **Pharmacy and the alley:** licensed lung medicine, tinnitus drops, counterfeit medicine (40% chalk), *Wake* stimulants, *Hush* sedatives that silence tonight's echoes.
  - **Cooking:** a heat-control mini-game turns cheap ingredients (or the free, eerie Concord greens) into meals that cover the family's food.
  - **PCB bench:** route traces without crossing them, then **solder the joints**. Hold **Space** to heat the pad (keep the gauge in the green band), hold **F** to feed solder, release when the flow bar is full. Good joints pay more; a cold joint (fed on a cold pad), a burnt pad or a blob costs you.
  - **Lathe:** turn a shaft to size within tolerance. PCB and lathe both give XP and spare parts.
  - **PCB & soldering tutorial** (menu button, or the Brass Dock Workshop): a four-step guided lesson with a coach under the title: route a trace, the five rules of a good joint, one joint, a row of four pins, then an **exam without hints**. Passing earns the *Bench Basic* certificate (+2 PCB XP: PCB level 1, which unlocks PCB orders).
  - At 22:00 the money goes to the **household table** (one day of the family's costs), then Aurel dreams.
- **Dream: the Captain's Watch.** First-person on the deck of the void-galleon *Lullaby* in battle: fire the port cannons until the shield bursts, grapple the raider, cross the bridge, take the logbook.
- **Void battle (solo or online).** Top-down space naval combat at the Poors boundary. Pick **Poors Free Fleet** (pirates, salvage share) or **Concord Navy** (mercenary contract). Broadsides, boost, asteroids, a central station. **Cripple a ship and board it** (hold F). First fleet to 15 kills wins; the payout goes to the family purse. Boards and barrels you crafted give your ship faster reloads, tighter spread, more damage.

## New systems
- **Dream sessions:** each run rolls a seed with 1–5 strangeness modifiers (tilted horizon, child height, breathing walls, red tide, negative moon, double vision…). The seed is shown on the title screen, and **Reroll the dream** picks another.
- **Tinnitus resonance:** a constant ringing that rises with fear. Hold **R** to tune into it. Colour drains and the sound ducks, and **empathy echoes** of the people you processed appear. Press **E** on an echo to hear it (+sanity). There are 10 to find.
- **Waking: the Oxygen Tax Bureau:** a Papers, Please-style shift. Check permits, receipts, seals and Greening Loans against changing rules (two inflation hikes and Directive 7-C). Choices (citations, the mole) carry into the ending.

- **The household (end of shift):** pick a family member (Aurel, his mother Ilse with scarred lungs, his 9-year-old sister Nora) and decide what the money pays for: oxygen, food, medicine, plus rent. Wage + savings never cover everything at the inflated rate, so you choose who goes without, sign the Concord Greening Loan (+1200 ₵, collateral: you **and your dependants**), or plant M's seed by Nora's bed if you helped the mole. The choices change the dream: lines from your family in the Drowned House, a thinner dream if you skipped your own oxygen, and a different ending if you signed.
- **Combat sessions (2.5D, Hotline Miami × Superhot):** click **Combat sessions** on the title screen. A top-down neon raid on three floors of a Concord clinic. Everyone dies in one hit, including you. **Time moves only when you move:** standing still nearly freezes bullets, and shooting or swinging lets time run briefly. Pick up and throw pipes, pistols and shotguns, swing a melee weapon to slice incoming bullets, and chain kills for combos. Restart a floor instantly with **R**. Enemy weapons and random enemies vary with the dream-session seed. Grade at the end (S/A/B/C).
  Controls: WASD move · mouse aim · left click attack/shoot · right click or E throw / pick up · R restart · Esc pause.

## The dream
0. **The Bedroom**: wind the music box. Something watches from the dark and leaves when you look.
1. **The Hallway That Repeats**: a P.T.-style loop. The paintings and lights change each lap, doors slam behind you. Forward is not the way out.
   - **Waking: The Oxygen Tax Bureau**: Aurel's day job, between the hallway and the house.
2. **The Drowned House**: find the horse, the ball and the letter while the **Watcher** stalks you. It only moves when you aren't looking at it. Staring drains your grip. Closing your eyes restores it, but the Watcher advances faster.
3. **The Sleeper**: a long walk between statues that turn toward you whenever you look away, to a bed with someone already in it.

### Demo: The Verdant (plant-man monster)
Click **Demo: The Verdant** on the title screen (or open `index.html?debug#ch=4`).

*World:* the city's **Concord Program** used genetics to improve society: no hunger, no disease, no violence. Plant genes made
volunteers calm, cooperative and fed by light. Nobody asked what they were becoming. The **Verdant** is the result: a hunched plant-human with a
face inside an opening flower collar, glowing ribs and a pulsing seed pod, drifting spores and thorned arms.

*Behaviour (the opposite of the Watcher):* it is **phototropic**. With your flashlight on it grows toward you fast; in the dark it is slower, but darkness drains your grip.
Running is loud and attracts it. It stays rooted like an ordinary plant until you take the first page. Read all three program notes to open the hatch.

Sanity ("grip") shows as the small bar bottom-left and drives the image warp, grain, whispers, flashlight flicker and hallucinated figures at the edge of your vision.

`UE5_TUTOR_ROADMAP.md` maps each mechanic to Unreal Engine 5 C++ lessons.

`three.min.js` is vendored (three r160, MIT licence).

## Licensing
`three.min.js` (three.js, MIT) and the `ws` npm package (MIT) are the only third-party code; the game's art and audio are generated by code. Notices are in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
The game's **own** licence has not been chosen yet: see [`docs/LICENSING.md`](docs/LICENSING.md) for a comparison and templates, and run `npm run check:licenses` to verify compliance (it also runs in CI).

## Physics and quality
- **Reduced-order physics** (`physics.js`): the smallest model that feels right for each thing. Characters are circles with exact first-order velocity lag and sliding contacts; ships are planar rigid bodies (surge, sway, yaw) with quadratic drag and a keel; projectiles use swept tests so they cannot tunnel. The whole game advances in a **fixed 1/60 s step**, so behaviour does not depend on the frame rate.
- **Tests:** `npm run test:physics` (17 unit tests: frame-rate independence, terminal speed, momentum, restitution, sliding, tunnelling, stability). `npm test` also runs the licence check.
- **Reduced motion:** `?calm=1` or the operating system's "reduce motion" setting turns off camera roll, FOV kicks, shake and breathing walls.
- **Adaptive resolution:** the render scale lowers to protect the frame rate and recovers when there is headroom. `?quality=high` pins it.
- **Development log:** [`DEVLOG.md`](DEVLOG.md) records every request and what was done about it.

## The Tower raid: cyberpsychosis in Turin (Hotline-style combat)
Menu: **Torino: Arasaka Tower raid**, or the *Resistance contract* at the Arasaka Tower in the daytime hub. Four floors of one-hit-kill, real-time, top-down combat with guards who **see** (vision cones) and **hear** (gunshots), **doors** that stun, bats and thrown items that **knock down** so you can **execute**, combos and style scoring, and instant restart with **R**.
The "masks" are **cybernetic improvements** bought by Turin's rich (and by you at the Poors ripperdoc): Mantis blades, Optic grid, Reflex booster, Sandevistan burst, Subdermal plating. Each adds **cyberpsychosis**: glitches, body episodes that invert your controls, and a score multiplier for the risk.
Controls: WASD · mouse aim · LMB attack/shoot (click a downed guard to execute) · RMB or E throw / pick up · hold Space to look ahead · Shift dash (Sandevistan) · R restart · Esc pause. `npm run test:maps` validates the floors. See `WORLD.md` and `docs/LICENSING.md` (trademarks).

## The cast: archetypes as NPCs and mid-bosses
Every archetype is a person in the world, and each one is either an **NPC** or a **mid-boss**. NPCs (Ilse, Nora, the Foreman, M, Nonna Eufemia, Director Valtis) teach you a **boon** once you have shown them something; mid-bosses (Captain Vance on Floor 2, Dr. Santoro on Floor 3) and the Chairman are fought in the Tower raid, and hand over a boon when they fall. Seven boons, one giver each, saved in the browser. Full table, fights and how to add one: [`docs/ARCHETYPES.md`](docs/ARCHETYPES.md). `npm run test:archetypes` validates the cast.
Debug: `?debug&perks=gunnery,overclock#ch=10` starts the tower raid with chosen boons; chapter numbers can have two digits (`#ch=10`).
