const RULINGS = [
  ['Your army', 'You start with 100 Warriors, 50 Dwarfs, 50 Elven Archers and 20 Knights, and 700 Gold Pieces. Everyone who joins later is counted by kind on your sheet; Max\u2019s Marauders, the Northmen, the Hill Men, the River Raiders and the White Knights each keep their own line.'],
  ['Skirmish Battles', 'The guide compares the troops you send in (all of your army unless the section names a force) with the enemy, rolls one die on the Skirmish Battle Results table for you, and repeats until one side is wiped out. If your own troops are wiped out, you perish with them.'],
  ['Losses in blocks of five', 'When battle losses fall on more than one kind of soldier, you choose which kind loses each block of five. Losses the book gives as a plain number (the war-machines at 178, the darts at 315) are taken from your Warriors first, then from your other troops.'],
  ['Losses without a kind named (54, 74, 106, 131, 179, 216, 356, 367)', 'These are taken in blocks of five, by your choice, from any of your troops.'],
  ['Knights (317, 359)', 'At 359 the guide looks for the five White Knights among your Knights; at 317 your Knights are cut down to five.'],
  ['Numbers to remember', 'Where the book asks you to turn to a number you were told (the cost of the brass owl or green vase, the number on a ring, brooch, key or seal, the Hopper\u2019s words), the guide keeps the number with the item and offers it.'],
  ['No Provisions, no potion', 'As the book says, you set out without Provisions; there is no potion either. The green pill (361) restores 8 Stamina at any time outside a fight.'],
  ['The gift box (221)', 'Nothing later depends on what you put in the box.'],
  ['The dice game (125, 100)', 'At 100 you bet up to 50 Gold Pieces once; 7 always loses.']
];
const TT = {W:'Warriors', D:'Dwarfs', E:'Elven Archers', K:'Knights', X:'White Knights', N:'Northmen', M:'Max\u2019s Marauders', H:'Hill Men', R:'River Raiders'};
const KEYS = Object.keys(TT);
const T = (c, k) => num(F0(c)['t' + k]);
const ARMY = c => KEYS.reduce((a, k) => a + T(c, k), 0);
const setT = (c, k, v) => { F0(c)['t' + k] = Math.max(0, v); };
const dz = (k, d, q) => ({t:'dice', d, k, q});
const Y = x => A(x);
const TAB = {S:[[5,'A'],[5,'E'],[5,'E'],[5,'E'],[10,'E'],[15,'E']], E:[[10,'A'],[5,'A'],[5,'A'],[5,'E'],[5,'E'],[10,'E']], I:[[15,'A'],[10,'A'],[5,'A'],[5,'A'],[5,'E'],[5,'E']]};
const numIn = x => { const m = String(x).match(/\((\d+)\)/); return m ? +m[1] : 0; };
const takeOrder = (c, n, pool) => { let left = n; const order = pool || ['W', 'D', 'E', 'K', 'M', 'N', 'H', 'R', 'X']; const lost = [];
  for(const k of order){ if(left <= 0) break; const x = Math.min(left, T(c, k)); if(x > 0){ setT(c, k, T(c, k) - x); left -= x; lost.push(`${x} ${TT[k]}`); } } return lost; };
const fnx = {
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); if(c.st > b) h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  vsSk(c, s, h){ return num(F0(c)[s.k]) <= num(c.sk) ? Y(s.y) : Y(s.n); },
  troops(c, s, h){ const k = s.k, b = T(c, k); setT(c, k, b + num(s.n)); const d = T(c, k) - b; if(d) h.say(c, `${d > 0 ? '+' : '\u2212'}${Math.abs(d)} ${TT[k]}${s.why ? ' (' + s.why + ')' : ''}: ${T(c, k)} left.`); return []; },
  zero(c, s, h){ const b = T(c, s.k); if(b){ setT(c, s.k, 0); h.say(c, `All ${b} of your ${TT[s.k]} are lost (${s.why}).`); } return []; },
  knights5(c, s, h){ const k = T(c, 'K'); if(k > 5){ setT(c, 'K', 5); h.say(c, `Only five of your Knights are left standing (\u2212${k - 5}).`); } return []; },
  lose(c, s, h){ return [fn('alloc', {left:num(s.n), why:s.why})]; },
  alloc(c, s, h){ let left = num(s.left); const have = KEYS.filter(k => T(c, k) > 0); const use = s.use ? JSON.parse(s.use) : null;
    const pool = use ? have.filter(k => num(use[k]) > 0) : have;
    if(left <= 0 || !pool.length){ if(left > 0) h.say(c, 'No troops are left to lose.'); return []; }
    if(pool.length === 1){ const k = pool[0], x = Math.min(left, use ? num(use[k]) : T(c, k)); setT(c, k, T(c, k) - x); if(use){ use[k] = num(use[k]) - x; F0(c).skUse = JSON.stringify(use); } h.say(c, `\u2212${x} ${TT[k]} (${s.why}).`); return []; }
    return [ch(`Losses (${s.why}): ${left} still to take. Choose who loses the next five.`, ...pool.map(k => [`${TT[k]} (${use ? num(use[k]) : T(c, k)} left)`, [fn('alloc1', {k, left, why:s.why, use:s.use ? 1 : 0})]]))]; },
  alloc1(c, s, h){ const F = F0(c), use = s.use ? JSON.parse(F.skUse || '{}') : null; const k = s.k, avail = use ? num(use[k]) : T(c, k), x = Math.min(5, num(s.left), avail);
    setT(c, k, T(c, k) - x); if(use){ use[k] = num(use[k]) - x; F.skUse = JSON.stringify(use); } h.say(c, `\u2212${x} ${TT[k]}.`);
    return [fn('alloc', {left:num(s.left) - x, why:s.why, use:use ? F.skUse : undefined})]; },
  skirm(c, s, h){ const F = F0(c); const use = {};
    if(s.use){ for(const k in s.use) use[k] = Math.min(num(s.use[k]), T(c, k)); } else KEYS.forEach(k => { if(T(c, k)) use[k] = T(c, k); });
    F.skUse = JSON.stringify(use); F.skE = num(s.e); F.skName = s.name;
    const tot = Object.values(use).reduce((a, b) => a + b, 0);
    if(!tot) return [end('dead', 'You have no troops to fight with, and you perish.')];
    h.say(c, `Skirmish Battle: your ${tot} troops against ${s.e} ${s.name}.`); return [fn('skirmR', {w:s.w})]; },
  skirmR(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0), e = num(F.skE); const sit = a > e ? 'superior' : a === e ? 'even' : 'inferior';
    return [dz('skd', '1d6', `Skirmish Battle: your ${a} against ${e} ${F.skName} (you are ${sit}). Roll one die`), fn('skirm2', {w:s.w})]; },
  skirm2(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0), e = num(F.skE);
    const sit = a > e ? 'S' : a === e ? 'E' : 'I', [n, who] = TAB[sit][num(F.skd) - 1];
    const tail = [fn('skirm3', {w:s.w})];
    if(who === 'E'){ F.skE = Math.max(0, e - n); h.say(c, `The ${F.skName} lose ${Math.min(n, e)} (${F.skE} left).`); return tail; }
    h.say(c, `You lose ${Math.min(n, a)} troops.`); return [fn('alloc', {left:Math.min(n, a), why:'the Skirmish Battle', use:F.skUse}), ...tail]; },
  skirm3(c, s, h){ const F = F0(c), use = JSON.parse(F.skUse), a = Object.values(use).reduce((x, y) => x + y, 0);
    if(a <= 0) return [end('dead', 'Your troops are wiped out, and you perish with them.')];
    if(num(F.skE) <= 0){ h.say(c, `The ${F.skName} are wiped out.`); return Y(s.w); }
    return [fn('skirmR', {w:s.w})]; },
  imps4(c, s, h){ return [dz('imp', '2d6', `Roll two dice: the number of misses (your ${T(c, 'E')} Elves fire ${2 * T(c, 'E')} arrows)`), fn('imps4b')]; },
  imps4b(c, s, h){ const shot = Math.max(0, 2 * T(c, 'E') - num(F0(c).imp)), left = Math.max(0, 50 - shot); h.say(c, `${Math.min(50, shot)} Fire Imps are shot down; ${left} remain.`);
    return left ? [fn('skirm', {e:left, name:'Fire Imps', w:[to(316)], use:{W:30}})] : [to(316)]; },
  war178(c, s, h){ return [dz('wm1', '4d6', 'Roll four dice: troops cut down by the first salvo'), fn('war178b', {k:'wm1'}), dz('wm2', '4d6', 'Roll four dice: troops cut down by the second salvo'), fn('war178b', {k:'wm2'}), fn('war178c')]; },
  war178b(c, s, h){ const n = num(F0(c)[s.k]), lost = takeOrder(c, n); h.say(c, `The war-machines cut down ${lost.join(', ') || 'no one'}.`); return []; },
  war178c(c, s, h){ const a = ARMY(c); h.say(c, `Your army now numbers ${a}.`); return a < 100 ? [to(59)] : [to(13)]; },
  darts315(c, s, h){ const n = num(F0(c).darts) + 2, lost = takeOrder(c, n); h.say(c, `The darts kill ${lost.join(', ') || 'no one'}.`); return ARMY(c) ? [] : [end('dead', 'Your whole army falls to the darts.')]; },
  pie14(c, s, h){ return [dz('py', '1d6', 'Roll one die and add it to your Skill'), fn('pie2', {first:1})]; },
  pie2(c, s, h){ const F = F0(c); F.pieY = (s.first ? num(c.sk) : num(F.pieY)) + num(F.py); h.say(c, `Your score: ${F.pieY}.`);
    if(F.pieY >= 40) return [to(60)];
    return [dz('pb', '1d6', 'Roll one die for Big Belly Man'), fn('pie3', {first:s.first})]; },
  pie3(c, s, h){ const F = F0(c); F.pieB = (s.first ? 13 : num(F.pieB)) + num(F.pb); h.say(c, `Big Belly Man: ${F.pieB}.`);
    if(F.pieB >= 40) return [to(388)];
    return [dz('py', '1d6', 'Roll one die and add it to your score'), fn('pie2')]; },
  hilo(c, s, h){ const g = num(c.gold); const st = [1, 5, 10, 20, 50].filter(x => x <= g);
    if(!st.length) return [note('You have no gold to bet.'), to(173)];
    return [ch('How much do you bet?', ...st.map(x => [`${x} Gold Piece${x === 1 ? '' : 's'}`, [flag('hlS', x), ch('High (8\u201312) or low (2\u20136)?', ['High', [flag('hlP', 'h'), fn('hilo2')]], ['Low', [flag('hlP', 'l'), fn('hilo2')]])]]))]; },
  hilo2(c, s, h){ return [dz('hl', '2d6', 'Roll two dice'), fn('hilo3')]; },
  hilo3(c, s, h){ const F = F0(c), r = num(F.hl), x = num(F.hlS), win = (F.hlP === 'h' && r >= 8) || (F.hlP === 'l' && r <= 6);
    return win ? [gold(x), to(19)] : [gold(-x), to(173)]; },
  numItem(c, s, h){ const it = inv(c).filter(x => String(x).startsWith(s.it) && numIn(x));
    return [ch('Choose.', ...it.map(x => [`${s.q} (${numIn(x)})`, [to(numIn(x))]]), [s.nq || 'You do not have one', [to(s.n)]])]; },
  loseJewels(c, s, h){ const gone = inv(c).filter(x => /Pendant|Ring/.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `Stolen: ${gone.join(', ')}.`); return []; },
  loseGoldItems(c, s, h){ const gone = inv(c).filter(x => /^Gold /.test(x)); c.inv = inv(c).filter(x => !gone.includes(x)); if(gone.length) h.say(c, `The Leprechaun takes ${gone.join(', ')}.`); return []; },
  goldAll(c, s, h){ c.gold = 0; return []; },
  opts394(c, s, h){ const o = [], p = inv(c).filter(x => /Pendant/.test(x));
    if(p.length) o.push(['Use a pendant', 236]); if(hasI(c, 'Crystal of Light')) o.push(['Use the Crystal of Light', 39]); o.push(['Use your sword', 301]);
    return [ch('Agglax watches you approach from his sedan chair.', ...o)]; },
  shop287(c, s, h){ const W = [['Brass Owl (10)', 10], ['Copper Lantern', 5], ['Helmet (from Bonny\u2019s shop)', 10], ['Ivory Box', 5], ['Green Vase (20)', 20]];
    const o = W.filter(w => !hasI(c, w[0]) && num(c.gold) >= w[1]).map(w => [`Buy the ${w[0].replace(/ \(.*\)/, '')} (${w[1]} Gold Pieces)`, [gold(-w[1]), item(w[0]), fn('shop287')]]);
    return [ch('Bonny\u2019s pawnshop.', ...o, ['Leave the shop', 141])]; },
  wwLost(c, st, f, h){ F0(c).wwL = num(f.lost); },
  ww374(c, s, h){ const l = num(F0(c).wwL); delete F0(c).wwL; return l ? [to(228)] : [to(305)]; }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), TR('W', 100, 'hired in Fang'), TR('D', 50, 'hired in Fang'), TR('E', 50, 'hired in Fang'), TR('K', 20, 'hired in Fang'), note('You carry a sword and shield, leather armor and a backpack, and 700 Gold Pieces in a chest on a mule. There are no Provisions and no potion.'), to(1));
const book0 = {id:'ff:36', sys:'ff', title:'Armies of Death', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice:{}, rulings:[], prov0:0, potion:false, gold0:700,
  kit:['Sword', 'Shield', 'Leather Armor', 'Backpack'],
  kitText:'A sword and shield, leather armor and a backpack; 700 Gold Pieces and an army of 100 Warriors, 50 Dwarfs, 50 Elven Archers and 20 Knights. No Provisions and no potion.',
  startLine:'You lead your army out of Fang to raise more troops and destroy Agglax the Shadow Demon and his growing Army of Death.',
  anyOpts(c){ if(c.g && c.g.fight) return []; const o = []; if(hasI(c, 'Green Pill')) o.push(['Take the green pill (+8 Stamina)', [drop('Green Pill'), fn('heal', {n:8})]]); return o; },
  test(c, t){},
  fightAdj(c, st, kind, x, v, f){ if(kind === 'sk' && st && st.skAdj) return v + num(st.skAdj); return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const r = [['Army', String(ARMY(c))]]; KEYS.forEach(k => { if(T(c, k)) r.push([TT[k], String(T(c, k))]); }); return r; }
};
window.BOOKS.ff36 = book0;
})();
