const RULINGS = [
  ['Armor', 'Armor takes the blows of battle only, and only where the book says so outside battle. Each time it saves you it takes one hit (two from the Crombane\u2019s acid); when its hits are used up it is gone. While you wear it, the guide adds its penalty to every Test of Skill.'],
  ['Luck with the battle-axe, the mace and armor', 'Where an item gives its own numbers for a Lucky or an Unlucky Test of Luck, the guide uses those numbers in place of the usual ones.'],
  ['The Ring of Destiny', 'Once you have it, a Lucky Test of Luck costs no Luck point, in battle or out of it.'],
  ['The Spear of Doom', 'Before any fight you may use the Spear instead: the foe is defeated and the Spear loses one point of Life-force. Against Voivod the book\u2019s own rules for the Spear apply.'],
  ['The Shadow Warriors', 'When the book has you roll for a Warrior, the guide rolls again on a 6 and on any Warrior you have banished. After the fight it takes you on to the paragraph the book had you note.'],
  ['Finding Voivod', 'At 215 and 388 you type the number you have worked out from the dead man\u2019s map. The guide tells you only whether the paragraph makes sense, as the book does.'],
  ['The page of numbers (16)', 'Once you have the page you may read it at any time from the choices; the guide then brings you back where you were.'],
  ['Items used at any time', 'Provisions, the Amulet of Luck and taking off armor are offered with every choice outside battle; the Ring of Agility is offered before each Test of Skill.'],
  ['The Murder Sphere', 'The book lets you use it in the first Attack Round of any one fight against one foe. The guide offers it as each fight begins, before the first round: you pick the foe, roll one die for the hits and one die for each hit, and the sphere is gone.'],
  ['Two at a time and four arms', 'Where a creature strikes with several arms or blows, each is a separate attacker; you may wound only the one the book names, and blows against the others only parry.']
];
const ARM = {'Chainmail armor':{max:10, d:1, dL:0, dU:2, pen:1}, 'Plate Armor':{max:5, d:0, dL:0, dU:0, pen:2}, 'Leather armor':{max:5, d:1, dL:0, dU:4, pen:1}};
const armOf = c => { const a = F0(c).arm; return a && ARM[a.n] ? a : null; };
const armPen = c => { const a = armOf(c); return a ? ARM[a.n].pen : 0; };
const setArm = (c, n, h) => { const F = F0(c); if(F.arm) h.say(c, `You discard your ${F.arm.n}.`); F.arm = {n, hits:0}; h.say(c, `You wear the ${n}: it can take ${ARM[n].max} hits.`); };
const armHit = (c, n, h) => { const a = armOf(c); if(!a) return; a.hits += n; if(a.hits >= ARM[a.n].max){ h.say(c, `Your ${a.n} is ruined.`); delete F0(c).arm; } };
const SW = {1:8, 2:394, 3:259, 4:183, 5:245};
const swLeft = c => [1,2,3,4,5].filter(i => !(F0(c).swBan || []).includes(i));
const rabbam = c => hasI(c, 'Ring of Rabbam');
const swWin = c => [to(F0(c).hermitLore ? 223 : 335)];
const swFight = (c, foes, o) => fight(foes, Object.assign({win:swWin(c)}, o||{}));
const sum = a => a.reduce((x, y) => x + y, 0);
const fnx = {
  setup44(c, s, h){ return []; },
  /* Tests of Luck and Skill, with the Ring of Destiny, the Ring of Agility and the weight of armor */
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky');
    if(!(ok && hasI(c, 'Ring of Destiny'))) c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}.${ok && hasI(c, 'Ring of Destiny') ? ' The Ring of Destiny keeps your Luck.' : ''} Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ const F = F0(c);
    if(hasI(c, 'Ring of Agility') && num(F.agility) > 0) return [ch(s.q || 'Test your Skill', ['Draw on the Ring of Agility (\u22122 to the roll)', [fn('skR', Object.assign({}, s, {ring:1}))]], ['Roll without it', [fn('skR', s)]])];
    return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c); let mod = num(s.mod) + armPen(c); if(num(s.ring)){ F.agility = num(F.agility) - 1; mod -= 2; h.say(c, `The Ring of Agility: ${F.agility} use${F.agility === 1 ? '' : 's'} left.`); if(!F.agility) h.dropItem(c, 'Ring of Agility'); }
    const r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t}${mod ? ` (${mod > 0 ? '+' : ''}${mod}${armPen(c) ? ', armor' : ''})` : ''} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  /* the Shadow Warriors */
  swRoll(c, s, h){ const F = F0(c); F.swBack = A(s.back); const left = swLeft(c); if(!left.length){ h.say(c, 'Every Shadow Warrior you could meet here is banished: you face nothing.'); return fnx.swDone(c, s, h); } return [fn('swPick')]; },
  swPick(c, s, h){ const F = F0(c), left = swLeft(c), r = h.roll(1); h.rec('Roll one die for the Shadow Warrior', r, 6, 0, String(r[0])); if(left.includes(r[0])){ F.swCur = r[0]; return [to(SW[r[0]])]; } h.say(c, `${r[0]}: ${r[0] === 6 ? 'a 6' : 'that Warrior is banished'}: roll again.`); return [fn('swPick')]; },
  swDone(c, s, h){ const F = F0(c), b = F.swBack || []; delete F.swBack; delete F.swCur; return b.length ? b : [note('Continue your adventure.')]; },
  banish(c, s, h){ const F = F0(c); if(F.swCur){ F.swBan = (F.swBan || []).concat([F.swCur]); h.say(c, `The ${['','First','Second','Third','Fourth','Fifth'][F.swCur]} Shadow Warrior is banished for a hundred years.`); } return fnx.swDone(c, s, h); },
  swStart(c, n){ const F = F0(c); F.swCur = n; if((F.swBan || []).includes(n)){ return [note('This Warrior is banished: you face nothing.')].concat(fnx.swDone(c, {}, H0)); } return null; },
  sw8(c, s, h){ const b = fnx.swStart(c, 1); if(b) return b; if(rabbam(c)) return [swFight(c, foe('First Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [swFight(c, [foe('First Shadow Warrior (one hand)', 9, 9), foe('First Shadow Warrior (other hand)', 9, 9)], {mode:'all', note:'It strikes twice each Attack Round: fight it as two opponents at once'})]; },
  sw394(c, s, h){ const b = fnx.swStart(c, 2); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Second Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [R6([[1, 4, [note('The first dagger misses.')]], [5, 6, [st(-2, 'a thrown dagger')]]], 'Roll one die: the first dagger'), swFight(c, foe('Second Shadow Warrior', 9, 9), {postRound:'dagger', note:'Each round it throws a dagger: 5 or 6 hits you for 2 (no armor or Luck)'})]; },
  dagger(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return; if(!r) return {label:'Roll one die: the next dagger', n:1}; if(r[0] >= 5){ c.st = num(c.st) - 2; h.say(c, `${r[0]}: the dagger hits: \u22122, Stamina ${c.st}.`); } else h.say(c, `${r[0]}: the dagger misses.`); },
  sw259(c, s, h){ const b = fnx.swStart(c, 3); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Third Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [swFight(c, foe('Third Shadow Warrior', 9, 9, {dmg:4, noArm:1}), {onWound:'noLuckW', note:'Its two broadswords cost you 4 a wound; armor and Luck cannot lessen it'})]; },
  noLuckW(c, st, f, r, h){ if(f.last) f.last.luck = true; },
  sw183(c, s, h){ const b = fnx.swStart(c, 4); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Fourth Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [luck([], [fn('maceSmash')], 'Test your Luck: the spiked mace'), swFight(c, foe('Fourth Shadow Warrior', 9, 9))]; },
  maceSmash(c, s, h){ if(c.sorW){ h.say(c, `The mace smashes your ${c.sorW.n}.`); c.sorW = null; return []; } return [st(-6, 'the spiked mace'), sk(-1, 'the spiked mace')]; },
  sw245(c, s, h){ const b = fnx.swStart(c, 5); if(b) return b; if(rabbam(c)) return [swFight(c, foe('Fifth Shadow Warrior', 9, 9), {note:'The Ring of Rabbam: it fights as a normal creature'})];
    return [SK([], [end('dead', 'The Cruel-metal star kills you.')], 'Test your Skill: dodge the throwing star'), swFight(c, foe('Fifth Shadow Warrior', 9, 9))]; },
  final73(c, s, h){ const F = F0(c); if(F.q73 == null) F.q73 = swLeft(c); if(F.q73.length){ const n = F.q73.shift(); F.swBack = [fn('final73')]; return [to(SW[n])]; }
    delete F.q73; return [to(num(F.spear) > 0 || hasI(c, 'Spear of Doom') ? 171 : 249)]; },
  voivodFeed(c, st, f, r, h){ const x = f.foes[0], p = f.pend || {}; if(x && p.d > 0){ x.st += p.d; h.say(c, `Voivod thrives on your death: +${p.d}, Stamina ${x.st}.`); } },
  voivodSpear(c, s, h){ return [fight0(foe('Voivod', 10, 10), {noDmg:true, onWound:'voivodFeed', postRound:'spearLife', key:'v171', win:303, note:'You fight only in defence: after each round, roll two dice against the Spear\u2019s Life-force'})]; },
  spearLife(c, st, f, r, h){ const F = F0(c); if(num(F.spear) <= 0){ st.noDmg = false; return; } if(!r) return {label:`Roll two dice against the Spear\u2019s Life-force (${num(F.spear)})`, n:2};
    const t = r[0] + r[1]; if(t <= num(F.spear)){ h.say(c, `${t}: the Spear gives Voivod life!`); f.foes[0].st = 0; st.win = [to(400)]; return; }
    F.spear = num(F.spear) - 1; h.say(c, `${t}: not enough. The Spear\u2019s Life-force falls to ${F.spear}.`); if(F.spear <= 0){ st.noDmg = false; h.say(c, 'The Spear is spent: now your blows can wound him.'); } },
  spearGet(c, s, h){ return [item('Spear of Doom'), dz('spear', '1d6+5', 'Roll one die and add 5: the Spear\u2019s Life-force'), note('The Spear of Doom: use it instead of any fight to defeat your foe.')]; },
  sphA(c, s, h){ h.dropItem(c, 'Murder Sphere'); const fs = s.fx.foes; const go = i => [dz('msN', '1d6', `Roll one die: how many of the sphere\u2019s spikes hit ${fs[i].n}`), fn('sphB', {fx:s.fx, i})];
    return fs.length > 1 ? [ch('Throw the Murder Sphere at which foe?', ...fs.map((x, i) => [x.n, go(i)]))] : go(0); },
  sphB(c, s, h){ const F = F0(c), n = num(F.msN); F.msTot = 0; const o = []; for(let k = 1; k <= n; k++) o.push(dz('msD', '1d6', `Roll one die for spike ${k} of ${n}`), fn('sphAdd')); return o.concat([fn('sphC', {fx:s.fx, i:s.i})]); },
  sphAdd(c, s, h){ const F = F0(c); F.msTot = num(F.msTot) + num(F.msD); return []; },
  sphC(c, s, h){ const F = F0(c), d = num(F.msTot), f = JSON.parse(JSON.stringify(s.fx)), x = f.foes[s.i]; x.st = num(x.st) - d; h.say(c, `The Murder Sphere tears ${x.n} for ${d} Stamina.`);
    if(x.st <= 0){ h.say(c, `${x.n} is dead.`); f.foes.splice(s.i, 1); if(!f.foes.length) return [].concat(f.win || []); } return [f]; },
  spearUse(c, s, h){ const F = F0(c); F.spear = num(F.spear) - 1; h.say(c, `The Spear of Doom defeats your foe. Life-force ${F.spear}.`); if(F.spear <= 0) h.dropItem(c, 'Spear of Doom'); return []; },
  /* Bartolph\u2019s dice */
  bet86(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you stake?', min:1, max:Math.max(1, num(c.gold)), k:'stake', simAns:1}, R6([[1, 3, [to(43)]], [4, 6, [to(54)]]], 'Roll one die: 4 or more wins')]; },
  bet94(c, s, h){ const F = F0(c), need = num(F.lostTot); return [{t:'num', q:`Your stake must cover your losses: at least ${need} Gold Pieces.`, min:Math.max(1, need), max:Math.max(1, num(c.gold)), k:'stake', simAns:Math.max(1, need)}, R6([[1, 2, [to(162)]], [3, 6, [to(54)]]], 'Roll one die: 3 or more wins')]; },
  bet13(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you stake?', min:1, max:Math.max(1, num(c.gold)), k:'stake', simAns:1}, R6([[1, 1, [to(175)]], [2, 6, [to(54)]]], 'Roll one die: 2 or more wins')]; },
  bet54(c, s, h){ return [ch('Bartolph\u2019s die is loaded.', ['Grab his wrist and accuse him of cheating', [to(115)]], ['Let him have the money', [fn('betLost'), to(30)]])]; },
  betLost(c, s, h){ const F = F0(c), k = Math.min(num(c.gold), num(F.stake)); c.gold = num(c.gold) - k; F.lostTot = num(F.lostTot) + k; F.stake = 0; h.say(c, `Bartolph pockets ${k} Gold Piece${k === 1 ? '' : 's'}. Gold ${c.gold}.`); return []; },
  cheat222(c, s, h){ const F = F0(c), g = num(F.lostTot) + 6; c.gold = num(c.gold) + g; F.lostTot = 0; F.stake = 0; h.say(c, `You take back what he won and 6 of his own: +${g} Gold Pieces. Gold ${c.gold}.`); return [item('Loaded Die')]; },
  /* four dice against your Stamina */
  stam4(c, s, h){ return [dz('s4', '4d6', 'Roll four dice against your current Stamina'), fn('stam4b', s)]; },
  stam4b(c, s, h){ const ok = num(F0(c).s4) <= num(c.st); h.say(c, `${F0(c).s4} against your Stamina of ${num(c.st)}: ${ok ? 'you resist' : 'you are overcome'}.`); return A(ok ? s.y : s.n); },
  ifHurt(c, s, h){ const L = c.g.lastFight || {}; return [to(num(L.lost) > 0 ? s.y : s.n)]; },
  /* the circus fire */
  mand17(c, s, h){ return [dz('m17', '1d6+2', 'Roll one die and add 2: Mandrakes thrown on the fire'), fn('mand17b')]; },
  mand17b(c, s, h){ const n = cnt(c, 'Skin of oil'); if(!n) return [fn('mand17c', {oil:0})]; const o = []; for(let i = 0; i <= n; i++) o.push([i ? `Throw ${i} blazing skin${i > 1 ? 's' : ''} of oil (${2 * i} more)` : 'Throw no oil', [fn('mand17c', {oil:i})]]); return [ch('Skins of oil to throw?', ...o)]; },
  mand17c(c, s, h){ const F = F0(c), oil = num(s.oil); for(let i = 0; i < oil; i++) h.dropItem(c, 'Skin of oil');
    const L = [foe('Clown', 9, 10), foe('First Mandrake', 7, 7), foe('Second Mandrake', 5, 6), foe('Third Mandrake', 7, 8), foe('Fourth Mandrake', 8, 5), foe('Fifth Mandrake', 6, 3), foe('Sixth Mandrake', 9, 5), foe('Seventh Mandrake', 7, 6), foe('Eighth Mandrake', 7, 7)];
    const k = Math.min(9, num(F.m17) + 2 * oil), left = L.slice(0, 9 - k); h.say(c, `${k} of the nine burn.`);
    return left.length ? [fight(left, {mode:'all', win:197})] : [to(197)]; },
  /* disarming the guards: blows do not injure, but an Attack Strength 3 or more above disarms */
  guards20(c, s, h){ return [fight0([foe('First City Guard', 7, 99), foe('Second City Guard', 6, 99)], {mode:'all', noDmg:true, postRound:'disarm', rounds:6, after:199, win:164, note:'Win a round by 3 or more against the guard you strike and you disarm him'})]; },
  guard392(c, s, h){ return [fight0(foe('City Guard', 8, 99), {noDmg:true, postRound:'disarm', rounds:4, after:199, win:100, note:'Win a round by 3 or more and you disarm him'})]; },
  disarm(c, st, f, r, h){ const a = f.as; if(!a || !f.last || f.last.t !== 'hit') return; const x = f.foes.find(y => y.id === f.last.id); if(x && a.you - num(a.them[x.id]) >= 3){ x.st = 0; h.say(c, `${x.n} is disarmed.`); } },
  /* buying in Royal Lendle and Shattuck */
  shopE(c, s, h){ const o = [], b = (n, cost, steps) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(steps, [fn('shopE')]), 'afford:' + cost]);
    if(!F0(c).boughtAxe) b('Battle-axe', 3, [flag('boughtAxe'), {t:'wpn', w:{n:'Battle-axe', dmg:4, atk:-1, axe:1}}]);
    b('A set of Calthrops', 1, [item('Calthrops')]);
    if(!F0(c).boughtChain) b('Chainmail armor', 3, [flag('boughtChain'), fn('wear', {n:'Chainmail armor'})]);
    if(!F0(c).bLantern) b('Lantern and one skin of oil', 1, [flag('bLantern'), item('Lantern'), item('Skin of oil')]); else b('A skin of oil', 1, [item('Skin of oil')]);
    if(!F0(c).bManacles) b('Manacles', 2, [flag('bManacles'), item('Manacles')]);
    b('A vial of Metal Rot', 4, [item('Vial of Metal Rot')]);
    if(!F0(c).bRope) b('Rope and grapple', 4, [flag('bRope'), item('Rope and grapple')]);
    o.push(['That is all', []]); return [ch(`The eastern market. Gold ${num(c.gold)}.`, ...o)]; },
  bought(c, s, h){ const F = F0(c); F.bought = Object.assign({}, F.bought, {[s.k]: 1}); return []; },
  shopW(c, s, h){ const F = F0(c), o = [], b = (n, cost, steps, once) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(once ? [fn('bought', {k:n})] : [], steps, [fn('shopW')]), 'afford:' + cost]);
    if(!(F.bought || {})['Amulet of Luck']) b('Amulet of Luck', 4, [item('Amulet of Luck')], 1);
    if(!(F.bought || {})['Chameleon Cloak']) b('Chameleon Cloak', 3, [item('Chameleon Cloak')], 1);
    b('A Fire-cracker', 2, [item('Fire-cracker')]);
    if(!(F.bought || {})['Mirror']) b('Mirror', 1, [item('Mirror')], 1);
    b('A meal of Provisions', 1, [prov(1)]);
    if(!(F.bought || {})['Ring of Agility']) b('Ring of Agility', 4, [item('Ring of Agility'), fn('agil')], 1);
    b('A vial of Sleeping Draught', 3, [item('Vial of Sleeping Draught')]);
    o.push(['That is all', []]); return [ch(`The western market. Gold ${num(c.gold)}.`, ...o)]; },
  agil(c, s, h){ F0(c).agility = 3; return []; },
  shop391(c, s, h){ const o = [], b = (n, cost, steps) => o.push([`${n} (${cost} Gold Pieces)`, [gold(-cost)].concat(steps, [fn('shop391')]), 'afford:' + cost]);
    if(!F0(c).bSword391) b('A sword', 2, [flag('bSword391'), {t:'wpn', w:{n:'Sword'}}]);
    if(!F0(c).bMace) b('A mace', 4, [flag('bMace'), {t:'wpn', w:{n:'Mace', dmg:3, mace:1}}]);
    if(!F0(c).boughtLeather) b('Leather armor', 5, [flag('boughtLeather'), fn('wear', {n:'Leather armor'})]);
    o.push(['That is all', []]); return [ch(`The stores of Shattuck. Gold ${num(c.gold)}.`, ...o)]; },
  wear(c, s, h){ setArm(c, s.n, h); return []; },
  plate(c, s, h){ return [ch('Villgran\u2019s armory.', ['Take a sword', [{t:'wpn', w:{n:'Sword'}}]], ['Keep your weapon', []]), ch('A suit of Plate Armor?', ['Wear the Plate Armor', [fn('wear', {n:'Plate Armor'})]], ['Leave it', []])]; },
  newWpn(c, s, h){ c.sorW = {n:s.n}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `Your ${c.sorW.n} is gone.`); c.sorW = null; return []; },
  stripArms(c, s, h){ c.sorW = null; delete F0(c).arm; h.say(c, 'The Orcs take your weapon and armor.'); return []; },
  looted(c, s, h){ c.gold = 0; c.sorW = null; delete F0(c).arm; h.say(c, 'The veterans have taken your gold, weapon and armor.'); return []; },
  stripped(c, s, h){ const w = c.sorW; c.inv = []; c.gold = 0; c.prov = 0; delete F0(c).arm; c.sorW = w; h.say(c, 'Woad\u2019s men take everything but your weapon.'); return []; },
  dropManacles(c, s, h){ while(hasI(c, 'Manacles')) h.dropItem(c, 'Manacles'); return []; },
  /* losing things */
  keep5(c, s, h){ return [fn('loseSome', {keep:5, q:'The shaman scatters your pack: keep any five things (all Provisions count as one, all gold as one).'})]; },
  lose2(c, s, h){ return [fn('loseSome', {lose:2, q:'The Darklight takes two of your things (all Provisions count as one, all gold as one).'})]; },
  loseSome(c, s, h){ const things = [...new Set(inv(c))].map(n => ['i', n]); if(num(c.prov)) things.push(['p', 'Provisions']); if(num(c.gold)) things.push(['g', 'Gold Pieces']);
    const total = things.length, want = s.keep != null ? Math.max(0, total - num(s.keep)) : Math.min(total, num(s.lose)); const done = num(s.done);
    if(done >= want) return [note('That is settled.')];
    return [ch(s.q + ` Choose one to lose (${want - done} more).`, ...things.map(([k, n]) => [n, [fn('loseOne', {k, n}), fn('loseSome', Object.assign({}, s, {done:done + 1}))]]))]; },
  loseOne(c, s, h){ if(s.k === 'p'){ c.prov = 0; h.say(c, 'Your Provisions are gone.'); } else if(s.k === 'g'){ c.gold = 0; h.say(c, 'Your gold is gone.'); } else { while(hasI(c, s.n)) h.dropItem(c, s.n); } return []; },
  /* fights with their own rules */
  kal167(c, s, h){ return [fight([foe('Kalundai', 8, 20, {main:1}), foe('Kalundai\u2019s second arm', 8, 999, {parry:1}), foe('Kalundai\u2019s third arm', 8, 999, {parry:1}), foe('Kalundai\u2019s fourth arm', 8, 999, {parry:1})], {mode:'all', onRound:'kalEnd', win:320, note:'All four free arms attack; only blows against the Kalundai itself wound it'})]; },
  kal307(c, s, h){ return [fight([foe('Kalundai', 8, 20, {main:1})].concat(['second','third','fourth','fifth','sixth'].map(w => foe(`Kalundai\u2019s ${w} arm`, 8, 999, {parry:1}))), {mode:'all', onRound:'kalEnd', win:320, note:'All six arms attack; only blows against the Kalundai itself wound it'})]; },
  kalEnd(c, st, f, h){ const m = f.foes.find(x => x.main); if(m && m.st <= 0) return [to(320)]; },
  crom290(c, s, h){ return [fight([foe('First Crombane', 6, 6), foe('Second Crombane', 7, 6), foe('Third Crombane', 6, 5), foe('Fourth Crombane', 5, 7)], {mode:'all', acid:1, note:'Their acid costs armor two hits for each hit', win:[ch('The Crombane are dead.', ['Head for the copse', 63], ['South towards Hustings', 135], ['Back north-west to the road', 160])]})]; },
  cult283(c, s, h){ if(!hasI(c, 'Calthrops')) return [fn('cult283b', {lost:0})]; return [ch('Throw down a set of Calthrops?', ['Yes', [drop('Calthrops'), dz('c283', '1d6', 'Roll one die: cultists you shake off'), fn('cult283b', {lost:-1})]], ['No', [fn('cult283b', {lost:0})]])]; },
  cult283b(c, s, h){ const L = [foe('First Cultist', 7, 7), foe('Second Cultist', 8, 5), foe('Third Cultist', 6, 6), foe('Fourth Cultist', 9, 7)], k = num(s.lost) < 0 ? Math.min(4, num(F0(c).c283)) : 0, left = L.slice(0, 4 - k);
    if(k) h.say(c, `You shake off ${k}.`); return left.length ? [fight(left, {win:343})] : [to(343)]; },
  maho357(c, s, h){ if(!hasI(c, 'Skin of oil')) return [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})];
    return [ch('Burn the Mahogadon?', ['Throw a skin of oil and Test your Skill', [drop('Skin of oil'), SK([fight(foe('Mahogadon', 8, 8), {win:[fn('mahoOut')]})], [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})], 'Test your Skill: set it alight')]], ['Fight it as it is', [fight(foe('Mahogadon', 10, 12), {win:[fn('mahoOut')]})]])]; },
  mahoOut(c, s, h){ return [ch('Out of the copse.', ['South across open country to Hustings', 135], ['Back to the road', 160])]; },
  hag379(c, s, h){ return [fight([foe('First Haggwort', 10, 1), foe('Second Haggwort', 9, 3), foe('Third Haggwort', 11, 2), foe('Fourth Haggwort', 8, 1), foe('Fifth Haggwort', 10, 4), foe('Sixth Haggwort', 9, 2)], {mode:'all', rounds:2, after:353, win:353, postRound:'hagAll', note:'In your battle-rage, every one you beat in a round is wounded; after two rounds the fight ends'})]; },
  behemoth(c, s, h){ const F = F0(c); return [fight0(foe('Pan-Terric Behemoth', F.manacled ? 9 : 11, 999), {noDmg:true, postRound:'skull', note:'Your blows cannot harm it: after each round roll a die, and a 6 smashes its skull'})]; },
  skull(c, st, f, r, h){ if(!r) return {label:'Roll one die: a 6 smashes the skull', n:1}; if(r[0] === 6){ h.say(c, '6: you smash its skull!'); f.foes[0].st = 0; st.win = [to(329)]; } else h.say(c, `${r[0]}: you miss the skull.`); },
  replica(c, s, h){ return [fight(foe('Mandrake replica', num(c.sk), num(c.st)), {win:[luck(255, 315)]})]; },
  nmLuck(c, st, f, r, h){ c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `The Nightmare Master blights your fate: Luck ${c.lk}.`); },
  /* outside battle */
  well58(c, s, h){ return [R6([[1, 1, [note('Nothing happens.')]], [2, 2, [st(2, 'the well')]], [3, 3, [lk(1, 'the well'), st(2, 'the well')]], [4, 4, [lk(1, 'the well'), st(4, 'the well')]], [5, 5, [lk(2, 'the well'), st(4, 'the well')]], [6, 6, [sk(1, 'the well'), lk(2, 'the well'), st(4, 'the well')]]], 'Roll one die: the Wizard\u2019s Well')]; },
  sphere98(c, s, h){ return [dz('sp', '1d6', 'Roll one die: how many blades cut you'), fn('sphereCuts')]; },
  sphereCuts(c, s, h){ const n = num(F0(c).sp); return Array.from({length:n}, (_, i) => stDieS(`blade ${i + 1} of ${n}`)); },
  bricks(c, s, h){ return [dz('br', '1d6', 'Roll one die: bricks that hit you'), fn('hitsN', {k:'br', d:2})]; },
  undead364(c, s, h){ return [dz('ud', '2d6', 'Roll two dice: the Undead that strike you'), fn('hitsN', {k:'ud', d:2, luck:1})]; },
  hagAll(c, st, f, r, h){ const a = f.as; if(!a || a.rnd !== f.rnd) return; const tg = f.last && f.last.t === 'hit' ? f.last.id : null;
    for(const x of f.foes) if(x.st > 0 && x.id !== tg && a.you > num(a.them[x.id])){ x.st -= 2; h.say(c, `In your rage you wound ${x.n} too: Stamina ${Math.max(0, x.st)}.`); } },
  offer151(c, s, h){ const need = num(F0(c).lostTot); return [ch('Bartolph offers a second game: 3 or more wins, if your stake covers your losses.', ['Play again', [to(94)], 'afford:' + Math.max(1, need)], ['Leave', [to(30)]])]; },
  hitsN(c, s, h){ const n = num(F0(c)[s.k]), out = []; for(let i = 0; i < n; i++) out.push(fn('hitOne', {d:s.d, luck:s.luck, i:i + 1, n})); return out; },
  hitOne(c, s, h){ const a = armOf(c); let d = num(s.d); if(a){ d = ARM[a.n].d; armHit(c, 1, h); } if(d <= 0){ h.say(c, `Hit ${s.i} of ${s.n}: your armor takes it.`); return []; }
    c.st = num(c.st) - d; h.say(c, `Hit ${s.i} of ${s.n}: \u2212${d}, Stamina ${c.st}.`); return []; },
  rapids104(c, s, h){ delete F0(c).arm; const out = []; for(let i = 1; i <= 6; i++) out.push(SK([], [st(-3, 'a rock')], `Test your Skill: rock ${i} of 6`)); return out; },
  ropes246(c, s, h){ return [dz('tries', '1d6', 'Roll one die: tries before the Dark Elves reach you'), fn('ropeTry', {i:1})]; },
  ropeTry(c, s, h){ const n = num(F0(c).tries); if(num(s.i) > n) return [to(309)]; return [fn('ropeCut', s)]; },
  ropeCut(c, s, h){ const r = h.roll(2), m = c.sorW ? 0 : -1, t = r[0] + r[1] + m; h.rec(`Cut the ropes: try ${s.i}`, r, 6, m, t >= 9 ? 'Cut' : 'Not yet'); if(t >= 9) return [to(261)]; return [fn('ropeTry', {i:num(s.i) + 1})]; },
  arrows327(c, s, h){ return [dz('ar', '1d6-1', 'Roll one die and take 1: arrows that hit you'), fn('arrowHits')]; },
  arrowHits(c, s, h){ const n = Math.max(0, num(F0(c).ar)); if(!n) return [note('No arrow hits you.')]; return [st(-2 * n, `${n} arrow${n > 1 ? 's' : ''}`)]; },
  throwGold(c, s, h){ if(!num(c.gold)) return [to(199)]; return [{t:'num', q:'How many Gold Pieces will you throw? (0 to surrender to the guards)', min:0, max:num(c.gold), k:'thrown', simAns:6}, fn('thrown')]; },
  thrown(c, s, h){ const n = num(F0(c).thrown); if(!n) return [to(199)]; c.gold = num(c.gold) - n; h.say(c, `You throw ${n} Gold Piece${n > 1 ? 's' : ''}. Gold ${c.gold}.`); const T = [[1, Math.min(6, n), [to(57)]]]; if(n < 6) T.push([n + 1, 6, [to(389)]]); return [R6(T, 'Roll one die: higher than the coins you threw?')]; },
  pay373(c, s, h){ if(!num(c.gold)) return [to(92)]; return [{t:'num', q:'How many Gold Pieces will you offer the highwayman?', min:1, max:num(c.gold), k:'offer', simAns:6}, fn('paid373')]; },
  paid373(c, s, h){ const n = num(F0(c).offer); return [R6([[1, Math.min(6, n), [gold(-n), ch('He lets you go.', ['North in search of the hermit', 349], ['Back south', 44])]], [n + 1, 6, [to(92)]]], 'Roll one die: no higher than your offer?')]; },
  eastGate(c, s, h){ const F = F0(c); if(hasI(c, 'Scroll of Civic Pardon') || F.cart){ delete F.cart; return [to(145)]; }
    const n = cnt(c, 'Fire-cracker'); if(!n) return [luck(145, 208)];
    const o = []; for(let i = 0; i <= n; i++) o.push([i ? `Throw ${i} Fire-cracker${i > 1 ? 's' : ''} (\u2212${i} to the roll)` : 'Throw none', [fn('gateRush', {n:i})]]); return [ch('Rush the gate: throw Fire-crackers to distract the guards?', ...o)]; },
  gateRush(c, s, h){ for(let i = 0; i < num(s.n); i++) h.dropItem(c, 'Fire-cracker'); const r = h.roll(2), t = r[0] + r[1] - num(s.n), ok = t <= num(c.lk);
    h.rec('Test your Luck', r, 6, -num(s.n), ok ? 'Lucky' : 'Unlucky'); if(!(ok && hasI(c, 'Ring of Destiny'))) c.lk = Math.max(0, num(c.lk) - 1); return [to(ok ? 145 : 208)]; },

  /* the end: finding Voivod */
  karn282(c, s, h){ const sn = n => !!(c.maps && c.maps[c.g.book] && c.maps[c.g.book].n[n]), F = F0(c);
    const bal = !!F.balrog, her = !!F.hermit, slow = !!F.circus || !!F.orcCaptive;
    if(bal && her && !slow) return [to(229)];
    if((bal || her) && !slow) return [to(388)];
    return [to(215)]; },
  hunt215(c, s, h){ return [ch('Work out where Voivod is from the map, and the number of its name.', ['Type the number you have found', [{t:'num', q:'Which paragraph? (first try)', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:2})]], ['You do not know how to find him', [to(229)]])]; },
  hunt388(c, s, h){ return [ch('One try only: work out where Voivod is and the number of its name.', ['Type the number you have found', [{t:'num', q:'Which paragraph?', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:1})]], ['You do not know how to find him', [to(229)]])]; },
  hunt(c, s, h){ const F = F0(c), v = num(F.hunt1), first = !F.huntTried; F.huntTried = 1;
    if(v === 41){ if(first && num(s.tries) === 2) F.early = 1; return [to(41)]; }
    h.say(c, `Paragraph ${v} makes no sense here: you have chosen wrongly.`);
    if(num(s.tries) > 1) return [{t:'num', q:'Which paragraph? (second try)', min:1, max:400, k:'hunt1', simAns:41}, fn('hunt', {tries:num(s.tries) - 1})];
    return [to(229)]; },
  read16(c, s, h){ return [note('The page of numbers: each letter A to I counts 1 to 9, J to R counts 1 to 9 again, and S to Z counts 1 to 8; add them up for the mystical number of a name. Royal Lendle comes to 51.')]; }
};
const H0 = {say:() => {}};
const book0 = {id:'ff:44', sys:'ff', title:'Legend of the Shadow Warriors', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:0, potion:false, kit:['Sword', 'Backpack'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], swPick:() => ['Roll one die for the Shadow Warrior', 1, ''], ropeCut:(c, st) => [`Roll two dice to cut the ropes (try ${st.i}): 9 or more`, 2, ''], gateRush:() => ['Test your Luck to rush the gate', 2, '']},
  kitText:'A sword, a backpack and a pouch of gold (two dice plus 12). No Provisions and no armor.',
  startLine:'The Shadow Warriors of the nursery-rhyme are real, and they are seeking their master.',
  noWeapon:c => -1,
  begin(c){ },
  fightStart(c, st, f, h){ if(!st._wrap){ st._wrap = 1; st._or = st.onRound; st.onRound = 'orx'; } },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'foeDmg' && !(x && x.noArm)){ const a = armOf(c); if(a){ armHit(c, st.acid ? 2 : 1, H); return ARM[a.n].d; } }
    if(kind === 'dmg' && x && x.parry) return 0;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [], F = F0(c);
    if(hasI(c, 'Amulet of Luck') && num(c.lk) < num(c.lkI)) o.push(['Use the Amulet of Luck', [drop('Amulet of Luck'), fn('amulet')]]);
    if(F.arm) o.push([`Take off your ${F.arm.n}`, [fn('unwear')]]);
    if(F.numerology && c.g.sec !== '16') o.push(['Read the page of numbers (16)', [callTo(16)]]);
    return o; },
  test(c, t){ const F = F0(c); if(t === 'khorn') return !!(hasI(c, 'Iron Band') && (F.khorn || F.kwordN)); },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = []; const a = armOf(c); if(a) r.push([a.n, `${ARM[a.n].max - a.hits} hits left`]);
    if(num(F.spear) > 0) r.push(['Spear of Doom', `Life-force ${F.spear}`]); if(hasI(c, 'Ring of Agility')) r.push(['Ring of Agility', `${num(F.agility)} uses`]);
    if((F.swBan || []).length) r.push(['Banished', F.swBan.map(n => ['','First','Second','Third','Fourth','Fifth'][n]).join(', ')]); return r; }
};
fnx.amulet = (c, s, h) => { c.lk = num(c.lkI); h.say(c, `The Amulet of Luck: Luck ${c.lk}.`); return []; };
fnx.unwear = (c, s, h) => { const F = F0(c); h.say(c, `You take off your ${F.arm.n}; it is gone.`); delete F.arm; return []; };
/* after each round and each Test of Luck in battle: the Ring of Destiny, and items with their own Luck numbers */
fnx.orx = (c, st, f, h) => { const L = f.last, msg = (c.g.log || [])[0] || '';
  if(L && L.luck && !L.fx && /^(Lucky|Unlucky) \(/.test(msg)){ L.fx = 1; const ok = msg.startsWith('Lucky');
    if(ok && hasI(c, 'Ring of Destiny')){ c.lk = num(c.lk) + 1; h.say(c, `The Ring of Destiny keeps your Luck: ${c.lk}.`); }
    const w = c.sorW, x = f.foes.find(y => y.id === L.id);
    if(L.t === 'hit' && x && w && (w.axe || w.mace)){ const base = num(w.dmg), want = w.axe ? (ok ? 6 : 2) : (ok ? 4 : 0), got = ok ? base + 2 : base - 1, d = want - got; if(d){ x.st -= d; h.say(c, `${w.n}: ${want} in all. ${x.n} Stamina ${Math.max(0, x.st)}.`); } }
    if(L.t === 'wound' && armOf(c)){ const a = ARM[armOf(c).n], base = a.d, want = ok ? a.dL : a.dU, got = ok ? base - 1 : base + 1, d = got - want; if(d){ c.st = num(c.st) + d; h.say(c, `Your armor: you lose ${want} in all. Stamina ${c.st}.`); } } }
  if(st._or && fnx[st._or]) return fnx[st._or](c, st, f, h); };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff44 = book0;
})();
