const RULINGS = [
  ['Honor', 'Your Honor starts at 6. The guide keeps it and shows it beside your scores; it is never capped.'],
  ['Time', 'Until you reach the Sphere the guide counts a day each time you stop for the night to sleep, and shows the count. Where the book says you must eat a meal, the guide takes a Provision without giving Stamina; with none left you lose 2 Stamina.'],
  ['Turn to a number you work out', 'Where the book asks you to work out a paragraph (from a puzzle, a name or a count), the guide asks you for the number and turns there. A wrong number takes you wherever it leads, as in the book.'],
  ['Your crossbow', 'The guide counts your crossbow bolts; a shot uses one bolt. Magic bolts are counted separately.'],
  ['Spells', 'Each spell Lefarel teaches you can be cast once. The Luck and Healing spells can be cast from your choices at any time out of a fight; Coldwarding and Linkcut are offered where the book offers them.'],
  ['The Shield of Warding', 'Against crossbow bolts and spells called Bolt the guide rolls two dice: 2 to 8 and the shield turns the attack aside.'],
  ['Tassaskil’s enchantment against a wizard', 'The guide offers it when one of Zeverin’s spells strikes you: use it then and that spell does you no harm.'],
  ['The Stone Jaguar', 'At the start of any fight the guide offers the Stone Jaguar (Skill 8, Stamina 8), which fights for you until it falls, once only.'],
  ['The Wand of Cold', 'In any fight the guide offers the Wand of Cold in place of a sword blow: it does 5 Stamina, and it has one charge.'],
  ['Next-fight potions and drinks', 'The Potion of Fire Breath, the Potion of Speed and the akvavit work in the first fight after you drink them; the guide rolls their extra dice for you in the first three rounds.'],
  ['Ice Ghosts', 'A sword does only 1 Stamina to an Ice Ghost when you roll 1 to 3 on a die after a hit; a heavy mace always does 2.'],
  ['After the young Elf-maiden’s tomb (337)', 'The book sends you to 263 for “some other action”, though the other tombs send you to 137. The guide follows the book.'],
  ['Skill lost for a while', 'Skill the book takes until your next fight (the webs) counts only in that fight. Skill lost to the Elf-Ghost’s blows (144) comes back a point after each of your next two won fights; the crushed arm (188) heals after four days.']
];
const sum = a => a.reduce((x, y) => x + y, 0);
const PZ = {5:140, 14:80, 26:81, 32:180, 64:100, 98:44, 147:243, 164:360, 189:270, 200:374, 313:162, 351:54};
const meal = c => { const F = F0(c); if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; return 'a Provision'; } if(hasI(c, 'Elven weybread')){ H2.drop(c, 'Elven weybread'); return 'Elven weybread'; } return ''; };
const fnx = {
  lkT(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure');
    h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  pz(c, s, h){ return [{t:'num', q:s.q, k:'pz', min:1, max:400, goto:true, btn:'Turn to it', simAns:PZ[c.g && c.g.sec]}]; },
  back(c, s, h){ return [to(s.to)]; },
  take(c, s, h){ return [ch(`Take ${s.n}?`, ['Take', A(s.s)], ['Leave', []])]; },
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon == null ? 6 : F.hon) + num(s.n); h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}${s.why ? ` (${s.why})` : ''}: ${F.hon}.`); return []; },
  honIf(c, s, h){ const v = honOf(c); for(const [mx, t] of s.lo) if(v <= mx) return [to(t)]; return []; },
  hon100(c, s, h){ const v = honOf(c); h.say(c, `Your Honor is ${v}.`); return [to(v <= 4 ? 119 : v <= 8 ? 327 : v <= 10 ? 251 : v === 11 ? 207 : 343)]; },
  day(c, s, h){ const F = F0(c); if(!F.dayStop){ F.days = num(F.days) + 1; h.say(c, `A night passes: ${F.days} day${F.days > 1 ? 's' : ''} elapsed.`); } else F.nights = num(F.nights) + 1;
    const t = num(F.days) + num(F.nights);
    if(F.armSk && F.armDay == null) F.armDay = t - 1;
    if(F.armSk && t - num(F.armDay) >= 4){ F.armSk = 0; c.sk = Math.min(num(c.skI), num(c.sk) + 1); h.say(c, `Your crushed arm has healed: Skill ${c.sk}.`); }
    return []; },
  daysIf(c, s, h){ const d = num(F0(c).days); h.say(c, `${d} days have passed.`); return [to(d >= s.min ? s.y : s.n)]; },
  mustEat(c, s, h){ const m = meal(c); if(m) h.say(c, `You must eat: ${m} goes, with no Stamina gained.`); else { c.st = num(c.st) - 2; h.say(c, `You have nothing to eat: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'You starve in the cold.')]; } return []; },
  provUp(c, s, h){ const n = Math.min(num(s.n), 10 - num(c.prov)); c.prov = num(c.prov) + Math.max(0, n); h.say(c, `Provisions ${c.prov}.`); return []; },
  fillProv(c, s, h){ c.prov = 10; h.say(c, 'Your backpack is full: 10 Provisions.'); return []; },
  meat(c, s, h){ const F = F0(c); F.raw = Math.max(0, 10 - num(c.prov)); h.say(c, `You cut ${F.raw} joints of raw meat; they cannot be eaten until cooked.`); return []; },
  cook(c, s, h){ const F = F0(c); if(num(F.raw)){ const n = Math.min(num(F.raw), 10 - num(c.prov)); c.prov = num(c.prov) + n; F.raw = 0; h.say(c, `You cook your raw meat: Provisions ${c.prov}.`); } return []; },
  /* rolls against Skill, as the book words them */
  r2p1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:1, y:A(s.y), n:A(s.n), q:'Roll two dice and add 1: equal to or less than your Skill'})]; },
  r2p2le(c, s, h){ return [fn('cmpS', {d:'2d6', add:2, y:A(s.y), n:A(s.n), q:'Roll two dice and add 2: equal to or less than your Skill'})]; },
  r2m1le(c, s, h){ return [fn('cmpS', {d:'2d6', add:-1, y:A(s.y), n:A(s.n), q:'Roll two dice and take 1: equal to or less than your Skill'})]; },
  cmpS(c, s, h){ return [dz('cs', s.d, s.q), fn('cmpS2', s)]; },
  cmpS2(c, s, h){ const t = num(F0(c).cs) + num(s.add), ok = t <= num(c.sk); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'yes' : 'no'}.`); return ok ? s.y : s.n; },
  climb53(c, s, h){ const g = hasI(c, 'Climbing gear'); return [fn('cmpS', {d:'2d6', add:g ? -2 : 2, y:[], n:[st(-4, 'knocks and scrapes on the climb down')], q:`Roll two dice and ${g ? 'take 2 (your climbing gear)' : 'add 2'}: more than your Skill and you fall`})]; },
  /* your Attack Strength against a foe’s, outside a fight */
  deRace(c, s, h){ return [dz('ra', '2d6', `Your Attack Strength: two dice + your Skill ${skNow(c)}`), dz('rb', '2d6', `The foe’s: two dice + ${s.sk}`), fn('deRace2', s)]; },
  deRace2(c, s, h){ const F = F0(c), a = num(F.ra) + skNow(c), b = num(F.rb) + num(s.sk); h.say(c, `${a} against ${b}.`); if(a === b){ h.say(c, 'Equal: roll again.'); return [fn('deRace', s)]; } return A(a > b ? s.y : s.n); },
  /* missiles and spells */
  shot(c, s, h){ if(hasI(c, 'Shield of Warding')) return [dz('sw', '2d6', 'The Shield of Warding: two dice, 2 to 8 and it turns the shot aside'), fn('shot2', s)]; return [fn('shot3', s)]; },
  shot2(c, s, h){ const t = num(F0(c).sw); if(t <= 8){ h.say(c, `${t}: the shield turns it aside.`); return []; } h.say(c, `${t}: the shield fails.`); return [fn('shot3', s)]; },
  shot3(c, s, h){ if(s.wiz && F0(c).antiSpell) return [ch(`${s.why}: −${s.n} Stamina.`, ['Use Tassaskil’s enchantment against this spell', [unflag('antiSpell'), note('The enchantment turns the spell aside.')]], ['Take it', [st(-s.n, s.why)]])]; return [st(-s.n, s.why)]; },
  boltSpell(c, s, h){ return [fn('shot', {n:s.n, why:s.why, wiz:s.wiz})]; },
  wizHit(c, s, h){ return [fn('shot3', {n:s.n, why:s.why, wiz:1})]; },
  bolts(c, s, h){ const F = F0(c); F.bolts = Math.max(0, num(F.bolts) + num(s.n)); if(s.n) h.say(c, `Crossbow bolts left: ${F.bolts}.`); return []; },
  mbolts(c, s, h){ const F = F0(c); F.mbolts = num(F.mbolts) + num(s.n); return []; },
  /* the shop and the merchant */
  shop7(c, s, h){ const o = [], F = F0(c), b = (n, cost, steps) => o.push([`${n} (${cost} Gold Piece${cost > 1 ? 's' : ''})`, [gold(-cost)].concat(steps, [fn('shop7b')]), 'afford:' + cost]);
    b('Potion of Stamina', 5, [item('Potion of Stamina')]); b('Potion of Skill', 5, [item('Potion of Skill')]); b('Potion of Luck', 6, [item('Potion of Luck')]);
    if(num(c.prov) < 10) b('Provisions for 2 meals', 1, [fn('provUp', {n:2})]);
    b('Crowbar', 1, [item('Crowbar')]); b('Crossbow and 10 bolts', 4, [item('Crossbow'), fn('bolts', {n:10})]); b('Heavy mace', 4, [item('Heavy mace')]);
    b('Bag of salt', 1, [item('Bag of salt')]); b('Climbing gear', 3, [item('Climbing gear')]);
    o.push(['Sell him something', [to(369)]], ['Settle down to sleep', [to(280)]]);
    return [ch(`Cobrun’s wares (potions: Stamina restores half your Initial Stamina, Skill and Luck restore those scores). Gold ${num(c.gold)}.`, ...o)]; },
  shop7b(c, s, h){ return [fn('shop7')]; },
  sell369(c, s, h){ const o = [];
    if(hasI(c, 'Brandy')) o.push(['Sell a flask of brandy (2 Gold Pieces)', [drop('Brandy'), gold(2), fn('sell369')]]);
    if(hasI(c, 'Snow Fox')) o.push(['Sell the fox pelt (4 Gold Pieces)', [drop('Snow Fox'), gold(4), fn('sell369')]]);
    o.push(['Buy something', [to(7)]], ['Turn in for the night', [to(280)]]); return [ch(`The merchant buys brandy and fox pelts. Gold ${num(c.gold)}.`, ...o)]; },
  buy177(c, s, h){ const F = F0(c), o = []; if(num(F.b177) < 3 && num(c.gold) >= 1 && num(c.prov) < 10) o.push(['Buy 2 meals for 1 Gold Piece', [gold(-1), fn('provUp', {n:2}), fn('b177'), fn('buy177')]]); o.push(['That is all', []]); return [ch(`The Skyriders sell food (up to 3 Gold Pieces’ worth). Gold ${num(c.gold)}.`, ...o)]; },
  b177(c, s, h){ F0(c).b177 = num(F0(c).b177) + 1; return []; },
  /* the Ice Palace */
  palace(c, s, h){ const F = F0(c), L = [['The Tower of Shielding', 84, 'v84'], ['The Ice Cathedral', 5, 'vCath'], ['The Tower of Black Ice', 287, 'v287'], ['The Tower of Airy Light', 381, 'v381'], ['The Tower of Rainbow Ice', 320, 'v320'], ['The Great Tower', 278, 'v278'], ['The workshops', 2, 'v2'], ['The stores', 163, 'v163'], ['The homes', 371, 'v371']];
    const o = L.filter(([n, t, k]) => !F[k] || (k === 'vCath' && hasI(c, 'Ice Bird') && !F.cathIn)).map(([n, t, k]) => [n, [flag(k), to(t)]]);
    if(F.gate98 && !F.gateIn && hasI(c, 'Ice Keys')) o.unshift(['Back to the ice gates with your Ice Keys', [to(98)]]);
    if(!o.length) o.push(['You have searched everywhere', [to(309)]]);
    return [ch('The Ice Palace. Each place may be entered once.', ...o)]; },
  arrive(c, s, h){ F0(c).dayStop = 1; return []; },
  iceSword(c, s, h){ const F = F0(c); F.iceSword = 1; c.sorW = {n:'Ice Sword', atk:2, magic:1}; h.say(c, 'You now fight with the magic Ice Sword: +2 Skill, even above your Initial Skill.'); return []; },
  newWpn(c, s, h){ c.sorW = {n:s.n, atk:s.atk, dmg:s.dmg}; h.say(c, `You now fight with: ${s.n}.`); return []; },
  chalice(c, s, h){ if(num(c.stI) < s.to){ c.stI = s.to; } c.st = Math.max(num(c.st), num(c.stI)); c.lk = num(c.lk) + num(s.lk); h.say(c, `The chalice: Initial and current Stamina ${c.stI}, Luck +${s.lk}.`); return []; },
  skBack1(c, s, h){ if(num(c.sk) < num(c.skI)){ c.sk = num(c.sk) + 1; h.say(c, `Skill ${c.sk}.`); } return []; },
  st2d(c, s, h){ return [dz('s2', '2d6', 'Roll two dice: the Stamina you lose'), fn('stLose', {k:'s2', why:s.why})]; },
  stLose(c, s, h){ const n = num(F0(c)[s.k]) * num(s.mul || 1); c.st = num(c.st) - n; h.say(c, `−${n} Stamina (${s.why}). Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', s.why)]; return []; },
  blows195(c, s, h){ return [dz('bw', '2d6', 'Roll two dice: the blows you take as you escape (2 Stamina each)'), fn('stLose', {k:'bw', mul:2, why:'the Elf spirits’ blows'})]; },
  flee194(c, s, h){ return [dz('bw', '1d6-1', 'Roll one die and take 1: the Fire Elemental’s blows (2 Stamina each)'), fn('stLose', {k:'bw', mul:2, why:'the Fire Elemental’s blows'})]; },
  cage138(c, s, h){ const n = hasI(c, 'Heavy mace') ? 4 : 6, o = []; for(let i = 1; i <= n; i++) o.push(dz('cg', '1d6', `Round ${i} of ${n} hacking at the cage: one die, 1 to 3 costs 1 Stamina, 4 to 6 costs 2`), fn('cage2')); return o; },
  cage2(c, s, h){ const r = num(F0(c).cg), n = r <= 3 ? 1 : 2; c.st = num(c.st) - n; h.say(c, `${r}: −${n} Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The cage of ice spears freezes you.')]; return []; },
  wx354(c, s, h){ return [ch('Gray clouds gather.', ['Roll the die', [dz('wx', '1d6', 'Roll one die: 1 to 3 and the weather turns'), fn('wx2', {add:0})]], ['Spend a point of Luck to add 2 to the roll', [lk(-1, 'spent on the weather'), dz('wx', '1d6', 'Roll one die and add 2'), fn('wx2', {add:2})]])]; },
  wx2(c, s, h){ const t = num(F0(c).wx) + num(s.add); h.say(c, `${t}.`); return [to(t <= 3 ? 129 : 61)]; },
  drakeGold(c, s, h){ const F = F0(c); if(num(F.drakeGold)){ c.gold = num(c.gold) + num(F.drakeGold); h.say(c, `You recover ${F.drakeGold} Gold Pieces.`); F.drakeGold = 0; } return []; },
  dragonGold(c, s, h){ const F = F0(c); F.drakeGold = num(c.gold); c.gold = 0; return []; },
  /* the spells Lefarel teaches */
  spells360(c, s, h){ const F = F0(c); if(num(F.spellsN) >= 2) return [to(209)];
    const L = [['The Luck spell', 36, 'luckSp'], ['Linkcut', 377, 'linkcut'], ['The Healing spell', 301, 'heal'], ['Coldwarding', 176, 'coldward']].filter(x => !F['l_' + x[2]]);
    return [ch(`Lefarel teaches you two spells (${num(F.spellsN)} learned).`, ...L.map(([n, t, k]) => [n, [flag('l_' + k), fn('spellN'), to(t)]]))]; },
  spellN(c, s, h){ F0(c).spellsN = num(F0(c).spellsN) + 1; return []; },
  luckSpell(c, s, h){ F0(c).luckSp = 1; return []; },
  cast103(c, s, h){ const F = F0(c), o = [];
    if(F.coldward) o.push(['Coldwarding', [unflag('coldward'), flag('coldOn')]]);
    o.push(['No spell', []]); return [ch('Cast a spell here?', ...o)]; },
  /* fights */
  saveMo(c, s, h){ F0(c).moSt = (F0(c)._foeSts || [10])[0]; h.say(c, `The Man-Orc Champion has ${F0(c).moSt} Stamina left.`); return []; },
  mo8(c, s, h){ return [fight0(foe('Man-Orc Champion', 10, num(F0(c).moSt) || 10, {hum:1}), {onRound:'dart8', win:199, note:'Each round the wizard’s dart costs you 2 Stamina'})]; },
  dart8(c, st, f, h){ c.st = num(c.st) - 2; h.say(c, `The wizard’s dart: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The wizard’s darts finish you.')]; },
  mo220(c, s, h){ return [fight0(foe('Man-Orc Champion', 10, num(F0(c).moSt) || 10, {hum:1}), {win:168})]; },
  ghostsFight(c, s, h){ const o = [fight0([foe('First Ice Ghost', 7, 7, {ghost:1}), foe('Second Ice Ghost', 7, 6, {ghost:1})], {mode:'all', onHit:'ghostHit', onRound:'ghostR', win:297, note:'Both attack together; the highest Attack Strength in a round lands the blow. A sword does 1 damage on a die roll of 1 to 3'})];
    if(hasI(c, 'Heavy mace') && !(c.sorW && c.sorW.mace)) return [ch('Your heavy mace crushes frozen flesh.', ['Fight with the mace from the start (changing weapons costs a round: −2 Stamina)', [st(-2, 'a blow while you change weapons'), {t:'wpn', keep:1, w:{n:'Heavy mace', mace:1}}].concat(o)], ['Keep your sword', o])];
    return o; },
  ghosts53(c, s, h){ return [fn('ghostsFight')]; },
  ghosts106(c, s, h){ return [fn('ghostsFight')]; },
  ghosts165(c, s, h){ return [fn('ghostsFight')]; },
  ghostHit(c, st, f, r, h){ if((c.sorW && c.sorW.mace) || (st.maceAny && hasI(c, 'Heavy mace'))) return; if(!r) return {label:'Your blow on frozen flesh: one die, 1 to 3 does only 1 Stamina', n:1}; const L = f.last, x = (L && f.foes.find(y => y.id === L.id)) || f.foes.find(y => y.st > 0) || f.foes[0]; if(r[0] <= 3){ x.st += 1; h.say(c, `${r[0]}: only 1 Stamina to ${x.n}.`); } else h.say(c, `${r[0]}: the full 2.`); },
  ghostR(c, st, f, h){ const F = F0(c); if(!F.gk && f.foes.some(x => x.st <= 0)){ F.gk = 1; c.st = num(c.st) - 2; h.say(c, `The dying Ice Ghost rakes your legs: −2 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Ice Ghost’s claws finish you.')]; } },
  spectre97(c, s, h){ const L = c.g.lastFight; if(!L || !num(L.lost)) return [to(52)]; return [R6([[6, 6, [to(52)]], [1, 5, [to(77)]]], 'It hit you: roll one die, 6 and you lose nothing')]; },
  smoke13(c, s, h){ return [to(13)]; },
  haunt221(c, s, h){ return [fight0(foe('Cloak Haunt', 8, 9, {haunt:1}), {onRound:'haunt2', win:[item('Wand of Cold'), note('A Wand of Cold with one charge: use it instead of your sword and it does 5 Stamina.')], note:'Once it has hit you twice it chokes you: −1 Stamina every round and −1 Skill until it is destroyed'})]; },
  haunt2(c, st, f, h){ const x = f.foes[0]; if(num(x.wins) >= 2){ if(!st._choke){ st._choke = 1; h.say(c, 'The Cloak Haunt wraps round your face.'); } c.st = num(c.st) - 1; h.say(c, `Choking: −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return [end('dead', 'The Cloak Haunt chokes you.')]; } },
  breath105(c, st, f, r, h){ if(!r) return {label:'The Ice Demon’s breath: one die, 1 to 3 costs you 1 Stamina', n:1}; if(r[0] <= 3){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: its icy breath, −1 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${r[0]}: no breath this round.`); },
  golem296(c, s, h){ const d = num(F0(c).golemDmg); return [fight0(foe('Great Golem', 11, Math.max(1, 16 - d)), {skMod:-1, onWound:'golem296w', win:87, note:'−1 to your Skill on the curved floor. When it hits you roll a die: 5 or 6 and the blow does 3'})]; },
  golem296w(c, st, f, r, h){ if(!r) return {label:'The Great Golem’s blow: one die, 5 or 6 does 3', n:1}; if(r[0] >= 5){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: a crushing blow, 3 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } },
  golem333(c, st, f, r, h){ if(!r) return {label:'The Ice Golem’s blow: one die, 1 to 3 does 3', n:1}; if(r[0] <= 3){ c.st = num(c.st) - 1; h.say(c, `${r[0]}: 3 Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } },
  elfDrain(c, st, f, r, h){ if(!r) return {label:'The Elf-Ghost’s touch: one die, 4 to 6 drains 1 Skill too', n:1}; if(r[0] >= 4){ c.sk = num(c.sk) - 1; h.say(c, `${r[0]}: −1 Skill. Skill ${c.sk}.`); } },
  golem241(c, s, h){ const F = F0(c); if(!num(F.mbolts)) return [note('Only magic bolts harm the Great Golem.'), fn('golem241c')]; return [ch(`Magic bolts left: ${F.mbolts}. Damage done: ${num(F.golemDmg)}.`, ['Fire a magic bolt', [dz('gb', '2d6', 'Roll two dice and add 2: equal to or less than your Skill and you hit'), fn('golem241b')]], ['Stop shooting', [fn('golem241c')]])]; },
  golem241b(c, s, h){ const F = F0(c), t = num(F.gb) + 2; F.mbolts = num(F.mbolts) - 1; F.bolts = Math.max(0, num(F.bolts)); if(F.mbolts <= 0) H2.drop(c, 'Magic crossbow bolts'); if(t <= num(c.sk)){ F.golemDmg = num(F.golemDmg) + 4; h.say(c, `${t}: a hit, 4 damage (${F.golemDmg} in all).`); if(F.golemDmg >= 16) return [to(87)]; } else h.say(c, `${t}: a miss.`); return [fn('golem241')]; },
  golem241c(c, s, h){ return [ch('The Great Golem below you.', ['Go down and fight it hand to hand', 296], ['Fly past it to the stairs opposite', 367], ['Set down the Stone Jaguar', 353, 'has:Stone Jaguar'])]; },
  gaunts171(c, s, h){ F0(c).gRes = 2; return [fight0([foe('First Nightgaunt', 8, 8), foe('Second Nightgaunt', 8, 8)], {mode:'all', onRound:'gauntR', win:107, note:'Only two can reach you at once; when one falls the next takes its place'})]; },
  gauntR(c, st, f, h){ const F = F0(c); if(num(F.gRes) > 0 && f.foes.some(x => x.st <= 0)){ const live = f.foes.filter(x => x.st > 0); const k = 3 - num(F.gRes) + 2; F.gRes = num(F.gRes) - 1; return [fight0(live.map(x => foe(x.n, x.sk, x.st)).concat([foe(k === 3 ? 'Third Nightgaunt' : 'Fourth Nightgaunt', 8, 8)]), {mode:'all', onRound:'gauntR', win:107})]; } },
  gaunts376(c, s, h){ return [fight0([foe('First Nightgaunt', 8, 8), foe('Second Nightgaunt', 8, 8)], {mode:'all', win:107})]; },
  demon375(c, s, h){ const d = num(F0(c).days), su = d >= 5 ? 1 : 0, tu = d >= 7 ? 2 : d >= 5 ? 1 : 0; return [fight0(foe('Fire Demon', 8 + su, 8 + tu, {demon:1}), {postRound:'demonFire', win:232, note:`Each round roll a die: 1 to 4 and its fire costs you ${d >= 5 ? 2 : 1} more Stamina`})]; },
  demonFire(c, st, f, r, h){ if(!r) return {label:'The Fire Demon’s fire: one die, 1 to 4 burns you', n:1}; const n = num(F0(c).days) >= 5 ? 2 : 1; if(r[0] <= 4){ c.st = num(c.st) - n; h.say(c, `${r[0]}: fire, −${n} Stamina. Stamina ${c.st}.`); if(num(c.st) <= 0) return 'dead'; } else h.say(c, `${r[0]}: the fire misses.`); },
  relem275(c, s, h){ const F = F0(c); return [fight0(foe('Relem', 14, F.relemSt != null ? F.relemSt : Math.max(1, 25 - num(F.relemDmg)), {demon:1}), {foeDmg:3, onRound:'relemR', win:193, note:'Each blow Relem lands costs you 3 Stamina'})]; },
  relemR(c, st, f, h){ const F = F0(c), x = f.foes[0]; F.relemSt = x.st; if(F.elfHelp) F.elfHelp = num(F.elfHelp) - 1;
    if(!F.helped && num(c.st) <= 6 && F.iceSword && num(f.won) >= 2){ F.helped = 1; return [to(312)]; } },
  relemDmg(c, s, h){ F0(c).relemDmg = num(F0(c).relemDmg) + num(s.n); return []; },
  /* the Dark Elves */
  deDmg(c, s, h){ F0(c).deD = num(F0(c).deD) + num(s.n); return []; },
  de272(c, s, h){ const F = F0(c); return [fight0(foe('Dark Elf Leader', 10 - num(F.deStr), Math.max(1, 9 - num(F.deD)), {hum:1}), {onRound:'deLow', win:310, note:'At 2 or 3 Stamina he throws down his dagger and begs for his life'})]; },
  deLow(c, st, f, h){ const x = f.foes[0]; if(x.st > 0 && x.st <= 2) return [fn('de272b')]; },
  de272b(c, s, h){ return [ch('The Dark Elf leader begs for his life.', ['Kill him anyway', 384], ['Spare him', 356])]; },
  xbowDE(c, s, h){ const F = F0(c); F.deHit = num(F.deHit); if(!num(F.bolts)) return [to(196)];
    return [ch(`Trading shots with the archer (bolts ${F.bolts}, hits ${F.deHit}).`, ['Shoot', [fn('bolts', {n:-1}), fn('deRace', {y:[fn('xbHit')], n:[fn('xbMiss')], sk:8})]], ['Head for the door at the base of the Tower', [to(196)]])]; },
  xbHit(c, s, h){ const F = F0(c); if(!F.xbFirstWin){ F.xbFirstWin = 1; return [to(256)]; } return [fn('xb2')]; },
  xb2(c, s, h){ const F = F0(c); F.deHit = num(F.deHit) + 1; F.deXb = num(F.deXb) + 2; h.say(c, `A hit: the Dark Elf has lost ${F.deXb} Stamina.`); if(F.deHit >= 3){ h.say(c, 'He ducks out of sight.'); return [to(196)]; } return [fn('xbowDE')]; },
  xbMiss(c, s, h){ const F = F0(c); if(!F.xbFirstLoss){ F.xbFirstLoss = 1; return [to(316)]; } return [fn('shot', {n:F.deVenom ? 4 : 2, why:'the Dark Elf’s bolt'}), fn('xbowDE')]; },
  xbow256(c, s, h){ return [dz('xb', '2d6', 'Roll two dice: 9 or more and your bolt does 2 damage'), fn('xbow256b')]; },
  xbow256b(c, s, h){ const t = num(F0(c).xb); if(t <= 8) return [to(338)]; return [fn('xb2')]; },
  de196(c, s, h){ const F = F0(c); return [fight0(foe('Dark Elf', 8, Math.max(1, 7 - num(F.deXb)), {hum:1}), {win:229})]; },
  xbow160(c, s, h){ const F = F0(c); F.gh = 0; return [fn('xb160')]; },
  xb160(c, s, h){ const F = F0(c); if(num(F.gh) >= 3 || !num(F.bolts)) return [note(`The archer ducks out of sight, ${num(F.gDmg)} Stamina the worse.`), to(292)];
    return [fn('bolts', {n:-1}), fn('deRace', {y:[fn('gHit')], n:[fn('shot', {n:2, why:'the archer’s bolt'})], sk:8}), fn('gTick')]; },
  gHit(c, s, h){ F0(c).gDmg = num(F0(c).gDmg) + 2; h.say(c, 'A hit: 2 damage.'); return []; },
  gTick(c, s, h){ F0(c).gh = num(F0(c).gh) + 1; return [fn('xb160')]; },
  de292(c, s, h){ const F = F0(c); return [fight0([foe('First Dark Elf', 8, 6, {hum:1}), foe('Second Dark Elf', 8, Math.max(1, 7 - num(F.gDmg)), {hum:1})], {win:[prov(1), to(23)]})]; },
  /* Zeverin */
  zevDmg(c, s, h){ F0(c).zevD = num(F0(c).zevD) + num(s.n); return []; },
  zev28(c, s, h){ const F = F0(c), pre = num(F.zevD); F.zevD = pre + 8; h.say(c, `Zeverin has taken ${F.zevD} damage.`); if(pre >= 5) return [to(s.y)]; return []; },
  zev283(c, s, h){ const F = F0(c), o = [];
    if(num(F.mbolts) > 0) o.push(['Fire a magic bolt', [fn('mb1'), fn('deRace', {y:[fn('zevHit')], n:[fn('wizHit', {n:3, why:'Zeverin’s magical spheres'})], sk:10}), fn('zev283')]]);
    o.push(['Use a Potion of Flying', [to(339)], 'has:Potion of Flying'], ['Fire the Wand of Cold', [to(28)], 'has:Wand of Cold'], ['Cast a Coldwarding spell', [to(85)], 'f:coldward'], ['Grip your sword and wait for a chance to fight', [to(372)]]);
    return [ch(`Magic bolts ${num(F.mbolts)}; Zeverin has taken ${num(F.zevD)} damage.`, ...o)]; },
  mb1(c, s, h){ const F = F0(c); F.mbolts = num(F.mbolts) - 1; if(F.mbolts <= 0) H2.drop(c, 'Magic crossbow bolts'); return []; },
  zevHit(c, s, h){ const F = F0(c); F.zevD = num(F.zevD) + 4; F.zevH = num(F.zevH) + 1; h.say(c, `A hit: 4 damage (${F.zevD}).`); if(F.zevH >= 4) return [to(325)]; return []; },
  zev271(c, s, h){ const F = F0(c); return [fight0(foe('Zeverin', 10 - 0, Math.max(1, 13 - num(F.zevD)), {hum:1, wiz:1}), {skMod:-num(F.zevSk), win:325})]; },
  /* the bird and the gates */
  bird200(c, s, h){ return [ch('A magical barrier: the number sequence 0, 1, 10, 35, 84, 205 …', ['Carve the next number', [fn('pz', {q:'Turn to the paragraph with the next number in the sequence'})]], ['The left-hand passage', [to(351)], '!f:v351'], ['Leave the Rainbow Tower and search elsewhere', [to(23)]], ['Climb the stairs', [to(242)]])]; },
  mite109(c, s, h){ return [dz('mt', '1d6', 'Roll one die and add 2: the Possession the Mite has taken (3rd to 8th on your list)'), fn('mite2')]; },
  mite2(c, s, h){ const n = num(F0(c).mt) + 2, L = inv(c).filter(x => !['Sword', 'Backpack', 'Heavy mace', 'Shield', 'Leather armor', 'Lantern', 'Fur blanket'].includes(x)); const it = L[n - 1]; if(it){ H2.drop(c, it); h.say(c, `The Mite has taken your ${it}.`); } else h.say(c, 'The Mite got away with nothing.'); return []; }
};
const honOf = c => num(F0(c).hon == null ? 6 : F0(c).hon);
const skNow = c => num(c.sk) + (c.sorW && num(c.sorW.atk) || 0);
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const book0 = {id:'ff:46', sys:'ff', title:'Tower of Destruction', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:10, gold0:0, eatAny:4, potion:false, kit:['Sword', 'Shield', 'Leather armor', 'Backpack', 'Fur blanket', 'Lantern'],
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A sword, a shield and fur-trimmed leather armor, a backpack with Provisions for ten meals, a fur blanket and a lantern. Your Honor starts at 6.',
  startLine:'The black Sphere has passed over your village in the Icefinger Mountains.',
  noWeapon:c => -2,
  begin(c){ const F = F0(c); F.hon = 6; F.days = 0; F.bolts = 0; },
  fightStart(c, st, f, h){ const F = F0(c);
    if(F.webSk){ F.webSk = 0; st._web = 1; h.say(c, 'The webs still weaken you: −1 Skill in this fight.'); }
    if(F.gasSk){ st._gas = F.gasSk; F.gasSk = 0; }
    if(F.akv){ F.akv = 0; st._akv = 1; h.say(c, 'The akvavit’s confidence: +1 Skill in this fight.'); }
    if(F.fireB || F.speed){ st._fire = F.fireB ? 1 : 0; st._speed = F.speed ? 1 : 0; F.fireB = 0; F.speed = 0; if(!st.postRound) st.postRound = 'extra'; }
  },
  fightActs(c, st, f){ const A = [], x = f.foes.find(y => y.st > 0);
    if(x && f.rnd === 0 && hasI(c, 'Stone Jaguar') && !st.noJag) A.push({label:'Command the Stone Jaguar to fight for you (Skill 8, Stamina 8; once only)', noRoll:true, run:(c, f, r, h) => { h.dropItem(c, 'Stone Jaguar'); f.champs = f.champs || []; f.champs.push({n:'Stone Jaguar', sk:8, st:8, st0:8, id:'c' + f.champs.length}); h.say(c, 'The Stone Jaguar springs to life and fights for you.'); }});
    if(x && hasI(c, 'Wand of Cold') && !st.noWand) A.push({label:`Fire the Wand of Cold at ${x.n} instead of a sword blow (5 Stamina; one charge)`, noRoll:true, run:(c, f, r, h) => { h.dropItem(c, 'Wand of Cold'); x.st -= 5; f.rnd++; h.say(c, `The Wand of Cold freezes ${x.n}: \u22125, Stamina ${Math.max(0, x.st)}.`); }});
    return A; },
  fightWon(c, st, h){ const F = F0(c); if(num(F.skBack) > 0){ F.skBack = num(F.skBack) - 1; if(num(c.sk) < num(c.skI)){ c.sk = num(c.sk) + 1; h.say(c, `Skill comes back: ${c.sk}.`); } } F.gk = 0; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(st._web) v -= 1; if(F.hot116) v -= 1; if(st._akv) v += 1; if(st._gas && f && f.rnd < st._gas) v -= 2; if(F.elfHelp > 0) v += 1; if(x && x.demon && F.demonSword && F.iceSword) v += 1; if(st._choke) v -= 1; }
    if(kind === 'dmg' && x && x.demon && F.demonSword && F.iceSword) return v + 1;
    if(kind === 'foeDmg' && x && x.haunt && num(x.wins) >= 2) return v;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    const heal = n => fn('healBy', {n});
    if(hasI(c, 'Potion of Stamina') && num(c.st) < num(c.stI)) o.push(['Drink the Potion of Stamina (half your Initial Stamina)', [drop('Potion of Stamina'), fn('healBy', {half:1})]]);
    if(hasI(c, 'Potion of Skill') && num(c.sk) < num(c.skI)) o.push(['Drink the Potion of Skill', [drop('Potion of Skill'), {t:'restore', a:['sk']}]]);
    if(hasI(c, 'Potion of Luck') && num(c.lk) < num(c.lkI)) o.push(['Drink the Potion of Luck', [drop('Potion of Luck'), {t:'restore', a:['lk']}]]);
    if(hasI(c, 'Brandy') && num(c.st) < num(c.stI)) o.push(['Drink a swig of brandy (4 Stamina)', [drop('Brandy'), heal(4)]]);
    if(hasI(c, 'Akvavit')) o.push(['Drink the akvavit (5 Stamina, +1 Skill next fight)', [drop('Akvavit'), heal(5), flag('akv')]]);
    if(hasI(c, 'Elven weybread') && num(c.st) < num(c.stI) && !F.noEat) o.push(['Eat a packet of Elven weybread (4 Stamina)', [drop('Elven weybread'), heal(4)]]);
    if(hasI(c, 'Potion of Fire Breath')) o.push(['Drink the Potion of Fire Breath (for your next fight)', [drop('Potion of Fire Breath'), flag('fireB')]]);
    if(hasI(c, 'Potion of Speed')) o.push(['Drink the Potion of Speed (for your next fight)', [drop('Potion of Speed'), flag('speed')]]);
    if(F.luckSp) o.push(['Cast the Luck spell', [unflag('luckSp'), dz('ls', '1d6', 'Roll one die: half of it, rounded up, is the Luck you gain'), fn('luckSp2')]]);
    if(F.heal && num(c.st) < num(c.stI)) o.push(['Cast the Healing spell', [unflag('heal'), dz('hs', '1d6+1', 'Roll one die and add 1: the Stamina you regain'), fn('heal2')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Honor', String(honOf(c))], ['Days', String(num(F.days))]]; if(hasI(c, 'Crossbow')) r.push(['Crossbow bolts', String(num(F.bolts))]); if(num(F.mbolts)) r.push(['Magic bolts', String(F.mbolts)]); return r; }
};
fnx.healBy = (c, s, h) => { const n = s.half ? Math.ceil(num(c.stI) / 2) : num(s.n); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina ${c.st}.`); return []; };
fnx.luckSp2 = (c, s, h) => { const n = Math.ceil(num(F0(c).ls) / 2); c.lk = Math.min(num(c.lkI), num(c.lk) + n); h.say(c, `Luck +${n}: ${c.lk}.`); return []; };
fnx.heal2 = (c, s, h) => { const n = num(F0(c).hs); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina +${n}: ${c.st}.`); return []; };
fnx.extra = (c, st, f, r, h) => { if(f.rnd > 3) return; const n = (st._fire ? 1 : 0) + (st._speed ? 4 : 0); if(!n) return; if(!r) return {label:`${st._fire ? 'Fire Breath: one die, 1 to 4 burns for 2' : ''}${st._fire && st._speed ? '; then ' : ''}${st._speed ? 'Speed: two dice for you, two for your foe, for your second blow' : ''}`, n};
  const x = f.foes.find(y => y.st > 0); if(!x) return; let i = 0;
  if(st._fire){ const d = r[i++]; if(x.demon || x.fire) h.say(c, 'Your fire cannot hurt it.'); else if(d <= 4){ x.st -= 2; h.say(c, `${d}: your fiery breath burns ${x.n}: −2, Stamina ${Math.max(0, x.st)}.`); } else h.say(c, `${d}: your breath misses.`); }
  if(st._speed){ const a = r[i] + r[i + 1] + skNow(c), b = r[i + 2] + r[i + 3] + num(x.sk); if(a > b){ x.st -= 2; h.say(c, `Your second blow: ${a} to ${b}, −2 to ${x.n}, Stamina ${Math.max(0, x.st)}.`); } else h.say(c, `Your second blow: ${a} to ${b}, parried.`); }
  if(x.st <= 0 && !f.foes.some(y => y.st > 0)) return {end:A(st.win)}; };
const H = {say:(c, t) => { c.g.log.unshift(t); }};
window.BOOKS.ff46 = book0;
})();
