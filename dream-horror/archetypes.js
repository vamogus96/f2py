/* HOLLOW LULLABY — ARCHETYPES: THE CAST.
   Every archetype is a person in the world, and is either an NPC or a (mid-)boss:
     · an NPC is met in the day hub (or the Bureau) and TEACHES you something once you have shown them something: a boon (perk)
     · a mid-boss is fought in the Tower raid (or a dream) and, when defeated, hands over a boon
   A boon is a perk with a real effect in one mode. Each of the seven perks is held by exactly one archetype.
   Pure data so Node can validate it (scripts/test-archetypes.js).
   Perks (implemented where noted):
     steadyHands  day.js      soldering band +8 °C wider, lathe tolerance +0.1
     kitchenWit   day.js      cooking green band +5 wider, licensed medicine costs 25% less
     byTheBook    game.js     Bureau: citations cost half, +40 wage
     gunnery      naval.js    +1 barrel and +1 board on the ship;  hotline.js  weapons cycle 10% faster
     overclock    hotline.js  psychosis score multiplier uses /150, dash cooldown 1.4 s; episodes begin at 60%
     lowProfile   hotline.js  guards see 15% less far and the player's noise carries 30% less
     resonance    game.js     listening to the ringing (R) costs no sanity, echoes restore 50% more */
(function (root) {
  'use strict';
  const PERKS = ['steadyHands', 'kitchenWit', 'byTheBook', 'gunnery', 'overclock', 'lowProfile', 'resonance'];
  const LOCS = ['home', 'market', 'shop', 'yard', 'tower', 'docks', 'bureau'];
  /* where: { mode:'day', loc } | { mode:'bureau' } | { mode:'tower', floor } | { mode:'dream', chapter }.  status: built | planned */
  const CAST = [
    // ───────── NPCs ─────────
    { id: 'caregiver', name: 'Ilse Ressel', title: "The Caregiver: Mother's Hands", role: 'npc', status: 'built', pattern: 'The Caregiver', where: { mode: 'day', loc: 'home' }, perk: 'kitchenWit',
      story: 'Aurel\'s mother. Scarred lungs from the pumps, a cough she hides, a recipe book she never wrote down.', how: 'Cook a meal and have her licensed medicine ready, in the same day.',
      boon: 'Kitchen wit: cooking is forgiving and the licensed medicine is cheaper.',
      lines: { locked: 'Ilse: "I don\'t need medicine. Cook something first, love."', grant: 'Ilse: "Hold the pot like this. Heat is a conversation, not a shout."', again: 'Ilse coughs into her sleeve and smiles. "You already know, love."' } },
    { id: 'innocent', name: 'Nora Ressel', title: 'The Innocent: The Girl Who Draws Plants', role: 'npc', status: 'built', pattern: 'The Innocent', where: { mode: 'day', loc: 'home' }, perk: null, effect: 'comfort',
      story: 'Aurel\'s sister, nine years old. She draws plants on the wall where the window used to be and asks why the plants in the posters have faces.', how: 'Once a day, sit with her (30 min).',
      boon: 'Comfort: stress down now, and tonight\'s dream starts with more sanity.',
      lines: { grant: 'Nora shows you a drawing: a tree with a door in it. "That one is for you."', again: 'Nora is asleep on the floor, still holding the crayon.' } },
    { id: 'mentor', name: 'The Foreman', title: 'The Mentor: Brass Dock', role: 'npc', status: 'built', pattern: 'The Mentor', where: { mode: 'day', loc: 'shop' }, perk: 'steadyHands',
      story: 'Runs the Brass Dock workshop. Hires by the order, pays by the part, and judges a person by their joints.', how: 'Pass the PCB and soldering tutorial and earn the Bench Basic certificate.',
      boon: 'Steady hands: a wider soldering band and a more forgiving lathe.',
      lines: { locked: 'Foreman: "Come back when you have the certificate. I don\'t teach hands that shake."', grant: 'Foreman: "Breathe out as you feed the wire. There. Steady hands."', again: 'The Foreman grunts without looking up. "Keep the tip clean."' } },
    { id: 'trickster', name: 'M (Ruta Vey)', title: "The Trickster: The Mole's Hands", role: 'npc', status: 'built', pattern: 'The Trickster', where: { mode: 'day', loc: 'market' }, perk: 'lowProfile',
      story: 'The Resistance courier: forged permits, warm seeds, doors that were never locked.', how: 'Buy from the alley dealer twice. M\'s people watch who does.',
      boon: 'Low profile: guards see less far, and your noise carries less.',
      lines: { locked: 'A stranger at the alley mouth: "Do business first. People who only look get nothing."', grant: 'M, quietly: "Walk like you belong, and shut doors softly. That\'s all of it."', again: 'M tips an imaginary hat and is gone.' } },
    { id: 'sage', name: 'Nonna Eufemia', title: 'The Sage: The Cartographer of Echoes', role: 'npc', status: 'built', pattern: 'The Sage', where: { mode: 'day', loc: 'market' }, perk: 'resonance',
      story: 'An old woman at the tinnitus clinic who draws maps of the sounds her patients hear, and says they are all the same map.', how: 'Hear two echoes in your dreams first (hold R while asleep).',
      boon: 'Resonance: listening costs no sanity, and echoes restore more.',
      lines: { locked: 'Nonna Eufemia: "You haven\'t listened yet. Sleep. Listen. Then come."', grant: 'Nonna Eufemia: "Do not fight the ringing. Tune it. It is only people asking to be heard."', again: 'Nonna Eufemia hums at exactly your pitch.' } },
    { id: 'ruler', name: 'Director Valtis', title: 'The Ruler: Bureau of Breath', role: 'npc', status: 'built', pattern: 'The Ruler', where: { mode: 'bureau' }, perk: 'byTheBook',
      story: 'Runs the Bureau of Breath. Believes in rules the way other people believe in weather.', how: 'Finish a Bureau shift with at most one citation.',
      boon: 'By the book: citations cost half, and the wage is higher.',
      lines: { grant: 'Director Valtis, at the end of your shift: "One citation, or none. Stay by the book, inspector."' } },
    // ───────── mid-bosses and bosses ─────────
    { id: 'warrior', name: 'Captain Orsolya Vance', title: 'The Warrior: Head of Security', role: 'midboss', status: 'built', pattern: 'The Warrior', where: { mode: 'tower', floor: 2 }, sym: 'W', plates: 2, perk: 'gunnery',
      story: 'Ex-Navy, now the Trading Floor\'s head of security. Two armour plates, a shotgun, and a charge you can see coming.', how: 'Defeat her on Floor 2.',
      boon: 'Gunnery: a stronger ship and faster weapon cycling.', pattern_: 'Shotgun volleys; telegraphed charge (0.6 s), then she is stunned for 0.9 s. Break a plate with each opening.',
      lines: { grant: 'Vance, on one knee: "Good. You fight like someone who has a family to feed. Take my gunnery."' } },
    { id: 'magician', name: 'Dr. Santoro', title: 'The Magician: The Improvement Surgeon', role: 'midboss', status: 'built', pattern: 'The Magician', where: { mode: 'tower', floor: 3 }, sym: 'M', plates: 2, perk: 'overclock',
      story: 'The surgeon of the Improvement Suites. Has installed more of himself than any client. Blinks across the floor and calls his failures back to fight for him.', how: 'Defeat him on Floor 3.',
      boon: 'Overclock: more score from psychosis, a faster dash, and episodes that begin sooner.', pattern_: 'Blinks every 3 s; fires purple fans; a psycho joins each time he loses a plate (two at most).',
      lines: { grant: 'Santoro, fading: "I could have fixed you. Everyone is fixable. Take the overclock: it is yours now, and so is the bill."' } },
    { id: 'tyrant', name: 'The Chairman', title: 'The Tyrant: Roof Garden', role: 'boss', status: 'built', pattern: 'The Tyrant', where: { mode: 'tower', floor: 4 }, sym: 'C', plates: 3, perk: null,
      story: 'Owns the patents on every Improvement. More plating than flesh. The only man in Turin with a garden nobody was grown into.', how: 'Defeat him on the roof (final boss).',
      boon: 'The tower falls silent. The Resistance pays.', pattern_: 'Three plates; fans of 5, then 7, then 9 bullets; invulnerable for 0.9 s after each plate.',
      lines: { grant: 'The Chairman: "I improved everyone." The lift goes down.' } },
    { id: 'shadow', name: 'The Watcher', title: 'The Shadow: The Thing in the Water', role: 'midboss', status: 'planned', pattern: 'The Shadow', where: { mode: 'dream', chapter: 2 }, perk: null,
      story: 'Today the Drowned House stalker. Planned as a mid-boss: the part of Aurel that does not blink.', how: 'Planned.', boon: 'Planned.', pattern_: 'Planned: becomes a boss fight in the Drowned House exit.', lines: {} },
    { id: 'devourer', name: 'The Matriarch', title: 'The Devourer: The Greenhouse Mother', role: 'midboss', status: 'planned', pattern: 'The Great Mother (shadow)', where: { mode: 'dream', chapter: 4 }, perk: null,
      story: 'Planned: the first volunteer, grown too large, who keeps every Verdant that follows the light.', how: 'Planned.', boon: 'Planned.', pattern_: 'Planned: a huge Verdant that grows seedlings toward your flashlight.', lines: {} },
  ];
  const byId = id => CAST.find(a => a.id === id) || null;
  function validate(MAPS) {
    const errs = [], ids = new Set(), perks = {};
    CAST.forEach(a => {
      ['id', 'name', 'title', 'role', 'status', 'pattern', 'where', 'story', 'how', 'boon', 'lines'].forEach(k => { if (a[k] == null) errs.push(`${a.id}: missing ${k}`); });
      if (ids.has(a.id)) errs.push(`duplicate id ${a.id}`); ids.add(a.id);
      if (!['npc', 'midboss', 'boss'].includes(a.role)) errs.push(`${a.id}: role must be npc, midboss or boss (got ${a.role})`);
      if (!['built', 'planned'].includes(a.status)) errs.push(`${a.id}: bad status`);
      if (a.perk) { if (!PERKS.includes(a.perk)) errs.push(`${a.id}: unknown perk ${a.perk}`); (perks[a.perk] = perks[a.perk] || []).push(a.id); }
      if (a.status !== 'built') return;
      if (a.role === 'npc') {
        if (a.where.mode === 'day' && !LOCS.includes(a.where.loc)) errs.push(`${a.id}: unknown location ${a.where.loc}`);
        if (!a.lines.grant) errs.push(`${a.id}: an NPC needs a grant line`);
        if (!a.perk && !a.effect) errs.push(`${a.id}: an NPC must give a perk or an effect`);
      } else {
        if (a.where.mode !== 'tower') errs.push(`${a.id}: built bosses live in the tower`);
        if (!a.sym || !(a.plates > 0)) errs.push(`${a.id}: a boss needs a map symbol and plates`);
        if (MAPS) { const f = MAPS.FLOORS[a.where.floor - 1]; if (!f) errs.push(`${a.id}: floor ${a.where.floor} does not exist`); else if (f.map.join('').split(a.sym).length !== 2) errs.push(`${a.id}: floor ${a.where.floor} must contain exactly one '${a.sym}'`); }
        if (a.role === 'midboss' && !a.perk) errs.push(`${a.id}: a built mid-boss must hand over a perk`);
      }
    });
    PERKS.forEach(p => { const who = perks[p] || []; if (who.length !== 1) errs.push(`perk ${p} must be given by exactly one archetype (found ${who.length})`); });
    return errs;
  }
  const API = { PERKS, LOCS, cast: CAST, byId, validate };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.HLArch = API;
})(typeof window !== 'undefined' ? window : globalThis);
