# Archetypes: the cast of Hollow Lullaby

**Every archetype is a person in the world, and each one is either an NPC or a mid-boss (or the final boss).** They come from the story (`WORLD.md`) and each one is wired to a real mechanic.
- An **NPC** is met in the daytime hub (or the Bureau). They teach you something, but only once you have shown them something.
- A **mid-boss** is fought in the Tower raid. When defeated, they hand over a boon.
- A **boon** is a perk with a real effect in one mode. There are seven, and each is held by exactly one archetype. Boons are saved in the browser and kept between runs.

Data: `archetypes.js` (validated by `npm run test:archetypes`: roles, one giver per perk, bosses present on their floor).

## NPCs (6)

| Archetype | Character | Where | How to earn the boon | Boon |
|---|---|---|---|---|
| **The Caregiver** | **Ilse Ressel**, Aurel's mother | The flat | Cook a meal and have her licensed medicine ready, the same day | **Kitchen wit**: cooking band +5, licensed medicine −25% |
| **The Innocent** | **Nora Ressel**, 9 | The flat | Once a day, sit with her (30 min) | **Comfort**: stress −25 now, +10% sanity at tonight's dream |
| **The Mentor** | **The Foreman** | Brass Dock Workshop | Pass the soldering tutorial | **Steady hands**: soldering band 46–84 °C, lathe tolerance +0.1 |
| **The Trickster** | **M (Ruta Vey)** | Poors Market | Buy from the alley dealer twice | **Low profile**: guards see 15% less far, your noise carries 30% less |
| **The Sage** | **Nonna Eufemia**, the Cartographer of Echoes | Poors Market (tinnitus clinic) | Hear two echoes in your dreams | **Resonance**: listening costs no sanity, echoes restore 50% more |
| **The Ruler** | **Director Valtis** | The Bureau of Breath | Finish a shift with at most one citation | **By the book**: citations cost half, +40 wage |

Each NPC has three lines: what they say when you are not ready, when they teach you, and when you come back. NPCs never fight: they are the world's memory of you.

## Mid-bosses and boss (3 built, 2 planned)

| Archetype | Character | Where | Fight | Boon |
|---|---|---|---|---|
| **The Warrior** | **Captain Orsolya Vance**, Head of Security | Tower, Floor 2 (Trading Floor) | Two armour plates. Shotgun volleys. A charge with a **0.6 s telegraph**, then she is stunned for 0.9 s: that is your opening. Faster after the first plate | **Gunnery**: +1 barrel and +1 board on the ship, weapons cycle 10% faster |
| **The Magician** | **Dr. Santoro**, the Improvement Surgeon | Tower, Floor 3 (Improvement Suites) | Two plates. **Blinks** every 3 s to a spot 6–9 units from you; fires fans of three; **summons a psycho** each time he loses a plate (two at most) | **Overclock**: psychosis multiplier ÷150, dash 1.4 s, episodes begin at 60% |
| **The Tyrant** | **The Chairman** | Tower, Floor 4 (Roof Garden), final boss | Three plates. Fans of 5, then 7, then 9 bullets. 0.9 s invulnerability after each plate | None: the tower falls silent, the Resistance pays |
| *The Shadow* (planned) | The Watcher | Drowned House exit | Today a roaming stalker; planned as a boss: the part of Aurel that does not blink | planned |
| *The Devourer* (planned) | The Matriarch | Greenhouse | Planned: a huge Verdant that grows seedlings toward your flashlight | planned |

Design rule for every boss: **one tell, one counter, one opening**. The Warrior's tell is the red telegraph and the counter is to sidestep, which stuns her. The Magician's tell is the purple flash, and the counter is to break line of sight. The Chairman's tell is the bullet fan, and the counter is to use the gaps between fans.

## The patterns behind them

| Pattern | Who | What the game uses it for |
|---|---|---|
| Caregiver | Ilse | The cost of care: she hides her cough and skips her medicine |
| Innocent | Nora | What is at stake: *why do the plants have faces?* |
| Mentor | The Foreman | Craft is how you survive: soldering, lathe, certificates |
| Trickster | M | Truth through illegality: the seed, the note, the door |
| Sage | Nonna Eufemia | The ringing is not an illness: it is a map |
| Ruler | Director Valtis | Rules as weather: you obey them or you become them |
| Warrior | Captain Vance | Force that serves whoever pays |
| Magician | Dr. Santoro | Transformation as a product: Improvements |
| Tyrant | The Chairman | The owner of every Improvement; the shadow of the Concord |

## Other threats (not archetypes, but roles)
Every enemy has one tell and one counter.

| Enemy | Role | Tell | Counter |
|---|---|---|---|
| The Watcher | The Stalker | Silence when seen; scraping when not | Keep it in view, or close your eyes and run |
| The Verdant | The Gentle Predator | Glowing ribs; spores | Darkness slows it, light speeds it |
| Pistol guard | The Soldier | Cone; one shot after a delay | Break line of sight, door ambush |
| Bat guard | The Brute | Rush and wind-up | Door, thrown item, execution |
| Shotgun heavy | The Bruiser | Slow, wide spread | Corners, close in fast |
| Blade-runner | The Assassin | Red telegraph, then a lunge | Sidestep, then it is stunned |
| Optic sniper | The Marksman | Cyan laser, long aim | Break the line, or rush in |
| Psycho | The Berserker | Erratic zigzag | Door, melee, don't run in a line |

## For developers
- Add an archetype: add it to `archetypes.js`; for an NPC give it a day location and an unlock rule in `day.js` (`NPC_OK`); for a mid-boss add a map symbol and plates, and behaviour in `hotline.js`. `npm run test:archetypes` checks the rest.
- Boons are read anywhere with `HL.perk('name')`, granted with `HL.grantPerk(perk, who, text)`, and saved under `localStorage['hl-perks']`.
- Debug: `?debug&perks=gunnery,overclock#ch=10` starts the tower raid with those boons.
