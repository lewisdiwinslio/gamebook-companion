const RULINGS = [
  ['Test your Trail', 'Roll three dice: equal to or more than your Trail score and you are not found. With the Talisman your Trail score counts 2 points lower.'],
  ['Fighting without a weapon', 'The book takes 2 points off your Skill whenever you have lost your weapon (34, 210, 340); the guide does the same until you find another.'],
  ['Cerod the Harp', 'While you carry the harp your Skill is 1 point lower, and the Skill of every humanoid foe you fight is halved (rounding up).'],
  ['The Silica Serpents', 'After each round the guide rolls once more for you and for the Serpent: if the Serpent’s total is higher, its acid costs you 2 Stamina. Choosing to Test your Luck uses up that round.'],
  ['The Sandsnake', 'The Sandsnake’s coils cost you 2 Skill for the rest of the fight the first time it wins a round; its fangs are a second roll each round and cost 4 Stamina.'],
  ['The Mantir duel', 'The Mantir’s tail is a second attacker you can only parry. The duel ends when either of you has lost 4 Stamina.'],
  ['The Grappler', 'Its blows take 2 Skill each instead of Stamina; your Skill comes back when the fight is over.'],
  ['The honeycake', 'The guide counts each honeycake as a meal of Provisions: eat it when you choose, for up to 4 Stamina.'],
  ['Rolling to beat a score', 'Where the book has you roll dice against your Skill or Stamina, the guide keeps the book’s own words: less than, or less than or equal to.']
];
const sum = a => a.reduce((x, y) => x + y, 0);
const ROUND = ['Inn sign', 'Bronze plate', 'Clay ball', 'Clown puppet', 'Wheel-hub', 'Calling-card', 'Spherical map'];
const trailOf = c => Math.max(0, num(F0(c).trail) - (hasI(c, 'Talisman') ? 2 : 0));
const VS = {st:c => num(c.st), sk:c => num(c.sk), 'sk+st':c => num(c.sk) + num(c.st), 'sk+lk':c => num(c.sk) + num(c.lk)};
const cmp = (d, vs, op, y, n, q) => fn('cmp', {d, vs, op, y:A(y), n:A(n), q});
const fnx = {
  /* the Trail */
  trail(c, s, h){ const F = F0(c); F.trail = num(F.trail) + num(s.n); h.say(c, `Trail +${s.n}: ${F.trail}${hasI(c, 'Talisman') ? ` (counts ${trailOf(c)} with the Talisman)` : ''}.`); return []; },
  trT(c, s, h){ return [dz('tr', '3d6', `Test your Trail: three dice, ${trailOf(c)} or more and you are not found`), fn('trT2', s)]; },
  trT2(c, s, h){ const t = num(F0(c).tr), ok = t >= trailOf(c); h.say(c, `${t} against your Trail of ${trailOf(c)}: ${ok ? 'you are not found' : 'you are found'}.`); return A(ok ? s.y : s.n); },
  /* rolls against your scores, as the book words them */
  cmp(c, s, h){ return [dz('cm', s.d, s.q || `Roll ${s.d}`), fn('cmp2', s)]; },
  cmp2(c, s, h){ const t = num(F0(c).cm), v = VS[s.vs](c), ok = s.op === '<' ? t < v : t <= v; h.say(c, `${t} against ${v}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  r4lt(c, s, h){ return [cmp('4d6', 'st', '<', s.y, s.n, 'Roll four dice: less than your Stamina')]; },
  r4le(c, s, h){ return [cmp('4d6', 'st', '<=', s.y, s.n, 'Roll four dice: equal to or less than your Stamina')]; },
  r3lt(c, s, h){ return [cmp('3d6', 'st', '<', s.y, s.n, 'Roll three dice: less than your Stamina')]; },
  r6lt(c, s, h){ return [cmp('6d6', 'st', '<', s.y, s.n, 'Roll six dice: less than your Stamina')]; },
  r3le(c, s, h){ return [cmp('3d6', 'sk', '<=', s.y, s.n, 'Roll three dice: equal to or less than your Skill')]; },
  r2le(c, s, h){ return [cmp('2d6', 'sk', '<=', s.y, s.n, 'Roll two dice: equal to or less than your Skill')]; },
  r4sl(c, s, h){ return [cmp('4d6', 'sk+lk', '<', s.y, s.n, 'Roll four dice: less than your Skill and Luck together')]; },
  climb22(c, s, h){ return [cmp('6d6', 'sk+st', '<=', 218, 86, 'Roll six dice: equal to or less than your Skill and Stamina together')]; },
  climb254(c, s, h){ return [cmp('7d6', 'sk+st', '<=', 321, 102, 'Roll seven dice: equal to or less than your Skill and Stamina together')]; },
  climb364(c, s, h){ return [cmp('7d6', 'sk+st', '<=', 256, 174, 'Roll seven dice: equal to or less than your Skill and Stamina together')]; },
  skLt(c, s, h){ return [dz('sl', '2d6', s.q || 'Roll two dice: less than your Skill'), fn('skLt2', s)]; },
  skLt2(c, s, h){ const t = num(F0(c).sl) + num(s.add), ok = t < num(c.sk); h.say(c, `${t}${num(s.add) ? ` (with ${s.add})` : ''} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  /* Tests of Luck and Skill */
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  /* losing the difference over your Skill */
  over(c, s, h){ return [dz('ov', s.d, s.q), fn('over2', s)]; },
  over2(c, s, h){ const t = num(F0(c).ov) + num(s.add), v = s.vs === 'sk' ? num(c.sk) : num(c.sk) + num(F0(c).ovB), d = t - v; if(d > 0){ c.st = num(c.st) - d; h.say(c, `${t} against ${v}: you lose ${d} Stamina. Stamina ${c.st}.`); } else h.say(c, `${t} against ${v}: unhurt.`); return []; },
  flint224(c, s, h){ return [fn('over', {d:'2d6', vs:'sk', q:'Roll two dice: anything over your Skill is lost from your Stamina'})]; },
  umbrella208(c, s, h){ return [fn('over', {d:'2d6', vs:'sk', q:'Roll two dice: anything over your Skill is lost from your Stamina'})]; },
  bats367(c, s, h){ return [fn('over', {d:'3d6', vs:'sk', q:'Roll three dice: anything over your Skill is lost from your Stamina'})]; },
  flowers390(c, s, h){ return [fn('over', {d:'3d6', vs:'sk', q:'Roll three dice: anything over your Skill is lost from your Stamina'})]; },
  dash39(c, s, h){ return [dz('dA', '1d6', 'Roll one die and add your Skill'), dz('dB', '3d6', 'Roll three dice for the monster'), fn('dash39b')]; },
  dash39b(c, s, h){ const F = F0(c), you = num(F.dA) + num(c.sk), it = num(F.dB), d = it - you; if(d > 0){ c.st = num(c.st) - d; h.say(c, `${it} against ${you}: you lose ${d} Stamina. Stamina ${c.st}.`); } else h.say(c, `${it} against ${you}: you reach the door unhurt.`); return []; },
  /* the Golem’s mallet */
  golem13(c, s, h){ return [dz('gN', '1d6', 'Roll one die: how many blows you must dodge'), fn('dodge', {k:'gN', add:0, slow:1, then:[263]})]; },
  golem131(c, s, h){ return [dz('gN', '1d6+3', 'Roll one die and add 3: how many blows you must dodge'), fn('dodge', {k:'gN', add:0, slow:0, then:[K('trail', {n:1}), K('trT', {y:255, n:307})]})]; },
  dodge(c, s, h){ const n = num(F0(c)[s.k]), o = []; for(let i = 1; i <= n; i++) o.push(dz('gD', '2d6', `Dodge ${i} of ${n}: roll two dice${s.slow && i > 1 ? `, less ${i - 1}` : ''}; more than your Skill and you are struck`), fn('dodge2', {i, n, slow:s.slow}));
    return o.concat(A(s.then)); },
  dodge2(c, s, h){ const t = num(F0(c).gD) - (s.slow ? num(s.i) - 1 : 0); if(t > num(c.sk)){ c.st = num(c.st) - 2; h.say(c, `${t}: struck, −2 Stamina. Stamina ${c.st}.`); } else h.say(c, `${t}: you dodge.`); return []; },
  /* fixed rolls against Stamina */
  beams257(c, s, h){ return [dz('bm', '3d6', 'Roll three dice: less than your Stamina and you can rise and run'), fn('beams2')]; },
  beams2(c, s, h){ const t = num(F0(c).bm); if(t >= num(c.st)) return [end('dead', 'The reflected sunlight roasts you.')]; c.st = num(c.st) - 5; h.say(c, `${t}: you rise and run, −5 Stamina. Stamina ${c.st}.`); return []; },
  karanth339(c, s, h){ return [dz('kr', '4d6', 'Roll four dice: less than your Stamina and you hold your breath long enough'), fn('karanth2')]; },
  karanth2(c, s, h){ const t = num(F0(c).kr); if(t >= num(c.st)) return [end('dead', 'You breathe in the Karanth’s mucus.')]; h.say(c, `${t}: you burst free.`); return [to(45)]; },
  leech99(c, s, h){ return [dz('lc', '1d6', 'Roll one die: the Stamina the Energy Leech drains'), fn('leech2')]; },
  leech2(c, s, h){ const F = F0(c), d = num(F.lc); F.leech = num(F.leech) + d; if(num(c.st) - d <= 0){ c.st = 1; h.say(c, `The Leech drains ${d}: nothing is left.`); return [to(203)]; } c.st = num(c.st) - d; h.say(c, `The Leech drains ${d} Stamina (only sea water brings it back). Stamina ${c.st}.`); return [to(250)]; },
  sea(c, s, h){ const F = F0(c); if(!num(F.leech)) return []; return [ch('Sea water at last.', [`Drink it: restore the ${F.leech} Stamina the Leech took`, [fn('sea2')]], ['Do not drink', []])]; },
  sea2(c, s, h){ const F = F0(c); c.st = Math.min(num(c.stI), num(c.st) + num(F.leech)); h.say(c, `The sea water restores you. Stamina ${c.st}.`); F.leech = 0; return []; },
  rot144(c, s, h){ return [dz('rt', '1d6', 'Roll one die: your flesh rots that much, from your Stamina and your Initial Stamina'), fn('rot2')]; },
  rot2(c, s, h){ const d = num(F0(c).rt); c.st = num(c.st) - d; c.stI = num(c.stI) - d; h.say(c, `−${d} Stamina and Initial Stamina: ${c.st}/${c.stI}.`); return []; },
  jump289(c, s, h){ return [dz('jh', '1d6', 'Roll one die: you lose half of it, rounding up'), fn('half')]; },
  jump289b(c, s, h){ return [dz('jh', '1d6', 'Roll one die: the Were-cat’s claws take half of it, rounding up'), fn('half')]; },
  half(c, s, h){ const d = Math.ceil(num(F0(c).jh) / 2); c.st = num(c.st) - d; h.say(c, `−${d} Stamina. Stamina ${c.st}.`); return []; },
  setSt(c, s, h){ c.st = num(s.n); h.say(c, `Your Stamina is ${c.st}.`); return []; },
  down4(c, s, h){ if(num(c.st) > 4){ c.st = 4; h.say(c, 'The Black Shadows wear you down to 4 Stamina.'); } return []; },
  /* weapons and gear */
  newWpn(c, s, h){ c.sorW = {n:s.n, dmg:s.dmg, atk:s.atk}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `Your ${c.sorW.n} is gone.`); c.sorW = null; return []; },
  cold34(c, s, h){ if(c.sorW){ h.say(c, `Your ${c.sorW.n} grows too cold to hold, and you drop it.`); c.sorW = null; return []; } c.st = num(c.st) - 3; h.say(c, `Frostbite: −3 Stamina. Stamina ${c.st}.`); return []; },
  harp8(c, s, h){ return [ch('Cerod the Harp.', ['Keep the harp', [item('Harp'), sk(-1, 'carrying the harp'), to(91)]], ['Leave it in the hollow', [to(91)]])]; },
  harpLost(c, s, h){ if(hasI(c, 'Harp')){ h.dropItem(c, 'Harp'); c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Without the harp your Skill is ${c.sk}.`); } return []; },
  armour152(c, s, h){ return [ch('A suit of Ophidian armour.', ['Wear it (−1 Skill)', [fn('harpLost'), item('Ophidian armour'), sk(-1, 'the stiff armour')]], ['Leave it', []])]; },
  robot225(c, s, h){ const o = [];
    if(!c.sorW && num(c.prov) > 0) o.push(['A sword for a meal of Provisions', [prov(-1), K('newWpn', {n:'Sword'}), fn('robot225')]]);
    if(!hasI(c, 'Magnifying glass') && num(c.prov) > 0) o.push(['The Magnifying Glass for a meal of Provisions', [prov(-1), item('Magnifying glass'), fn('robot225')]]);
    if(!hasI(c, 'Umbrella') && num(c.prov) > 0) o.push(['The Umbrella for a meal of Provisions', [prov(-1), item('Umbrella'), fn('robot225')]]);
    o.push(['That is all', []]); return [ch(`Lost Property trades for food. Provisions ${num(c.prov)}.`, ...o)]; },
  pay270(c, s, h){ const o = [['Pay 8 Gold Pieces', [gold(-8), to(388)], 'afford:8']];
    for(const n of ['Ring of Light', 'Jewel of Sleep', 'Talisman', 'Silver dagger']) if(hasI(c, n)) o.push([`Give him the ${n}`, [drop(n), to(388)]]);
    o.push(['Fight the duel', [to(223)]]); return [ch('The Mantir wants compensation.', ...o)]; },
  items235(c, s, h){ const have = ROUND.filter(n => hasI(c, n)), k = have.length, map = have.includes('Spherical map');
    h.say(c, `Semeion finds ${k} of the seven round signs${k ? ': ' + have.join(', ') : ''}.`);
    if(k === 7) return [to(132)]; if(k === 6 && !map) return [to(179)]; if(k === 6) return [to(220)]; return [to(360)]; },
  /* fights with their own rules */
  gaze9(c, st, f, r, h){ if(!r) return {label:'Roll two dice: more than your Skill and Necromon’s gaze holds you', n:2}; const t = r[0] + r[1];
    if(t > num(c.sk)){ h.say(c, `${t}: his eyes hold yours.`); return {end:[to(249)]}; } h.say(c, `${t}: you evade his gaze.`); },
  fel68(c, s, h){ const F = F0(c); F.felS = [3, 5, 5]; return [fn('felP', {r:1})]; },
  felP(c, s, h){ return [dz('fp', '1d6', `Round ${s.r} of 4: roll one die for the Feliti that attacks (1–2 the first, 3–4 the second, 5–6 the third)`), fn('felF', s)]; },
  felF(c, s, h){ const F = F0(c), i = Math.min(2, Math.floor((num(F.fp) - 1) / 2)), N = ['First Feliti', 'Second Feliti', 'Third Feliti'], SKs = [5, 4, 6];
    return [fight0(foe(N[i], SKs[i], F.felS[i]), {rounds:1, win:[to(109)], after:[fn('felA', {r:s.r, i})]})]; },
  felA(c, s, h){ const F = F0(c); F.felS[s.i] = (F._foeSts || [F.felS[s.i]])[0]; if(num(s.r) >= 4) return [to(169)]; return [fn('felP', {r:num(s.r) + 1})]; },
  ser(c, s, h){ const F = F0(c), id = s.id; if(F[id] == null){ F[id] = s.st; F[id + 'r'] = 0; }
    if(num(F[id + 'r']) >= num(s.max)){ delete F[id]; return A(s.after); }
    const r = num(F[id + 'r']) + 1;
    return [ch(`${s.name}: round ${r} of ${s.max}.`, ['Fight the round', [fight0(foe(s.name, s.sk, F[id]), {rounds:1, postRound:'acid', win:[fn('serW', s)], after:[fn('serA', s)]})]],
      ['Test your Luck in this round instead', [fn('serL', s)]])]; },
  serA(c, s, h){ const F = F0(c); F[s.id] = (F._foeSts || [F[s.id]])[0]; F[s.id + 'r'] = num(F[s.id + 'r']) + 1; return [fn('ser', s)]; },
  serL(c, s, h){ const F = F0(c); F[s.id + 'r'] = num(F[s.id + 'r']) + 1; return [to(s.luckTo)]; },
  serW(c, s, h){ delete F0(c)[s.id]; return [to(s.id === 's287' ? 238 : 123)]; },
  acid(c, st, f, r, h){ if(!r) return {label:'The acid jet: two dice for you, two for the Serpent', n:4}; const you = r[0] + r[1] + num(c.sk), it = r[2] + r[3] + 7;
    if(it > you){ c.st = num(c.st) - 2; h.say(c, `Acid ${it} to your ${you}: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `Acid ${it} to your ${you}: you dodge the jet.`); },
  snake117(c, s, h){ F0(c).coil = 0; return [fight0(foe('Sandsnake', 6, 10, {coil:1}), {postRound:'fangs', foeDmg:0, win:[fn('snakeW')], note:'Its coils cost you 2 Skill the first time it wins a round; its fangs are a second roll and cost 4 Stamina'})]; },
  fangs(c, st, f, r, h){ if(!r) return {label:'The fangs: two dice for you, two for the Sandsnake', n:4}; const you = r[0] + r[1] + num(c.sk) - (F0(c).coil ? 2 : 0), it = r[2] + r[3] + 6;
    if(it > you){ c.st = num(c.st) - 4; h.say(c, `Fangs ${it} to your ${you}: −4 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `Fangs ${it} to your ${you}: they miss.`); },
  snakeW(c, s, h){ F0(c).coil = 0; const n = cnt(c, 'Glowcandle'); for(let i = 0; i < n; i++) h.dropItem(c, 'Glowcandle'); if(n) h.say(c, 'Your Glowcandles were broken in the struggle.'); return [to(211)]; },
  duel223(c, s, h){ F0(c).duel0 = num(c.st); return [fight0([foe('Mantir', 8, 10, {duel:1}), foe('Mantir’s tail', 8, 999, {parry:1})], {mode:'all', onRound:'duelR', note:'You can only parry his tail. The duel ends when either of you has lost 4 Stamina'})]; },
  duelR(c, st, f, h){ const m = f.foes[0], lostYou = num(F0(c).duel0) - num(c.st);
    if(m.st <= 6){ h.say(c, 'You knock the Mantir down.'); return [to(388)]; } if(lostYou >= 4){ h.say(c, 'The Mantir knocks you down.'); return [to(388)]; } },
  gob344(c, s, h){ return [fight0(foe('First Goblin', 5, 4, {hum:1}), {skMod:-1, rounds:3, after:239, win:[fn('gobB')]})]; },
  gobB(c, s, h){ const left = 3 - num(F0(c)._fRounds); if(left <= 0) return [to(239)]; return [fight0(foe('Second Goblin', 6, 5, {hum:1}), {skMod:-1, rounds:left, after:239, win:239})]; },
  grappler389(c, s, h){ F0(c).grap = 0; return [fight0(foe('Grappler', 10, 999, {grap:1}), {onHit:'grapHit', onRound:'grapR', note:'Its blows take 2 Skill instead of Stamina; each time you hit it, roll a die: 5 or 6 takes 3 from its Skill'})]; },
  grapHit(c, st, f, r, h){ if(!r) return {label:'You hit the Grappler: roll one die, 5 or 6 strikes a vital circuit', n:1}; const x = f.foes[0];
    if(r[0] >= 5){ x.sk = num(x.sk) - 3; h.say(c, `${r[0]}: a vital circuit! Its Skill is ${Math.max(0, x.sk)}.`); if(x.sk <= 0) return {end:[fn('grapEnd'), to(55)]}; } else h.say(c, `${r[0]}: no circuit.`); },
  grapR(c, st, f, h){ if(num(c.sk) <= 0) return [fn('grapEnd'), to(371)]; },
  grapEnd(c, s, h){ const F = F0(c); c.sk = Math.min(num(c.skI), num(c.sk) + num(F.grap)); F.grap = 0; h.say(c, `The tentacles let go. Skill ${c.sk}.`); return []; },
  run153(c, s, h){ return [dz('rn', '1d6', 'Roll one die for the exit you stagger through (5 or 6: roll again)'), fn('run153b')]; },
  run153b(c, s, h){ const r = num(F0(c).rn); const T = {1:15, 2:367, 3:317, 4:285}; if(T[r]) return [to(T[r])]; h.say(c, `${r}: roll again.`); return [fn('run153')]; },
  gem158(c, s, h){ return []; },
  todo305(c, s, h){ return [to(15)]; },
  todo324(c, s, h){ return [to(108)]; }
};
const book0 = {id:'ff:45', sys:'ff', title:'Spectral Stalkers', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:2, gold0:8, potion:false, kit:['Sword', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a backpack with Provisions for two meals, and 8 Gold Pieces. Your Trail score starts at 0.',
  startLine:'A storm is coming to the Midsummer Fair, and something is about to fall out of the sky.',
  noWeapon:c => -2,
  begin(c){ },
  fightStart(c, st, f, h){ if(hasI(c, 'Harp') && !st._harp){ st._harp = 1; for(const x of f.foes) if(x.hum){ x.sk = Math.ceil(num(x.sk) / 2); h.say(c, `Cerod the Harp sings: ${x.n}’s Skill is halved to ${x.sk}.`); } } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg' && x && x.parry) return 0;
    if(kind === 'foeDmg' && x && x.grap){ c.sk = num(c.sk) - 2; F.grap = num(F.grap) + 2; H.say(c, `A tentacle wraps round you: Skill ${c.sk}.`); return 0; }
    if(kind === 'foeDmg' && x && x.coil){ if(!F.coil){ F.coil = 1; H.say(c, 'The Sandsnake coils about you: −2 Skill for the rest of the fight.'); } return 0; }
    if(kind === 'foeDmg' && x && x.duel){ return v; }
    if(kind === 'sk' && F.coil) return v - 2;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(hasI(c, 'Ring with a blue gem') && num(c.st) < num(c.stI)) o.push(['Swallow the blue gem (up to 6 Stamina)', [drop('Ring with a blue gem'), fn('gem')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Trail', String(num(F.trail)) + (hasI(c, 'Talisman') ? ` (counts ${trailOf(c)})` : '')]]; if(num(F.leech)) r.push(['Drained by the Leech', String(F.leech)]); return r; }
};
fnx.gem = (c, s, h) => { c.st = Math.min(num(c.stI), num(c.st) + 6); h.say(c, `The blue gem restores you. Stamina ${c.st}.`); return []; };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff45 = book0;
})();
