const RULINGS = [
  ['Time boxes', 'The guide ticks the Time Sheet for you (21 boxes). When you tick box 19, a Hornet Assassin attacks (57) and you then go back to where you were; when you tick box 21 you have run out of time (326).'],
  ['Killing blows', 'A double 6 on your own dice in a fight, while you use your sword, kills your opponent at once. The guide checks every round, except where the book says you may not score killing blows.'],
  ['Without your sword', 'Where the book says that without your sword you fight at \u22122 and may not score killing blows, the guide applies both while you do not carry the Sword.'],
  ['Barolo\u2019s buckler (19)', 'It adds 1 to your Skill in a fight while you use your sword; it gives nothing against Bythos (196, 299).'],
  ['The numbers on your Adventure Sheet', 'In the shifting forest the guide writes down the digits for you. Once there are three, it turns to the section they make; it only offers the paths whose number you have not yet written.'],
  ['The potions (158)', 'While you carry a potion, any choice outside a fight offers to drink it; the guide turns to its section and brings you back.'],
  ['The tinder-box', 'The book has you strike sparks from a tinder-box (34, 171, 217, 284) without listing it in your starting kit, so the guide gives you one at the start.'],
  ['Bribes (30, 49, 387)', 'You type how many Gold Pieces you give; they are crossed off your sheet.'],
  ['The colour-changing wound', 'The wound in 203 and 250 is the one your left hand takes at 384.'],
  ['The Quagrant and the Ant Symbiote', 'Once the Quagrant has won a round you lose 2 extra Stamina in every later round, win or lose; once the Ant Symbiote has won three rounds you lose 1 extra in every later round.']
];
const MAGIC = ['Eye-shaped Gems', 'Jewelled Tiara', 'Gem-encrusted Breastplate', 'Feathered Boots', 'Golden Fist', 'Pearl-inlaid Skull', 'Onyx Sceptre', 'Crystal Globe'];
const POT = [['Ghulsh', 258], ['Arahl', 285], ['Zazzaz', 369]];
const fnx = {
  tick(c, s, h){ const F = F0(c); F.tb = num(F.tb) + 1; h.say(c, `You tick off a time box: ${F.tb} of 21.`);
    if(F.tb === 21) return [to(326)]; if(F.tb === 19) return [note('Box 19 is marked 57: note where you are.'), callTo(57)]; return []; },
  heal(c, s, h){ const b = num(c.st); c.st = Math.min(num(c.stI), b + num(s.n)); h.say(c, `+${num(c.st) - b} Stamina.`); return []; },
  lkUp(c, s, h){ c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.say(c, `The Luck Potion: Luck ${c.lk}, Initial Luck +1.`); return []; },
  giveSword(c, s, h){ if(!hasI(c, 'Sword')) c.inv = inv(c).concat(['Sword']); return []; },
  herbCode(c, s, h){ return [note('Key: P=0, A=1, T=2, E=1, U=2, H=0, M=3, Q=4. Add up the numbers in each herb\u2019s name; taken in order the totals give a three-figure section.'), ch('Work out the number from the herbs, or flee.', ['Turn to the number you worked out', [{t:'num', k:'hc', q:'Type the three-figure number', min:1, max:400, goto:true}]], ['Flee', 335])]; },
  windows(c, s, h){ const F = F0(c), W = [['w_397', 397, 'The far left wall'], ['w_94', 94, 'The left centre wall'], ['w_218', 218, 'The right centre wall'], ['w_340', 340, 'The far right wall']];
    const n = W.filter(w => F[w[0]]).length; if(n >= 3) return [note('This is the third window you have looked in.'), to(25)];
    return [ch('Back on the roof of the keep.', ['Return to your quarters', 151], ...W.filter(w => !F[w[0]]).map(w => [w[2], w[1]]))]; },
  forest(c, s, h){ const F = F0(c), N = String(F.nums || ''); if(N.length >= 3){ h.say(c, `The numbers on your sheet: ${N}.`); return [to(N)]; }
    const o = s.o.filter(x => !N.includes(x[0])).map(x => [x[2], [fn('addNum', {d:x[0]}), to(x[1])]]);
    return [ch(N ? `The numbers on your sheet so far: ${N}.` : 'Which path?', ...o, ...(s.x || []))]; },
  addNum(c, s, h){ const F = F0(c); F.nums = String(F.nums || '') + s.d; h.say(c, `You write down ${s.d}: ${F.nums}.`); return []; },
  bribe(c, s, h){ return [{t:'num', k:'brN', q:'How many Gold Pieces do you give them?', min:1, max:Math.max(1, num(c.gold)), simAns:Math.min(6, Math.max(1, num(c.gold)))}]; },
  bribeB(c, s, h){ const F = F0(c), n = Math.min(num(F.brN), num(c.gold)); F.brN = n; c.gold = num(c.gold) - n; h.say(c, `You hand over ${n} Gold Pieces.`); return []; },
  bribe2(c, s, h){ return num(F0(c).brN) >= 6 ? [to(185)] : [to(30)]; },
  chainLose(c, s, h){ const n = num(F0(c).ch); c.st = num(c.st) - n; h.say(c, `You fall: \u2212${n} Stamina.`); return num(c.st) <= 0 ? [end('dead', 'You fall from the chain to the hard crystal.')] : []; },
  chain294(c, s, h){ return num(F0(c).ch) <= 4 ? [to(124)] : [to(219)]; },
  chain2(c, s, h){ if(num(F0(c).ch) === 6) return [to(219)]; return [fn('chainLose'), to('124c')]; },
  vsSt(c, s, h){ return [{t:'dice', d:'2d6', k:'vs', q:s.q}, fn('vsSt2', s)]; },
  vsSt2(c, s, h){ const v = num(F0(c).vs); return (s.lt ? v < num(c.st) : v <= num(c.st)) ? [to(s.y)] : [to(s.n)]; },
  /* fight hooks */
  quag(c, st, f, h){ if(f.lost > 0){ if(f._q){ h.chg(c, 'st', -2, {why:'the Quagrant sucking at you'}); h.say(c, 'The Quagrant sucks at your flesh: \u22122 Stamina.'); } f._q = 1; } },
  ants(c, st, f, h){ if(f.lost >= 3){ if(f._a){ h.chg(c, 'st', -1, {why:'the ants'}); h.say(c, 'The ants bite: \u22121 Stamina.'); } f._a = 1; } },
  burning(c, st, f, h){ if(f._fireOn){ h.chg(c, 'st', -1, {why:'your burning clothes'}); h.say(c, 'Your clothes burn: \u22121 Stamina.'); } if(f._fire) f._fireOn = 1; },
  jailerFire(c, st, f, r, h){ if(f._fire) return; if(!r) return {label:'The jailer\u2019s torch: roll one die, 4 to 6 and your clothes catch alight', n:1}; if(r === 'skip') return; if(r[0] >= 4){ f._fire = 1; h.say(c, 'Your clothing catches alight!'); } }
};
const KILL = (c, st, f, h) => { const y = f.yd || []; if(st.noKill || !hasI(c, 'Sword')) return; if(y.length === 2 && y[0] === 6 && y[1] === 6){ const x = f.foes.find(z => z.st > 0); if(x){ f.foes.forEach(z => { z.st = 0; }); h.say(c, 'A double 6: a killing blow! The battle ends at once.'); } } };
const HOOKS = {kill_none:(c, st, f, h) => { KILL(c, st, f, h); }};
(function wrap(x){ if(Array.isArray(x)) return x.forEach(wrap); if(!x || typeof x !== 'object') return; if(x.t === 'fight'){ const base = x.onRound; const name = 'kill_' + (base || 'none'); if(!HOOKS[name]) HOOKS[name] = (c, st, f, h) => { KILL(c, st, f, h); if(base){ const r = fnx[base](c, st, f, h); if(Array.isArray(r)) return r; } }; x.onRound = name; } for(const k in x) if(k !== 't') wrap(x[k]); })(Object.values(S).map(v => v.s));
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You have your sword of Fangthane steel, battered leather armor, 5 Gold Pieces, a tinder-box and a backpack with Provisions for five meals. There is no potion.'), gold(5), to(1));
const book0 = {id:'ff:32', sys:'ff', title:'Slaves of the Abyss', series:'Fighting Fantasy', start:'start', S, fn:Object.assign(fnx, HOOKS), fnDice:{}, rulings:[], eatAny:4, potion:false, prov0:5,
  kit:['Sword', 'Leather Armor', 'Backpack', 'Tinder-box'], weapon:c => hasI(c, 'Sword') ? 'Sword' : 'No Sword',
  kitText:'Your sword of Fangthane steel, battered leather armor, 5 Gold Pieces, a backpack and Provisions for five meals. No potion.',
  startLine:'Kallamehr lies undefended while its army is away, and a silent horde comes from the east. Time is against you.',
  anyOpts(c){ if(c.g && c.g.fight) return []; return POT.filter(p => hasI(c, 'Potion: ' + p[0])).map(p => [`Drink the potion marked \u2018${p[0]}\u2019`, [drop('Potion: ' + p[0]), flag(p[0].toLowerCase()), callTo(p[1])]]); },
  test(c, t){ if(t === 'magic4') return MAGIC.filter(m => hasI(c, m)).length >= 4; },
  fightAdj(c, st, kind, x, v, f){
    if(kind === 'sk'){ let k = v; if(!hasI(c, 'Sword') && st && st.noSwordPen) k -= 2; if(hasI(c, 'Buckler') && hasI(c, 'Sword') && !(st && st.noBuckler)) k += 1; return k; }
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time boxes', `${num(F.tb)} of 21 ticked`]];
    if(F.nums) r.push(['Numbers on your sheet', String(F.nums)]);
    const k = [F.fly && 'the Spitting Fly', F.herbNames && 'the names of the herbs (Paa, Maet, Teth)', F.secret && 'the secret of Bythos\u2019s power', F.enthy && 'the name of Enthymesis'].filter(Boolean);
    if(k.length) r.push(['You know', k.join(', ')]);
    if(F.mema) r.push(['Mema', F.memaClean ? 'with you, washed clean' : 'with you']);
    return r; }
};
window.BOOKS.ff32 = book0;
})();
