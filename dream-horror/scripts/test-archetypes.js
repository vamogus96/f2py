#!/usr/bin/env node
'use strict';
/* The cast: every archetype is an NPC, a mid-boss or a boss; every perk has exactly one giver; built bosses exist on their tower floor. */
const A = require('../archetypes.js'), MAPS = require('../hotline-maps.js');
const errs = A.validate(MAPS); errs.forEach(m => console.error('FAIL  ' + m));
if (!errs.length) { const c = r => A.cast.filter(a => a.role === r && a.status === 'built').length; console.log(`ok    ${A.cast.length} archetypes: ${c('npc')} NPCs, ${c('midboss')} mid-bosses, ${c('boss')} boss built; ${A.cast.filter(a => a.status === 'planned').length} planned`); console.log(`ok    all ${A.PERKS.length} perks are given by exactly one archetype`); }
process.exit(errs.length ? 1 : 0);
