const RULINGS = [
  ['The Citadel Walls', 'The guide counts every wall the Bracelet tells you has fallen. When the fourteenth falls, the Bracelet kills you, wherever you are.'],
  ['Black Cubes', 'Where the book says a Black Cube protects you if you have one, the guide uses one for you. Where it offers a Black Cube or Stamina (29, 381), you choose.'],
  ['Gems and the ransom', 'Gems and Crystals are kept by type and valued at the trading-post rates (Brown 2, Green 5, Triangular Crystal 5, Star Crystal 9, Yellow 10, Blue 15, Multi-Coloured 20). The way back to Peg-Leg is offered once your Gold Coins and Gems together are worth 500. In the Dragonmen\u2019s Hoard (259) you take just what you need, added as Gold Coins.'],
  ['White Cubes', 'Once a monk has shown you the Die of the Seven Levels, the guide asks at each section with a picture whether you see a thread linking white cubes in it, and how many. Then you roll one die, kept to the number you can see. The cubes can be small and hidden in the drawing: look closely at the picture in your book.'],
  ['Numbers to speak or press (79, 232, 330, 381)', 'You type the number you work out. The right one takes you on; a wrong one has the result the book gives for failing: at 232 you leave the mound, at 330 you have six guesses, at 79 one, and at 381 each wrong lock costs a Black Cube or 4 Stamina.'],
  ['The stone blocks', 'You can carry six blocks (60 Zamarra Weights). At the metal door (55), if you have one of each of the six symbols, the guide adds their numbers for you. Otherwise the blocks you carry are left there and you must gather them again.'],
  ['The circles (102)', 'You start on circle A. A move up from A takes you to the first circle of the row above. You reach a Level when you step onto its number. On the last circle of the bottom row, a 4 or 5 does not move you.'],
  ['The Elven game (6)', 'You must make all four runs of twelve paces. A shortfall is taken from your Stamina and added to the next run; if you are still short after the fourth run, your team has failed (37).'],
  ['Matching dice', 'Where you throw two series of dice and look for matches (30, 81, 116, 196, 227, 333), a match is the same number in the same place in both series.'],
  ['The climb (368)', 'You throw two dice up to three times. If none is a double, you lose 2 Stamina and throw again, until you throw a double.'],
  ['Half your valuables (253, 328)', 'Half is rounded down: you give away half of your Gold Coins (and at 253 half of each kind of Gem), keeping the odd one.'],
  ['Jaxartes (61, 393)', 'You cannot kill the Wizard with your sword. When his Stamina reaches 0 he gets up and leaves, and you go on.']
];
const VAL = {Brown:2, Green:5, Tri:5, Star:9, Yellow:10, Blue:15, Multi:20};
const GN = {Brown:'Brown Gems', Green:'Green Gems', Tri:'Triangular Crystals', Star:'Star Crystals', Yellow:'Yellow Gems', Blue:'Blue Gems', Multi:'Multi-Coloured Gems'};
const SYM = {Triangle:15, 'Crescent Moon':75, Cross:39, Circle:27, Box:22, Mushroom:50};
const WCS = [13, 26, 52, 65, 78, 104, 117, 130, 143, 156, 169, 182, 195, 208, 221, 234, 247, 259, 286, 312, 325, 338, 363, 376, 389, 399];
const gems = c => (F0(c).gems = F0(c).gems || {});
const gemVal = c => Object.entries(gems(c)).reduce((a, [k, v]) => a + num(v) * (VAL[k] || 0), 0);
const cubes = c => num(F0(c).cubes);
const blocks = c => (F0(c).blocks = F0(c).blocks || []);
const rs = (k, n, q, then, o) => ({t:'fn', f:'rs', k, n, q, then, o:o || {}});
const fnx = {
  wall(c, s, h){ const F = F0(c); F.walls = num(F.walls) + num(s.n); h.say(c, `The Bracelet glows: ${F.walls} of the 14 Citadel Walls ${F.walls === 1 ? 'has' : 'have'} fallen.`);
    if(F.walls >= 14) return [end('dead', 'The fourteenth Citadel Wall falls, and the Bracelet kills you.')]; return []; },
  cube(c, s, h){ const F = F0(c), b = cubes(c); F.cubes = Math.max(0, b + num(s.n)); if(F.cubes !== b) h.say(c, `${s.n > 0 ? '+' + s.n + ' Black Cube' + (s.n > 1 ? 's' : '') : '\u22121 Black Cube'}: ${F.cubes} left.`); return []; },
  cubeK(c, s, h){ return [fn('cube', {n:num(F0(c)[s.k])})]; },
  useC(c, s, h){ if(cubes(c) >= 1){ F0(c).cubes = cubes(c) - 1; h.say(c, `A Black Cube absorbs the fire and crumbles (${cubes(c)} left).`); return s.y; } return s.n; },
  gem(c, s, h){ const g = gems(c); g[s.t] = Math.max(0, num(g[s.t]) + num(s.n)); h.say(c, `${s.n > 0 ? '+' : '\u2212'}${Math.abs(s.n)} ${GN[s.t]} (worth ${gemVal(c)} Gold Coins in all).`); return []; },
  blk(c, s, h){ blocks(c).push(s.k); h.say(c, `You take a ${s.k} block: ${blocks(c).length} block${blocks(c).length > 1 ? 's' : ''}, ${blocks(c).length * 10} Zamarra Weights.`); return []; },
  rs(c, s, h){ const r = h.roll(num(s.n)); h.rec(s.q, r, 6, 0); F0(c)[s.k] = r; h.say(c, `${s.q}: ${r.join(', ')}.`); return [fn(s.then, s.o)]; },
  st1(c, s, h){ c.st = Math.max(1, num(c.st)); return []; },
  self5(c, s, h){ return [fight(foe('Yourself', num(c.sk), Math.max(1, num(c.st))), {win:83, lose:[fn('st1'), to(321)], note:'You fight yourself, with your own Skill and Stamina. If you lose, you tell all to the Inquisitor.'})]; },
  elf6(c, s, h){ const F = F0(c); F.e6i = 0; F.e6c = 0; return [fn('elf6a')]; },
  elf6a(c, s, h){ const F = F0(c); return [dz('e6', '3d6', `Run ${num(F.e6i) + 1} of 4: roll three dice (you need ${12 + num(F.e6c)})`), fn('elf6b')]; },
  elf6b(c, s, h){ const F = F0(c), need = 12 + num(F.e6c), r = num(F.e6), o = [];
    if(r >= need){ F.e6c = 0; h.say(c, `${r}: you make the twelve paces.`); } else { const sh = need - r; F.e6c = sh; o.push(st(-sh, 'the body blows')); }
    F.e6i = num(F.e6i) + 1;
    if(F.e6i < 4) o.push(fn('elf6a')); else o.push(fn('elf6c')); return o; },
  elf6c(c, s, h){ return num(F0(c).e6c) > 0 ? [to(37)] : [to(145)]; },
  grem13(c, s, h){ return [dz('g13a', '3d6', 'Roll three dice for the stabs aimed at you'), dz('g13b', '3d6', 'Roll three dice for the stabs you ward off'), fn('grem13b')]; },
  grem13b(c, s, h){ const F = F0(c), d = num(F.g13a) - num(F.g13b); return [d > 0 ? st(-2 * d, 'the Gremlins\u2019 daggers') : note('You ward off every stab.'), to(279)]; },
  goldAll(c, s, h){ c.gold = 0; h.say(c, 'You hand over all your Gold Coins.'); return []; },
  goldHalf(c, s, h){ const g = Math.floor(num(c.gold) / 2); c.gold = num(c.gold) - g; h.say(c, `You hand over ${g} Gold Coins.`); return []; },
  loseAll(c, s, h){ c.gold = 0; F0(c).gems = {}; h.say(c, 'All your Gold Coins and Gems are gone.'); return []; },
  half253(c, s, h){ const g = Math.floor(num(c.gold) / 2); c.gold = num(c.gold) - g; const G0 = gems(c); for(const k in G0) G0[k] = num(G0[k]) - Math.floor(num(G0[k]) / 2);
    h.say(c, `You throw them half your valuables: ${g} Gold Coins and half of each kind of Gem. Your Gems are now worth ${gemVal(c)}.`); return []; },
  pay1(c, s, h){ if(num(c.gold) >= 1){ c.gold = num(c.gold) - 1; h.say(c, 'You give the boy 1 Gold Coin.'); } return []; },
  fire30(c, s, h){ return [rs('f30a', 6, 'Throw six dice: your positions on the run', 'fire30b')]; },
  fire30b(c, s, h){ return [rs('f30b', 6, 'Throw six more: where the fireballs strike', 'fire30c')]; },
  fire30c(c, s, h){ const F = F0(c), n = F.f30a.filter((x, i) => x === F.f30b[i]).length; h.say(c, `${n} match${n === 1 ? '' : 'es'}.`);
    if(n >= 2) return [end('dead', 'Two fireballs strike you.')]; if(n === 1) return [sk(-1, 'a fireball'), st(-4, 'a fireball'), to(176)]; return [to(176)]; },
  ransom32(c, s, h){ const v = gemVal(c), t = num(c.gold) + v; c.gold = Math.max(0, t - 500); F0(c).gems = {}; delete F0(c).noTorch;
    h.say(c, `Your Gems fetch ${v} Gold Coins; you hand Peg-Leg 500 and keep ${c.gold}. The monkey hands back the Torch.`); return []; },
  swim38(c, s, h){ return [dz('s38', '2d6', 'Throw two dice for the strength needed to reach the other boat'), fn('swim38b')]; },
  swim38b(c, s, h){ const v = num(F0(c).s38); if(v > num(c.st)) return [note(`${v} is more than your Stamina.`), st(-3, 'the crashing waves'), fn('swim38')]; return [to(305)]; },
  lvl39(c, s, h){ const F = F0(c); if(!F.wcK){ h.say(c, 'You have no knowledge of White Cubes: you enter at Level 1.'); return [to(299)]; }
    const w = num(F.wc), L = [[2, 299, 1], [5, 57, 2], [9, 79, 3], [14, 165, 4], [20, 191, 5], [27, 357, 6], [9999, 396, 7]].find(x => w <= x[0]);
    h.say(c, `Your White Cubes add up to ${w}: Level ${L[2]}.`); return [to(L[1])]; },
  surge46(c, s, h){ return [dz('s46', '2d6', 'Throw two dice for the power of the surge'), fn('surge46b')]; },
  surge46b(c, s, h){ return num(F0(c).s46) > num(c.st) ? [st(-2, 'the surge'), to(313)] : [to(172)]; },
  stings54(c, s, h){ return [dz('s54', '1d6', 'Throw one die for the stings (2 Stamina each)'), fn('stings54b')]; },
  stings54b(c, s, h){ const n = num(F0(c).s54), o = [st(-2 * n, 'the stings')]; if(n === 6) o.push(sk(-1, 'the stings')); return o; },
  door55(c, s, h){ const b = blocks(c), all = Object.keys(SYM).every(k => b.includes(k));
    if(all){ const t = Object.values(SYM).reduce((a, x) => a + x, 0); F0(c).blocks = []; h.say(c, `You place the six blocks; their numbers add up to ${t}.`); return [to(t)]; }
    if(b.length) h.say(c, `You have only ${[...new Set(b)].length} of the six symbols. You leave your blocks here.`); F0(c).blocks = [];
    return [st(-4, 'the metal door'), W(), ch('One open exit.', ['Go back into the caves', 349])]; },
  race72(c, s, h){ return [dz('r72a', '2d6', 'Throw two dice for your horse\u2019s speed'), dz('r72b', '2d6', 'Throw two dice for the Orcs\u2019 speed'), fn('race72b')]; },
  race72b(c, s, h){ const F = F0(c); return num(F.r72b) > num(F.r72a) ? [to(123)] : [to(335)]; },
  chain78(c, s, h){ return [dz('c78a', '5d6', 'Throw five dice for the strength of the chains'), dz('c78b', '2d6', 'Throw two dice for the strength of the sword'), fn('chain78b')]; },
  chain78b(c, s, h){ const F = F0(c), sw = num(F.c78b) + num(c.st); h.say(c, `Chains ${num(F.c78a)} against blade and Stamina ${sw}.`); return num(F.c78a) > sw ? [to(190)] : [to(324)]; },
  xen79(c, s, h){ return [{t:'num', q:'Press the numbers of the name-that-cannot-be-uttered', min:1, max:400, k:'x79', btn:'Press them', simAns:311}, fn('xen79b')]; },
  xen79b(c, s, h){ if(num(F0(c).x79) === 311) return [to(311)]; return [note('That is not correct: you are hit on the head.'), st(-4, 'a blow on the head'), to(299)]; },
  match81(c, s, h){ return [rs('m81a', 4, 'Throw four dice: the footholds', 'match81b')]; },
  match81b(c, s, h){ return [rs('m81b', 4, 'Throw four dice to match them', 'match81c')]; },
  match81c(c, s, h){ const F = F0(c), miss = F.m81a.filter((x, i) => x !== F.m81b[i]).length; return [miss ? st(-miss, 'the struggle for footholds') : note('Every foothold matches.'), to(195)]; },
  race85(c, s, h){ return [dz('r85a', '2d6', 'Throw two dice for your speed'), dz('r85b', '2d6', 'Throw two dice for hers'), fn('race85b')]; },
  race85b(c, s, h){ const F = F0(c); return num(F.r85a) >= num(F.r85b) ? [to(206)] : [to(255)]; },
  circ102(c, s, h){ const F = F0(c); F.cx = 0; F.cy = 0; return [fn('circ102a')]; },
  circ102a(c, s, h){ return [dz('cr', '1d6', 'Throw the cube: 1\u20133 move up, 4\u20135 move right, 6 stay and lose 1 Stamina'), fn('circ102b')]; },
  circ102b(c, s, h){ const F = F0(c), r = num(F.cr);
    if(r === 6) return [st(-1, 'the cube'), fn('circ102a')];
    if(r <= 3){ F.cy = num(F.cy) + 1; if(num(F.cx) === 0) F.cx = 1; } else if(num(F.cx) < 9 || num(F.cy) > 0) F.cx = num(F.cx) + 1; else h.say(c, 'You are on the last circle of the row: you do not move.');
    if(num(F.cy) >= 1 && num(F.cx) + num(F.cy) >= 10){ const L = num(F.cy); h.say(c, `You reach Level ${L}.`); return [to(L <= 2 ? 314 : L <= 4 ? 343 : 247)]; }
    h.say(c, `You stand ${num(F.cy)} row${num(F.cy) === 1 ? '' : 's'} up, ${num(F.cx)} along.`); return [fn('circ102a')]; },
  arrows113(c, s, h){ return [dz('a113', '1d6', 'Throw one die for the arrows that hit you (3 Stamina each)'), fn('arrows113b')]; },
  arrows113b(c, s, h){ return [st(-3 * num(F0(c).a113), 'the arrows')]; },
  bolts116(c, s, h){ return [rs('b116a', 6, 'Throw six dice: the spray of bolts', 'bolts116b')]; },
  bolts116b(c, s, h){ return [rs('b116b', 6, 'Throw six more: your path through them', 'bolts116c')]; },
  bolts116c(c, s, h){ const F = F0(c), n = F.b116a.filter((x, i) => x === F.b116b[i]).length, o = [];
    if(n){ o.push(st(-2 * n, 'crossbow bolts')); if(2 * n >= 8) o.push(sk(-1, 'the bolts')); } else o.push(note('No bolt hits you.'));
    o.push(ch('Orcs charge out at you.', ['Run up the rock-hewn steps', 326], ['Stand and fight', 258])); return o; },
  rocks126(c, s, h){ return [dz('r126a', '1d6', 'Throw one die for the rocks that hit you'), dz('r126b', '1d6', 'Throw one die for their size'), fn('rocks126b')]; },
  rocks126b(c, s, h){ const F = F0(c); return [st(-(num(F.r126a) + num(F.r126b)), 'the rocks'), ch('A road, and a small path to a reedy plain.', ['The road', 121], ['The path to the reedy plain', 137])]; },
  lines132(c, s, h){ return [R6([[1, 3, to(306)], [4, 6, to(106)]], 'Throw one die: 1\u20133 the left line, 4\u20136 the right')]; },
  leap157(c, s, h){ return [dz('l157a', '3d6', 'Throw three dice for the distance'), dz('l157b', '1d6', 'Throw one die and add your Stamina for the jump'), fn('leap157b')]; },
  leap157b(c, s, h){ const F = F0(c), j = num(F.l157b) + num(c.st); h.say(c, `Distance ${num(F.l157a)}, your jump ${j}.`);
    if(j < num(F.l157a)) return [end('dead', 'You fall into the deep chasm.')];
    return [G('Tri', 5), G('Star', 5), ch('Across the chasm.', ['Return to the entrance with the ransom', 32, 'ransom'], ['Go left', 114], ['Go right', 362])]; },
  dbl165(c, s, h){ F0(c).d165 = 0; return [fn('dbl165a')]; },
  dbl165a(c, s, h){ return [rs('d165r', 2, 'Throw two dice until you throw a double', 'dbl165b')]; },
  dbl165b(c, s, h){ const F = F0(c); F.d165 = num(F.d165) + 1; const r = F.d165r;
    if(r[0] === r[1]){ h.say(c, `A double after ${F.d165} throw${F.d165 > 1 ? 's' : ''}.`); return [st(-F.d165, 'the rope across the chasm'), to(231)]; } return [fn('dbl165a')]; },
  fire168(c, s, h){ const u = Math.min(4, cubes(c)), miss = 4 - u; F0(c).cubes = cubes(c) - u; if(u) h.say(c, `${u} Black Cube${u > 1 ? 's' : ''} absorb${u > 1 ? '' : 's'} the fire (${cubes(c)} left).`);
    return [miss ? st(-3 * miss, 'the sheets of fire') : note('You cross all four sheets of fire safely.'), ch('The tunnel divides.', ['Left', 229], ['Right', 393])]; },
  gold186(c, s, h){ return [gold('4d6', 'Throw four dice for the Gold Coins you grab')]; },
  restore1(c, s, h){ return [ch('Restore which score to its Initial level?', ['Skill', [restore(['sk'])]], ['Luck', [restore(['lk'])]])]; },
  holds196(c, s, h){ return [rs('h196a', 6, 'Throw six dice: the usable holds', 'holds196b')]; },
  holds196b(c, s, h){ return [rs('h196b', 6, 'Throw six more: your line of descent', 'holds196c')]; },
  holds196c(c, s, h){ const F = F0(c), miss = F.h196a.filter((x, i) => x !== F.h196b[i]).length; return [miss ? st(-miss, 'chiselling footholds') : note('Every foothold is good.'), to(219)]; },
  orcs221(c, s, h){ return [dz('o221', '1d6', 'Throw one die for the Orcs that keep up with you'), fn('orcs221b')]; },
  orcs221b(c, s, h){ const n = Math.max(1, num(F0(c).o221)), ord = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];
    return [fight(Array.from({length:n}, (x, i) => foe(n > 1 ? `${ord[i]} Bridge Guard Orc` : 'Bridge Guard Orc', 7, 6)), {win:172})]; },
  call224(c, s, h){ return [dz('c224', '2d6', 'Throw two dice for the pull of the magic call'), fn('call224b')]; },
  call224b(c, s, h){ return num(F0(c).c224) > num(c.st) ? [to(156)] : [to(267)]; },
  blue226(c, s, h){ return [dz('b226', '1d6', 'Throw one die for the Blue Gems you chop out (1 Stamina each)'), fn('blue226b')]; },
  blue226b(c, s, h){ const n = num(F0(c).b226); return [G('Blue', n), st(-n, 'hacking at the roof')]; },
  arrows227(c, s, h){ return [ch('Throw one or two dice for your place in the line?', ['One die', [dz('p227', '1d6', 'Throw one die for your place'), fn('arrows227b')]], ['Two dice', [dz('p227', '2d6', 'Throw two dice for your place'), fn('arrows227b')]])]; },
  arrows227b(c, s, h){ return [dz('a227a', '1d6', 'The first arrow: one die'), dz('a227b', '1d6', 'The second arrow: one die'), dz('a227c', '2d6', 'The third arrow: two dice'), dz('a227d', '2d6', 'The fourth arrow: two dice'), fn('arrows227c')]; },
  arrows227c(c, s, h){ const F = F0(c), p = num(F.p227); if(['a227a', 'a227b', 'a227c', 'a227d'].some(k => num(F[k]) === p)) return [end('dead', 'An arrow takes you through the chest.')]; h.say(c, 'No arrow strikes your place.'); return [to(394)]; },
  grok229(c, s, h){ F0(c).g229 = 0; const u = fn('inc', {k:'g229'}); return [luck([], u), luck([], u), luck([], u), fn('grok229b')]; },
  inc(c, s, h){ F0(c)[s.k] = num(F0(c)[s.k]) + 1; return []; },
  grok229b(c, s, h){ const n = num(F0(c).g229); if(n >= 3) return [end('dead', 'Grokkar\u2019s fireballs kill you.')];
    const o = []; if(n >= 1) o.push(st(-4, 'the fireballs')); if(n >= 2) o.push(sk(-2, 'the fireballs'));
    o.push(ch('Two tunnels.', ['The left', 375], ['The right', 34])); return o; },
  xen232(c, s, h){ return [ch('Speak the numbers of the name that cannot be uttered?', ['Speak them', [{t:'num', q:'The numbers below the name', min:1, max:400, k:'x232', btn:'Speak them', simAns:275}, fn('xen232b')]], ['You do not know it: leave the mound', 317])]; },
  xen232b(c, s, h){ if(num(F0(c).x232) === 275) return [to(275)]; return [note('That is not correct. You leave the mound.'), to(317)]; },
  jump233(c, s, h){ const j = num(c.st) - blocks(c).length; h.say(c, `Your jump: Stamina ${num(c.st)} less ${blocks(c).length} block${blocks(c).length === 1 ? '' : 's'} = ${j}, against 12 paces.`);
    if(j < 12) return [end('dead', 'You fall into the hole.')]; return [ch('Three exits.', ['Exit 1', 187], ['Exit 2', 135], ['Exit 3', 349])]; },
  run236(c, s, h){ return [dz('r236', '2d6', 'Throw two dice for the Press-Gang\u2019s speed'), fn('run236b')]; },
  run236b(c, s, h){ return num(F0(c).r236) > num(c.st) ? [to(230)] : [to(108)]; },
  boy237(c, s, h){ return [dz('b237a', '2d6', 'Throw two dice for the boy'), dz('b237b', '2d6', 'Throw two dice for yourself'), fn('boy237b')]; },
  boy237b(c, s, h){ const F = F0(c), a = num(F.b237a), b = num(F.b237b); if(a === b){ h.say(c, 'Equal: throw again.'); return [fn('boy237')]; }
    if(b > a){ h.say(c, 'You win: he hands you a purse of 60 Gold Coins.'); return [gold(60), to(398)]; } h.say(c, 'The boy wins: double or nothing, and it is nothing.'); return [to(398)]; },
  hoard259(c, s, h){ const t = num(c.gold) + gemVal(c); if(t < 500){ c.gold = num(c.gold) + (500 - t); h.say(c, `You take just what you need: ${500 - t} Gold Coins\u2019 worth.`); } else h.say(c, 'You already have enough for the ransom.'); return []; },
  fish270(c, s, h){ return [dz('f270a', '2d6', 'Throw two dice for the Flesh Fish that jump out'), dz('f270b', '2d6', 'Throw two dice for the ones you ward off'), fn('fish270b')]; },
  fish270b(c, s, h){ const F = F0(c), n = Math.max(0, num(F.f270a) - num(F.f270b)); return [n ? st(-2 * n, 'Flesh Fish bites') : note('You ward them all off.'), ch('Across the river.', ['Head for a rough clearing', 185], ['Follow a defined path', 176])]; },
  demons290(c, s, h){ const fs = [foe('First Fire Demon', 7, 9), foe('Second Fire Demon', 8, 8)], w = ch('A boy chained to a pillar of rock is attacked by two Dragonmen.', ['Help him', 52], ['Concentrate on your mission', 99]);
    if(hasI(c, 'Wand')) return [fight(fs, {win:w})];
    if(cubes(c) >= 1) return [CB(-1), fight(fs, {win:w})];
    return [fight(fs, {skMod:-2, win:w, note:'With neither Wand nor Black Cube: \u22122 Skill for this fight.'})]; },
  fire299(c, s, h){ const u = Math.min(6, cubes(c)), miss = 6 - u; F0(c).cubes = cubes(c) - u; if(u) h.say(c, `You place ${u} Black Cube${u > 1 ? 's' : ''} in the holes.`);
    return [miss ? st(-2 * miss, 'the flames') : note('The six cubes hold back the fire.'), to(310)]; },
  swim302(c, s, h){ return [dz('s302', '2d6', 'Throw two dice for the strength needed to swim clear'), fn('swim302b')]; },
  swim302b(c, s, h){ if(num(F0(c).s302) > num(c.st)) return [end('dead', 'The creature drags you under.')];
    return [st(-4, 'the swim'), ch('A figure lies half in the water in the cove below.', ['Go down to investigate', 312], ['Carry on along the cliff', 207])]; },
  hold306(c, s, h){ return [rs('h306', 2, 'Throw two dice: a double finds a way out', 'hold306b')]; },
  hold306b(c, s, h){ const r = F0(c).h306; if(r[0] === r[1]) return [lk(1, 'the floating wood'), to(297)]; return [st(-4, 'the flooding hold'), fn('hold306')]; },
  stone325(c, s, h){ F0(c).s325n = 0; return [fn('stone325a')]; },
  stone325a(c, s, h){ return [dz('s325', '2d6', 'Throw two dice for the weight of the Stone-Skin Warrior'), fn('stone325b')]; },
  stone325b(c, s, h){ const F = F0(c), w = num(F.s325);
    if(num(c.st) >= w){ h.say(c, 'You topple him and he smashes into pieces.'); return [ch('Three paths into the volcano.', ['The left', 383], ['The right', 92], ['The centre', 285])]; }
    F.s325n = num(F.s325n) + 1; if(F.s325n >= 2) return [end('dead', 'The Stone-Skin Warrior strikes you a deadly blow.')];
    return [st(-2, 'the Stone-Skin Warrior'), fn('stone325a')]; },
  xen330(c, s, h){ F0(c).x330n = 0; return [fn('xen330a')]; },
  xen330a(c, s, h){ return [{t:'num', q:`Speak the numbers of the name-that-cannot-be-uttered (guess ${num(F0(c).x330n) + 1} of 6)`, min:1, max:400, k:'x330', btn:'Speak them', simAns:143}, fn('xen330b')]; },
  xen330b(c, s, h){ const F = F0(c); if(num(F.x330) === 143) return [to(143)]; F.x330n = num(F.x330n) + 1;
    if(F.x330n >= 6) return [note('Your sixth guess is wrong: a trapdoor opens under your feet.'), st(-4, 'the chute'), to(281)];
    return [note('That is not correct.'), fn('xen330a')]; },
  traps333(c, s, h){ return [rs('t333a', 4, 'Throw four dice: the positions of the traps', 'traps333b')]; },
  traps333b(c, s, h){ return [rs('t333b', 4, 'Throw four more: your way across the sand', 'traps333c')]; },
  traps333c(c, s, h){ const F = F0(c); return F.t333a.some((x, i) => x === F.t333b[i]) ? [to(17)] : [to(41)]; },
  lvl6(c, s, h){ c.st = num(c.stI) + 2; h.say(c, `Stamina restored to your Initial score plus 2: ${c.st}.`); return []; },
  lvl7(c, s, h){ c.sk = Math.max(num(c.sk), num(c.skI)); c.st = Math.max(num(c.st), num(c.stI)); c.lk = num(c.lkI) + 1; h.say(c, `Skill and Stamina restored; Luck ${c.lk}.`); return []; },
  bats362(c, s, h){ return [dz('b362a', '3d6', 'Throw three dice for the fire Bats that attack'), dz('b362b', '1d6', 'Throw one die and add your Stamina for the ones you ward off'), fn('bats362b')]; },
  bats362b(c, s, h){ const F = F0(c), w = num(F.b362b) + num(c.st), d = num(F.b362a) - w; return [d > 0 ? st(-d, 'the fire Bats') : note('You ward off the Bats.'), to(259)]; },
  dropWings(c, s, h){ if(hasI(c, 'Elf-wings')){ c.inv = inv(c).filter(x => x !== 'Elf-wings'); h.say(c, 'Your Elf-wings have disintegrated.'); } return []; },
  climb368(c, s, h){ F0(c).c368 = 0; return [fn('climb368a')]; },
  climb368a(c, s, h){ return [rs('c368r', 2, `Throw two dice (throw ${num(F0(c).c368) + 1} of 3): you need a double`, 'climb368b')]; },
  climb368b(c, s, h){ const F = F0(c), r = F.c368r; if(r[0] === r[1]) return [ch('Half-way up, a cave.', ['Rest in the cave', 44], ['Press on', 261])];
    F.c368 = num(F.c368) + 1; if(F.c368 >= 3){ F.c368 = 0; return [st(-2, 'the difficult climb'), fn('climb368a')]; } return [fn('climb368a')]; },
  lock381(c, s, h){ const o = [];
    if(hasI(c, 'Lock-pick')) o.push(note('Your lock-pick, end-on, looked like the number 18.'));
    o.push({t:'num', q:'Which lock do you try (00 to 49)? Type its number', min:0, max:49, k:'l381', btn:'Try it', simAns:18}, fn('lock381b')); return o; },
  lock381b(c, s, h){ if(num(F0(c).l381) === 18) return [to(18)];
    const nx = [fn('lock381')], ask = cubes(c) >= 1 ? ch('The wrong lock. Jaxartes hurls a sheet of flame.', ['Use a Black Cube', [CB(-1), ...nx]], ['Take it (\u22124 Stamina)', [st(-4, 'the sheet of flame'), ...nx]]) : null;
    return ask ? [ask] : [note('The wrong lock. Jaxartes hurls a sheet of flame.'), st(-4, 'the sheet of flame'), ...nx]; },
  gaps387(c, s, h){ F0(c).g387 = 0; return [fn('gaps387a')]; },
  gaps387a(c, s, h){ return [dz('g387', '2d6', `Throw two dice for the distance of gap ${num(F0(c).g387) + 1} of 3`), fn('gaps387b')]; },
  gaps387b(c, s, h){ const F = F0(c); if(num(c.st) < num(F.g387)) return [end('dead', 'You fall into the fire.')];
    F.g387 = num(F.g387) + 1; const o = [st(-2, 'the leap')]; o.push(F.g387 >= 3 ? to(231) : fn('gaps387a')); return o; },
  gems397(c, s, h){ return [dz('g397a', '1d6', 'Throw one die for the number of Gems you grab'), dz('g397b', '1d6', 'Throw one die for their type: 1\u20132 Brown, 3\u20134 Yellow, 5\u20136 Blue'), fn('gems397b')]; },
  gems397b(c, s, h){ const F = F0(c), t = num(F.g397b) <= 2 ? 'Brown' : num(F.g397b) <= 4 ? 'Yellow' : 'Blue'; return [G(t, num(F.g397a))]; },
  rates399(c, s, h){ const t = num(c.gold) + gemVal(c); h.say(c, `The trading-post rates are set out in the picture. Your Gold Coins and Gems together are worth ${t}; the ransom is 500${t < 500 ? `, so you need ${500 - t} more` : ''}.`); return []; },
  wcAsk(c, s, h){ const F = F0(c); F.wcs = F.wcs || {}; F.wcs[s.id] = 1; const R = m => [fn('wcRoll', {m})];
    return [ch('Look closely at the picture for this section in your book. Do you see a thread linking white cubes?', ['No', []], ['Yes, six cubes', R(6)], ['Yes, five', R(5)], ['Yes, four', R(4)], ['Yes, three', R(3)], ['Yes, two', R(2)], ['Yes, one', R(1)])]; },
  wcRoll(c, s, h){ return [dz('wcr', '1d6', 'Spin the Die of the Seven Levels in your mind: roll one die'), fn('wcAdd', {m:s.m})]; },
  wcAdd(c, s, h){ const F = F0(c), v = Math.min(num(F.wcr), num(s.m)); F.wc = num(F.wc) + v; h.say(c, `${v} White Cube${v === 1 ? '' : 's'}${num(F.wcr) > v ? ' (kept to the cubes you can see)' : ''}: ${F.wc} in all.`); return []; }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor and a backpack with ten meals of Provisions, the Torch hidden in your armor, 10 Gold Coins and 4 Black Cubes. The Bracelet on your wrist will glow as each of the fourteen Citadel Walls falls.'), to(1));
const book0 = {id:'ff:39', sys:'ff', title:'Fangs of Fury', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{rs:(c, st) => [st.q, num(st.n), '']}, rulings:[], prov0:10, gold0:10, eatAny:4,
  kit:['Sword', 'Leather Armor', 'Backpack', 'Torch'],
  kitText:'A sword, leather armor and a backpack with ten meals of Provisions, one magic potion of your choice, 10 Gold Coins, 4 Black Cubes, and the Torch hidden in a secret panel of your armor.',
  startLine:'You must slip through the siege of Zamarra and rekindle the Flame at the Fangs of Fury before the fourteen Citadel Walls fall.',
  begin(c){ const F = F0(c); if(F.cubes == null) F.cubes = 4; F.walls = num(F.walls); F.gems = F.gems || {}; F.blocks = F.blocks || []; },
  onEnter(c, id){ const F = F0(c), n = parseInt(id, 10); if(F.wcK && String(n) === String(id) && WCS.includes(n) && !(F.wcs && F.wcs[n])) return [fn('wcAsk', {id:n})]; return []; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = [];
    if(hasI(c, 'Elf Pancake') && num(c.st) < num(c.stI)) o.push(['Eat the Elf pancake (Stamina back to its Initial score)', [drop('Elf Pancake'), restore(['st'])]]);
    return o; },
  test(c, t){ const F = F0(c);
    if(t === 'cube1') return cubes(c) >= 1;
    if(t === 'blkRoom') return blocks(c).length < 6;
    if(t.startsWith('blkNo:')) return !blocks(c).includes(t.slice(6));
    if(t.startsWith('blkHas:')) return blocks(c).includes(t.slice(7));
    if(t === 'ransom') return num(c.gold) + gemVal(c) >= 500;
    if(t === 'gemB3') return num(gems(c).Blue) >= 3;
    if(t === 'gemY4') return num(gems(c).Yellow) >= 4;
    if(t === 'valu') return num(c.gold) > 0 || gemVal(c) > 0; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Citadel Walls fallen', `${num(F.walls)} of 14`], ['Black Cubes', String(cubes(c))]];
    const g = Object.keys(VAL).filter(k => num(gems(c)[k]) > 0).map(k => `${num(gems(c)[k])} ${GN[k]}`); if(g.length) r.push(['Gems', `${g.join(', ')} (worth ${gemVal(c)})`]);
    if(F.wcK) r.push(['White Cubes', String(num(F.wc))]);
    if(blocks(c).length) r.push(['Stone blocks', blocks(c).join(', ')]);
    return r; }
};
window.BOOKS.ff39 = book0;
})();
