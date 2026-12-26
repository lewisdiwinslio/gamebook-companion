const RULINGS = [
  ['Sewer Snake (193)', 'This scan cuts off the Sewer Snake’s STAMINA at the page edge. The guide uses STAMINA 7, its score in the Fighting Fantasy bestiary, with the SKILL 6 the book shows.'],
  ['Your equipment', 'You start with a sword, a lantern and tinderbox, a backpack, and Gold Pieces equal to two dice plus 12 (less 1 for the ale you drank). You have no Provisions at first: you may eat a meal (4 Stamina) at any time except in a fight, offered among your choices once you have some.'],
  ['Time', 'The guide keeps the Time Elapsed box: each time the book says to add Hours, they are added, and where the book asks how long you have taken, the guide checks it.'],
  ['Words and numbers', 'The guide notes each word you are told to write down, and the number you are told to note before you go into the jungle; where the book sends you back to that number, the guide offers it.'],
  ['Hidden numbers', 'Where the book asks you to work out a number (a password, a name, a puzzle) and turn to it, the guide asks you to type it once you have what it needs.'],
  ['Spells and gear', 'A spell you learn, and the Bazaar’s and the markets’ items, are offered where they apply: before a fight, in it, or among your choices.']
];
const UNDEAD = /Zombie|Velyarde|Chiller|Jolly Roger|Bloodthirsty Bat|Spirit-Beast|Quezkari|Golem/;
const WEAPONS = ['Sword', 'Cutlass', 'Rusty cutlass', 'Blade Leaf', 'Pirate’s sword'];
const PZA = {177:96, 247:129, 257:90, 333:38, 361:8, 364:121, 372:275};
const PZF = {177:345, 247:269, 257:null, 333:132, 361:177, 364:223, 372:329};
const NOTED = ['385', '397', '164'];
const JUNGLE = {2:53, 3:371, 4:320, 5:2, 6:245, 7:332, 8:37, 9:85, 10:198};
const BOARD = [['Lose 3 points', -3], ['3 points', 3], ['No score', 0], ['2 points', 2], ['Miss a spin', 'miss'], ['Lose 5 points', -5], ['5 points', 5], ['1 point', 1], ['Miss a spin', 'miss'], ['4 points', 4], ['Lose all points', 'zero'], ['Double your score', 'dbl']];
const SHOP42 = [['Ivory Lion Charm', 7, 301], ['Shark’s Teeth Bracelet', 5, 170], ['Magical Compass', 9, 59], ['Potion of Giant-Strength', 8, 374], ['Lock of Elvin’s Hair', 6, 165], ['Carved Darkwood Armband', 4, 399]];
const SHOP351 = [['Rope', 1], ['Cutlass', 8], ['Throwing Dagger', 3], ['Chainmail Coat', 6], ['Flask of Grog', 3], ['Poison Antidote', 4], ['Gas-Globes', 6]];
const fnx = {
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n), fn('pick', {items:L.filter(x => x !== n)})]]), ['Take nothing more', []])]; },
  lkT(c, s, h){ const r = h.roll(2), m = hasI(c, 'Lock of Elvin’s Hair') ? -1 : 0, t = r[0] + r[1] + m, ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, m, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}${m ? ' (the Lock of Elvin’s Hair takes 1)' : ''}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s, h){ const F = F0(c); if(F.trueskill){ delete F.trueskill; h.say(c, 'Trueskill: you pass without rolling.'); return A(s.y); } return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c); if(F.trueskill){ delete F.trueskill; h.say(c, 'Trueskill: you pass without rolling.'); return A(s.y); } const mod = num(s.mod) + (hasI(c, 'Chainmail Coat') ? 1 : 0), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d2st(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), ok = s.eqY ? t < num(c.st) || t === num(c.st) : t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  lion248(c){ return [fn('d3st', {dice:hasI(c, 'Ivory Lion Charm') ? 2 : 3, y:[to(82)], n:[to(62)], q:hasI(c, 'Ivory Lion Charm') ? 'The phantasms: two dice (the Ivory Lion Charm) against your Stamina' : 'The phantasms: three dice against your Stamina'})]; },
  noted(c, s, h){ const n = num(F0(c).note); if(!n){ h.say(c, 'You have no number noted.'); return [end('dead', 'You have lost your way.')]; } return [to(n)]; },
  /* words and choices */
  words83(c){ const F = F0(c), n = ['wEtarip', 'wRohcna', 'wYeknod', 'wDesruc'].filter(k => F[k]).length; return [ch(`Words of the list you have: ${n}.`, ['None', 119, () => n === 0], ['One or two', 40, () => n >= 1 && n <= 2], ['Three or four', 27, () => n >= 3])]; },
  info334(c){ const F = F0(c); return [ch('Where will you look for information?', ['The taverns and inns', 150, '!v150'], ['The Gambling Pits', 303, '!v303'], ['The markets', 365, '!v365'], ['The Temple Quarter', 315, '!v315'], ['Governor Montargo', 103, '!v103'], ['Look for the pirates’ secret base', 51])]; },
  offer14(c, s, h){ const n = Math.max(1, Math.min(num(c.gold), num(F0(c).offer))); c.gold = num(c.gold) - n; h.say(c, `You offer ${n} Gold Piece${n > 1 ? 's' : ''}. Gold ${c.gold}.`); return []; },
  bribe61(c, s, h){ const n = Math.min(num(c.gold), num(F0(c).bribe)); if(n < 5){ h.say(c, `You offer ${n} Gold Piece${n === 1 ? '' : 's'}.`); return [to(22)]; } c.gold = num(c.gold) - n; h.say(c, `You give the guard ${n} Gold Pieces. Gold ${c.gold}.`); return [to(195)]; },
  pz(c, s){ const a = PZA[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:400, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a)].concat(PZF[s.key] ? [String(PZF[s.key])] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return f ? [to(f)] : [end('dead', 'You have no idea where the Virago was headed, and Cinnabar escapes you.')]; },
  bone177(c){ const F = F0(c), bone = F.useBone && hasI(c, 'Nightdeath'); return [ch('What weapon are you using?', ['The bone sword, and you know how to awaken it: turn to its name as a number (A = 1 … Z = 26)', [fT('pz', {key:177, q:'The name as a number'}, ['96', '345'])], () => bone && (F.v23 || F.v277)], ['Your weapon cannot be awakened', 345])]; },
  pass247(c){ const F = F0(c); return [ch('‘Paasswoord…’', ['Say a password (as a number, A = 1 … Z = 26)', [fT('pz', {key:247, q:'The password as a number'}, ['129', '269'])], () => !!(F.crossbones || hasI(c, 'Parchment: ‘Leviathan’'))], ['You know no password', 269])]; },
  coord257(c){ const F = F0(c); return [ch('‘Do you know where the Virago was headed?’', ['Subtract the easterly distance from the southerly and turn to it', [fT('pz', {key:257, q:'Southerly minus easterly'}, ['90'])], () => !!(F.south460 && F.v156)], ['You have no idea', [end('dead', 'There is nothing you can do to follow Cinnabar: you have failed in your quest.')]])]; },
  /* the jungle encounters */
  jungle192(c, s, h){ const F = F0(c), seen = F.jseen || (F.jseen = {}); for(let i = 0; i < 30; i++){ const r = h.roll(2), t = r[0] + r[1]; h.rec('A jungle encounter: two dice', r, 6, 0); if(t >= 11){ h.say(c, `${t}: no encounter.`); return [fT('noted', {}, NOTED)]; } const n = JUNGLE[t]; if(!seen[n]){ seen[n] = 1; h.say(c, `${t}: an encounter.`); return [to(n)]; } h.say(c, `${t}: already met; you roll again.`); } return [fT('noted', {}, NOTED)]; },
  r279(c, s, h){ const r = h.roll(1); h.rec('The way through the marsh: one die', r, 6, 0); if(r[0] <= 4) return [flag('note', 397), to(192)]; return [to(359)]; },
  doubles295(c, s, h){ const i = num(s.i) || 1, r = h.roll(2); h.rec(`The crumbling path: roll ${i} of 4`, r, 6, 0, r[0] === r[1] ? 'A double' : ''); if(r[0] === r[1]) return [to(272)]; if(i < 4) return [Object.assign(fn('doubles295', {i:i + 1}), {to2:['272', '363']})]; return [to(363)]; },
  slope114(c, s, h){ const r = h.roll(1); h.rec('The slope: one die', r, 6, 0); h.chg(c, 'st', -r[0], {why:'cuts and bruises'}); if(r[0] === 6) h.chg(c, 'sk', -1, {why:'the fall'}); if(num(c.st) <= 0) return [end('dead', 'The fall kills you.')]; return []; },
  pan339(c, s, h){ const r = h.roll(1); h.rec('Scalding water: one die and 1', r, 6, 1); h.chg(c, 'st', -(r[0] + 1), {why:'scalding water'}); if(r[0] === 6) h.chg(c, 'sk', -1, {why:'scalding water'}); if(num(c.st) <= 0) return [end('dead', 'The scalding water kills you.')]; return []; },
  half300(c, s, h){ const n = Math.floor(num(c.st) / 2); h.chg(c, 'st', -n, {why:'the shipwreck'}); return []; },
  sprite384(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, 'The sprite steals a meal.'); } return inv(c).length ? [{t:'lose', n:1, q:'The sprite steals one of your items'}] : []; },
  antidote180(c, s, h){ const F = F0(c); F.antidote = Math.max(0, num(F.antidote) - 1); h.say(c, `Poison Antidote: ${F.antidote} tot${F.antidote === 1 ? '' : 's'} left.`); return []; },
  anti235(c, s, h){ const F = F0(c), v = num(F._venom); delete F._venom; if(v > 0 && num(F.antidote) > 0) return [ch(`The tails’ venom cost you ${v} Stamina.`, ['Drink a tot of Poison Antidote (recover half)', [fn('antiTot', {n:Math.floor(v / 2)})]], ['Do not', []])]; return []; },
  anti292(c, s, h){ return fnx.anti235(c, s, h); },
  antiTot(c, s, h){ const F = F0(c); F.antidote = Math.max(0, num(F.antidote) - 1); h.chg(c, 'st', num(s.n), {why:'the Poison Antidote'}); return []; },
  fortune178(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `The Infusion of Fate: Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  nosword258(c, s, h){ c.sorW = null; h.say(c, 'Without your sword: −3 to your Attack Strength until you find another weapon.'); return []; },
  sword371(c){ return c.sorW ? [] : [ch('You have lost your sword.', ['Take one of the pirates’ swords', [item('Pirate’s sword'), fn('wield', {n:'Pirate’s sword'})]], ['Do not', []])]; },
  wield(c, s, h){ c.sorW = {n:s.n, atk:0, dmg:2, sword:true, edge:true}; h.say(c, `You fight with the ${s.n.toLowerCase()} now.`); return []; },
  bone251(c, s, h){ F0(c).useBone = 1; h.say(c, 'You fight with the bone sword: +1 Attack Strength against Undead, spirits and magical creatures.'); return []; },
  spell5(c){ return [ch('Learn one spell.', ...[['Fortune’s Favour', 'fortune'], ['Trueskill', 'trueskill'], ['Voodoo Vexer', 'vexer'], ['Insect Repellent', 'insect']].map(([n, k]) => [`Learn ${n}`, [flag('sp_' + k)], () => !['fortune', 'trueskill', 'vexer', 'insect'].some(x => F0(c)['sp_' + x])]), ['You have learned one already', [], () => ['fortune', 'trueskill', 'vexer', 'insect'].some(x => F0(c)['sp_' + x])])]; },
  /* shops */
  shop42(c){ const L = SHOP42.filter(([n]) => !hasI(c, n)); return [ch('The Talismonger’s wares. Once you have made your purchases, turn to 200.', ...L.map(([n, p, sec]) => [`Buy the ${n} (${p} Gold Pieces): turn to ${sec}`, [gold(-p), item(n), to(sec)], 'gold>=' + p]), ['Buy nothing more: turn to 200', [to(200)]])]; },
  shop351(c){ const F = F0(c), L = SHOP351.filter(([n]) => !hasI(c, n)); return [ch('The market stalls.', ...L.map(([n, p]) => [`Buy ${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), item(n)].concat(n === 'Poison Antidote' ? [flag('antidote', 3)] : n === 'Gas-Globes' ? [flag('globes', 3)] : n === 'Cutlass' ? [fn('armIf', {n:'Cutlass'})] : []).concat([fn('shop351')]), 'gold>=' + p]), ['Buy a meal of Provisions (1 Gold Piece)', [gold(-1), prov(1), fn('shop351')], 'gold>=1'], ['Buy nothing more', []])]; },
  armIf(c, s, h){ if(!c.sorW) return fnx.wield(c, s, h); return []; },
  /* the games */
  arrow346(c, s, h){ const F = F0(c); F.ar = {pos:0, score:0, left:3, miss:0}; return [fn('spin346')]; },
  spin346(c, s, h){ const F = F0(c), A2 = F.ar; if(A2.miss){ A2.miss = 0; A2.left--; h.say(c, 'You miss this spin.'); } else { const r = h.roll(1), m = r[0] + 6; h.rec('Spin the arrow: one die and 6', r, 6, 6); A2.pos = (A2.pos + m) % 12; const [lab, v] = BOARD[A2.pos]; if(v === 'miss') A2.miss = 1; else if(v === 'zero') A2.score = 0; else if(v === 'dbl') A2.score *= 2; else A2.score = h.rul(c, 'r346') === 'b' ? A2.score + v : Math.max(0, A2.score + v); A2.left--; h.say(c, `The arrow stops on “${lab}”. Score ${A2.score}.`); }
    if(A2.left > 0) return [fn('spin346')]; if(A2.score >= 10){ F.arWon = 1; return [gold(10), note('You win the jackpot of 10 Gold Pieces.'), to(260)]; }
    return [ch(`Your score is ${A2.score}: no jackpot.`, ['Play again (2 Gold Pieces)', [gold(-2), fn('arrow346')], 'gold>=2'], ['Stop playing', [to(260)]])]; },
  apeLizard(c, s, h){ const F = F0(c); if(F.apeSt == null){ F.apeSt = 10; F.lizSt = 11; } const r = h.roll(4), a = r[0] + r[1] + 8, l = r[2] + r[3] + 7; h.rec('The Great Ape (first two dice) and the Terrible Lizard (last two)', r, 6, 0, `${a} to ${l}`); if(a > l) F.lizSt -= 2; else if(l > a) F.apeSt -= 2; h.say(c, `Ape ${a}, lizard ${l}: Ape Stamina ${Math.max(0, F.apeSt)}, Lizard Stamina ${Math.max(0, F.lizSt)}.`); if(F.apeSt > 0 && F.lizSt > 0) return [fn('apeLizard')]; return []; },
  winner205(c){ const F = F0(c); return F.apeSt > 0 ? [to(330)] : [to(278)]; },
  ape330(c){ const F = F0(c), n = F.apeSt > 0 && F.v205 ? F.apeSt : 10; return [fight(foe('Great Ape', 8, n), {win:[fT('noted', {}, NOTED)]})]; },
  lizard278(c){ const F = F0(c), n = F.lizSt > 0 && F.v205 ? F.lizSt : 11; return [fight(foe('Terrible Lizard', 7, n), {win:[fT('noted', {}, NOTED)]})]; },
  piranha256(c, s, h){ const r = h.roll(1); h.rec('How many Piranhas: one die and 6', r, 6, 6); return [fight(foe('Piranhas', 6, r[0] + 6), {dmg:1, win:[fT('noted', {}, NOTED)]})]; },
  rig191(c, s, h){ const F = F0(c); F.rig = num(F.rig); const P = [['First Pirate', 6], ['Second Pirate', 5], ['Third Pirate', 7]][F.rig]; const r = h.roll(4), y = r[0] + r[1] + num(c.sk), p = r[2] + r[3] + P[1]; h.rec(`Barge past the ${P[0].toLowerCase()}: your two dice, then his`, r, 6, 0, `${y} to ${p}`); if(p > y){ delete F.rig; h.say(c, `${y} to ${p}: you are captured.`); return [to(155)]; } F.rig++; h.say(c, `${y} to ${p}: you barge past.`); if(F.rig >= 3){ delete F.rig; return [to(79)]; } return [fn('rig191')]; },
  scar237(c){ const n = Math.max(1, num(F0(c)._foeSt) || 12); return [fight([foe('Scarachna', 11, n), foe('First Mask Zombie', 4, 6, {zombie:1}), foe('Second Mask Zombie', 8, 6, {zombie:1}), foe('Third Mask Zombie', 7, 5, {zombie:1})], {mode:'all', win:30})]; },
  t142(c){ return [ch('A Spirit-Beast attacks the village.', ['You are using a bone sword', 23, 'has:Nightdeath'], ['You are not', 234, '!has:Nightdeath'])]; },
  /* in fights */
  ogre6(c, st, f, r, h){ if(!r) return {label:'The club: one die (6 knocks you down)', n:1}; if(r[0] === 6){ f._kd = f.rnd + 1; h.say(c, 'Knocked off your feet: −2 next round.'); } return null; },
  bat58(c, st, f, r, h){ if(f.lostRow >= 2){ h.chg(c, 'st', -1, {why:'the bat’s fangs'}); } return null; },
  tails78(c, st, f, r, h){ return fnx.tailsX(c, st, f, r, h, 6); },
  tails162(c, st, f, r, h){ return fnx.tailsX(c, st, f, r, h, 5); },
  tailsX(c, st, f, r, h, lo){ if(!r) return {label:`Claws or tails? One die (${lo === 6 ? '6' : '5 or 6'}: the barbed tails)`, n:1}; if(f._tw){ const d = r[0]; f._tw = 0; h.chg(c, 'st', 2 - d, {why:'the barbed tails'}); F0(c)._venom = num(F0(c)._venom) + d; f._tail = d; h.say(c, `The tails sting you for ${d} in place of the claws’ 2.`); return null; } if(r[0] >= lo){ f._tw = 1; return {label:'The barbed tails: one die of Stamina', n:1}; } return null; },
  drown79(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd >= num(c.sk)) return [end('dead', 'You drown before you can kill the Great White Shark.')]; },
  drown161(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd > num(c.sk)) return [to(190)]; },
  bats80(c, st, f, h){ const a = f.foes.filter(x => x.st > 0).length; if(a > 1) h.chg(c, 'st', -(a - 1), {why:'the bats sucking your blood'}); },
  octo280(c, st, f, r, h){ if(f.lostRow >= 2){ const n = f.lostRow - 1; h.chg(c, 'st', -n, {why:'the Octopus’s crushing grip'}); } return null; },
  cham53(c, st, f, r, h){ const x = f.foes[0], v = f.as && f.as.them ? f.as.them[x.id] : 0; if(v >= 20){ h.chg(c, 'st', -2, {why:'the Chameleon’s tongue and bite'}); h.chg(c, 'sk', -1, {why:'the Chameleon’s bite'}); h.say(c, `An Attack Strength of ${v}: its tongue drags you into its mouth (paragraph 133).`); } return null; },
  armor131(c, st, f, r, h){ if(!r) return {label:'Your blow against the armour: one die (1–3: only 1 point)', n:1}; if(r[0] <= 3){ f.foes[0].st += 1; h.say(c, 'The armour turns your blow: 1 point only.'); } return null; },
  mace131(c, st, f, r, h){ if(!r) return {label:'The mace: one die (5–6: 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the heavy mace'}); return null; },
  ramatu139(c, st, f, r, h){ f._rw = num(f._rw) + 1; const n = f._rw;
    if(n === 1){ if(!r){ f._rw--; return {label:'Magical Darts: one die of Stamina', n:1}; } h.chg(c, 'st', 2 - r[0], {why:'Magical Darts'}); return null; }
    if(n === 2){ h.chg(c, 'sk', -1, {why:'Quezkari’s Curse'}); h.chg(c, 'lk', -1, {why:'Quezkari’s Curse'}); h.chg(c, 'st', -1, {why:'Quezkari’s Curse'}); return null; }
    if(n === 3){ h.chg(c, 'st', -2, {why:'Bloodfire'}); return null; }
    if(n === 4 || (n > 4 && c.sf && c.sf.rul && c.sf.rul.r139 === 'b')){ f.skB = num(f.skB) - 1; h.say(c, `The Screaming Dagger: −1 Attack Strength for the rest of the battle (−${-f.skB} in all).`); } return null; },
  scar144(c, st, f, r, h){ if(!r) return {label:'The Scarachna’s sting: one die (6: its venom)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -4, {why:'the Scarachna’s venom (paragraph 380)'}); F0(c)._venom = num(F0(c)._venom) + 6; } return null; },
  scar201(c, st, f, r, h){ if(!r) return {label:'The Scarachna’s sting: one die (6: its venom)', n:1}; if(r[0] === 6){ h.chg(c, 'st', -4, {why:'the Scarachna’s venom (paragraph 112)'}); } return null; },
  scarDown(c, st, f, h){ if(f.foes[0].st > 0 && f.foes[0].st <= 7) return [to(292)]; },
  anchor5(c, st, f, r, h){ if(!r) return {label:'The anchor: one die (5–6: 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the anchor'}); return null; },
  parrot182(c, st, f, r, h){ if(!r) return {label:'Jezebel the parrot: one die (5–6: she pecks you)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'Jezebel'}); return null; },
  monkey318(c, st, f, r, h){ if(!r) return {label:'The monkey: one die (even: it bites you)', n:1}; if(r[0] % 2 === 0) h.chg(c, 'st', -1, {why:'the monkey'}); return null; },
  chill353(c, st, f, h){ if(f.rnd % 2 === 0) { f.skB = num(f.skB) - 1; h.say(c, 'The cold deepens: −1 more to your Attack Strength.'); } },
  fall325(c, st, f, r, h){ const y = f.yd || []; if(!r){ if(y.length === 2 && y[0] === y[1]) return {label:'You fall out of the tree: one die of Stamina', n:1}; return null; } h.chg(c, 'st', -r[0], {why:'the fall'}); return {end:[to(300)]}; },
  dart392(c, st, f, r, h){ const third = f.foes[2]; if(!third || third.st <= 0 || f.foes[0].st <= 0 && f.foes[1].st <= 0 || f.rnd % 2) return null; if(!r) return {label:'The third pygmy’s blowpipe: two dice and its Skill of 6', n:2}; const v = r[0] + r[1] + 6, you = f.as ? f.as.you : 0; if(v > you){ h.chg(c, 'st', -2, {why:'a poison dart'}); h.say(c, `${v} to your ${you}: a dart hits you.`); } else h.say(c, `${v} to your ${you}: the dart misses.`); return null; }
};
const book0 = {id:'ff:Bloodbones', sys:'ff', title:'Bloodbones', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:0,
  rulings:[
    {k:'r346', q:'Paragraph 346: the Arrow of Providence.', why:'The book shows the board but not which way the arrow turns, nor whether a score can fall below nothing.', a:'Clockwise from Start; a score never falls below 0', b:'Clockwise from Start; a score can fall below 0'},
    {k:'r139', q:'Paragraph 139: the Screaming Dagger’s −1 to your Attack Strength “for the rest of the battle”.', why:'The book does not say whether it grows with each later wound.', a:'Once only', b:'Another −1 each time he wins a round from the fourth on'},
    {k:'r52', q:'Paragraph 52: “choosing somewhere you’ve not been yet”.', why:'Once you have been to all six places the book leaves you nowhere to go.', a:'You may search any of them again', b:'You may search any of them again'},
    {k:'r205', q:'Paragraphs 215 and 337: you help one monster to win.', why:'The book does not say how many Stamina points the winner has lost.', a:'The winner fights you at full Stamina', b:'The winner fights you at full Stamina'}],
  kit:['Lantern and tinderbox', 'Backpack'], weapon:(c) => c.sorW ? c.sorW.n : 'No weapon (−3)',
  noWeapon:() => -3,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d2st:(c, st) => [st.q, 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], jungle192:() => ['A jungle encounter: two dice', 2, ''], r279:() => ['The way through the marsh: one die', 1, ''], doubles295:(c, st) => [`The crumbling path: two dice, roll ${num(st.i) || 1} of 4`, 2, ''], slope114:() => ['The slope: one die', 1, ''], pan339:() => ['Scalding water: one die', 1, ''], spin346:() => ['Spin the arrow: one die', 1, ''], apeLizard:() => ['The ape and the lizard: four dice', 4, ''], piranha256:() => ['How many Piranhas: one die', 1, ''], rig191:() => ['Barge past a pirate: four dice', 4, '']},
  kitText:'Your sword, a lantern and tinderbox, and a backpack. Gold Pieces: two dice plus 12, less 1 for your ale. No Provisions.',
  startLine:'The alley beside the Jolly Roger in the Port of Crabs.',
  onRoll(c){ c.prov = 0; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; const d = () => 1 + Math.floor(Math.random() * 6); c.gold = d() + d() + 12 - 1; },
  test(c, t){ const F = F0(c);
    if(t === 'antidote') return num(F.antidote) > 0;
    if(t === 'all166') return ['216', '392', '255'].every(k => F['v' + k]);
    if(t === 'all52') return ['67', '146', '150', '355', '83', '181'].every(k => F['v' + k]);
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._stStart = num(c.st);
    if(F.grogNext){ delete F.grogNext; f.skB = num(f.skB) + 1; h.say(c, 'The Grog: +1 Attack Strength in this fight.'); }
    if(F.giantNext){ delete F.giantNext; f.skB = num(f.skB) + 2; h.say(c, 'The Potion of Giant-Strength: +2 Attack Strength in this fight.'); }
    if(sec === '96' || sec === '177'){ const q = f.foes[0]; if(F.jewel){ q.sk -= 3; q.st -= 6; } if(F.skelUsed){ q.sk += 1; q.st += 3; } q.st0 = q.st; if(hasI(c, 'Wristband of White Feathers')) f.skB = num(f.skB) + 1; if(!hasI(c, 'Ivory Lion Charm')) q.dmg = 3; h.say(c, `Quezkari: Skill ${q.sk}, Stamina ${q.st}.`); }
    if(sec === '182' && F.down102){ delete F.down102; st.youPhase = {rounds:1, mod:-2}; }
    if(sec === '231' && F.down230){ delete F.down230; st.first = null; f._floor = 1; }
    if(sec === '203' && num(F.antidote) > 0){ F.antidote--; f.foes[0].dmg = 2; h.say(c, 'A tot of Poison Antidote keeps each bite to 2 points.'); }
    if(sec === '53') st.onWound = 'cham53';
    if(sec === '144') st.onRound = 'scarDown'; },
  fightWon(c, st, h){ const F = F0(c); F._lostLast = Math.max(0, num(F._stStart) - num(c.st)); },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ let k = v; if(f && f._kd === f.rnd) k -= 2; if(f && f._mask) k -= 2; if(F.useBone && hasI(c, 'Nightdeath') && x && (UNDEAD.test(x.n) || x.zombie)) k += 1; return k; }
    if(kind === 'foe'){ let k = v; if(hasI(c, 'Chainmail Coat')) k -= 1; if(f && f._gas) k -= 2; return k; }
    if(kind === 'dmg' && f && f._floor){ delete f._floor; return 0; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2;
    if(f.rnd === 0 && !st._thr){ for(const it of ['Throwing Dagger', 'Bolarang']) if(hasI(c, it)) A2.push({label:`Throw the ${it} at ${x0.n} (Test your Skill: 2 Stamina off)`, n:2, run:(c, f, r, h) => { st._thr = 1; const t = r[0] + r[1] + (hasI(c, 'Chainmail Coat') ? 1 : 0); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `${t}: a hit. ${x0.n} −2.`); } else h.say(c, `${t}: a miss.`); return null; }}); }
    if(f.rnd === 0 && num(F.globes) > 0 && !f._gas && !UNDEAD.test(x0.n) && !x0.zombie) A2.push({label:`Smash a Gas-Globe (${F.globes} left): −2 to ${x0.n}’s Attack Strength`, noRoll:1, run:(c, f, r, h) => { F.globes--; f._gas = 1; h.say(c, 'The sense-numbing cloud envelops your foe.'); return null; }});
    const Z = f.foes.filter(y => y.st > 0 && y.zombie);
    if(Z.length && f.rnd === 0 && num(F.zdust) > 0 && !st._zd) A2.push({label:`Throw Zombie Dust (${F.zdust} uses left): one Zombie is repelled`, noRoll:1, run:(c, f, r, h) => { st._zd = 1; F.zdust--; Z[0].st = 0; h.say(c, `${Z[0].n} is repelled.`); return null; }});
    if(Z.length && F.sp_vexer && !st._vx) A2.push({label:'Cast Voodoo Vexer (−2 Stamina): one die, halved, of the Zombies are repelled', n:1, run:(c, f, r, h) => { st._vx = 1; h.chg(c, 'st', -2, {why:'casting Voodoo Vexer'}); const n = Math.floor(r[0] / 2); Z.slice(0, n).forEach(z => { z.st = 0; }); h.say(c, `${n} Zombie${n === 1 ? '' : 's'} repelled.`); return null; }});
    if(Z.length && F.masks && !f._mask && Z.some(z => /Mask/.test(z.n))) A2.push({label:'Go for their masks (−2 to your Attack Strength; a won round tears a mask off: −3 Skill to that Zombie)', noRoll:1, run:(c, f) => { f._mask = 1; st.onHit = 'unmask'; return null; }});
    if(f.foes.some(y => y.st > 0 && y.insect) && F.sp_insect && f.rnd === 0) A2.push({label:'Cast Insect Repellent (−2 Stamina): the insects keep away', noRoll:1, run:(c, f, r, h) => { h.chg(c, 'st', -2, {why:'casting Insect Repellent'}); f.foes.forEach(y => { y.st = 0; }); return null; }});
    if(st.chitin && f.last && !f.last.luck && !f.pend) A2.push({label: f.last.t === 'hit' ? 'Test your Luck on that blow: 2 off the Mantis on Lucky, none on Unlucky' : 'Test your Luck on that blow: take 1 less on Lucky, 1 more on Unlucky', n:2, run:(c, f, r, h) => { const L = f.last; L.luck = true; const t = r[0] + r[1] - (hasI(c, 'Lock of Elvin’s Hair') ? 1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); const x = f.foes.find(y => y.id === L.id) || f.foes[0];
      if(L.t === 'hit'){ x.st += ok ? -1 : 1; h.say(c, ok ? `Lucky (${t}): the blow finds a gap in the chitin, 2 points in all. ${x.n} Stamina ${Math.max(0, x.st)}. Luck ${c.lk}.` : `Unlucky (${t}): the blow glances off the chitin. ${x.n} Stamina ${x.st}. Luck ${c.lk}.`); }
      else if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky (${t}): you take 1 less. Stamina ${c.st}. Luck ${c.lk}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky (${t}): a serious blow. Stamina ${c.st}. Luck ${c.lk}.`); } } });
    if(f._tail && num(F.lk) >= 0) A2.push({label:`Test your Luck to avoid the tails’ ${f._tail} points`, n:2, run:(c, f, r, h) => { const d = f._tail; f._tail = 0; const t = r[0] + r[1] + (hasI(c, 'Lock of Elvin’s Hair') ? -1 : 0), ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(ok){ h.chg(c, 'st', d, {why:'Lucky: the tails miss'}); F._venom = Math.max(0, num(F._venom) - d); } h.say(c, `${ok ? 'Lucky' : 'Unlucky'} (${t}). Luck ${c.lk}.`); return null; }});
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && hasI(c, 'Bottle of Rum')) o.push(['Drink the Bottle of Rum (4 Stamina)', [drop('Bottle of Rum'), st(4, 'the rum')]]);
    if(low && hasI(c, 'Small bottle of rum')) o.push(['Drink the small bottle of rum (2 Stamina)', [drop('Small bottle of rum'), st(2, 'the rum')]]);
    if(hasI(c, 'Flask of Grog')) o.push(['Drink the Flask of Grog (4 Stamina, +1 in your next fight)', [drop('Flask of Grog'), st(4, 'the grog'), flag('grogNext')]]);
    if(hasI(c, 'Potion of Giant-Strength') && c.g.sec !== '69') o.push(['Drink the Potion of Giant-Strength (Stamina to Initial, +2 in your next fight)', [drop('Potion of Giant-Strength'), {t:'restore', a:['st']}, flag('giantNext')]]);
    if(hasI(c, 'Tiger Palm fronds') && num(F._lostLast) > 1) o.push([`Apply the Tiger Palm fronds (half the ${F._lostLast} Stamina lost in your last battle)`, [drop('Tiger Palm fronds'), st(Math.floor(num(F._lostLast) / 2), 'the Tiger Palm fronds')]]);
    if(F.sp_fortune && num(c.lk) < num(c.lkI) && num(c.st) > 2) o.push(['Cast Fortune’s Favour (−2 Stamina, up to 3 Luck)', [st(-2, 'casting Fortune’s Favour'), lk(3, 'Fortune’s Favour')]]);
    if(F.sp_trueskill && !F.trueskill && num(c.st) > 2) o.push(['Cast Trueskill (−2 Stamina): your next Test of Skill passes', [st(-2, 'casting Trueskill'), flag('trueskill')]]);
    if(!c.sorW){ for(const w of WEAPONS) if(hasI(c, w)){ o.push([`Fight with the ${w.toLowerCase()}`, [fn('wield', {n:w})]]); break; } }
    if(hasI(c, 'Nightdeath')) o.push([F.useBone ? 'Fight with your sword rather than the bone sword' : 'Fight with the bone sword, Nightdeath', [flag('useBone', F.useBone ? 0 : 1)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time Elapsed', `${num(F.hours)} Hour${num(F.hours) === 1 ? '' : 's'}`]];
    const W = Object.keys(F).filter(k => /^w[A-Z]/.test(k) && F[k]).map(k => k.slice(1)); if(W.length) r.push(['Words', W.join(', ')]);
    if(num(F.note)) r.push(['Noted', String(F.note)]); if(num(F.antidote)) r.push(['Poison Antidote', `${F.antidote} tots`]); if(num(F.globes)) r.push(['Gas-Globes', String(F.globes)]); if(num(F.zdust)) r.push(['Zombie Dust', `${F.zdust} uses`]);
    const sp = ['fortune', 'trueskill', 'vexer', 'insect'].filter(k => F['sp_' + k]); if(sp.length) r.push(['Spell', sp.map(k => ({fortune:'Fortune’s Favour', trueskill:'Trueskill', vexer:'Voodoo Vexer', insect:'Insect Repellent'})[k]).join(', ')]);
    return r; }
};
fnx.unmask = (c, st, f, r, h) => { const x = f.foes.find(y => String(y.id) === String((f.last || {}).id)) || f.foes.find(y => y.st > 0); if(x && x.zombie && !x.unmasked){ x.unmasked = 1; x.sk -= 3; h.say(c, `You tear off ${x.n}’s mask: Skill ${x.sk}.`); } return null; };
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {shop42:['301', '170', '59', '374', '165', '399', '200'], noted:NOTED, words83:['119', '40', '27'], info334:['150', '303', '365', '315', '103', '51'], jungle192:['53', '371', '320', '2', '245', '332', '37', '85', '198'].concat(NOTED), r279:['192', '359'], doubles295:['272', '363'], arrow346:['260'], spin346:['260'], winner205:['330', '278'], ape330:NOTED, lizard278:NOTED, piranha256:NOTED, rig191:['155', '79'], scar237:['30'], t142:['23', '234'], bone177:['96', '345'], pass247:['129', '269', '92'], coord257:['90'], lion248:['82', '62'], bribe61:['22', '195'], sword371:[], spell5:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = x.f === 'pz' ? [PZA[x.key], PZF[x.key]].filter(v => v != null).map(String) : [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe26 = book0;
})();
