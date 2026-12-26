const RULINGS = [
  ['Bonus points', 'Before you set out you add two bonus points: choose two of Skill +1, Luck +1 and Stamina +2 (each once). Skill and Luck cannot go above 12; your Initial scores rise with them.'],
  ['Time Track, Nemesis and Honour', 'The guide keeps your Time Track, Nemesis and Honour scores (all start at 0; Honour can go below zero) and shows them on your sheet. Where a paragraph checks one, the guide checks it for you.'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes a Provision without giving Stamina; with none left you lose 2 Stamina instead. You may also eat at any time out of a fight for 4 Stamina. You can carry 12 Provisions (17 with the magic leather bag).'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Armor, Shield, Sword and Mirror Numbers, a name turned into a number, a page of the Tome, the stripes on a pod), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Magic items in a fight', 'The guide adds the Attack Strength bonuses of the Magic Armor, Magic Shield and a magic sword where the book gives them (only one magic sword counts at a time). The Magic Mirror’s charges, the Potions, the liqueur and the Poison Antidote and Salve are offered among your choices when they can be used.'],
  ['Dreamtime', 'While you are in Dreamtime, if your Stamina falls to zero you do not die: the guide takes you to 281 at once, and you wake with 1 Stamina. Skill lost to the Wraith Horde comes back when you wake.'],
  ['Poison', 'Where a foe’s blow carries poison, the guide adds the extra damage for the rounds the book gives. Poison Salve smeared before a fight stops that extra damage in your next fight against a poisoned weapon; the Poison Antidote, after a fight, gives back the Stamina the poison took in it.'],
  ['Fights where only the highest Attack Strength wounds', 'Against the three pilgrims (55) the guide rolls each Attack Strength and only the highest of all wounds; a tie for the highest means no one is hurt that round.'],
  ['The armor’s dwarves (9)', 'Section 9 gives no way on if you hold the Sword or the Shield but have not yet tried for the other; the guide then lets you go on to 41, as when you have neither.'],
  ['The slippery passage (205)', 'The book asks for two Skill tests per climb; the guide counts a climb as made only when both succeed. Each failed climb costs 1 Stamina and adds 1 to your Time Track.']
];
const HUMAN = /Assassin|Acolyte|Wizard|Pilgrim|Thief|Thug|High Priest/;
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const bow = c => hasI(c, 'Longbow') || hasI(c, 'Crossbow');
const anyPotion = c => inv(c).filter(x => /^Potion of /.test(x));
const PZA = {triad:162, as50:118, as54:118, shield5:350, shield10:7, armor130:60, mirror4:25, mirror3:300, mirror2:200, sphere117:374, nevill258:222, nevill204:148, nevill298:74,
  coin206:180, coin220:270, years87:150, tome75:256, tomeRunes:229, tomeWard:44, tomeRiddles:191, pass178:124, proof260:360, pod172:320, pod177:336, pod326:16, boots177:291,
  priest383:140, tattoo383:c => F0(c).mark55 ? 165 : 105, shieldNo:70, ndGo:c => F0(c).amulet ? 289 : 162};
const provCap = c => num(F0(c).provCap) || 12;
const meal = c => { if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } return ''; };
const skNow = c => num(c.sk);
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const dz2 = (k, q) => dz(k, '2d6', q);
const DREAM = new Set([20, 56, 318, 218, 292, 95, 395, 146, 123, 31, 104, 381, 174, 235, 211, 179, 329, 361, 366, 243, 377, 185, 269, 312, 113, 191, 251, 305, 386, 139, 158, 102, 348, 227, 255, 375, 36, 84, 338, 290, 392, 116, 164, 349, 59, 15, 362, 379, 320, 205, 172, 88, 189, 117, 144, 374, 321, 53, 156, 368, 399, 108, 278, 48, 388, 147, 177, 271, 291, 199, 149, 82, 4, 295, 70, 216, 7, 350, 244, 71, 98, 230, 253, 306, 214, 400, 335, 24, 365].map(String));
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + num(s.add), ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, num(s.add), ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod) + num(s.add), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skPlus(c, s, h){ return [fn('skR', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Skill, adding ${s.add}`})]; },
  lkPlus(c, s, h){ return [fn('lkT', {y:A(s.y), n:A(s.n), add:s.add, q:s.q || `Test your Luck, adding ${s.add}`})]; },
  pz(c, s, h){ const v = PZA[s.key]; const a = typeof v === 'function' ? v(c) : v; return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:a || 1}]; },
  tt(c, s, h){ const F = F0(c); F.tt = Math.max(0, num(F.tt) + num(s.by)); h.say(c, `Time Track ${s.by >= 0 ? '+' : ''}${s.by}: ${F.tt}.`); return []; },
  ttDie(c, s, h){ return [dz('td', '1d6', 'Roll one die: add it to your Time Track'), fn('ttDie2')]; },
  ttDie2(c, s, h){ return [fn('tt', {by:num(F0(c).td)})]; },
  nem(c, s, h){ const F = F0(c); F.nem = Math.max(0, num(F.nem) + num(s.by)); h.say(c, `Nemesis ${s.by >= 0 ? '+' : ''}${s.by}: ${F.nem}.`); return []; },
  honor(c, s, h){ const F = F0(c); F.hon = num(F.hon) + num(s.by); h.say(c, `Honour ${s.by >= 0 ? '+' : ''}${s.by}: ${F.hon}.`); return []; },
  mustEat(c, s, h){ const F = F0(c), times = F.doubleMeals ? 2 : 1; for(let i = 0; i < times; i++){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You collapse from hunger.')]; } } return []; },
  huntOrEat(c, s, h){ if(!bow(c)) return [fn('mustEat')]; return [ch('A meal is due.', ['Hunt with your bow instead (add 1 to your Time Track)', [fn('tt', {by:1})]], ['Eat a meal from your Provisions', [fn('mustEat')]])]; },
  provUp(c, s, h){ const n = Math.max(0, Math.min(num(s.n), provCap(c) - num(c.prov))); c.prov = num(c.prov) + n; h.say(c, `Provisions: ${c.prov}.`); return []; },
  provMax(c, s, h){ c.prov = Math.max(num(c.prov), provCap(c)); h.say(c, `Provisions: ${c.prov}.`); return []; },
  provCap(c, s, h){ F0(c).provCap = num(s.n); return []; },
  st2d(c, s, h){ return [dz2('s2', `Roll two dice: the Stamina you lose to ${s.why}`), fn('st2db', s)]; },
  st2db(c, s, h){ return [st(-num(F0(c).s2), s.why)]; },
  stDieLoss(c, s, h){ return [dz('sd', '1d6', `Roll one die${s.plus ? ' (+' + s.plus + ')' : ''}: the Stamina you lose`), fn('stDie2', s)]; },
  stDie2(c, s, h){ return [st(-(num(F0(c).sd) + num(s.plus)), s.why)]; },
  stI(c, s, h){ c.stI = num(c.stI) + num(s.n); c.st = Math.min(num(c.stI), num(c.st) + num(s.n)); h.say(c, `Initial Stamina ${c.stI}.`); return []; },
  lkI(c, s, h){ c.lkI = Math.min(12, num(c.lkI) + num(s.n)); c.lk = Math.min(num(c.lkI), num(c.lk) + num(s.n)); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  lkBoth(c, s, h){ c.lkI = Math.max(0, num(c.lkI) + num(s.n)); c.lk = Math.max(0, Math.min(num(c.lkI), num(c.lk) + num(s.n))); h.say(c, `Initial Luck ${c.lkI}, Luck ${c.lk}.`); return []; },
  sk1both(c, s, h){ c.skI = Math.min(12, num(c.skI) + 1); c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Initial Skill ${c.skI}, Skill ${c.sk}.`); return []; },
  restoreStLk(c, s, h){ c.st = Math.max(num(c.st), num(c.stI)); c.lk = Math.max(num(c.lk), num(c.lkI)); h.say(c, `Stamina ${c.st}, Luck ${c.lk}.`); return []; },
  armorNo(c, s, h){ F0(c).armorNo = num(s.n); return []; },
  swordNo(c, s, h){ F0(c).swordNo = num(s.n); return []; },
  shieldNo(c, s, h){ F0(c).shieldNo = num(s.n); return []; },
  sphereNo(c, s, h){ F0(c).sphereNo = num(s.n); return []; },
  mirrorNew(c, s, h){ F0(c).mirror = 3; return []; },
  mirrorCh(c, s, h){ const F = F0(c); if(hasI(c, 'Magic Mirror')){ F.mirror = num(F.mirror) + num(s.n); h.say(c, `The Magic Mirror gains a charge: ${F.mirror}.`); } return []; },
  amulet312(c, s, h){ return [dz('am', '1d6', 'Roll one die: the Magic Amulet’s charges (the roll plus 1, unless you roll a 6)'), fn('am2')]; },
  am2(c, s, h){ const F = F0(c), r = num(F.am); F.amuletCh = r === 6 ? 6 : r + 1; h.say(c, `The Magic Amulet has ${F.amuletCh} charges.`); return []; },
  ndStam(c, s, h){ const F = F0(c); F.ndTT = Math.ceil(num(F.tt) / 10) - 6; h.say(c, `Your Time Track of ${num(F.tt)} gives the Night Dragon ${F.ndTT >= 0 ? '+' : ''}${F.ndTT} Stamina.`); return []; },
  ndPlus(c, s, h){ const F = F0(c); F.ndSt = num(F.ndSt) + num(s.n); return []; },
  ndSk(c, s, h){ const F = F0(c); F.ndSkM = num(F.ndSkM) + num(s.n); return []; },
  ndSkull(c, s, h){ const F = F0(c); F.skullSt = num(F.skullSt) + num(s.n); return []; },
  ndGo(c, s, h){ return [fn('pz', {key:'ndGo', q:'The paragraph you know for the Night Dragon'})]; },
  nd295(c, s, h){ const F = F0(c), o = [];
    if(hasI(c, 'Sphere of Light') && !F.sphere244) o.push(['Use the Sphere of Light: turn to the Sphere Number', [fn('pz', {key:'sphere295', q:'The Sphere Number (turn to that number)'})]]);
    const mid = F._mid && F._mid.nd, sk0 = 17 + num(F.ndSkM), st0 = 32 + num(F.ndSt) + num(F.ndTT);
    const fo = {key:'nd', nd295:1, win:[to(71)], note:'Each of its blows costs you 3 Stamina.'};
    if(!F.ndLowDone){ fo.lowSt = 4; fo.lowTo = [fn('ndLow')]; }
    if(!mid && hasI(c, 'Magic Sword')) fo.first = 'win';
    const f = fight0(foe('Night Dragon', sk0, Math.max(1, st0), {nd:1, dmg:3}), fo);
    o.push(['Fight the Night Dragon', [f]]);
    return [ch(mid ? 'The fight with the Night Dragon goes on.' : `The Night Dragon: Skill ${sk0}, Stamina ${Math.max(1, st0)}.`, ...o)]; },
  ndLow(c, s, h){ const F = F0(c); F.ndLowDone = 1; F._mid = F._mid || {}; F._mid.nd = {foes:(F._foeSts || []).slice(), champs:[], allies:[], rnd:num(F._fRounds)}; return [to(216)]; },
  shield7(c, s, h){ H2.drop(c, 'Magic Shield'); c.st = Math.min(num(c.stI), num(c.st) + 10); h.say(c, `The Magic Shield’s energies heal you: Stamina ${c.st}. The Shield is gone.`); return []; },
  breath4(c, s, h){ return [st(-6, 'the Dragon’s breath'), to(295)]; },
  c32(c, s, h){ return [ch('The guards will not let you in.', ['Attack the guards and fight your way in', [to(223)]], ['Back off and look for another way in', [to(135)]], ['Leave Carnex and try elsewhere', [to(75)]])]; },
  dream20(c, s, h){ const F = F0(c), steps = [];
    if(F.dream) steps.push(dz('dt', '1d6', 'Back in the misty chamber: roll one die (less 1) for your Time Track'), fn('dt2'));
    F.dream = 1; delete F.white218;
    const P = [['The blue passage', 56, 'v56'], ['The green passage', 318, 'v318'], ['The white passage', 218, 'v218'], ['The yellow passage', 292, 'v292'], ['The grey passage', 95, 'v95'], ['The black passage', 395, 'v395'], ['The silver passage', 146, '']];
    const o = P.filter(p => !p[2] || !F[p[2]]).map(p => [p[0], [to(p[1])]]);
    o.push(['End your adventures in Dreamtime by waking', [to(31)]]);
    return [...steps, ch('Which passage will you follow?', ...o)]; },
  dt2(c, s, h){ return [fn('tt', {by:Math.max(0, num(F0(c).dt) - 1)})]; },
  wake31(c, s, h){ return [ch('Try to wake: roll one die (4 or more wakes you).', ['Roll as it falls', [fT('wake2', {plus:0}, ['281', '20'])]], ['Spend 1 Luck to add 1 to the roll', [fT('wake2', {plus:1}, ['281', '20'])], 'lk>=1'])]; },
  wake2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('wk', '1d6', `Roll one die${s.plus ? ' (+1)' : ''}`), fn('wake3', s)]; },
  wake3(c, s, h){ const F = F0(c), t = num(F.wk) + num(s.plus); if(t >= 4) return [to(281)];
    const left = ['v56', 'v318', 'v218', 'v292', 'v95', 'v395'].some(k => !F[k]); if(left) return [to(20)];
    return [fn('tt', {by:2}), fn('wake31')]; },
  wakeFix(c, s, h){ const F = F0(c); delete F.dream; delete F.white218; if(num(c.st) <= 0){ c.st = 1; h.say(c, 'You wake with 1 Stamina.'); } if(num(F.dreamSk)){ c.sk = Math.min(num(c.skI), num(c.sk) + num(F.dreamSk)); h.say(c, `Your lost Skill returns: Skill ${c.sk}.`); F.dreamSk = 0; } return []; },
  dst(c, s, h){ c.st = num(c.st) + num(s.n); h.say(c, `${s.n} Stamina${s.why ? ' · ' + s.why : ''}: ${c.st}.`); if(num(c.st) <= 0 && F0(c).dream){ h.say(c, 'You are “killed” in Dreamtime: you wake at once.'); return [to(281)]; } if(num(c.st) <= 0) return [end('dead', 'Your Stamina is gone.')]; return []; },
  chillFlee(c, s, h){ return [dz('cf', '1d6', 'Roll one die: half, rounded up, is the blows the Chillshadow strikes as you flee (2 each)'), fn('chillF2')]; },
  chillF2(c, s, h){ const n = Math.ceil(num(F0(c).cf) / 2); return [fn('dst', {n:-2 * n, why:`${n} blow${n > 1 ? 's' : ''} as you flee`})]; },
  flee377(c, s, h){ return [dz('fl', '1d6', 'Roll one die: the free hits the monster gets (2 each)'), fn('fl377b')]; },
  fl377b(c, s, h){ const n = num(F0(c).fl); return [fn('dst', {n:-2 * n, why:`${n} free hit${n > 1 ? 's' : ''}`})]; },
  luckNem59(c, s, h){ const add = Math.max(0, num(F0(c).nem) - 7); return [fn('lkT', {y:A(s.y), n:A(s.n), add, q:`Test your Luck${add ? ', adding ' + add : ''}`})]; },
  luck74(c, s, h){ const o = [['Test your Luck as it falls', [fn('lkT', {y:[fn('honor', {by:-1}), to(250)], n:[to(100)], q:'Pass the guards: Test your Luck'})]]];
    if(hasI(c, 'Vial of smoke powder')) o.push(['Use the smoke powder as a decoy (subtract 3; if Lucky, regain 1 Luck)', [drop('Vial of smoke powder'), fn('lkT', {y:[lk(1, 'the decoy'), fn('honor', {by:-1}), to(250)], n:[to(100)], add:-3, q:'Pass the guards: Test your Luck, subtracting 3'})]]);
    return [drop('Potion of Invisibility'), ch('Make yourself invisible and head for the camp.', ...o)]; },
  race(c, s, h){ return [dz2('ra', s.q || 'Your Attack Strength: two dice'), dz2('rb', 'His Attack Strength: two dice'), fn('race2', s)]; },
  race2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'A draw: roll again.'); return [fn('race', s)]; } return A(a > b ? s.y : s.n); },
  stone78(c, s, h){ return [fn('skR', {y:[to(332)], n:[fight0(foe('Second Stonemelder', 8, 8), {win:[to(332)]})], q:'Escape the rising Stonemelder: Test your Skill'})]; },
  rounds86(c, s, h){ const n = num(F0(c)._fRounds); h.say(c, `The fight took ${n} Attack Rounds.`); return [...(n > 7 ? [fn('nem', {by:2})] : []), ch('Search the room or leave?', ['Leave and open the door in the right-hand passage', [to(133)]], ['Leave and descend the winding stairs', [to(340)], '!f:v340'], ['Search this room', [to(396)]])]; },
  regain101(c, s, h){ return []; },
  firewater(c, s, h){ const F = F0(c), n = cnt(c, 'Firewater'), o = [];
    if(n < 4 && num(c.gold) >= 8) o.push(['Buy two bottles (8 Gold Pieces)', [gold(-8), item('Firewater', 'Firewater'), fn('firewater')]]);
    if(n >= 2 && n < 4 && num(c.gold) >= 4) o.push(['Buy one more bottle (4 Gold Pieces)', [gold(-4), item('Firewater'), fn('firewater')]]);
    if(n >= 1 && num(c.gold) >= 1 && !hasI(c, 'Empty corked bottle')) o.push(['Buy an empty corked bottle (1 Gold Piece)', [gold(-1), item('Empty corked bottle'), fn('firewater')]]);
    o.push(['Done', []]); return [ch(`Larssen’s Firewater: 4 Gold Pieces a bottle, at least two (carry at most four). Gold ${num(c.gold)}.`, ...o)]; },
  shopX(c, s, h){ const o = [], keep = num(s.keep);
    for(const [n, cost, steps] of s.L){ if(steps.item && hasI(c, steps.item) && steps.one) continue; if(num(c.gold) - cost < keep) continue; o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost), ...(steps.item ? [item(...[].concat(steps.items || [steps.item]))] : []), ...(steps.prov ? [fn('provUp', {n:steps.prov})] : []), ...(steps.flag ? [flag(steps.flag)] : []), fn(s.self)]]); }
    o.push(['Finished buying', A(s.done)]); return [ch(`${s.q} Gold ${num(c.gold)}${keep ? ` (keep at least ${keep})` : ''}.`, ...o)]; },
  shop65(c, s, h){ return [fn('shopX', {self:'shop65', keep:2, q:'Port Blacksand’s merchants.', L:[['Steel mirror', 3, {item:'Steel mirror', one:1}], ['Rope', 1, {item:'Rope', one:1}], ['Longbow and arrows', 4, {item:'Longbow', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Spiked boots', 4, {item:'Spiked boots', one:1}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Flask of liqueur', 3, {item:'Flask of liqueur', one:1}], ['Keg of beer', 3, {item:'Keg of beer', one:1}], ['Viewing lens', 4, {item:'Viewing lens', one:1}], ['Carved ivory polar bear', 4, {item:'Carved ivory polar bear', one:1}], ['Potion of Stamina', 8, {item:'Potion of Stamina'}], ['Potion of Luck', 5, {item:'Potion of Luck'}]],
      done:[fn('lkT', {y:[ch('Safely through the city.', ['To Lobster Wharf for a ship', [to(354)]], ['To Weaver Gate for the road to Rentarn', [to(212)]])], n:[to(77)], q:'Through Port Blacksand: Test your Luck'})]})]; },
  shop106(c, s, h){ return [fn('shopX', {self:'shop106', q:'Nevill’s useful items.', L:[['Potion of Stamina', 7, {item:'Potion of Stamina', one:1}], ['Potion of Luck', 4, {item:'Potion of Luck', one:1}], ['Potion of Invisibility', 6, {item:'Potion of Invisibility', one:1, flag:'invNevill'}], ['Bottle of Catstink', 3, {item:'Catstink', one:1}], ['Vial of smoke powder', 2, {item:'Vial of smoke powder', one:1}], ['Tattooing ink and needle', 3, {item:'Tattooing ink and needle', one:1}], ['Poison Antidote (a dose)', 1, {item:'Poison Antidote'}], ['Poison Salve (a vial)', 3, {item:'Poison Salve'}]],
      done:[ch('When you are done:', ['Chat to Nevill', [to(92)]], ['Shop at the Firewater Emporium', [to(37)]], ['Buy other supplies', [to(373)]], ['Relax in the taverns', [to(207)], '!f:t207'], ['Leave Ismater', [to(268)]])]})]; },
  shop236(c, s, h){ return [fn('shopX', {self:'shop236', q:'Rentarn’s goods.', L:[['Steel mirror', 4, {item:'Steel mirror', one:1}], ['Longbow and arrows', 5, {item:'Longbow', one:1}], ['Rope', 1, {item:'Rope', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Spiked boots', 4, {item:'Spiked boots', one:1}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Extra Provisions (one meal)', 1, {prov:1}], ['Flask of Walrus Oil', 2, {item:'Flask of Walrus Oil', one:1}]],
      done:[ch('When you are done:', ['Make for the Rudderless Galley tavern', [to(286)], '!f:v286'], ['Leave Rentarn', [to(178)], 'f:night286'])]})]; },
  shop373(c, s, h){ return [fn('shopX', {self:'shop373', q:'Ismater’s trading-posts.', L:[['Extra Provisions (one meal)', 1, {prov:1}], ['Rope', 1, {item:'Rope', one:1}], ['Longbow and arrows', 5, {item:'Longbow', one:1}], ['Glass bottle', 1, {item:'Glass bottle'}], ['Ice pick', 3, {item:'Ice pick', one:1}], ['Flask of Walrus Oil', 3, {item:'Flask of Walrus Oil', one:1}], ['Keg of beer', 4, {item:'Keg of beer', one:1}]],
      done:[ch('When you are done:', ['Leave Ismater', [to(268)]], ['Explore the village', [to(10)], '!f:v10'], ['Relax in the taverns', [to(207)], '!f:t207'])]})]; },
  buyProv125(c, s, h){ const o = []; for(let n = 1; n <= Math.min(num(c.gold), provCap(c) - num(c.prov)); n++) o.push([`Buy ${n} meal${n > 1 ? 's' : ''} (${n} Gold Piece${n > 1 ? 's' : ''})`, [gold(-n), fn('provUp', {n}), to(125)]]); o.push(['Buy none', [to(125)]]); return [ch('Provisions at 1 Gold Piece a meal.', ...o)]; },
  pay260(c, s, h){ const F = F0(c); c.gold = Math.max(0, num(c.gold) - 10); H2.drop(c, 'Firewater'); H2.drop(c, 'Firewater'); const m = magicItems(c)[0]; if(m) H2.drop(c, m); h.say(c, `You hand over 10 Gold Pieces, ${m || 'a magic item'} and two bottles of firewater.`); return []; },
  givePotion(c, s, h){ const p = anyPotion(c)[0]; if(p) H2.drop(c, p); return []; },
  climb205(c, s, h){ const F = F0(c), add = hasI(c, 'Spiked boots') ? (hasI(c, 'Ice pick') ? -1 : 0) : 2; return [fn('skR', {y:[fn('skR', {y:[], n:[st(-1, 'slithering back'), fn('tt', {by:1}), fn('climb205')], add, q:'Second test of the climb'})], n:[st(-1, 'slithering back'), fn('tt', {by:1}), fn('climb205')], add, q:`Climb the slimy incline: Test your Skill${add ? (add > 0 ? ', adding ' + add : ', subtracting 1') : ''}`})]; },
  climb326(c, s, h){ const add = hasI(c, 'Spiked boots') ? (hasI(c, 'Ice pick') ? 0 : 1) : 4; return [fn('skR', {y:[to(145)], n:[fn('stDieLoss', {why:'a fall from the glacier'}), ch('You fall.', ['Try the climb again', [fT('climb326', {}, ['145'])]], ['Give up', [to(54)]])], add, q:`Climb the glacier: Test your Skill${add ? ', adding ' + add : ''}`})]; },
  trap247(c, s, h){ return [ch('Spend Luck before you roll? (each point subtracts 1)', ...[0, 1, 2, 3].filter(n => n <= num(c.lk)).map(n => [n ? `Spend ${n} Luck` : 'Spend none', [fT('trap2', {n}, ['326'])]]))]; },
  trap2(c, s, h){ c.lk = num(c.lk) - num(s.n); return [fn('skR', {y:[to(326)], n:[end('dead', 'Dragged into the abyss of howling cold.')], add:3 - num(s.n), q:`Escape the trap: Test your Skill, adding ${3 - num(s.n)}`})]; },
  d6luck(c, s, h){ const o = [['Roll as it falls', [fT('d6l2', Object.assign({}, s, {plus:0}), [String(s.y), String(s.n)])]]]; if(num(c.lk) >= 1) o.push([`Spend 1 Luck to ${s.lo ? 'subtract' : 'add'} 1`, [fT('d6l2', Object.assign({}, s, {plus:1}), [String(s.y), String(s.n)])]]); return [ch(s.q, ...o)]; },
  d6l2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('d6l', '1d6', s.q), fn('d6l3', s)]; },
  d6l3(c, s, h){ const r = num(F0(c).d6l), t = s.lo ? r - num(s.plus) : r + num(s.plus); const ok = s.lo ? t <= s.lo : t >= s.hi; return [to(ok ? s.y : s.n)]; },
  maze146(c, s, h){ return [ch('Lost in the maze: roll one die (4–5 out, 6 elsewhere, 1–3 roll again).', ['Roll as it falls', [fT('mz2', {plus:0}, ['366', '20'])]], ['Spend 1 Luck to add 1', [fT('mz2', {plus:1}, ['366', '20'])], 'lk>=1'])]; },
  mz2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('mz', '1d6', 'Roll one die'), fn('mz3', s)]; },
  mz3(c, s, h){ const r = num(F0(c).mz); if(r === 6) return [to(366)]; if(r + num(s.plus) >= 4) return [to(20)]; return [fn('tt', {by:1}), fn('maze146')]; },
  maze392(c, s, h){ return [fn('tt', {by:1}), ch('Find your way through the maze: roll one die (1 a guardian, 6 the way out).', ['Roll as it falls', [fT('mq2', {plus:0}, ['290', '243'])]], ['Spend 1 Luck to add 1', [fT('mq2', {plus:1}, ['290', '243'])], 'lk>=1'])]; },
  mq2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [dz('mq', '1d6', 'Roll one die'), fn('mq3', s)]; },
  mq3(c, s, h){ const t = num(F0(c).mq) + num(s.plus); if(t <= 1) return [to(290)]; if(t >= 6) return [to(243)]; h.say(c, 'You wander, unable to find an exit.'); return [fn('maze392')]; },
  escape214(c, s, h){ F0(c).esc = 0; return [fn('esc2')]; },
  esc2(c, s, h){ const F = F0(c); if(num(F.esc) >= 3) return [to(400)]; F.esc = num(F.esc) + 1; return [fn('skR', {y:[fn('esc2')], n:[dz('ed', '1d6', 'Roll one die, less 1: the Stamina you lose'), fn('esc3')], q:`Run through the collapsing mountain (test ${F.esc} of 3): Test your Skill`})]; },
  esc3(c, s, h){ const n = Math.max(0, num(F0(c).ed) - 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina: ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The collapsing mountain buries you.')]; return [fn('esc2')]; },
  hunt186(c, s, h){ return [ch('Spend a day hunting and foraging (add 2 to your Time Track)?', ['Hunt for a day', [fn('tt', {by:2}), dz('hu', '1d6', 'Roll one die: half, rounded up, is the meals you gather'), fT('hunt2', {}, ['186'])]], ['Travel on to Carnex', [to(32)], '!f:v8&!f:noCarnex'], ['Head south to the Mist Crypts (add 4 to your Time Track and eat a meal)', [fn('tt', {by:4}), fn('mustEat'), to(21)]], ['Head north to Slate Peak', [to(85)]])]; },
  hunt2(c, s, h){ const n = Math.ceil(num(F0(c).hu) / 2) + (bow(c) ? 1 : 0); return [fn('provUp', {n}), fn('hunt186')]; },
  day352(c, s, h){ return [ch('Another day looking for a place named Endimion?', ['Roll as it falls (5 or 6 finds it)', [fT('dy2', {plus:0}, ['167', '352'])]], ['Spend 1 Luck to add 1', [fT('dy2', {plus:1}, ['167', '352'])], 'lk>=1'], ['Look for a person named Endimion', [to(272)]], ['Ask about the grey-robed men', [to(226)], '!f:v226'])]; },
  dy2(c, s, h){ if(s.plus) c.lk = num(c.lk) - 1; return [fn('day387c'), dz('dy', '1d6', 'Roll one die'), fn('dy3', s)]; },
  dy3(c, s, h){ return num(F0(c).dy) + num(s.plus) >= 5 ? [to(167)] : [fn('day352')]; },
  day387(c, s, h){ return [ch('A day in Rentarn.', ['Look for a place called Endimion', [fn('day387c'), to(352)]], ['Ask around for a person named Endimion', [fn('day387c'), to(272)]], ['Find out more about the grey-robed men', [fn('day387c'), to(226)]], ['Spend a day at menial labor for 3 Provisions (add 2 to your Time Track)', [fn('day387c'), fn('provUp', {n:3}), fn('day387')]])]; },
  day387c(c, s, h){ const F = F0(c), o = [fn('tt', {by:2})]; if(num(c.gold) >= 1) o.push(gold(-1)); else if(num(c.prov) >= 1) o.push({t:'prov', n:-1}); if(F.hunted) o.push(dz('hn', '1d6', 'You are hunted by the militia: roll one die (6 catches you)'), fn('hunt387')); return o; },
  hunt387(c, s, h){ return num(F0(c).hn) === 6 ? [to(194)] : []; },
  work397(c, s, h){ return [ch('Labor for 2 Gold Pieces a day (add 2 to your Time Track each day).', ['Work a day', [fn('tt', {by:2}), gold(2), fn('work397')]], ['Buy some supplies', [to(373)]], ['Explore the village', [to(10)]], ['Relax in the taverns', [to(207)]])]; },
  bow327(c, s, h){ const F = F0(c); if(F.noBow327 || !bow(c)){ delete F.noBow327; return []; } const add = hasI(c, 'Crossbow') ? 0 : 1; return [fn('skR', {y:[flag('arrow327')], n:[], add, q:`Shoot first: Test your Skill${add ? ', adding 1' : ''}`})]; },
  arms282(c, s, h){ const F = F0(c), o = [['Take a crossbow and bolts', [item('Crossbow'), fn('arms282')], '!has:Crossbow']];
    if(F.broke282) o.push(['Take the normal sword', [item('Sword'), unflag('broke282'), fn('arms282')]]);
    if(!hasI(c, 'Dwarven magic sword')) o.push(['Take the magic sword (+1 to your Attack Strength, but −1 against human foes)', [item('Dwarven magic sword'), fn('arms282')]]);
    o.push(['Open the door opposite', [to(80)], '!f:armorFound'], ['Go back up the stone steps', [to(232)]]);
    return [ch('The weapons chamber.', ...o)]; },
  wedge(c, s, h){ return [ch('The door is wedged.', ['Enter the room with the red-robed figure', [to(154)]], ['Peek round the half-open door', [to(331)]], ['Leave quietly and explore elsewhere', [to(308)]])]; },
  drain276(c, s, h){ const F = F0(c); if(!F.claw276) return []; delete F.claw276; return [dz('dr', '1d6', 'His claws struck you: roll one die (1–4 drains 1 Skill)'), fn('dr2')]; },
  dr2(c, s, h){ if(num(F0(c).dr) <= 4) return [fn('skDrain', {n:1})]; return []; },
  skDrain(c, s, h){ const F = F0(c); if(num(F.amuletCh) > 0){ F.amuletCh = num(F.amuletCh) - 1; h.say(c, `The Magic Amulet stops the Skill drain (${F.amuletCh} charges left).`); return []; } c.sk = num(c.sk) - num(s.n); h.say(c, `You lose ${s.n} Skill: ${c.sk}.`); return []; },
  leaveCarnex(c, s, h){ const F = F0(c); if(F.disease66 && !F.dis66on){ F.dis66on = 1; c.stI = num(c.stI) - 2; c.st = Math.min(num(c.st), num(c.stI)); h.say(c, `The Necroworm’s disease takes hold: Initial Stamina ${c.stI}.`); } return []; },
  wraithEnd(c, s, h){ const F = F0(c); if(!F.wr15) return []; delete F.wr15; return [dz('wd', '1d6', 'A Wraith struck you: roll one die (1–4 drains 1 Skill)'), fn('wd2')]; },
  wd2(c, s, h){ return num(F0(c).wd) <= 4 ? [fn('skDrain', {n:1})] : []; },
  /* fight hooks */
  wraithW(c, st, f, r, h){ F0(c).wr15 = 1; return null; },
  necro66(c, st, f, r, h){ F0(c).disease66 = 1; return null; },
  breath137(c, st, f, r, h){ if(f._br) return null; if(!r) return {label:'The Stalker breathes: Test your Skill', n:2}; const t = r[0] + r[1]; if(t > num(c.sk)){ f._br = 2; F0(c).nextBreath = 1; h.say(c, 'Its foul breath weakens you: −2 to your Attack Strength for the rest of this fight, −1 in the next.'); } else h.say(c, 'You hold your breath.'); return null; },
  horde235(c, st, f, r, h){ if(!r) return {label:'The Wraith Horde struck you: Test your Skill', n:2}; if(r[0] + r[1] > num(c.sk)){ const F = F0(c); if(num(F.amuletCh) > 0){ F.amuletCh = num(F.amuletCh) - 1; h.say(c, `The Amulet saves your Skill (${F.amuletCh} left).`); } else { c.sk = num(c.sk) - 1; F.dreamSk = num(F.dreamSk) + 1; h.say(c, `You lose 1 Skill until you wake: ${c.sk}.`); } } return null; },
  claw276(c, st, f, r, h){ if(f.rnd > 4) F0(c).claw276 = 1; return null; },
  demon381(c, st, f, r, h){ const p = f.pend || {}; if(!r) return {label:'The Demon tries to drag you: roll two dice for its Skill of 10', n:2, stage:1};
    if(p.stage === 1){ if(r[0] + r[1] <= 10) return {label:'Resist its pull: Test your Skill', n:2, stage:2}; h.say(c, 'The Demon fails to drag you.'); return null; }
    if(r[0] + r[1] <= num(c.sk)){ h.say(c, 'You resist the pull of the Demon.'); return null; } return {end:[to(361)]}; },
  acid38(c, st, f, r, h){ if(!r) return {label:'The leatherworker throws acid: roll one die', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -3, {why:'acid'}); if(num(c.st) <= 0) return 'dead'; } else if(r[0] === 1){ const x = f.foes[0]; x.st -= 3; h.say(c, `The acid hits the Assassin: Stamina ${Math.max(0, x.st)}.`); } else h.say(c, 'The acid misses you both.'); return null; },
  basil317(c, st, f, r, h){ if(!r) return {label:'You look at the Basilisk: Test your Luck', n:2}; const ok = r[0] + r[1] <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); if(!ok) return {end:[end('dead', 'Turned to stone by the Basilisk’s gaze.')]}; h.say(c, `Lucky. Luck ${c.lk}.`); return null; },
  basil200(c, st, f, h){ return null; },
  cell117(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v > f.as.you)) return null; if(!r) return {label:'The Pyramidal Cell uses its magic: roll one die', n:1};
    const d = r[0]; if(d === 1){ x.sk = num(x.sk) + 1; h.say(c, `+1 to the Cell’s Skill: ${x.sk}.`); } else if(d === 2){ x.st += 2; h.say(c, `The Cell regains 2 Stamina: ${x.st}.`); } else if(d === 3){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `You are drained of 1 Luck: ${c.lk}.`); } else { h.chg(c, 'st', -(d - 2), {why:'the Cell’s magic'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  imp290(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v > f.as.you)) return null; if(!r) return {label:'The Dragon Imp strikes: roll one die', n:1}; h.chg(c, 'st', r[0] <= 4 ? -1 : -3, {why:r[0] <= 4 ? 'its claws' : 'its poisoned tail'}); if(num(c.st) <= 0) return 'dead'; return null; },
  skel145(c, st, f, r, h){ const x = f.foes[0], v = f.as && x && f.as.them[x.id]; if(!(f.as && v >= 17)) return null;
    if(!r){ if(f.as.you > v){ h.chg(c, 'st', -2, {why:'its long reach'}); if(num(c.st) <= 0) return 'dead'; } return {label:'A heavy blow on the ice: Test your Skill', n:2}; }
    if(r[0] + r[1] > num(c.sk)){ f._slip = f.rnd + 1; h.say(c, 'You slip and fall: −4 to your Attack Strength next round.'); } return null; },
  wand181(c, st, f, r, h){ if(f.rnd > 4) return null; if(!r) return {label:'The High Priest’s wand: Test your Skill, adding 3', n:2}; if(r[0] + r[1] + 3 > num(c.sk)){ h.chg(c, 'st', -4, {why:'a magical bolt'}); if(num(c.st) <= 0) return 'dead'; } else h.say(c, 'You dodge the bolt.'); return null; },
  spell345(c, st, f, h){ if(f.rnd >= 2) return null; const r = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; return null; },
  join55(c, st, f, h){ if(f.rnd >= 4 && st.front === 2){ st.front = 3; h.say(c, 'The third man joins the fight!'); } return null; },
  wiz154(c, st, f, h){ const x = f.foes[0]; if(f.as && x && f.as.rnd === f.rnd && f.as.them[x.id] > f.as.you && x.st > 0) return [to(384)]; return null; },
  hand185(c, st, f, h){ if(f._aim && f.as && f.as.rnd === f.rnd && f.as.you > f.as.them[f.foes[0].id]) return [to(269)]; return null; },
  sway372(c, st, f, h){ return null; }
};
fnx.end345 = (c, st, f, r, h) => { if(f.rnd >= 2) st.preRoll = null; return null; };
fnx.stone282 = (c, st, f, r, h) => { const F = F0(c); if(!F.broke282 && f.as && f.as.rnd === f.rnd && f.as.them[0] - f.as.you >= 3){ F.broke282 = 1; H2.drop(c, 'Sword'); h.say(c, 'Your weapon breaks on the petrified Dwarf: from now on your blows do only 1.'); } return null; };
fnx.shadowHit = (c, st, f, r, h) => { if(!r) return {label:'Your blow against the shadows: roll one die (a 6 strikes only shadow)', n:1}; if(r[0] === 6){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)) || f.foes[0]; x.st += num(f.pend && f.pend.d); h.say(c, `Your blow strikes only shadow: ${x.n} Stamina ${x.st}.`); } return null; };
fnx.pre345 = (c, st, f, r, h) => { if(!r) return {label:'The wizard casts at you: roll two dice against his Skill of 11', n:2}; const x = f.foes[0]; if(r[0] + r[1] <= 11){ h.chg(c, 'st', -4, {why:'a ball of black-magical chill'}); if(num(c.st) <= 0) return 'dead'; } else { x.st -= 4; h.say(c, `The spell goes awry and strikes the skulls: Stamina ${Math.max(0, x.st)}.`); } return null; };
fnx.pre200 = (c, st, f, r, h) => { if(!r) return {label:'Test the Basilisk’s Skill: roll two dice (9 or more and it sees itself in the Mirror)', n:2}; if(r[0] + r[1] >= 9) return [to(188)]; h.say(c, 'The Basilisk avoids the Mirror.'); return null; };
const magicItems = c => inv(c).filter(x => /^Potion of |^Magic Mirror$|^Sphere of Light$|^Winged Boots$|^Magic Amulet$|^Tome of the Reaches$/.test(x));
const armorBon = (c, x) => { const F = F0(c); if(!hasI(c, 'Magic Armor')) return 0; if(x && x.nd) return (F.armor152 ? 2 : 3) - (F.armorRust ? 1 : 0); if(F.armor152 && x && x.stalker) return 0; return 1; };
const swordBon = (c, x) => { const a = hasI(c, 'Magic Sword') ? (x && (x.stalker || x.nd) ? 3 : 1) : 0, b = hasI(c, 'Dwarven magic sword') ? (x && HUMAN.test(x.n) ? -1 : 1) : 0; return hasI(c, 'Magic Sword') ? a : b; };
const book0 = {id:'ff:52', sys:'ff', title:'Night Dragon', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:12, gold0:0, eatAny:4, potion:false,
  kit:['Sword', 'Leather armor', 'Shield', 'Lantern', 'Backpack', 'Silver key'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, leather armor and a shield, a lantern, a backpack with Provisions for 12 meals, the silver key, and 2d6 + 4 Gold Pieces plus the 10 the Dark Elf gave you.',
  startLine:'A Dark Elf’s plea in a Port Blacksand cellar.',
  onRoll(c){ c.gold = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 4 + 10; const F = F0(c); F.tt = 0; F.nem = 0; F.hon = 0; },
  preRoll:null,
  test(c, t){ const F = F0(c);
    if(t === 'bow') return bow(c);
    if(t === 'anyPotion') return anyPotion(c).length > 0;
    if(t === 'magicItem') return magicItems(c).length > 0;
    if(t === 'fw2') return cnt(c, 'Firewater') >= 2;
    if(t === 'two3'){ const n = ['Magic Armor', 'Magic Shield', 'Magic Sword'].filter(x => hasI(c, x)).length; return n === 3 || (n === 2 && (F.swordFail || F.shieldFail)); }
    if(t === 'fail1') return (F.swordFail && hasI(c, 'Magic Shield')) || (F.shieldFail && hasI(c, 'Magic Sword'));
    if(t === 'readyND') return !!F.amulet || ['Magic Armor', 'Magic Shield', 'Magic Sword'].filter(x => hasI(c, x)).length >= 2; },
  firstRound(c, st, f){ return null; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(f) for(const x of f.foes) if(x.self && !x._set){ x._set = 1; x.sk = num(c.sk); x.st = x.st0 = num(c.st); h.say(c, `Your double: Skill ${x.sk}, Stamina ${x.st}.`); }
    if(!st._init){ st._init = 1; st._m = 0;
      if(F.nextSkMinus1){ st._m -= 1; delete F.nextSkMinus1; h.say(c, '−1 to your Attack Strength this fight.'); }
      if(F.nextBreath && !st.foes.some(x => x.n === 'Green Stalker')){ st._m -= 1; delete F.nextBreath; h.say(c, 'The Stalker’s breath still weakens you: −1 this fight.'); }
      if(F.white218) st._m -= 1;
      if(F.mine302 && !hasI(c, 'Sphere of Light') && st.foes.some(x => /Basilisk/.test(x.n))) st._m -= 2;
      if(F.down330 && st.down330){ st._down = 1; delete F.down330; }
      if(F.dream && !st.lose && !st.loseWounds){ st.lose = [to('281')]; st._dream = 1; }
      if(st.sway372){ st._sway = 1 + Math.floor(Math.random() * 6) + num(F.hon) <= 6 ? 1 : 0; }
      if(F.salve){ st._salve = 1; }
      F._pois = 0;
      if(st.nd295 && F.sphere244 && !F.sph244used && f && f.foes[0]){ F.sph244used = 1; f.foes[0].st -= 2; h.say(c, `Your free attack while it reels: Night Dragon Stamina ${f.foes[0].st}.`); }
      if(F.arrow327 && f && f.foes[0]){ delete F.arrow327; f.foes[0].st -= 2; h.say(c, `Your arrow strikes: ${f.foes[0].n} Stamina ${f.foes[0].st}.`); }
      if(st.skullAdj && f && f.foes[0] && num(F.skullSt)){ f.foes[0].st += num(F.skullSt); h.say(c, `The skull begins with Stamina ${f.foes[0].st}.`); }
      if(st.nd295 && F.shadow271 && !hasI(c, 'Sphere of Light')) st.onHit = 'shadowHit';
      if(st.basil200) st.preRoll = 'pre200';
      if(st.spell345){ st.preRoll = 'pre345'; st.postRound = 'end345'; }
      if(st.stone282) st.postRound = 'stone282'; } },
  fightWon(c, st, h){ const F = F0(c); if(st._salve && st.poison) delete F.salve; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), r = f ? f.rnd + 1 : 1, tg = x || (f && f.foes.find(y => y.st > 0)) || (st.foes || [])[0];
    if(kind === 'sk'){ let k = v + num(st._m) + num(st.skMod) + armorBon(c, tg) + swordBon(c, tg) + (hasI(c, 'Magic Shield') ? 1 : 0);
      if(st.skModF === 'invis73' && F.invis73) k -= 3;
      if(st.mage108 && F.web368) k -= 1;
      if(f && num(f._br)) k -= num(f._br);
      if(f && f._slip === r) k -= 4;
      if(st._down && r === 1) k -= 2;
      if(f && f._aim) k -= 3;
      if(st.heat351 && r > 4) k -= 1;
      if(st._sway) k -= 2;
      return k; }
    if(kind === 'foe'){ let k = v + num(st.foeMod);
      if(st.foeModF === 'bagDrunk' && F.bagDrunk) k -= 2;
      if(st.nd295 && F.sphere244 && r <= 5) k -= 1;
      return k; }
    if(kind === 'dmg'){ let d = v;
      if(st.stone282 && F.broke282) d = 1;
      if(st.highOnly && f && f.as && Object.values(f.as.them).some(a => a > f.as.you)) d = 0;
      if(st.cell117 || st.wiz154) return d;
      return d; }
    if(kind === 'foeDmg'){ let d = v; const rnd = f ? f.rnd : 1, a = f && f.as && x ? f.as.them[x.id] : 0;
      if(st.cell117 || st.wiz154) return 0;
      if(st.highOnly && f && f.as){ const top = Math.max(...Object.values(f.as.them)), n = Object.values(f.as.them).filter(z => z === top).length; if(a < top || n > 1) return 0; }
      if(st.mage108 && rnd <= 2) return 4 - (st._salve ? 2 : 0);
      if(st.chief254 && a >= 20) d = 3;
      if(st.jug274 && a >= 23) d = 6;
      if(st.ladle327 && x && x.id === 1 && rnd <= 2) d = 3;
      if(st.wraith276 && rnd <= 4) d = 4;
      if(st.poison && rnd <= num(st.poisonRounds || 99) && (st.poisonFoe == null || (x && x.id === st.poisonFoe))){ if(st._salve) h0(c, 'The Poison Salve stops the venom.'); else { d += num(st.poison); F._pois = num(F._pois) + num(st.poison); } }
      return d; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), a = []; if(!f || !f.foes.some(y => y.st > 0)) return a;
    if(F.chiefPower && !f.pend) a.push({label:'Use the Chieftain’s power: win this Attack Round and deal 6 damage', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); delete F.chiefPower; f.rnd++; x.st -= 6; h.say(c, `The Chieftain’s magic: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(hasI(c, 'Magic Mirror') && num(F.mirror) >= 1 && !f.pend) a.push({label:'Throw the Magic Mirror at your foe (6 damage; the Mirror is destroyed)', noRoll:true, run:(c, f, r, h) => { const x = f.foes.find(y => y.st > 0); H2.drop(c, 'Magic Mirror'); F.mirror = 0; x.st -= 6; h.say(c, `The Mirror explodes into shards: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.hand185 && !f.pend) a.push({label:f._aim ? 'Fight normally again' : 'Aim at the hand holding the amulet (−3 to your Attack Strength)', noRoll:true, run:(c, f, r, h) => { f._aim = !f._aim; h.say(c, f._aim ? 'You aim at the claw holding the amulet.' : 'You fight normally.'); }});
    if(st.mirror56 && !f._free && !f.pend) a.push({label:'Distract your double: a free hit (2 off his Stamina)', noRoll:true, run:(c, f, r, h) => { f._free = 1; const x = f.foes[0]; x.st -= 2; h.say(c, `A free hit: ${x.n} Stamina ${Math.max(0, x.st)}.`); }});
    if(st.demon381 && !f.pend) a.push({label:'Try to smash the Demon’s mirror (it strikes you for 2; Test your Skill adding 3)', run:(c, f, r, h) => { f.rnd++; h.chg(c, 'st', -2, {why:'the Demon’s blow'}); if(num(c.st) <= 0) return [to('281')]; if(r[0] + r[1] + 3 <= num(c.sk)){ h.say(c, 'You smash the mirror: the Demon is drawn shrieking back to the realms of nightmare!'); return [to('174')]; } h.say(c, 'You fail to smash the mirror.'); }});
    return a; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(hasI(c, 'Potion of Stamina') && num(c.st) < num(c.stI)) o.push([`Drink the Potion of Stamina (up to ${Math.ceil(num(c.stI) / 2)} Stamina)`, [drop('Potion of Stamina'), st(Math.ceil(num(c.stI) / 2), 'the Potion of Stamina')]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push([`Drink the Potion of Luck (up to ${Math.floor(num(c.lkI) / 2)} Luck)`, [drop('Potion of Luck'), lk(Math.floor(num(c.lkI) / 2), 'the Potion of Luck')]]);
    if(hasI(c, 'Flask of liqueur') && num(c.st) < num(c.stI)) o.push(['Drink the liqueur (+4 Stamina)', [drop('Flask of liqueur'), st(4, 'the liqueur')]]);
    if(hasI(c, 'Strong brandy') && num(c.st) < num(c.stI)) o.push(['Drink the potent brandy (+4 Stamina)', [drop('Strong brandy'), st(4, 'the brandy')]]);
    if(hasI(c, 'Poison Antidote') && num(F._pois) > 0) o.push([`Use the Poison Antidote (+${F._pois} Stamina lost to poison)`, [drop('Poison Antidote'), st(num(F._pois), 'the antidote'), flag('_pois', 0)]]);
    if(hasI(c, 'Poison Salve') && !F.salve) o.push(['Smear on the Poison Salve (stops poison in your next poisoned fight)', [drop('Poison Salve'), flag('salve')]]);
    if(hasI(c, 'Magic Mirror') && num(F.mirror) > 0){
      if(num(c.sk) < num(c.skI)) o.push([`Magic Mirror: restore your Skill to ${c.skI} (${F.mirror} charges)`, [fn('mirUse'), {t:'sk', n:num(c.skI) - num(c.sk), why:'the Magic Mirror'}]]);
      if(num(c.st) < num(c.stI)) o.push([`Magic Mirror: restore your Stamina to ${c.stI}`, [fn('mirUse'), st(num(c.stI) - num(c.st), 'the Magic Mirror')]]);
      if(F.disease66) o.push(['Magic Mirror: cure the Necroworm’s disease', [fn('mirUse'), fn('cure66')]]); }
    if(num(F.amuletCh) > 0 && num(c.sk) < num(c.skI)) o.push([`Magic Amulet: restore 1 lost Skill (${F.amuletCh} charges)`, [flag('amuletCh', num(F.amuletCh) - 1), {t:'sk', n:1, why:'the Magic Amulet'}]]);
    if(F.amulet && !F.amuletUsed && !F.dream) o.push(['Use the Loremaster’s amulet: go to the Night Dragon’s lair (289)', [flag('amuletUsed'), to(289)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Time Track', String(num(F.tt))], ['Nemesis', String(num(F.nem))], ['Honour', String(num(F.hon))]];
    if(hasI(c, 'Magic Mirror')) r.push(['Mirror charges', String(num(F.mirror))]); if(num(F.amuletCh)) r.push(['Amulet charges', String(F.amuletCh)]);
    if(F.disease66) r.push(['Disease', 'the Necroworm’s']); if(F.dream) r.push(['Where', 'Dreamtime']); return r; }
};
const test0 = (c, x) => { if(x[0] === '!') return !test0(c, x.slice(1)); const F = F0(c); let m;
  if((m = x.match(/^has:(.+)$/))) return hasI(c, m[1]); if((m = x.match(/^f:(.+)$/))) return !!F[m[1]]; const r = book0.test(c, x); return !!r; };
const h0 = () => {};
fnx.mirUse = (c, s, h) => { const F = F0(c); F.mirror = num(F.mirror) - 1; h.say(c, `The Magic Mirror has ${F.mirror} charge${F.mirror === 1 ? '' : 's'} left.`); return []; };
fnx.cure66 = (c, s, h) => { const F = F0(c); if(F.dis66on){ c.stI = num(c.stI) + 2; } delete F.disease66; delete F.dis66on; h.say(c, 'The disease is cured.'); return []; };
fnx.bonus = (c, s, h) => { const F = F0(c), n = num(F.bonusN); if(n >= 2) return [];
  const o = []; if(!F.bSk && num(c.skI) < 12) o.push(['Skill +1', [flag('bSk'), {t:'fn', f:'bonus2', k:'sk'}]]); if(!F.bLk && num(c.lkI) < 12) o.push(['Luck +1', [flag('bLk'), {t:'fn', f:'bonus2', k:'lk'}]]); if(!F.bSt) o.push(['Stamina +2', [flag('bSt'), {t:'fn', f:'bonus2', k:'st'}]]);
  if(!o.length) return []; return [ch(`Choose bonus point ${n + 1} of 2.`, ...o)]; };
fnx.bonus2 = (c, s, h) => { const F = F0(c), k = s.k, add = k === 'st' ? 2 : 1; c[k + 'I'] = num(c[k + 'I']) + add; c[k] = num(c[k]) + add; F.bonusN = num(F.bonusN) + 1; h.say(c, `Initial ${k === 'sk' ? 'Skill' : k === 'lk' ? 'Luck' : 'Stamina'} ${c[k + 'I']}.`); return [fn('bonus')]; };
/* every section marks itself visited; Dreamtime losses wake you instead of killing you */
const DST = x => { if(!x || typeof x !== 'object') return x; if(Array.isArray(x)) return x.map(DST); if(x.t === 'st' && x.n < 0) return fn('dst', {n:x.n, why:x.why}); for(const k in x) if(k !== 't' && typeof x[k] === 'object') x[k] = DST(x[k]); return x; };
for(const k of Object.keys(S)){ if(DREAM.has(k) && ['20', '56', '318', '218', '292', '95', '395', '146', '123', '31', '104', '381', '174', '235', '211', '179', '329', '361', '366', '243', '377', '185', '269', '312', '113', '191', '251', '305', '386', '139', '158', '102', '348', '227', '255', '375', '36', '84', '338'].includes(k)) S[k].s = DST(S[k].s); S[k].s.unshift(flag('v' + k)); }
for(const k of ['56', '318', '292', '95', '395', '146', '123']) S[k].s.unshift(unflag('white218'));
S['75'].s.unshift(fn('leaveCarnex'));
S['302'].s.unshift(flag('mine302')); S['51'].s.unshift(unflag('mine302')); S['391'].s.unshift(unflag('mine302'));
S['81'].s.unshift(unflag('chiefPower'));
for(const k of ['112', '184']) S[k].s.unshift(unflag('doubleMeals'));
const T2M = {nd295:['71', '216', '244'], ndLow:['216'], dream20:['56', '318', '218', '292', '95', '395', '146', '31'], wake31:['281', '20'], c32:['223', '135', '75'], breath4:['295'], luck74:['250', '100'], stone78:['332'], rounds86:['133', '340', '396'],
  shop65:['354', '212', '77'], shop106:['92', '37', '373', '207', '268'], shop236:['286', '178'], shop373:['268', '10', '207'], buyProv125:['125'], climb326:['145', '54'], trap247:['326'], maze146:['366', '20'], maze392:['290', '243'], escape214:['400'],
  hunt186:['32', '21', '85'], day352:['167', '272', '226'], day387:['352', '272', '226'], work397:['373', '10', '207'], arms282:['80', '232'], wedge:['154', '331', '308'], ndGo:['289', '162'], luckNem59:['116', '15'], race:['93', '73'], d6luck:[]};
const PZT = {triad:'162', as50:'118', as54:'118', shield5:'350', shield10:'7', armor130:'60', mirror4:'25', mirror3:'300', mirror2:'200', sphere117:'374', nevill258:'222', nevill204:'148', nevill298:'74', coin206:'180', coin220:'270', years87:'150', tome75:'256', tomeRunes:'229', tomeWard:'44', tomeRiddles:'191', pass178:'124', proof260:'360', pod172:'320', pod177:'336', pod326:'16', boots177:'291', priest383:'140', tattoo383:'165', shieldNo:'70', ndGo:'289', sphere295:'244'};
PZA.sphere295 = 244;
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'win', 'to', 'then', 'done']){ if(k === 'n' && ['provUp', 'mirrorCh', 'ndPlus', 'ndSk', 'ndSkull', 'stI', 'lkI', 'lkBoth', 'armorNo', 'swordNo', 'shieldNo', 'sphereNo', 'provCap', 'skDrain'].includes(x.f)) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); }
    if(x.f === 'pz' && PZT[x.key]) o.push(PZT[x.key]); if(x.key === 'tattoo383') o.push('105'); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff52 = book0;
})();
