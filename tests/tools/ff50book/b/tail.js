const RULINGS = [
  ['No Provisions', 'This adventure starts with no Provisions and no potion, as the book says; you regain Stamina only where a section gives it.'],
  ['Golden dragons’ teeth', 'When the book has you cast a tooth and turn to its number, the guide offers each numbered tooth you carry and turns to its number. The tooth with the flaming heart has no number: the guide offers it only once you have read the number of the Fire Elemental of Light (81), and then turns there.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Inquisitor’s puzzles, Zoot’s house, the gold coins, your ring), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Keys and rings with numbers', 'The guide keeps the numbers stamped on your items (the iron key, the silver ring, the gold ring) and turns to them when the book says so.'],
  ['Gold Pieces stamped with a “Z”', 'The guide counts how many of your Gold Pieces carry Zagor’s “Z”, for the ferryman and the Goblin’s cell.'],
  ['Without a sword', 'If you lose your sword, the guide takes 2 off your Attack Strength until you find another, as 340, 343 and 358 say.'],
  ['Demon’s breath', 'After 323 the guide takes 1 Stamina at every new section until you eat the Orc fleas (197).'],
  ['The crew', 'The guide counts Lorrie’s crew (ten with you) and takes the arrows’ toll for you.'],
  ['The eyeball contest (326)', 'Each contestant rolls five dice in one tap. If you do not win but tie with the Barbarian, you have not eaten more than he has (128).'],
  ['The duel with Zagor', 'Zagor makes you take off your armor: if you wear the breastplate, its Skill point does not count in the duel.']
];
const GOLDRE = /\bgold|golden|silver\b/i;
const isGS = x => GOLDRE.test(x) && !/painted gold|Copper/i.test(x);
const isG = x => /\bgold|golden/i.test(x) && !/painted gold/i.test(x);
const numOf = x => { const m = String(x).match(/\((\d+)\)/); return m ? m[1] : null; };
const teethWithNum = c => inv(c).filter(x => /tooth/i.test(x) && numOf(x));
const skNow = c => num(c.sk) - (F0(c).noSword ? 2 : 0);
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:s.a || 1}]; },
  useNum(c, s, h){ const re = new RegExp(s.re, 'i'), o = [];
    for(const x of inv(c)) if(re.test(x) && numOf(x)) o.push([`${s.btn}: ${x}`, [...(s.drop ? [drop(x)] : []), to(numOf(x))]]);
    if(/tooth/.test(s.re) && F0(c).know315 && hasI(c, 'Golden dragon tooth with a flaming heart')) o.push([`${s.btn}: the tooth with the flaming heart (Fire Elemental of Light, 315)`, [drop('Golden dragon tooth with a flaming heart'), to(315)]]);
    o.push([s.nolab, [to(s.no)]]);
    return [ch(s.q, ...o)]; },
  zgAdd(c, s, h){ const F = F0(c); F.zg = Math.max(0, num(F.zg) + num(s.by)); return []; },
  payCoin(c, s, h){ const F = F0(c); c.gold = Math.max(0, num(c.gold) - 1); if(num(F.zg) > num(c.gold)) F.zg = num(c.gold); h.say(c, `You give the old man a Gold Piece. Gold ${c.gold}.`); return []; },
  giveGS(c, s, h){ const o = []; const ok = s.gold ? isG : isGS;
    if(num(c.gold) > 0) o.push(['Give a Gold Piece', [fn('payCoin'), ...A(s.y)]]);
    for(const x of [...new Set(inv(c))]) if(ok(x)) o.push([`Give: ${x}`, [drop(x), ...A(s.y)]]);
    if(!o.length) return A(s.n);
    return [ch(s.q, ...o)]; },
  getSword(c, s, h){ const F = F0(c); if(F.noSword){ F.noSword = 0; h.say(c, 'You have a sword again: your Attack Strength is back to normal.'); } c.inv = c.inv || []; c.inv.push(s.n); return []; },
  loseSword(c, s, h){ const F = F0(c); const i = inv(c).findIndex(x => /sword/i.test(x)); if(i >= 0) c.inv.splice(i, 1); if(!inv(c).some(x => /sword/i.test(x))){ F.noSword = 1; h.say(c, 'Without a sword: −2 to your Attack Strength until you find another.'); } return []; },
  restore(c, s, h){ return [ch('The lucky charm rewards you: restore one score to its Initial value.', ['Restore your Skill', [{t:'restore', a:['sk']}]], ['Restore your Stamina', [{t:'restore', a:['st']}]])]; },
  crewAdd(c, s, h){ const F = F0(c); F.crew = Math.max(1, num(F.crew) + num(s.by)); h.say(c, `The crew, with you: ${F.crew}.`); return []; },
  crewRoll(c, s, h){ return [dz('cr', '1d6', 'Roll one die: the arrows strike down that many of the crew'), fn('crewRoll2', s)]; },
  crewRoll2(c, s, h){ const F = F0(c); F.crew = Math.max(1, num(F.crew) - num(F.cr)); h.say(c, `The crew, with you: ${F.crew}.`); return []; },
  crewLoss(c, s, h){ return [fn('crewRoll'), fn('crewLoss2', s)]; },
  crewLoss2(c, s, h){ return A(num(F0(c).crew) > 1 ? s.y : s.n); },
  razor(c, s, h){ return [dz('rz', '1d6', 'Roll one die for the number of Razorfish'), fn('razor2', s)]; },
  razor2(c, s, h){ const F = F0(c); h.say(c, `${num(F.rz)} Razorfish against a crew of ${num(F.crew)}.`); return A(num(F.rz) >= num(F.crew) ? s.y : s.n); },
  arrows2(c, s, h){ return [dz('a1', '1d6', 'Roll one die for the first arrow'), dz('a2', '1d6', 'Roll one die for the second arrow'), fn('arrows3', s)]; },
  arrows3(c, s, h){ const F = F0(c); return A(num(F.a1) <= 3 || num(F.a2) <= 3 ? s.y : s.n); },
  roll20(c, s, h){ const F = F0(c); F.r20 = 0; F.r20n = 0; return [fn('roll20b', s)]; },
  roll20b(c, s, h){ return [dz('r20d', '1d6', 'Roll one die towards 20'), fn('roll20c', s)]; },
  roll20c(c, s, h){ const F = F0(c); F.r20 = num(F.r20) + num(F.r20d); F.r20n = num(F.r20n) + 1; h.say(c, `Total ${F.r20} after ${F.r20n} roll${F.r20n > 1 ? 's' : ''}.`);
    if(F.r20 >= 20) return A(F.r20n <= 5 ? s.y : s.n); return [fn('roll20b', s)]; },
  snakes393(c, s, h){ return [dz('sn', '1d6', 'Roll one die: that many snakes bite your hand'), fn('snakes2', s)]; },
  snakes2(c, s, h){ const n = num(F0(c).sn); return [st(-n, 'the Gorgon’s snakes'), ...A(n <= 3 ? s.y : s.n)]; },
  armRoll(c, s, h){ const k = ['Shield', 'Helmet', 'Breastplate'].filter(x => hasI(c, x)).length; F0(c).armK = k; return [dz('ar', '1d6', `Roll one die, then add 1 for each piece of armor (you have ${k})`), fn('armRoll2', s)]; },
  armRoll2(c, s, h){ const F = F0(c), t = num(F.ar) + num(F.armK); h.say(c, `Total ${t}.`); return A(t <= 4 ? s.y : s.n); },
  mummyFire(c, s, h){ return [dz('mf', '1d6', 'Roll one die: that many Mummies catch fire'), fn('mummy2', s)]; },
  mummy2(c, s, h){ const n = Math.max(0, 6 - num(F0(c).mf)); h.say(c, n ? `${n} Mumm${n > 1 ? 'ies' : 'y'} left to fight.` : 'All six Mummies burn.');
    if(!n) return A(s.win); const fs = []; for(let i = 0; i < n; i++) fs.push(foe(`Mummy ${i + 1}`, 9, 12)); return [fight0(fs, {win:s.win})]; },
  rats(c, s, h){ return [dz('rt', '1d6', 'Roll one die: that many Giant Sewer Rats come up'), fn('rats2', s)]; },
  rats2(c, s, h){ const n = Math.max(1, num(F0(c).rt)), fs = []; for(let i = 0; i < n; i++) fs.push(foe(`Giant Sewer Rat ${i + 1}`, 5, 3)); return [fight0(fs, {win:s.win})]; },
  boxTake(c, s, h){ return [ch('The box is large: to take it you must leave two other items behind.', ['Take the box', [fn('dropOne', {q:'Leave behind the first item'}), fn('dropOne', {q:'Leave behind the second item'}), item('Box marked “Fire”')], 'items2'], ['Leave the box', []])]; },
  dropOne(c, s, h){ const o = [...new Set(inv(c))].map(x => [x, [drop(x)]]); if(!o.length) return []; return [ch(s.q, ...o)]; },
  shop116(c, s, h){ const F = F0(c); F.shopN = 0; c.gold = Math.max(0, num(c.gold) - 10); h.say(c, `You hand over 10 Gold Pieces. Gold ${c.gold}.`); return [fn('shopPick', s)]; },
  shopPick(c, s, h){ const F = F0(c); if(num(F.shopN) >= 5) return []; const L = [['Lantern'], ['Rope'], ['Hammer and Iron Spikes', 'Hammer', 'Iron spikes'], ['Garlic'], ['Mirror'], ['Axe'], ['Water Bottle', 'Water bottle'], ['Magnifying Glass', 'Magnifying glass'], ['Quill, Ink and Paper', 'Quill, ink and paper'], ['Silver Dagger', 'Silver dagger'], ['Leather Gloves', 'Leather gloves'], ['Healing Balm', 'Healing balm']];
    const o = L.filter(x => !(F.shopGot || []).includes(x[0])).map(x => [`Buy ${x[0]}`, [fn('shopGot', {k:x[0]}), item(...(x.length > 1 ? x.slice(1) : x)), fn('shopPick', s)]]);
    return [ch(`Choose item ${num(F.shopN) + 1} of 5 from Deep Sea’s slate`, ...o)]; },
  shopGot(c, s, h){ const F = F0(c); F.shopN = num(F.shopN) + 1; F.shopGot = (F.shopGot || []).concat([s.k]); return []; },
  eyeballs(c, s, h){ return [dz('eY', '5d6', 'Roll five dice for yourself'), dz('eB', '5d6', 'Five dice for the Barbarian'), dz('eC', '5d6', 'Five dice for the Caveman'), dz('eT', '5d6', 'Five dice for the Troglodyte'), fn('eye2', s)]; },
  eye2(c, s, h){ const F = F0(c), T = {You:num(F.eY), Barbarian:num(F.eB), Caveman:num(F.eC), Troglodyte:num(F.eT)};
    h.say(c, `You ${T.You}, Barbarian ${T.Barbarian}, Caveman ${T.Caveman}, Troglodyte ${T.Troglodyte}.`);
    const top = Math.max(...Object.values(T)), win = Object.keys(T).filter(k => T[k] === top);
    if(win.length > 1){ F.eTie = win; F.eTot = T; return [fn('eyeTie', s)]; }
    return fnx.eyeEnd(c, s, h, win[0], T); },
  eyeTie(c, s, h){ const F = F0(c), w = F.eTie; return [...w.map((k, i) => dz('et' + i, '1d6', `Tie-break: one die for ${k === 'You' ? 'yourself' : 'the ' + k}`)), fn('eyeTie2', s)]; },
  eyeTie2(c, s, h){ const F = F0(c), w = F.eTie, R = w.map((k, i) => num(F['et' + i])), top = Math.max(...R), ww = w.filter((k, i) => R[i] === top);
    if(ww.length > 1){ F.eTie = ww; return [fn('eyeTie', s)]; } return fnx.eyeEnd(c, s, h, ww[0], F.eTot); },
  eyeEnd(c, s, h, w, T){ h.say(c, w === 'You' ? 'You win the contest!' : `The ${w} wins the contest.`); if(w === 'You') return A(s.y); if(w === 'Barbarian' || T.Barbarian >= T.You) return A(s.b); return A(s.n); },
  harpy(c, s, h){ const F = F0(c); F.hpS = 6; F.egS = 11; if(hasI(c, 'Steel dagger')) return [ch('Throw your steel dagger at the Harpy first?', ['Throw the dagger', [drop('Steel dagger'), dz('hd', '1d6', 'Roll one die: 4–6 and the dagger hits the Harpy'), fn('harpyD', s)]], ['Don’t throw it', [fn('harpyR', s)]])]; return [fn('harpyR', s)]; },
  harpyD(c, s, h){ const F = F0(c); if(num(F.hd) >= 4){ F.hpS = num(F.hpS) - 2; h.say(c, `The dagger hits: Harpy Stamina ${F.hpS}.`); } else h.say(c, 'The dagger misses.'); return [fn('harpyR', s)]; },
  harpyR(c, s, h){ return [dz('hA', '2d6', 'Two dice for the Harpy (Skill 7)'), dz('eA', '2d6', 'Two dice for the giant eagle (Skill 6)'), fn('harpy2', s)]; },
  harpy2(c, s, h){ const F = F0(c), a = num(F.hA) + 7, b = num(F.eA) + 6;
    if(a > b){ F.egS = num(F.egS) - 2; h.say(c, `Harpy ${a}, eagle ${b}: the eagle is wounded, Stamina ${F.egS}.`); }
    else if(b > a){ F.hpS = num(F.hpS) - 2; h.say(c, `Eagle ${b}, Harpy ${a}: the Harpy is wounded, Stamina ${F.hpS}.`); }
    else h.say(c, `${a} each: no wound.`);
    if(num(F.hpS) <= 0) return A(s.y); if(num(F.egS) <= 0) return [end('dead', 'The Harpy wins and you fall from the giant eagle to your death.')]; return [fn('harpyR', s)]; },
  doppel(c, s, h){ return [dz('dA', '2d6', `Your Attack Strength: two dice + Skill ${skNow(c)}`), dz('dB', '2d6', 'The Doppelganger’s: two dice + Skill 9'), fn('doppel2', s)]; },
  doppel2(c, s, h){ const F = F0(c), a = num(F.dA) + skNow(c), b = num(F.dB) + 9; h.say(c, `${a} against ${b}.`);
    if(a === b) return [fn('doppel', s)]; F.dWin = a > b ? 1 : 0;
    return [dz('d1', '1d6', `${a > b ? 'You won the round' : 'It won the round'}: roll the first die (a double decides it)`), dz('d2', '1d6', 'Roll the second die'), fn('doppel3', s)]; },
  doppel3(c, s, h){ const F = F0(c); if(num(F.d1) !== num(F.d2)){ h.say(c, 'No double.'); return [fn('doppel', s)]; } return F.dWin ? A(s.win) : [end('dead', s.x)]; },
  gorgonBite(c, st, f, r, h){ if(!r) return {label:'The Gorgon’s snakes bite: roll one die', n:1}; h.chg(c, 'st', -r[0], {why:'snake bites'}); return num(c.st) <= 0 ? 'dead' : null; },
  hunchW(c, st, f, r, h){ const d = num(f.pend && f.pend.d); if(d) h.chg(c, 'st', d, {quiet:true}); h.chg(c, 'sk', -2, {why:'the withering stick'}); h.say(c, 'The withering stick costs you 2 Skill instead of Stamina.'); return null; },
  chaosHit(c, st, f, r, h){ if(!r) return {label:'You win the round: roll one die (5 or 6 pierces its heart)', n:1}; if(r[0] >= 5){ h.say(c, 'Your blow pierces its heart.'); return {end:A(st._win)}; } h.say(c, 'You miss its heart.'); return null; },
  slime(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Slime Beast’s drool (4–6 hits you)', n:1}; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'acid drool'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  chaosW(c, s, h){ return [fight0(s.foe, {noHit:1, onHit:'chaosHit', _win:s.win, note:'Its Stamina does not fall: each round you win, roll one die and 5 or 6 pierces its heart.'})]; }
};
const book0 = {id:'ff:50', sys:'ff', title:'Return to Firetop Mountain', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[{k:'r79', q:'Section 79 sends you to 352 to look in the chamber the Gorgon came from, but 352 is the Goblins’ cellar outside the mountain; section 96 sends you to 209, the Gorgon’s side chamber, for the same choice.', why:'The printed number at 79 looks like a misprint.', a:'Go to 209, the side chamber, as 96 does', b:'Follow the printed 352'}], prov0:0, gold0:0, potion:false,
  kit:['Sword', 'Backpack', 'Lantern'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A fine sword, clothes for travelling, a backpack and a lantern. No Provisions and no Gold.',
  startLine:'Anvil: Moose has sent you south to find the wizard Yaztromo.',
  begin(c){ const F = F0(c); F.zg = 0; F.crew = 0; },
  test(c, t){ const F = F0(c);
    if(t === 'nosword') return !!F.noSword;
    if(t === 'sil2') return inv(c).filter(x => x === 'Silver Piece').length >= 2;
    if(t === 'goldobj') return num(c.gold) > 0 || inv(c).some(isG);
    if(t === 'teeth') return inv(c).some(x => /Golden dragon tooth|Plain gold tooth/.test(x));
    if(t === 'marble') return inv(c).some(x => /marble/i.test(x));
    if(t === 'none354') return !hasI(c, 'Onyx egg') && !inv(c).some(x => /marble/i.test(x)) && !hasI(c, 'Hawthorn staff');
    if(t === 'none66') return !hasI(c, 'Garlic') && !hasI(c, 'Mirror') && !hasI(c, 'Whistle');
    if(t === 'items2') return inv(c).length >= 2; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk' && F.noSword) return v - 2;
    if(kind === 'sk' && st.duel && hasI(c, 'Breastplate')) return v - 1;
    if(kind === 'dmg' && st.noHit) return 0;
    if(kind === 'dmg' && st.dhead && !hasI(c, 'Silver dagger')) return 1;
    return v; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; if(num(F.zg)) r.push(['“Z” Gold Pieces', String(F.zg)]); if(num(F.crew) > 0) r.push(['Crew (with you)', String(F.crew)]); if(F.breath) r.push(['Demon’s breath', '−1 Stamina each section']); if(F.noSword) r.push(['Sword', 'none (−2 Attack Strength)']); return r; }
};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = []; for(const k of ['y', 'n', 'win', 'b', 'no', 'a']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); } if(o.length) x.to2 = o; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
for(const k of Object.keys(S)) if(k !== 'start' && k !== '197') S[k].s.unshift({t:'if', c:'f:breath', y:[st(-1, 'demon’s breath')], n:[]});
window.BOOKS.ff50 = book0;
})();
