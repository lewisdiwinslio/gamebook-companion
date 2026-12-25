const RULINGS = [
  ['Poison', 'The outline figure on the Adventure Sheet has 22 areas. The guide counts the Poison units you mark off; when all 22 are filled, your adventure is over. After an Unlucky Test at 44, 131 or 174 every later mark counts double. The fountain at 238 cancels the next mark; after 363 no more are marked.'],
  ['Your lucky piece', 'You start with 6 gold coins; one is sewn into your boot. The guide counts it in your gold. Thefts (55, 131, 182, 255) never take it, and you should only spend it where a section asks for your last coin.'],
  ['Medallions', 'Each Medallion lets you walk away from three lost fights. When a fight would kill you and you hold a Medallion with uses left, the guide uses one: your Stamina becomes 4, you lose 1 Skill and 1 Luck, mark 3 Poison units, and the fight counts as won.'],
  ['The magic die in the Mazes (160)', 'The guide keeps your place on the chart. Chambers that say "return to 160 and throw" roll from where you stand; a Serpent or Stairway that sends you elsewhere moves your marker to that square. A throw past 398 lands on 398.'],
  ['Powers (45, 126)', 'Each Power is kept as an ability. The Power of Fortune makes every Test your Luck in a section succeed without a roll; optional Luck tests in combat still roll. At 126 you choose two Powers from the list without reading their paragraphs.'],
  ['Necromancer fighting (266)', 'The level you reach on the staircase (6, 7 or 8) is your Skill whenever a section says to use it. Below 6 you gain nothing.'],
  ['Darkfight and Sword-Strike', 'In fights the book marks as dark you lose 2 Skill without Darkfight; at 158 you lose 1 Skill without the Power of Invulnerability to Sword-Strike.'],
  ['Matching dice (36, 91, 145, 156, 186, 254, 346)', 'Each pair is compared in order. Where the book speaks of a single hit (145, 156) one or more matches count as one hit; where it says "for every" bite or blow, each match counts.'],
  ['Gambling (107, 125, 354)', 'At 125 your stake is the one coin you risk; winnings stop at 9 gold. At 354 you stake 1 to 5 coins for each of up to three games, and each game gives three tries at a double.'],
  ['The bell (175)', 'If you fail to ring the bell there are no daggers and no prize; you leave the fair.'],
  ['Paying the woman (162)', 'She asked 25 gold coins, so the guide takes them when you go with her.'],
  ['Gems for the Dragons (392)', 'The gems you use to placate the Dragons are handed over. With no gems you fight all three.'],
  ['Medallion niches (332, 359)', 'You may place any Medallion you hold; the number on its back decides where you go. The Medallion stays in the niche.']
];
const PSN_MAX = 22;
const POW = {invuln:['Invulnerability to Sword-Strike', 93], wisdom:['Great Wisdom', 166], metal:['Power to Change Metal Objects', 330], persuade:['Power of Persuasion', 356], storm:['Power of Stormbringing', 376], fortune:['Power of Fortune', 384]};
const MAZE = [160, 3, 17, 35, 73, 97, 119, 132, 143, 157, 173, 193, 219, 231, 247, 262, 282, 302, 316, 327, 340, 358, 367, 382, 398];
const medals = c => inv(c).filter(x => /Medallion/.test(x));
const medNum = x => { const m = String(x).match(/marked (\d+)/); return m ? +m[1] : 0; };
const gems = c => inv(c).filter(x => /Gem$/.test(x));
const Y = x => A(x);
const dz = (k, d, q) => ({t:'dice', d, k, q});
const fnx = {
  psn(c, s, h){ const F = F0(c); if(F.psnStop) return []; if(F.psnSkip){ delete F.psnSkip; h.say(c, 'The fountain\u2019s water: you mark off no Poison this time.'); return []; }
    const n = num(s.n) * (F.psnDouble ? 2 : 1); F.psn = num(F.psn) + n; h.say(c, `Poison: mark off ${n} unit${n === 1 ? '' : 's'} (${Math.min(F.psn, PSN_MAX)} of ${PSN_MAX}).`);
    return F.psn >= PSN_MAX ? [end('dead', 'The poison has covered your whole body.')] : []; },
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  eat4(c, s, h){ if(num(c.prov) <= 0){ h.say(c, 'You have no Provisions to eat.'); return []; } return [prov(-1), fn('heal', {n:4})]; },
  treff(c, s, h){ const F = F0(c); F.treff = Math.max(0, num(F.treff) + num(s.n)); h.say(c, `Treffilli sprigs: ${F.treff}.`); return []; },
  goldZero(c, s, h){ const g = num(c.gold); if(g > 1){ c.gold = 1; h.say(c, `You lose ${g - 1} gold coins; only your lucky piece is left.`); } return []; },
  lose5(c, s, h){ const g = num(c.gold), keep = g > 0 ? 1 : 0, n = Math.min(5, g - keep); if(n > 0){ c.gold = g - n; h.say(c, `${n} gold coins are missing.`); } return []; },
  rob55(c, s, h){ const g = num(c.gold), n = Math.min(Math.floor(g / 2), Math.max(0, g - 1)); c.gold = g - n; const gone = inv(c).filter(x => /Phial|Potion|Ring|Gem/.test(x) && !/Medallion/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); h.say(c, `She took ${n} gold coins${gone.length ? ' and ' + gone.join(', ') : ''}.`); return []; },
  loseValu(c, s, h){ const gone = inv(c).filter(x => /Potion|Ring|Gem/.test(x) && !/Medallion/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `You lose ${gone.join(', ')}.`); return []; },
  vsStam(c, s, h){ return [dz('vs', s.d, s.q), fn('vsStam2', {k:'vs', y:s.y, n:s.n})]; },
  vsStam2(c, s, h){ return num(F0(c)[s.k]) <= num(c.st) ? Y(s.y) : Y(s.n); },
  cmp(c, s, h){ const F = F0(c); return num(F[s.a]) <= num(F[s.b]) ? Y(s.le) : Y(s.gt); },
  eq(c, s, h){ const F = F0(c); return num(F[s.a]) === num(F[s.b]) ? Y(s.y) : Y(s.n); },
  ge(c, s, h){ return num(F0(c)[s.k]) >= num(s.v) ? Y(s.y) : Y(s.n); },
  seqHit(c, s, h){ const F = F0(c); let m = 0; for(let i = 1; i <= num(s.n); i++) if(num(F[s.a + i]) === num(F[s.b + i])) m++;
    h.say(c, m ? `${m} match${m === 1 ? '' : 'es'}.` : 'No numbers match.'); if(!m) return Y(s.miss); const hit = Y(s.hit); return s.per ? Array.from({length:m}, () => hit).flat() : hit; },
  perHit(c, s, h){ const n = num(F0(c)[s.k]) * num(s.n); return n ? [st(-n, s.why)] : []; },
  excess(c, s, h){ const F = F0(c), x = Math.max(0, num(F[s.a]) - num(F[s.b])); h.say(c, x ? `${x} get through.` : 'You ward them all off.'); return x ? [st(-x * num(s.n), s.why)] : []; },
  bites143(c, s, h){ const n = num(F0(c).bites); return [st(-2 * n, 'snake bites')]; },
  web144(c, s, h){ const F = F0(c), t = num(F.w1) + num(F.w2) + num(F.w3) + num(F.w4); h.say(c, `You cut ${t} strands.`); return t >= 24 ? [to(277)] : [to(29)]; },
  bridge226(c, s, h){ const F = F0(c), w = num(F.wt) + (num(c.gold) > 10 ? 2 : 0); h.say(c, `Your weight ${w}, the bridge ${num(F.brg)}.`); return w <= num(F.brg) ? [to(310)] : [end('dead', 'The snow-bridge collapses into the chasm.')]; },
  pull258(c, s, h){ const F = F0(c), p = num(F.pul) + num(c.st); h.say(c, `Your power ${p}, the bulls ${num(F.bul)}.`); return p > num(F.bul) ? [to(28)] : [end('dead', 'Torn asunder by the bulls.')]; },
  odd302(c, s, h){ if(num(c.st) % 2){ h.say(c, 'Your Stamina is odd: you upset the balance.'); return [gold(10)]; } h.say(c, 'Your Stamina is even: nothing happens.'); return []; },
  passage25(c, s, h){ const g = num(c.gold); if(g >= 25) return [gold(-25), flag('paid')]; const short = 25 - g, n = 2 * Math.ceil(short / 3); c.gold = 0; h.say(c, `You give the captain all ${g} gold coins and work off the other ${short}.`); return [st(-n, 'working your passage')]; },
  swap328(c, s, h){ c.inv = inv(c).filter(x => x !== 'Sword').concat(['Kazan Surefighter']); return [sk(1, 'the Kazan Surefighter')]; },
  alch(c, s, h){ const F = F0(c); F.alchN = num(F.alchN) + 1; return F.alchN >= 2 ? [to(74)] : [note('Your first mixture: choose again.'), to(45)]; },
  pow126(c, s, h){ const F = F0(c), n = num(F.pow126); if(n >= 2) return [to(74)];
    const o = Object.keys(POW).filter(k => !F['ab_' + k]).map(k => [`${POW[k][0]} (${POW[k][1]})`, [flag('ab_' + k), {t:'count', k:'pow126'}, fn('pow126')]]);
    return [ch(`Choose a Power for the Throne (${n} of 2 chosen).`, ...o)]; },
  maze(c, s, h){ const i = Math.max(0, MAZE.indexOf(parseInt(c.g.sec, 10))); return [dz('mz', '1d6', i ? 'Throw the magic die to move on through the Maze' : 'You are at Start: throw the magic die'), fn('maze2', {i})]; },
  maze2(c, s, h){ const j = Math.min(MAZE.length - 1, num(s.i) + num(F0(c).mz)); h.say(c, `You move to ${MAZE[j]}.`); return [to(MAZE[j])]; },
  stakes(c, s, h){ const o = []; for(let i = 1; i <= 3; i++) o.push(dz('sp', '1d6', `Stake ${i} of 3: your position`), dz('sk', '1d6', `Stake ${i} of 3: where it shoots out`), fn('eq', {a:'sp', b:'sk', y:[end('dead', 'Speared to the ceiling.')], n:[]})); return o.concat([to(s.w)]); },
  ridges(c, s, h){ return [dz('rd', '2d6', `Roll two dice: the leap to the top (attempt ${s.i} of 3; your Stamina must equal or beat it)`), fn('ridges2', {i:s.i})]; },
  ridges2(c, s, h){ if(num(F0(c).rd) <= num(c.st)) return [ch('You reach the top: a tunnel north and south.', ['North', 390], ['South', 360])];
    const out = [st(-1, 'the fall')]; return num(s.i) >= 3 ? out.concat([note('Three falls: you return to the other chamber.'), to(265)]) : out.concat([fn('ridges', {i:num(s.i) + 1})]); },
  joust(c, s, h){ return [dz('jo', '1d6', 'Joust: roll one die for your opponent'), dz('jy', '1d6', 'Roll one die for yourself'), fn('joust2')]; },
  joust2(c, s, h){ const F = F0(c), a = num(F.jy), b = num(F.jo); if(a === b){ h.say(c, 'Neither of you is unhorsed: charge again.'); return [fn('joust')]; }
    if(a > b) return [gold(5), ch('You unhorse your opponent: a purse of 5 gold coins.', ['Joust with another opponent', [fn('joust')]], ['Stop', 4])];
    return [st(-4, 'being unhorsed'), sk(-1, 'being unhorsed'), to(4)]; },
  bribe23(c, s, h){ const g = Math.min(12, num(c.gold)); const o = []; for(let n = 1; n <= g; n++) o.push([`${n} gold coin${n === 1 ? '' : 's'}`, [gold(-n), flag('bribe', n), dz('dem', '2d6', 'Roll two dice: the amount they would regard as sufficient'), fn('bribe2')]]);
    return o.length ? [ch('How much do you offer?', ...o)] : [note('You have no gold to offer.'), to(274)]; },
  bribe2(c, s, h){ const F = F0(c); return num(F.bribe) >= num(F.dem) ? [to(106)] : [to(274)]; },
  trade52(c, s, h){ const P = {'Yellow Gem':2, 'Red Gem':5, 'Green Gem':10, 'Blue Gem':15}; const o = [];
    inv(c).forEach(x => { const p = P[x] != null ? P[x] : (/Ring/.test(x) ? 5 : null); if(p != null && !o.some(y => y[2] === x)) o.push([`Sell the ${x} (${p} gold coins)`, [drop(x), gold(p), fn('trade52')], undefined, x]); });
    return [ch('The trading-post buys anything.', ...o.map(y => [y[0], y[1]]), ['Done trading', [fn('trade52b')]])]; },
  trade52b(c, s, h){ return [ch('A boy offers his services as a guide for 2 gold coins.', ['Accept', [gold(-2), to(182)], 'gold>=2'], ['Refuse', 318])]; },
  bronco(c, s, h){ const o = []; for(let i = 1; i <= 5; i++) o.push(dz('bz', '1d6', `Bucephax, throw ${i} of 5: 1 or 2 and you are unseated`), fn('bronco2')); return o.concat([PS(1), to(20)]); },
  bronco2(c, s, h){ const F = F0(c); if(num(F.bz) > 2) return []; F.bzN = num(F.bzN) + 1; if(F.bzN >= 3) return [end('dead', 'Thrown a third time, you are killed by a blow from its hoof.')]; return [st(-2, 'being unseated')]; },
  stallion(c, s, h){ const L = ['your right arm', 'your left arm', 'your left leg', 'your right leg'], o = [];
    L.forEach(l => o.push(dz('lp', '1d6', `Roll one die: the position of ${l}`), dz('hp', '1d6', 'Roll one die: where the hoofs hit'), fn('stallion2')));
    return o.concat([to(123)]); },
  stallion2(c, s, h){ const F = F0(c); if(num(F.lp) !== num(F.hp)) return []; F.hoof = num(F.hoof) + 1; if(F.hoof >= 2) return [end('dead', 'Hit a second time by the stallion.')]; return [st(-4, 'the hoofs'), PS(2)]; },
  dice125(c, s, h){ const F = F0(c); F.stk = 1; return [fn('dice125r')]; },
  dice125r(c, s, h){ return [dz('dy', '2d6', 'Roll two dice for your turn'), dz('dh', '2d6', 'Roll two dice for the gambler'), fn('dice125b')]; },
  dice125b(c, s, h){ const F = F0(c), a = num(F.dy), b = num(F.dh); if(a === b){ h.say(c, 'Equal: throw again.'); return [fn('dice125r')]; }
    if(a < b){ h.say(c, 'You lose your stake.'); return [gold(-1), to(213)]; }
    F.stk = num(F.stk) * 2; if(F.stk - 1 >= 9){ h.say(c, 'You win the maximum of 9 gold coins.'); return [gold(9), to(213)]; }
    h.say(c, `The stake doubles to ${F.stk}.`); return [fn('dice125r')]; },
  snake354(c, s, h){ const F = F0(c), n = num(F.snk); if(n >= 3 || num(c.gold) < 1) return [to('354b')];
    const o = []; for(let k = 1; k <= Math.min(5, num(c.gold)); k++) o.push([`Stake ${k} gold coin${k === 1 ? '' : 's'}`, [flag('sstk', k), flag('stry', 0), {t:'count', k:'snk'}, fn('snake2')]]);
    return [ch(`Snakes\u2019 Eyes: game ${n + 1} of 3.`, ...o, ['Stop playing', '354b'])]; },
  snake2(c, s, h){ const t = num(F0(c).stry) + 1; return [dz('se1', '1d6', `Try ${t} of 3: first die`), dz('se2', '1d6', 'Second die: a double wins'), fn('snake4')]; },
  snake4(c, s, h){ const F = F0(c), a = num(F.se1), b = num(F.se2), d = a === b ? a : 0; F.stry = num(F.stry) + 1; const k = num(F.sstk);
    if(d === 1){ h.say(c, 'Snakes\u2019 eyes: three times your stake.'); return [gold(2 * k), fn('snake354')]; }
    if(d){ h.say(c, 'A double: double your stake.'); return [gold(k), fn('snake354')]; }
    if(F.stry >= 3){ h.say(c, 'No double: you lose your stake.'); return [gold(-k), fn('snake354')]; }
    return [fn('snake2')]; },
  stair266(c, s, h){ const F = F0(c); F.sx = 0; F.sy = 0; F.stTry = num(F.stTry) + 1; return [fn('stair2')]; },
  stair2(c, s, h){ return [dz('sd', '1d6', `Staircase (attempt ${F0(c).stTry}): 5\u20136 up, 2\u20134 right, 1 lose 1 Stamina`), fn('stair3')]; },
  stair3(c, s, h){ const F = F0(c), r = num(F.sd); if(r === 1) return [st(-1, 'a slip on the staircase'), fn('stair2')];
    if(r >= 5) F.sy = num(F.sy) + 1; else F.sx = num(F.sx) + 1;
    if(num(F.sx) + num(F.sy) < 7) return [fn('stair2')];
    const lv = num(F.sy) + 1; h.say(c, `You reach level ${lv}.`);
    if(lv >= 6){ F.necro = lv; F.ab_necro = 1; return [note(`Necromancer Fighting Skill ${lv}.`), to('266b')]; }
    if(num(F.stTry) < 2) return [ch('Below level six.', ['Make a second attempt (\u22121 Luck)', [lk(-1, 'a second attempt'), fn('stair266')]], ['Give up', '266b'])];
    return [to('266b')]; },
  grid77(c, s, h){ const F = F0(c); F.gx = 0; F.gy = 6; F.gv = '0,6'; F.gb = 0; return [fn('grid2')]; },
  grid2(c, s, h){ return [dz('gd', '1d6', 'Throw the die: 5\u20136 up or down, 3\u20134 left or right, 1\u20132 stay and lose 1 Stamina'), fn('grid3')]; },
  grid3(c, s, h){ const F = F0(c), r = num(F.gd); if(r <= 2) return [st(-1, 'no move'), fn('grid2')];
    const V = String(F.gv).split(';'), mv = r >= 5 ? [['Up', 0, -1], ['Down', 0, 1]] : [['Left', -1, 0], ['Right', 1, 0]];
    const o = mv.map(([n, dx, dy]) => [n, num(F.gx) + dx, num(F.gy) + dy]).filter(([n, x, y]) => x >= 0 && x < 7 && y >= 0 && y < 7 && !V.includes(x + ',' + y));
    if(!o.length){ h.say(c, 'You cannot move that way.'); return [st(-1, 'unable to move'), fn('grid2')]; }
    return [ch(`You stand on row ${7 - num(F.gy)}, column ${num(F.gx) + 1} (counting from A).`, ...o.map(([n, x, y]) => [`Move ${n.toLowerCase()}${GS.has(x + ',' + y) ? ' (a snake block)' : ''}`, [fn('grid4', {x, y})]]))]; },
  grid4(c, s, h){ const F = F0(c), x = num(s.x), y = num(s.y); F.gx = x; F.gy = y; F.gv = F.gv + ';' + x + ',' + y;
    if(x === 6 && y === 0) return [note('You reach B.'), to(160)];
    if(GS.has(x + ',' + y)){ F.gb = num(F.gb) + 1; if(F.gb >= 3) return [end('dead', 'A third snake-bite.')]; return [st(-3, 'a snake-bite'), fn('grid2')]; }
    return [fn('grid2')]; },
  fiend358(c, s, h){ const F = F0(c), n = num(F.flowers);
    if(n >= 2){ F.flowers = n - 2; h.say(c, 'You hand over two flowers to placate the Fiends.'); return [to('358b')]; }
    const foes = [foe('First Maze Fiend', 6, 8), foe('Second Maze Fiend', 7, 7)];
    if(n === 1){ F.flowers = 0; h.say(c, 'One flower placates one Fiend.'); return [fight(foes.slice(0, 1), {onRound:'med_none', win:'358b'})]; }
    return [fight(foes, {onRound:'med_none', win:'358b', note:'One at a time.'})]; },
  gem392(c, s, h){ const g = gems(c), n = g.length; const D = [foe('First Kazilik Dragon', 10, 12), foe('Second Kazilik Dragon', 10, 14), foe('Third Kazilik Dragon', 11, 16)];
    c.inv = inv(c).filter(x => !g.slice(0, 3).includes(x));
    if(n >= 3){ h.say(c, 'Three gems placate the Dragons.'); return [to(359)]; }
    if(n) h.say(c, `You hand over ${n} gem${n === 1 ? '' : 's'}.`);
    return [fight(D.slice(0, 3 - n), {onRound:'med_none', win:359, note:'One at a time.'})]; },
  medal332(c, s, h){ const m = medals(c); if(!m.length) return [to(61)];
    return [ch('Place a Medallion in its niche.', ...m.map(x => [`The ${x}`, [drop(x), note(`${medNum(x)} \u2212 641 = ${medNum(x) - 641}.`), to(medNum(x) - 641)]]))]; },
  medal359(c, s, h){ const m = medals(c); if(!m.length) return [to(45)];
    return [ch('Place a second Medallion on the obelisk?', ...m.map(x => [`The ${x}`, [drop(x), note(`${medNum(x)} \u2212 874 = ${medNum(x) - 874}.`), to(medNum(x) - 874)]]))]; },
  opts321(c, s, h){ const o = []; if(hasI(c, 'Grey Talon of Sakar')) o.push(['Use the Grey Talon of Sakar', 43]); if(medals(c).length) o.push(['Call on your Medallion', 244]);
    return o.length ? [ch('You are thrown into space.', ...o)] : [to(83)]; },
  /* fight hooks */
  dbl1(c, st, f, h){ if(f.yd && f.yd[0] === 1 && f.yd[1] === 1) return [end('dead', 'A double 1: the Elkiem drowns you.')]; }
};
const GS = new Set(['1,0', '4,1', '0,2', '2,2', '3,3', '1,4', '3,5', '5,5']);
const MED = (c, st, f, h) => { const F = F0(c); if(num(c.st) > 0) return; const left = medals(c).length * 3 - num(F.medUsed); if(left <= 0) return;
  F.medUsed = num(F.medUsed) + 1; c.st = 4; c.sk = Math.max(1, num(c.sk) - 1); c.lk = Math.max(0, num(c.lk) - 1); f.foes.forEach(x => { x.st = 0; });
  h.say(c, `Your Medallion: you walk away from the lost fight with Stamina 4, \u22121 Skill, \u22121 Luck (${left - 1} use${left - 1 === 1 ? '' : 's'} left).`);
  const r = fnx.psn(c, {n:3}, h); if(r.length) return r; };
const HOOKS = {};
fnx.med_none = (c, st, f, h) => MED(c, st, f, h);
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight' && !/^med_/.test(x.onRound || '')){ const base = x.onRound; const name = 'med_' + (base || 'none'); if(!fnx[name]) fnx[name] = (c, st, f, h) => { if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } return MED(c, st, f, h); }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You carry a sword, leather armor, a backpack with Provisions for ten meals, 6 gold coins (one of them your lucky piece) and a potion of your choice.'), to(1));
const book0 = {id:'ff:35', sys:'ff', title:'Daggers of Darkness', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], eatAny:4, prov0:10, gold0:6,
  kit:['Sword', 'Leather Armor', 'Backpack'],
  kitText:'A sword, leather armor, a backpack with Provisions for ten meals, 6 gold coins (one sewn into your boot as your lucky piece) and one potion.',
  startLine:'Scratched by a Death Spell Dagger, you must cross Kazan, win the Clan Medallions and sit upon the Throne at Sharrabbas before the poison of Chingiz spreads through your body.',
  test(c, t){},
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(st && st.skSet === 'necro' && num(F.necro)) return num(F.necro); let k = v;
      if(st && (st.dark || st.skMod === 'darkfight') && !F.ab_darkfight) k -= 2;
      if(st && st.swordStrike && !F.ab_invuln) k += num(st.swordStrike);
      if(st && st.skAdj) k += num(st.skAdj); return k; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Poison', `${Math.min(num(F.psn), PSN_MAX)} of ${PSN_MAX}${F.psnDouble ? ' (doubled)' : ''}${F.psnStop ? ' (stopped)' : ''}`]);
    if(num(F.treff)) r.push(['Treffilli', String(F.treff)]);
    if(num(F.flowers)) r.push(['Flowers', String(F.flowers)]);
    const m = medals(c).length; if(m) r.push(['Medallion escapes', String(m * 3 - num(F.medUsed))]);
    const ab = []; if(F.ab_darkfight) ab.push('Darkfight'); if(num(F.necro)) ab.push(`Necromancer fighting ${F.necro}`); Object.keys(POW).forEach(k => { if(F['ab_' + k]) ab.push(POW[k][0]); });
    if(ab.length) r.push(['Abilities', ab.join(', ')]);
    return r; }
};
window.BOOKS.ff35 = book0;
})();
