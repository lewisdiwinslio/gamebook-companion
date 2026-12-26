const RULINGS = [
  ['Your equipment', 'You start with your sword, a backpack and 5 Gold Pieces, and no Provisions or lantern. Jerran gives you 30 Gold Pieces at the markets of Rimon.'],
  ['Poison', 'The guide keeps your POISON score. At 18 or more the toxins kill you, wherever you are.'],
  ['Numbers the book hides', 'Where the book tells you to add, take away, halve or multiply the number of the paragraph you are reading, or to work out a number, the guide offers it in the places where it applies once you have what it needs. Where you must work out a number yourself, the guide asks you to type it.'],
  ['Your light and fire', 'The guide counts your torches, skins of oil, Yokka Eggs and Firepowder. Your light is lit in the tomb at the start of the passage; when the book asks you to use or throw a fire source, the guide offers what you have left and crosses it off.'],
  ['Eating and potions', 'Out of a fight you may eat a meal (4 Stamina), drink a tot of the Healing Draught, the Anti-Poison or the Waters of Life whenever you like: they are offered among your choices.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const secN = c => num(c.g && c.g.sec);
const PZA = {29:13, 95:29, 175:95, 198:6, 333:47, 349:286, 364:34, 378:91, 346:20, 241:192, 121:60, 336:144};
const PZF = {29:361, 95:262, 175:262, 198:374, 333:161, 349:154, 364:null, 378:143, 346:null, 241:null, 121:107, 336:73};
const FIRE = ['Yokka Egg', 'Firepowder', 'Skin of oil', 'Torch'];
const fireList = (c, o) => { o = o || {}; const L = []; if(hasI(c, 'Yokka Egg') && !o.noEgg) L.push('Yokka Egg'); if(hasI(c, 'Firepowder') && !o.noFp) L.push('Firepowder'); if(hasI(c, 'Skin of oil') && !o.noOil) L.push('Skin of oil');
  if(hasI(c, 'Torch') && !o.noTorch && cnt(c, 'Torch') > (F0(c).torchLight ? 1 : 0)) L.push('Torch'); return L; };
const lightOK = c => hasI(c, 'Old Lamp') || hasI(c, 'Torch') || (hasI(c, 'Lantern') && hasI(c, 'Skin of oil'));
const goldItems = ['Golden ankh', 'Cobra Ring', 'Golden statue of Cracca', 'Golden key', 'Sun Talisman', 'Falcon Breastplate'];
const akh = c => { const F = F0(c); return {sk:13 + (F.oset ? 1 : 0) - num(F.akhSk), st:25 + (F.oset ? 3 : 0) - num(F.akhSt) - (F.sarcBroke ? 6 : 0)}; };
const pz = (k, q, need) => Object.assign(fn('pz', {key:k, q, need}), {to2:[String(PZA[k])]});
const thr = (k, o) => fn('thr', Object.assign({k}, o));
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), m = hasI(c, 'Alabaster Scarab') ? -1 : 0, t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}${m ? ' (the Alabaster Scarab takes 1)' : ''}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  lkA(c, s, h){ const r = h.roll(2), m = num(s.add) + (hasI(c, 'Alabaster Scarab') ? -1 : 0), t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0), ok = t <= num(c.st); h.rec(s.q, r, 6, 0, ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  jump292(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 6, ok = t <= num(c.st); h.rec('Leap the chasm: two dice and 6 against your Stamina', r, 6, 6, ok ? 'You make it' : 'Too short'); return ok ? [to(169)] : [to(332)]; },
  d6gold(c, s, h){ const r = h.roll(1); h.rec(s.q, r, 6, 0); c.gold = num(c.gold) + r[0]; h.say(c, `+${r[0]} Gold Pieces. Gold ${c.gold}.`); return []; },
  gems221(c, s, h){ const r = h.roll(1); h.rec('The handful of gems: one die and 2', r, 6, 2); const n = r[0] + 2; h.addItem(c, `Gems worth ${n} Gold Pieces`); return []; },
  /* poison */
  pois(c, s, h){ const F = F0(c); const b = num(F.pois); F.pois = s.set != null ? s.set : Math.max(0, b + num(s.n)); if(F.pois !== b) h.say(c, `POISON ${F.pois}${F.pois > b ? ' (+' + (F.pois - b) + ')' : ''}.`); if(F.pois >= 18) return [end('dead', 'Your POISON score has reached 18: the toxins in your blood kill you.')]; return []; },
  halfSt(c, s, h){ const n = Math.ceil(num(c.stI) / 2); h.chg(c, 'st', n, {why:s.why || 'the potion'}); return []; },
  waters355(c, s, h){ const F = F0(c); h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Waters of Life'}); h.chg(c, 'sk', 2, {why:'the Waters of Life'}); h.chg(c, 'lk', 2, {why:'the Waters of Life'}); F.pois = Math.floor(num(F.pois) / 2); h.say(c, `POISON ${F.pois}.`); return []; },
  eat1(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, `You eat a meal (${c.prov} left).`); h.chg(c, 'st', 4, {why:'a meal'}); return []; } h.chg(c, 'st', -num(s.lose), {why:'no meal to eat'}); if(num(c.st) <= 0) return [end('dead', 'Without food your strength gives out.')]; return []; },
  nextFight(c, s, h){ const F = F0(c); F._skNext = num(F._skNext) + num(s.n); return []; },
  sharp341(c, s, h){ const w = c.sorW; if(w){ w.atk = num(w.atk) + 1; h.say(c, `Your ${w.n} is sharper: +1 to your Attack Strength from now on.`); } return []; },
  /* the book's hidden numbers: a number typed and checked */
  pz(c, s, h){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:999, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a)].concat(PZF[s.key] ? [String(PZF[s.key])] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return f ? [to(f)] : [end('dead', 'You cannot work it out, and your quest fails here.')]; },
  ans29(c){ return [ch('‘How many hazards must a dead person face on the journey through the underworld?’', ['You know the answer: turn to that paragraph', [pz(29, 'How many hazards?')]], ['You do not know: say just anything', 361])]; },
  ans95(c){ return [ch('‘Who is the Ferryman of the Gods and Lord of Rivers?’', ['You know the name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(95, 'The name as a number')]], ['You do not know', 262])]; },
  ans175(c){ return [ch('‘Who designed and built the tomb of the evil one whom you seek?’', ['You know the name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(175, 'The name as a number')]], ['You do not know', 262])]; },
  ans198(c){ return [ch('‘Twice upon the door to knock, thrice upon the door unlock.’', ['You know how many times to knock: turn to that paragraph', [pz(198, 'How many knocks?')]], ['You do not know: press on into the tomb', 374])]; },
  ans333(c){ return [ch('Lopar’s riddle.', ['You know the answer: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(333, 'The answer as a number')]], ['You cannot solve it', 161])]; },
  ans349(c){ return [ch('The ghost’s problem of the pyramid of stone blocks.', ['Call out the answer (turn to that paragraph)', [pz(349, 'How many blocks?')]], ['You do not know, or do not want to waste time here', 154])]; },
  ans378(c){ return [ch('Brandishing the statuette has no effect. Can you invoke its power?', ['You know the god’s name: turn to its number (A = 1, B = 2 … Z = 26, added up)', [pz(378, 'The name as a number')]], ['You do not know it: draw your sword', 143])]; },
  map346(c){ const F = F0(c); return [ch('The carved map and its Djaratian inscription.', ['Translate the inscription (hieroglyphs: take 20 from this paragraph)', 326, 'f:hiero'], ['You know how many kilometres it is to the tomb: turn to that paragraph', [pz(346, 'How many kilometres?')]], ['You cannot work it out', [end('dead', 'You have no idea where to look for the tomb, and many will suffer the Curse of Akharis.')]])]; },
  sun241(c){ const F = F0(c); return [ch('Charms against the Mummies.', ['You are wearing a Sun Talisman: turn to its rays multiplied by eight', [pz(241, 'Rays times eight')], () => hasI(c, 'Sun Talisman') && !F.sunUsed], ['Fight them with fire', 18, 'fireAny'], ['Fight them with your sword', 51])]; },
  falcon121(c){ return [ch('A demonic jackal-spirit forms in the smoke.', ['You have a Falcon Breastplate: turn to the number of its feathers', [pz(121, 'How many feathers?')], 'has:Falcon Breastplate'], ['You have not', 107, '!has:Falcon Breastplate'])]; },
  ankh336(c){ return [ch('The statue of Sithera comes to life.', ['You have an ankh: turn to its precious stones multiplied by twelve', [pz(336, 'Stones times twelve')], 'has:Golden ankh'], ['You do not have an ankh', 73, '!has:Golden ankh'])]; },
  key364(c){ const k = hasI(c, 'Golden key') || hasI(c, 'Large Bronze Key'); return [ch('The ornate door with its golden lock.', ['You have a key: turn to the number of hieroglyphs inscribed on it', [pz(364, 'How many hieroglyphs?')], () => k], ['You have no key', [end('dead', 'No amount of force will move the great stone door: at the last hurdle you have failed.')]])]; },
  /* paragraphs reached by the rules of 6, 27, 133 and 150 */
  sphinx290(c){ return [ch('The Sphinx speaks to you in ancient Djaratian.', ['You understand it (the Wisdom of Khunam: add 30)', 320, 'f:khunam'], ['You do not', 262, '!f:khunam'])]; },
  ghost319(c){ return [ch('The ghost mumbles over and over in ancient Djaratian.', ['You understand it (the Wisdom of Khunam: add 30)', 349, 'f:khunam'], ['Leave the ghost to its mumblings', 154])]; },
  fangs254(c){ return [ch('The Fangs of Sithera: the spiked roof descends!', ['You know the way out (halve the number of this paragraph)', 127, 'f:fangs'], ['Ram one of the doors', 188], ['Try to jam the descending ceiling', 66], ['Search for a release mechanism', 362])]; },
  fangs362(c){ return [{t:'luck', q:'Search for the release: Test your Luck', y:[fn('skT', {q:'And Test your Skill', y:[to(127)], n:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')]})], n:[fn('skT', {q:'And Test your Skill (you must be both Lucky and successful)', y:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')], n:[end('dead', 'The spiked roof crushes you in the Fangs of Sithera.')]})]}]; },
  /* Lopar, Rhehotep and Cranno */
  lopar194(c){ const F = F0(c), o = []; F.l194 = F.l194 || {};
    if(hasI(c, 'Papyrus Scroll') && !F.l194.s) o.push(['Show him the Papyrus Scroll (its five columns times thirty)', [flag('l194', Object.assign({}, F.l194, {s:1})), to(150)]]);
    if(hasI(c, 'Statuette of a god') && !F.l194.g) o.push(['Show him the statuette (its nine bands times thirty)', [flag('l194', Object.assign({}, F.l194, {g:1})), to(270)]]);
    if(hasI(c, 'Golden ankh') && !F.l194.a) o.push(['Show him the golden cross (its twelve stones times thirty)', [flag('l194', Object.assign({}, F.l194, {a:1})), to(360)]]);
    o.push(['Lie down beside the fire and sleep', 76]); return [ch('Which of your items will you show Lopar? (He can tell you more only of an item with a number.)', ...o)]; },
  rhe286(c){ const F = F0(c), q = F.rheQ || [], n = q.length; if(n >= 2) return [note('You have asked Rhehotep two questions.'), to(225)];
    const L = [['Guards and monsters in the tomb', 101], ['Traps you may encounter', 27], ['Charms you might need', 133], ['The Cult of the Cobra', 334], ['Akharis', 365]].filter(x => !q.includes(x[1]));
    return [ch(`Ask Rhehotep about one of these (${n === 0 ? 'two questions' : 'one more'}).`, ...L.map(x => [x[0], [flag('rheQ', q.concat([x[1]])), to(x[1])]]))]; },
  cranno339(c){ const F = F0(c), GIVE = ['Brass Telescope', 'Healing Draught', 'Oil of Lotus', 'Crystal Pyramid'];
    const PICK = [['Papyrus Scroll', 74], ['Carved Bone Horn', 128], ['Old Lamp', 354], ['Statuette of a god', 312], ['Large Bronze Key', 224], ['Sealed Black Bottle', 265]];
    if(num(F.crPick) > 0){ const o = PICK.filter(p => !hasI(c, p[0]) && !(F.crGot || []).includes(p[0])).map(p => [p[0], [fn('crGet', {n:p[0]}), to(p[1])]]); return [ch(`Choose ${F.crPick === 2 ? 'two items' : 'one more item'} from Cranno’s collection.`, ...o)]; }
    const g = GIVE.filter(x => hasI(c, x)), o = [];
    if(!F.crDone) for(const x of g) o.push([`Trade your ${x} for two of his items`, [fn('crGive', {n:x})]]);
    o.push(['Thank Cranno and leave the Theatre of the Gods', 8]); return [ch(F.crDone ? 'You have traded with Cranno.' : 'Cranno would swap two of his pieces for a Brass Telescope, a Healing Draught, some Oil of Lotus or a Crystal Pyramid.', ...o)]; },
  crGive(c, s, h){ const F = F0(c); if(s.n === 'Healing Draught') delete F.tots; h.dropItem(c, s.n); F.crDone = 1; F.crPick = 2; F.crGot = []; return [fn('cranno339')]; },
  crGet(c, s, h){ const F = F0(c); h.addItem(c, s.n); F.crPick = num(F.crPick) - 1; F.crGot = (F.crGot || []).concat([s.n]); if(s.n === 'Old Lamp') F.lampOil = 1; return []; },
  /* the markets of Rimon */
  shop112(c){ const F = F0(c), o = [], g = num(c.gold); if(!F.jer112){ return [gold(30), flag('jer112'), note('Jerran hands you a bag of 30 Gold Pieces.'), fn('shop112')]; }
    const B = (lab, p, steps, ok) => { if(ok !== false && g >= p) o.push([`${lab} (${p} gp)`, [gold(-p)].concat(steps, [fn('shop112')])]); };
    B('Rope and Grapple', 3, [item('Rope and Grapple')], !hasI(c, 'Rope and Grapple'));
    B('A meal of Provisions', 1, [prov(1)]);
    B('Lantern and a skin of oil', 2, [item('Lantern', 'Skin of oil')], !hasI(c, 'Lantern'));
    B('Another skin of oil', 1, [item('Skin of oil')], hasI(c, 'Lantern'));
    B('Healing Draught (three tots)', 5, [item('Healing Draught'), flag('tots', 3)], !hasI(c, 'Healing Draught'));
    B('Anti-Poison', 4, [item('Anti-Poison'), flag('bAP')], !F.bAP);
    B('Brass Telescope', 5, [item('Brass Telescope'), flag('bBT')], !F.bBT);
    B('Firepowder', 4, [item('Firepowder'), flag('bFP')], !F.bFP);
    B('A torch', 1, [item('Torch'), {t:'count', k:'bT'}], num(F.bT) < 3);
    o.push(['Look at the more unusual wares of the richer merchants', 15, () => num(c.gold) > 0]);
    o.push(['Leave the market and set off on your quest', 242]);
    return [ch(`The markets of Rimon. You have ${g} Gold Pieces.`, ...o)]; },
  shop15(c){ const g = num(c.gold), o = [], W = [['Oil of Lotus', 4, 155], ['Two Yokka Eggs', 6, 291], ['Sandworm’s Tooth', 6, 328], ['Alabaster Scarab', 7, 41], ['Crystal Pyramid', 5, 209]];
    for(const [n, p, s] of W){ const nm = n === 'Two Yokka Eggs' ? 'Yokka Egg' : n; if(g >= p && !F0(c)['b15' + s]) o.push([`${n} (${p} gp)`, [gold(-p), flag('b15' + s)].concat(n === 'Two Yokka Eggs' ? [item('Yokka Egg', 'Yokka Egg')] : n === 'Oil of Lotus' || n === 'Alabaster Scarab' || n === 'Crystal Pyramid' ? [] : [item(nm)], [to(s)])]); }
    o.push(['Leave the market and set out on your quest', 242]); return [ch(`The merchants’ rarer wares. You have ${g} Gold Pieces.`, ...o)]; },
  /* fire */
  burnClear(c, s, h){ const F = F0(c); const x = hasI(c, 'Skin of oil') ? 'Skin of oil' : 'Torch'; h.dropItem(c, x); F.burned22 = 1; h.say(c, `You use a ${x} to clear the way.`); return []; },
  useFire(c, s, h){ const L = fireList(c); if(!L.length) return []; if(L.length === 1){ h.dropItem(c, L[0]); h.say(c, `You use: ${L[0]}.`); return []; }
    return [ch('Which fire source will you use?', ...L.map(x => [x, [drop(x)]]))]; },
  useFire81(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); if(L.length === 1){ h.dropItem(c, L[0]); return []; } return [ch('Which will you use?', ...L.map(x => [x, [drop(x)]]))]; },
  thr(c, s, h){ const F = F0(c), k = s.k, n = num(F[k + 'N']), dn = num(F[k + 'K']); const L = fireList(c, {noTorch:!!s.noTorch});
    if(dn >= n) return A(s.all);
    if(!L.length) return [note('You have no fire sources left to throw.')].concat(A(s.rest));
    return [ch(`${s.who || 'Foes'} destroyed by fire: ${dn} of ${n}. Throw a fire source at the next?`, ...L.map(x => [`Throw a ${x}`, [drop(x), fn('skT', {q:`Your ${x}: Test your Skill`, y:[{t:'count', k:k + 'K'}, note('It bursts into flames and is destroyed.')], n:[note('You miss.')]}), thr(k, s)]]), ['Stop throwing', A(s.rest)])]; },
  fire18(c){ const F = F0(c); F.mumN = 15 - num(F.mumK0); F.mumK = 0;
    return [ch('Fire against the Mummy horde.', ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(138)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('mum', {who:'Mummies', all:[fn('mumFold'), to(138)], rest:[fn('mumFold'), to(138)]})], () => fireList(c).length > 0], ['Give up fire', 138])]; },
  mumFold(c){ const F = F0(c); F.mumK0 = num(F.mumK0) + num(F.mumK); F.mumK = 0; return []; },
  sun192(c, s, h){ const F = F0(c); F.sunUsed = 1; return [{t:'roll', d:'1d6+2', k:'_sun', q:'The Sun Talisman’s beam: one die and 2 Mummies destroyed', tbl:[[1, 99, [fn('sun192b')]]]}]; },
  sun192b(c, s, h){ const F = F0(c); F.mumK0 = num(F.mumK0) + num(F._sun); h.say(c, `${F._sun} Mummies burst into flames.`); return [ch('The talisman’s power is spent.', ['Attack the rest with fire', 18, 'fireAny'], ['Attack with your sword', 51])]; },
  mum138(c, s, h){ const F = F0(c), n = Math.max(0, 15 - num(F.mumK0)), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; const out = [note(`${n} Mummies are left to fight, one at a time.`)];
    for(let i = 0; i < n; i++) out.push(fight(foe(`Mummy ${i + 1 + 15 - n}`, 9, 12), Object.assign({rounds:9, after:236}, tw ? {skMod:-1, dmg:4} : {})));
    out.push(to(367)); return out; },
  fire25(c){ const F = F0(c); F.anN = 3; F.anK = 0;
    return [ch('Fire against the mummified animals.', ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(163)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('an', {who:'Animals', all:[to(147)], rest:[to(163)]})], () => fireList(c).length > 0])]; },
  anim163(c, s, h){ const F = F0(c), k = num(F.anK), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; delete F.anK; delete F.cobraBit;
    const all = [foe('Jackal Mummy', 5, 5), foe('Tiger Mummy', 8, 8), foe('Cobra Mummy', 6, 4)].slice(k); if(!all.length) return [to(147)];
    return [fight(all, Object.assign({mode:'all', front:2, onWound:'cobra163', win:[fn('cobra163w'), to(147)]}, tw ? {skMod:-1, dmg:4} : {}))]; },
  fire269(c){ return [{t:'roll', d:'1d6+2', k:'mumN', q:'How many Mummies stand in your way: one die and 2'}, fn('fire269b')]; },
  fire269b(c){ const F = F0(c); F.mumK = 0; F.m325 = 1;
    return [ch(`${num(F.mumN)} Mummies stand in your way.`, ['Fight with a torch (−1 Attack Strength, 4 damage a wound)', [flag('torchW'), to(325)], 'has:Torch'], ['Throw fire sources at them, one by one', [thr('mum', {who:'Mummies', all:[ch('You break through the Mummies’ ranks.', ['Run to the shrines', 295], ['Run to the Temple of Sithera', 395])], rest:[to(325)]})], () => fireList(c).length > 0])]; },
  mum325(c, s, h){ const F = F0(c); if(!F.m325) return [{t:'roll', d:'1d6+2', k:'mumN', q:'How many Mummies you must get past: one die and 2'}, fn('mum325b')]; return [fn('mum325b')]; },
  mum325b(c, s, h){ const F = F0(c), n = num(F.mumN), k = num(F.mumK), tw = F.torchW && hasI(c, 'Torch'); delete F.torchW; delete F.m325; delete F.mumK;
    const L = [['Ancient Mummy', 7, 9], ['Festering Mummy', 8, 8], ['Denu of Tezra', 8, 10], ['Lord Sarroth', 9, 12], ['Zoth-Lar', 9, 11], ['Crowned Mummy', 8, 11], ['Decayed Mummy', 7, 10], ['Ptahnem the Mighty', 10, 12]].slice(k, n);
    const out = L.map(x => fight(foe(x[0], x[1], x[2]), Object.assign({rounds:9, after:399}, tw ? {skMod:-1, dmg:4} : {})));
    out.push(ch('You make good your escape before they can come back to life.', ['To the shrines', 295], ['To the black pyramid', 395])); return out; },
  /* the swarm, the asps and other harms */
  swarmFire108(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you throw?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]})]]))]; },
  preFire(c, s, h){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you use first?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]})]]), ['Use nothing more', []]), to(s.to)]; },
  preDmg(c, s, h){ return [{t:'roll', d:'1d6', k:'_pre', q:'The damage it does: one die', tbl:[[1, 6, [fn('preDmg2')]]]}]; },
  preDmg2(c, s, h){ const F = F0(c); F.preDmg = num(F.preDmg) + num(F._pre); h.say(c, `${F._pre} from its Stamina when the fight begins.`); return []; },
  asps99(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('The asps: one die and 1 bites', r, 6, 1); h.chg(c, 'st', -n, {why:`${n} snake bites`}); if(num(c.st) <= 0) return [end('dead', 'The venomous asps kill you.')]; return [fn('pois', {n:Math.floor(n / 2)}), to(186)]; },
  asps111(c, s, h){ const o = [];
    if(fireList(c, {noEgg:1, noFp:1}).length) o.push(['Clear a safe path with fire again (a skin of oil or a torch)', [fn('burnClear'), to(54)]]);
    o.push(['Run for it through the asps', [fn('asps111b')]]); return [ch('Back across the asps’ nest.', ...o)]; },
  asps111b(c, s, h){ const r = h.roll(1); h.rec('The asps’ bites: one die', r, 6, 0); h.chg(c, 'st', -r[0], {why:'snake bites'}); if(num(c.st) <= 0) return [end('dead', 'The venomous asps kill you.')]; return [fn('pois', {n:Math.floor(r[0] / 2)}), to(54)]; },
  scroll186(c){ return [ch('Scorpions crawl over the scroll in the iron box.', ['Take the scroll (Test your Skill)', [fn('skT', {q:'Lift out the scroll: Test your Skill', y:[to(200)], n:[{t:'roll', d:'1d6', k:'_sc', q:'The scorpions sting: one die, halved and rounded up', tbl:[[1, 6, [fn('sc186')]]]}]})]], ['Leave the scroll and leave the room', 111])]; },
  sc186(c, s, h){ return [fn('pois', {n:Math.ceil(num(F0(c)._sc) / 2)}), to(200)]; },
  eggs49(c, s, h){ const n = cnt(c, 'Yokka Egg'); for(let i = 0; i < n; i++) h.dropItem(c, 'Yokka Egg'); return [{t:'stD', d:n + 'd6', q:`${n} Yokka Egg${n > 1 ? 's' : ''} hatch on you: ${n} dice of damage`, why:'the fiery Yokka Birds'}, to(202)]; },
  waters64(c, s, h){ return [{t:'roll', d:'1d6', k:'_w64', q:'The Waters of Life burn Akharis: one die', tbl:[[1, 6, [fn('w64b')]]]}]; },
  w64b(c, s, h){ const F = F0(c); F.akhSt = num(F.akhSt) + num(F._w64); h.say(c, `Akharis loses ${F._w64} Stamina.`); return [to(215)]; },
  akhAdd(c, s, h){ const F = F0(c); F.akhSk = num(F.akhSk) + num(s.sk); F.akhSt = num(F.akhSt) + num(s.st); h.say(c, `Akharis: Skill −${s.sk}, Stamina −${s.st}.`); return []; },
  jars118(c, s, h){ const F = F0(c), n = cnt(c, 'Earthenware jar'); for(let i = 0; i < n; i++) h.dropItem(c, 'Earthenware jar'); F.akhSt = num(F.akhSt) + n; F.akhSk = num(F.akhSk) + Math.floor(n / 2); h.say(c, `You smash ${n} jar${n > 1 ? 's' : ''}: Akharis Stamina −${n}${n >= 2 ? `, Skill −${Math.floor(n / 2)}` : ''}.`);
    return [ch('While Akharis is weakened:', ['Attack him with fire', 330], ['Use the Waters of Life', 64, 'has:Waters of Life'], ['Use a charm against him', 85], ['Try to remove his death-mask', 293], ['Try to destroy the sarcophagus', 257], ['Use your sword', 97])]; },
  sarc257(c, s, h){ const a = akh(c); return [fight(foe('Akharis', a.sk, a.st), {rounds:4, after:[fn('sarcB')], win:336})]; },
  sarcB(c, s, h){ const F = F0(c), a = akh(c); F.akhSt = num(F.akhSt) + Math.max(0, a.st - num(F._foeSt)); h.say(c, 'You get past Akharis and run up the dais steps to the sarcophagus.');
    return [ch('How will you destroy the sarcophagus?', ['Use your Firepowder', [drop('Firepowder'), to(373)], 'has:Firepowder'], ['Push it off the dais (four dice against your Stamina)', [fn('d3st', {dice:4, q:'Push the sarcophagus: four dice against your Stamina', y:373, n:97})]])]; },
  mask293(c, s, h){ const a = akh(c); return [fight(foe('Akharis', a.sk, a.st), {skMod:-3, noDmg:1, onRound:'mask293r', flee:{to:[fn('mask293q')], free:1, label:'Give up trying for the death-mask'}, win:336})]; },
  mask293r(c, st, f, h){ const as = f.as; if(as && as.rnd === f.rnd && as.you - as.them[0] >= 3) return [to(203)]; },
  mask293q(c){ return [ch('Another method.', ['Try to destroy the sarcophagus', 257], ['Attack Akharis with your sword', 97])]; },
  scorp242(c){ return [fight([foe('Giant Scorpion (left claw)', 10, 10), foe('Giant Scorpion (right claw)', 10, 10)], {mode:'all', shared:1, key:'sc242', foeAt:{v:22, to:[fn('sc242m')]}, win:345})]; },
  sc242m(c, s, h){ const F = F0(c); F._mid = F._mid || {}; F._mid.sc242 = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; if(!(F._foeSts || []).some(x => x > 0)){ delete F._mid.sc242; return [to(345)]; } h.say(c, 'An Attack Strength of 22: the Scorpion grabs you.'); return [to(137)]; },
  ret242(c){ return [to(242)]; },
  lance102(c, s, h){ const r = h.roll(4), y = r[0] + r[1] + num(c.sk), t = r[2] + r[3] + 7; h.rec('The charge: your Attack Strength, then the old man’s (Skill 7)', r, 6, 0, y > t ? 'You are faster' : y < t ? 'He is faster' : 'The same: again'); h.say(c, `You ${y}, the old man ${t}.`); F0(c).fernAtt = 1; return y > t ? [to(10)] : y < t ? [to(211)] : [fn('lance102')]; },
  caarth307(c, s, h){ const r = h.roll(4), y = r[0] + r[1] + num(c.sk), t = r[2] + r[3] + 10; h.rec('The fireball: your Attack Strength, then the sorcerer’s (Skill 10)', r, 6, 0, y > t ? 'You are faster' : y < t ? 'He is faster' : 'The same: again'); h.say(c, `You ${y}, the sorcerer ${t}.`); return y > t ? [to(267)] : y < t ? [to(335)] : [fn('caarth307')]; },
  lightUse(c, s, h){ const F = F0(c); if(hasI(c, 'Old Lamp')){ h.say(c, 'You light the Old Lamp.'); return []; } if(hasI(c, 'Lantern') && hasI(c, 'Skin of oil')){ h.dropItem(c, 'Skin of oil'); h.say(c, 'You light your lantern: one skin of oil used.'); return []; } if(hasI(c, 'Torch')){ F.torchLight = 1; h.say(c, 'You light a torch to see by.'); } return []; },
  cyc181(c){ const o = [];
    if(hasI(c, 'Firepowder') || hasI(c, 'Yokka Egg')) o.push(['Throw Firepowder or a Yokka Egg', [fn('preFire1')]]);
    if(!o.length) o.push(['Throw rocks at it', [fn('skT', {q:'Throw a rock: Test your Skill', y:[{t:'roll', d:'1d6', q:'Where the rock hits: one die', tbl:[[6, 6, [to(199)]], [1, 5, [fn('cycPre', {n:2}), to(248)]]]}], n:[note('You miss, but you attract its attention.'), to(248)]})]]);
    return [ch('Distract the Cyclops.', ...o)]; },
  preFire1(c){ const L = ['Firepowder', 'Yokka Egg'].filter(x => hasI(c, x)); return [ch('Which will you throw?', ...L.map(x => [x, [drop(x), fn('skT', {q:`Throw the ${x}: Test your Skill`, y:[fn('preDmg', {n:'1d6'})], n:[note('You miss.')]}), to(248)]]))]; },
  cycPre(c, s, h){ const F = F0(c); F.preDmg = num(F.preDmg) + num(s.n); return []; },
  pyr283(c){ const p = hasI(c, 'Crystal Pyramid'); return [{t:'roll', d:p ? '1d6+1' : '1d6', q:`The power of the pyramid: one die${p ? ', adding 1 for your Crystal Pyramid' : ''}`, tbl:[[1, 2, [to(327)]], [3, 4, [to(392)]], [5, 99, [to(341)]]]}]; },
  snap272(c){ return [{t:'roll', d:'1d6+6', k:'_sn', q:'How many Snapperfish: one die and 6, halved and rounded up'}, fn('snap272b')]; },
  snap272b(c, s, h){ const n = Math.ceil(num(F0(c)._sn) / 2); h.say(c, `${n} Snapperfish attack.`); const out = []; for(let i = 0; i < n; i++) out.push(fight(foe(`Snapperfish ${i + 1}`, 6, 2), {postRound:'snap'}));
    out.push(R6([[1, 3, 287], [4, 6, 69]], 'You go on: roll one die')); return out; },
  snap280(c){ return [fight(foe('First Snapperfish', 6, 2), {skMod:-1, postRound:'snap'}), fight(foe('Second Snapperfish', 6, 2), {skMod:-1, postRound:'snap'}), fight(foe('Third Snapperfish', 6, 3), {skMod:-1, postRound:'snap'}), to(4)]; },
  climb391(c){ const fail = k => [flag('climbF', k), to(279)];
    return [fn('skT', {q:'The climb, first stretch: Test your Skill', y:[fn('skT', {q:'The climb, second stretch: Test your Skill', y:[fn('skT', {q:'The climb, last stretch: Test your Skill', y:[to(333)], n:fail(3)})], n:fail(2)})], n:fail(1)})]; },
  fall279(c){ const k = num(F0(c).climbF) || 1; return [to(k === 1 ? 17 : k === 2 ? 93 : 207)]; },
  jar3(c){ return [ch('A small earthenware jar holds a bundle of preserving bandages.', ['Take the earthenware jar', [item('Earthenware jar')]], ['Leave it', []])]; },
  jar36(c){ return [ch('The cultist’s earthenware jar holds a mummified object.', ['Take the earthenware jar', [item('Earthenware jar')]], ['Leave it', []])]; },
  croc48(c){ const F = F0(c); if(!F.croc48){ return [flag('croc48'), fight([foe('First Crocodile', 8, 7), foe('Second Crocodile', 7, 8)], {skMod:-1, win:287})]; }
    return [R6([[1, 3, [fight(foe('Crocodile', 8, 7), {skMod:-1, win:287})]], [4, 5, [fight([foe('First Crocodile', 8, 7), foe('Second Crocodile', 7, 8)], {skMod:-1, win:287})]], [6, 6, [to(287)]]], 'More crocodiles guard these corridors: roll one die')]; },
  caarth50w(c, s, h){ const L = c.g.lastFight || {}; if(!num(L.lost)){ h.chg(c, 'lk', 1, {why:'no harm from the Caarth'}); return [to(231)]; } return [R6([[6, 6, 158], [1, 5, 231]], 'The Caarth’s venom: roll one die')]; },
  cobra163w(c, s, h){ return F0(c).cobraBit ? [fn('pois', {n:1})] : []; },
  golemLk(){ return []; },
  /* fight hooks (onRound, onWound, postRound) */
  poisOnce(c, st, f, r, h){ if(st._p1) return null; st._p1 = 1; const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `The poisoned blade: POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  pois1(c, st, f, r, h){ const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  pois2(c, st, f, r, h){ const F = F0(c); F.pois = num(F.pois) + 2; h.say(c, `The terrible bite: POISON ${F.pois}.`); if(F.pois >= 18){ c.st = 0; h.say(c, 'Your POISON score has reached 18: the toxins kill you.'); } return null; },
  cobra163(c, st, f, r, h){ const p = f.pend || {}; const x = f.foes.find(y => y.id === p.from); if(x && /Cobra/.test(x.n)) F0(c).cobraBit = 1; return null; },
  gripR(c, st, f, h){ if(!f._free && f.wonRow >= 2){ f._free = 1; h.say(c, 'You break free of the strangling grip: from now on you can wound him.'); } },
  row177(c, st, f, h){ const L = f.last; for(const x of f.foes){ if(L && L.t === 'hit' && L.id === x.id){ x._rw = x._rp === f.rnd - 1 ? num(x._rw) + 1 : 1; x._rp = f.rnd; if(x._rw >= 2 && x.st > 0){ x.st = 0; h.say(c, `Two rounds in a row: the spell breaks and ${x.n} collapses into bones.`); } } } },
  one363(c, st, f, h){ if(f.foes.some(x => x.st <= 0)) return [to(214)]; },
  sting202(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'Polearm or sting? Roll one die (5 or 6, the sting)', n:1}; return null; }
    if(r[0] >= 5){ const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `The sting: POISON ${F.pois}.`); if(F.pois >= 18) return {end:[end('dead', 'Your POISON score has reached 18.')]}; } return null; },
  strangle227(c, st, f, r, h){ const L = f.last;
    if(!r){ if(st._held && L && L.t === 'hit'){ st._held = 0; h.say(c, 'You strike and break free of its grip.'); return null; }
      if(st._held){ h.chg(c, 'st', -st._held, {why:'the strangling grip'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Tomb Stalker strangles you.')]}; return null; }
      if(f.lostRow >= 2 && !st._held) return {label:'The Tomb Stalker grabs your neck: one die of damage', n:1}; return null; }
    st._held = r[0]; h.chg(c, 'st', -r[0], {why:'the strangling grip'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Tomb Stalker strangles you.')]}; return null; },
  bite268(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:`The Death Spider’s bite: two dice against your POISON of ${num(F0(c).pois)}`, n:2}; return null; }
    if(r[0] + r[1] <= num(F0(c).pois)) return {end:[to(59)]}; const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(F.pois >= 18) return {end:[end('dead', 'Your POISON score has reached 18.')]}; return null; },
  tail306(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Giant Lizard: roll one die (6, its tail)', n:1}; return null; }
    if(r[0] === 6){ h.chg(c, 'st', -2, {why:'the lizard’s tail'}); h.say(c, 'It knocks you over; while you get up it strikes unopposed.'); h.chg(c, 'st', -2, {why:'an unopposed strike'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Giant Lizards kill you.')]}; } return null; },
  tongue324(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Rasaur: roll one die (4 to 6, its tongue)', n:1}; return null; }
    if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the poison tongue'}); const F = F0(c); F.pois = num(F.pois) + 1; h.say(c, `POISON ${F.pois}.`); if(num(c.st) <= 0 || F.pois >= 18) return {end:[end('dead', 'The Rasaur kills you.')]}; } return null; },
  drain359(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'Amentut clutches at you: roll one die (6, he drains you)', n:1}; return null; }
    if(r[0] === 6){ h.chg(c, 'st', -1, {why:'Amentut', init:1}); h.chg(c, 'sk', -1, {why:'Amentut', init:1}); f.foes[0].st += 1; h.say(c, `You age; Amentut feeds: his Stamina ${f.foes[0].st}.`); if(num(c.st) <= 0) return {end:[end('dead', 'Amentut drains the last of your life.')]}; } return null; },
  snap(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound') return {label:'The Snapperfish bite: roll one die (4 to 6, 3 damage)', n:1}; return null; }
    if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the deep bite'}); if(num(c.st) <= 0) return {end:[end('dead', 'The Snapperfish tear you apart.')]}; } return null; },
  scales(c, st, f, r, h){ const L = f.last; if(!r){ if(L && L.t === 'wound' && L.d > 0) return {label:'Your scales: roll one die (5 or 6, 1 less damage)', n:1}; return null; }
    if(r[0] >= 5){ c.st = num(c.st) + 1; h.say(c, `Your scales turn the edge: 1 less. Stamina ${c.st}.`); } return null; }
};
const EDGED = /Cultist|Fernandez|Caarth|Trapper|Temple Guard|Skeletal Guard|Accursed|High Priestess/;
const book0 = {id:'ff:59', sys:'ff', title:'Curse of the Mummy', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:5, prov0:0,
  rulings:[
    {k:'r242', q:'The page that begins paragraph 242 is missing from this copy of the book.', why:'The next page carries its end: a Giant Scorpion turns from Jerran’s body to attack you, and the fight.', a:'The guide gives the fight as printed', b:'The guide gives the fight as printed'},
    {k:'r177', q:'Paragraph 177: two consecutive Attack Rounds won “against either” Demonic Servant breaks its spell.', why:'With both fighting you at once, the book does not say whether the two rounds must be won against the same one.', a:'Two rounds in a row against the same Servant', b:'Two rounds in a row against the same Servant'},
    {k:'r355', q:'Paragraph 355: the Waters of Life “reduce your POISON total by half”.', why:'The book does not say how to round an odd number.', a:'Rounded down (you keep the smaller half)', b:'Rounded down (you keep the smaller half)'}],
  kit:['Backpack'], weapon:'Sword',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], lkA:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], jump292:() => ['Leap the chasm: two dice and 6 against your Stamina', 2, ''],
    d6gold:(c, st) => [st.q, 1, ''], gems221:() => ['The gems: one die and 2', 1, ''], asps99:() => ['The asps: one die and 1 bites', 1, ''], asps111b:() => ['The asps’ bites: one die', 1, ''],
    lance102:() => ['The charge: your Attack Strength, then the old man’s', 4, ''], caarth307:() => ['The fireball: your Attack Strength, then the sorcerer’s', 4, '']},
  kitText:'Your sword, a backpack and 5 Gold Pieces. No Provisions, lantern or POISON yet.',
  startLine:'A narrow back street of Rimon, with Jerran Farr.',
  onRoll(c){ const F = F0(c); F.pois = 0; c.gold = 5; c.prov = 0; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; },
  test(c, t){ const F = F0(c);
    if(t === 'light') return lightOK(c); if(t === 'fireAny') return fireList(c).length > 0 || hasI(c, 'Torch'); if(t === 'fireClear') return hasI(c, 'Skin of oil') || cnt(c, 'Torch') > (F.torchLight ? 1 : 0);
    if(t === 'fire62' || t === 'fire108' || t === 'fire139') return hasI(c, 'Firepowder') || hasI(c, 'Yokka Egg');
    if(t === 'fire135') return fireList(c).length > 0; if(t === 'charm103') return true; if(t === 'noneOf85') return !hasI(c, 'Bronze Rattle') && !hasI(c, 'Iron Wand') && !hasI(c, 'Book of the Dead');
    if(t === 'goldAny') return num(c.gold) > 0 || goldItems.some(x => hasI(c, x)) || inv(c).some(x => /^Gems worth/.test(x));
    if(t === 'canFire') return lightOK(c) || fireList(c).length > 0;
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1;
    if(num(F.preDmg) && f.foes[0]){ f.foes[0].st -= F.preDmg; h.say(c, `Your earlier blow: ${f.foes[0].n} −${F.preDmg}.`); delete F.preDmg; }
    if(F.wine){ delete F.wine; f.skB = num(f.skB) + 1; h.say(c, 'The restorative wine: +1 to your Attack Strength in this fight.'); }
    if(st.fightStart === 'boulder316' && F.b316){ delete F.b316; st.youPhase = {rounds:1, mod:-2}; }
    if(st.fightStart === 'akh97'){ const a = akh(c); f.foes[0].sk = a.sk; f.foes[0].st = a.st; f.foes[0].st0 = a.st; h.say(c, `Akharis: Skill ${a.sk}, Stamina ${a.st}.`); }
    if(['21', '50'].includes(sec)) st.onWound = 'poisOnce'; if(sec === '34'){ st.foeDmg = 3; st.onWound = 'pois2'; } if(['222', '240'].includes(sec)) st.onWound = 'pois1';
    if(F.scales && !st.postRound && f.foes.some(x => EDGED.test(x.n))) st.postRound = 'scales'; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg'){ if(st.grip && f && !f._free) return 0; if(st.fightStart === 'golem143') return 1; return v; }
    if(kind === 'foeDmg'){ let d = v; if(F.tough && !st.noArmor) d -= 1; return Math.max(0, d); }
    return v; },
  fightActs(c, st, f){ const A2 = [], L = f.last; if(st.fightStart === 'golem143' && L && L.t === 'hit' && !L.luck && (f.foes[0] || {}).st > 0)
      A2.push({label:'Test your Luck on that wound: Lucky, 1 more point off the Golem', n:2, run:(c, f, r, h) => { L.luck = 1; const t = r[0] + r[1] + (hasI(c, 'Alabaster Scarab') ? -1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ f.foes[0].st -= 1; h.say(c, `Lucky (${t}): 2 points in all. Golem Stamina ${Math.max(0, f.foes[0].st)}.`); } else h.say(c, `Unlucky (${t}): only the 1 point.`); return null; }});
    const x0 = f.foes.find(y => y.st > 0);
    if(f.rnd === 0 && x0 && !st._thrown) for(const it of ['Yokka Egg', 'Firepowder']) if(hasI(c, it)) A2.push({label:`Throw ${it === 'Yokka Egg' ? 'a Yokka Egg' : 'your Firepowder'} at ${x0.n} before the battle (Test your Skill; on a hit, one die of damage)`, n:3, hint:'The first two dice are the Test of Skill, the third the damage.', run:(c, f, r, h) => { st._thrown = 1; h.dropItem(c, it); const t = r[0] + r[1]; if(t <= num(c.sk)){ x0.st -= r[2]; if(st.shared) f.foes.forEach(y => { y.st = x0.st; }); h.say(c, `${t}: a hit. ${x0.n} −${r[2]}, Stamina ${Math.max(0, x0.st)}.`); } else h.say(c, `${t}: a miss.`); return null; }});
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && num(F.tots) > 0) o.push([`Drink a tot of the Healing Draught (half your Initial Stamina; ${F.tots} left)`, [flag('tots', num(F.tots) - 1), fn('halfSt', {why:'the Healing Draught'})].concat(num(F.tots) === 1 ? [drop('Healing Draught')] : [])]);
    if(num(F.pois) > 0 && hasI(c, 'Anti-Poison')) o.push(['Drink the Anti-Poison (POISON −4)', [drop('Anti-Poison'), fn('pois', {n:-4})]]);
    if(hasI(c, 'Waters of Life') && c.g.sec !== '355') o.push(['Drink the Waters of Life', [drop('Waters of Life'), callTo(355)]]);
    if(hasI(c, 'Sealed Black Bottle') && F.smoke) o.push(['Break the seal of the black bottle and open it', [to(398)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['POISON', `${num(F.pois)} (18 kills)`]]; if(num(F.tots)) r.push(['Healing Draught', `${F.tots} tot${F.tots > 1 ? 's' : ''}`]);
    const k = ['khunam', 'fangs', 'hiero', 'rhe133'].filter(x => F[x]).map(x => ({khunam:'Wisdom of Khunam (+30)', fangs:'Fangs of Sithera (halve)', hiero:'Hieroglyphs (−20)', rhe133:'Hidden room (−100)'})[x]); if(k.length) r.push(['Know', k.join('; ')]);
    if(F.scales) r.push(['Scales', 'edged blows: 5–6 takes 1 less']); if(F.tough) r.push(['Toughened skin', '1 less from each wound']); if(F.cranno) r.push(['Notes', 'Cranno’s Warning']);
    if(F.oset || F.akhSt || F.akhSk || F.sarcBroke){ const a = akh(c); r.push(['Akharis', `Skill ${a.sk}, Stamina ${a.st}`]); } return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['211'].s.unshift(flag('fernAtt'));
S['204'].s.unshift(flag('inTomb'));
const T2M = {croc48:['287'], shop112:['15', '242'], shop15:['155', '291', '328', '41', '209', '242'], cranno339:['74', '128', '354', '312', '224', '265', '8'], lopar194:['150', '270', '360', '76'], rhe286:['101', '27', '133', '334', '365', '225'],
  fire18:['138'], fire25:['163', '147'], fire269:['325', '295', '395'], mum138:['236', '367'], mum325:['399', '295', '395'], anim163:['147'], sun192:['18', '51'], sun241:['192', '18', '51'], falcon121:['60', '107'], ankh336:['144', '73'], key364:['34'],
  sphinx290:['320', '262'], ghost319:['349', '154'], fangs254:['127', '188', '66', '362'], fangs362:['127'], map346:['326', '20'], ans29:['13', '361'], ans95:['29', '262'], ans175:['95', '262'], ans198:['6', '374'], ans333:['47', '161'], ans349:['286', '154'], ans378:['91', '143'],
  scroll186:['200', '111'], asps99:['186'], asps111:['54'], eggs49:['202'], waters64:['215'], jars118:['330', '64', '85', '293', '257', '97'], sarc257:['336', '373', '97'], mask293:['203', '336', '257', '97'], scorp242:['137', '345'], sc242m:['137', '345'], ret242:['242'],
  lance102:['10', '211'], caarth307:['267', '335'], jump292:['169', '332'], cyc181:['199', '248'], pyr283:['327', '392', '341'], snap272:['287', '69'], snap280:['4'], climb391:['333', '279'], fall279:['17', '93', '207'], caarth50w:['231', '158'], d3st:[], swarmFire108:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff59 = book0;
})();
