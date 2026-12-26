const RULINGS = [
  ['Your hero', 'Skill is one die, halved (rounding up), plus 7; Stamina two dice plus 10; Luck one die plus 6. You start with a sword, leather armor, a backpack, a lantern and tinderbox, Provisions for 10 meals, and Gold Pieces equal to two dice plus 6. You may eat a meal (4 Stamina) at any time except in a fight.'],
  ['Change', 'Your CHANGE score starts at 0 and shows how far the curse of the werewolf has taken hold. Once it has risen to 1 it can never fall below 1 again. Where the book has you roll against it, the guide rolls and compares for you.'],
  ['Alarm', 'From the moment Van Richten tells you, the guide keeps your ALARM rating in the Tower of Maun.'],
  ['Two printed numbers', 'Paragraph 7 prints 167 and 264 for the first and fourth floors of the tower, where paragraph 102 and the floors themselves give 187 and 284; paragraph 310 prints 459 for the right-hand door, where paragraphs 452 and 459 give 496. The guide follows the numbers that lead to the places the book describes.'],
  ['Words and numbers', 'The guide notes each codeword and each number you are told to write down; where the book sends you to that number, the guide offers it.'],
  ['Hidden numbers', 'Where the book asks you to work out a number (a name, a page) and turn to it, the guide asks you to type it once you have what it needs.'],
  ['Weapons and gear', 'Your weapon, the Silver Dagger, the Wulfen Sword, the crossbow, the Flintlock Pistol and the potions are offered where they apply: before a fight, in it, or among your choices.']
];
const PZA = {118:168, 262:94, 264:127, 230:81, 412:86, 513:79, 300:216};
const PZF = {118:'back', 262:'back', 264:'back', 230:150, 412:350, 513:'back', 300:464};
const NOTED = ['103', '140', '176', '234'];
const ABIL = {1:51, 2:248, 3:469, 4:106, 5:305, 6:354};
const ABN = {ab_call:'Call of the Wild', ab_claw:'Red in Tooth and Claw', ab_quick:'the Quickening', ab_vigour:'Unnatural Vigour', ab_night:'Night Creature', ab_cursed:'the Cursed Bloodline'};
const SILVER = ['Silver Dagger', 'Silver Cross', 'Pair of Silver Candlesticks', 'Silver Mirror', 'Silver Locket', 'Silver Crown', 'Charm Necklace'];
const LAMPSECS = new Set(['67', '219', '249', '297', '330', '463']);
const SHOP54 = [['Healing Potion', 4], ['Elixir of Expertise', 6], ['Fare-Thee-Well', 5], ['Lead Bullets', 4], ['Silver Bullets', 6], ['Iron Padlock', 5], ['Brass Key', 4]];
const SHOP170 = [['Sword', 10], ['Dagger', 6], ['Rope and grapple', 3], ['Crossbow', 12], ['Breastplate', 8], ['Lantern and tinderbox', 3]];
const WPN = {'Sword':{atk:0}, 'Dagger':{atk:-1}, 'Silver Dagger':{atk:-1, silver:1}, 'Wulfen Sword':{atk:1, magic:1}, 'Mace':{atk:-1, dmg:3, blunt:1}, 'Rapier':{atk:1}};
const d6 = () => 1 + Math.floor(Math.random() * 6);
const chgN = (c, n, h, why) => { const F = F0(c), v0 = num(F.change); let v = v0 + n; if(F.chgBegun) v = Math.max(1, v); v = Math.max(0, v); F.change = v; if(v >= 1) F.chgBegun = 1; h.say(c, `${why ? why.charAt(0).toUpperCase() + why.slice(1) + ': ' : ''}Change ${n >= 0 ? '+' : ''}${n}, now ${v}.`); };
const hurtN = (c, n, h, why) => { h.chg(c, 'st', -n, {why}); return num(c.st) <= 0 ? [end('dead', 'Your Stamina is gone. Your adventure ends here.')] : []; };
const isWere = x => x && (x.were || /Were/.test(x.n));
const wpnN = c => c.sorW ? c.sorW.n : '';
const fnx = {
  pick(c, s){ const L = (s.items || []).filter(n => !hasI(c, n)); if(!L.length) return []; return [ch('Which of these do you take?', ...L.map(n => [`Take the ${n.charAt(0).toLowerCase() + n.slice(1)}`, [item(n)].concat(n === 'Silver Dagger' ? [fn('silverDagger')] : [], [fn('pick', {items:L.filter(x => x !== n)})])]), ['Take nothing more', []])]; },
  lkT(c, s, h){ const F = F0(c); if(F.fareWell){ delete F.fareWell; h.say(c, 'Fare-Thee-Well: you are Lucky without rolling, and lose no Luck.'); return A(s.y); } const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? A(s.y) : A(s.n); },
  skT(c, s){ return [fn('skR', s)]; },
  skR(c, s, h){ const F = F0(c), vk = F.vodkaSk ? 1 : 0; delete F.vodkaSk; const mod = num(s.mod) + vk, r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? A(s.y) : A(s.n); },
  d3st(c, s, h){ const n = s.dice || 3, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), ok = t <= num(c.st); h.rec(s.q, r, 6, num(s.add), ok ? 'Strong enough' : 'Too much'); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return ok ? A(s.y) : A(s.n); },
  noted(c, s, h){ const n = num(F0(c).note); if(!n){ h.say(c, 'You have no number noted.'); return [ch('Where were you when the change came?', ...NOTED.map(x => [`Turn to ${x}`, x]))]; } return [to(n)]; },
  pz(c, s){ const a = PZA[s.key], f = PZF[s.key]; return [{t:'num', q:s.q, k:'pzv', min:1, max:600, btn:'Turn to it', simAns:a}, fT('pz2', s, [String(a), String(f === 'back' ? s.key : f)])]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a) return [to(a)]; h.say(c, `Paragraph ${v} makes no sense here.`); const f = PZF[s.key]; return [to(f === 'back' ? s.key : f)]; },
  /* the curse */
  chg(c, s, h){ chgN(c, num(s.n), h, s.why); return []; },
  chgR(c, s, h){ const F = F0(c), n = s.dice || 2, r = h.roll(n), t = r.reduce((a, b) => a + b, 0) + num(s.add), v = num(F.change), ok = s.lt ? t < v : t <= v; h.rec(s.q, r, 6, num(s.add), ok ? 'The wolf stirs' : 'You hold firm'); h.say(c, `${t} against your Change score of ${v}.`); return ok ? A(s.y) : A(s.n); },
  abil20(c, s, h){ const F = F0(c), got = F.abil || (F.abil = {}); if(Object.keys(ABIL).every(k => got[k])) return [fT('noted', {}, NOTED)]; return [fT('abilR', {}, Object.values(ABIL).map(String))]; },
  abilR(c, s, h){ const F = F0(c), got = F.abil || (F.abil = {}); for(let i = 0; i < 40; i++){ const r = h.roll(1); h.rec('A new change: one die', r, 6, 0); if(!got[r[0]]){ got[r[0]] = 1; return [to(ABIL[r[0]])]; } h.say(c, `${r[0]}: rolled before; you roll again.`); } return [fn('noted')]; },
  wolfForm(c, s, h){ F0(c).wolf = 1; c.sorW = {n:'Claws and fangs', atk:0, dmg:2}; h.say(c, 'You fight as a wolf now, with claws and fangs.'); return []; },
  /* gear */
  silverDagger(c, s, h){ const F = F0(c); F.daggers = num(F.daggers) + 1; h.say(c, `Silver Daggers found: ${F.daggers}.`); return []; },
  wulfenSword(c, s, h){ return fnx.wield(c, {n:'Wulfen Sword'}, h); },
  wield(c, s, h){ const w = WPN[s.n] || {atk:0}; c.sorW = Object.assign({n:s.n, dmg:2, sword:/Sword/.test(s.n), edge:!w.blunt}, w); h.say(c, `You fight with the ${s.n} now${w.atk ? ` (${w.atk > 0 ? '+' : ''}${w.atk} Attack Strength)` : ''}.`); return []; },
  shop54(c){ const F = F0(c), L = SHOP54.filter(([n]) => !F['b54' + n]); return [ch('Plumbus Gelt’s wares: one of each.', ...L.map(([n, p]) => [`Buy the ${n} (${p} Gold Pieces)`, [gold(-p), flag('b54' + n)].concat(n === 'Lead Bullets' ? [fn('bullets', {k:'lead'})] : n === 'Silver Bullets' ? [fn('melt54')] : [item(n)], [fn('shop54')]), n === 'Silver Bullets' ? ['gold>=' + p, () => SILVER.some(x => hasI(c, x))] : 'gold>=' + p]), ['Buy nothing more', []])]; },
  bullets(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) + 6; h.say(c, `Six ${s.k === 'lead' ? 'lead' : 'silver'} bullets. You have ${num(F.lead)} lead and ${num(F.silverShot)} silver.`); return []; },
  melt54(c){ const L = SILVER.filter(x => hasI(c, x)); return [ch('Which silver item will Plumbus melt down?', ...L.map(n => [`The ${n}`, [drop(n), fn('bullets', {k:'silverShot'})].concat(L.length > 1 ? [ch('A second item (twelve bullets at most)?', ...L.filter(x => x !== n).map(m => [`The ${m} too (no more cost)`, [drop(m), fn('bullets', {k:'silverShot'})]]), ['No', []])] : [])]))]; },
  shop170(c){ const L = SHOP170; return [ch('The stalls around the square.', ...L.map(([n, p]) => [`Buy ${n === 'Crossbow' ? 'a crossbow and six quarrels' : 'the ' + n.charAt(0).toLowerCase() + n.slice(1)} (${p} Gold Pieces)`, [gold(-p), item(n)].concat(n === 'Crossbow' ? [fn('quarrels', {n:6})] : [], [fn('shop170')]), ['gold>=' + p, '!has:' + n]]), ['Buy a meal of Provisions (1 Gold Piece)', [gold(-1), prov(1), fn('shop170')], 'gold>=1'], ['Buy nothing more', []])]; },
  quarrels(c, s, h){ const F = F0(c); F.quarrels = num(F.quarrels) + num(s.n); return []; },
  wet499(c, s, h){ const F = F0(c), r = h.roll(1); h.rec('Spoiled Provisions: one die', r, 6, 0); const n = Math.min(num(c.prov), r[0]); c.prov = num(c.prov) - n; F.wetTinder = 1; h.say(c, `${n} meal${n === 1 ? '' : 's'} spoiled; Provisions ${c.prov}. Your tinder is wet: the next time a choice needs your lantern lit, you cannot take it.`); return []; },
  rob509(c, s, h){ c.gold = 0; for(const x of inv(c).filter(n => /Silver/.test(n) || n === 'Charm Necklace')) c.inv.splice(c.inv.indexOf(x), 1); if(c.sorW && /Silver/.test(c.sorW.n)) c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; h.say(c, 'All your Gold Pieces and silver are gone.'); return []; },
  robbed366(c, s, h){ c.gold = 0; h.say(c, 'Your purse is gone: Gold 0.'); return []; },
  hoard364(c, s, h){ const r = h.roll(2); h.rec('The Spider-Queen’s gold: two dice and 12', r, 6, 12); c.gold = num(c.gold) + r[0] + r[1] + 12; c.inv.push('String of pearls (worth 6 Gold Pieces)', 'Silver Crown', 'Gemstones (worth 12 Gold Pieces)'); h.say(c, `${r[0] + r[1] + 12} Gold Pieces, a string of pearls, a Silver Crown and gemstones. Gold ${c.gold}.`); return []; },
  gold414(c, s, h){ const r = h.roll(1); h.rec('The treasure: one die and 6', r, 6, 6); c.gold = num(c.gold) + r[0] + 6; h.say(c, `${r[0] + 6} Gold Pieces. Gold ${c.gold}.`); return []; },
  gift349(c){ const A1 = ['Garnet Ring', 'Gilt Mirror', 'Bloodstone Amulet', 'Moonstone Amulet'].filter(x => hasI(c, x)), A2 = ['Silver Mirror', 'Charm Necklace', 'Silver Locket', 'Silver Crown', 'Silver Dagger'].filter(x => hasI(c, x));
    return [ch('What can you offer the brides?', ...A1.map(n => [`The ${n}`, [drop(n), to(312)]]), ...A2.map(n => [`The ${n}`, [drop(n), to(381)]]), ['You have none of these', 306, () => !A1.length && !A2.length])]; },
  /* tests and rolls */
  alarmUp(c, s, h){ const F = F0(c); F.alarm = num(F.alarm) + 1; h.say(c, `Alarm ${F.alarm}.`); return []; },
  alarmVs(c, s, h){ const v = num(F0(c).alarm); h.say(c, `${s.n} against your Alarm of ${v}.`); return s.n <= v ? [to(448)] : [to(477)]; },
  foeSk(c, s, h){ const r = h.roll(2), t = r[0] + r[1], ok = t <= s.sk; h.rec(`Test ${s.who}’s Skill of ${s.sk}`, r, 6, 0, ok ? 'He hits' : 'He misses'); h.say(c, `${t} against ${s.who}’s Skill of ${s.sk}.`); return ok ? A(s.y) : A(s.n); },
  skill3(c, s, h){ const i = num(s.i) || 1, r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`Watch your step: Test your Skill, ${i} of 3`, r, 6, 0, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}.`); if(!ok) return [to(s.n)]; return i < 3 ? [fT('skill3', {y:s.y, n:s.n, i:i + 1}, [String(s.y), String(s.n)])] : [to(s.y)]; },
  lady477(c, s, h){ const F = F0(c), r = h.roll(2), m = F.wDehctaw ? -2 : 0, t = r[0] + r[1] + m, v = num(F.change), ok = t <= v; h.rec('Her cold-eyed stare: two dice against your Change score', r, 6, m, ok ? 'The wolf stirs' : 'You hold firm'); h.say(c, `${t} against your Change score of ${v}.`); return ok ? [to(10)] : [to(52)]; },
  moon503(c, s, h){ const F = F0(c), r = h.roll(3), m = hasI(c, 'Moonstone Amulet') ? -3 : 0, t = r[0] + r[1] + r[2] + m, v = num(F.change), ok = t <= v; h.rec('The full moon: three dice against your Change score', r, 6, m, ok ? 'The wolf breaks free' : 'You hold it back'); h.say(c, `${t}${m ? ' (the Moonstone Amulet takes 3)' : ''} against your Change score of ${v}.`); return ok ? [to(25)] : [to(285)]; },
  bridge239(c){ return F0(c).tookFork ? [fT('bridgeR', {}, ['502', '380'])] : [to(502)]; },
  bridgeR(c, s, h){ const a = h.roll(1), b = h.roll(4), hs = a[0] + 12, t = b.reduce((x, y) => x + y, 0); h.rec('The horses’ Stamina (one die and 12), then four dice', a.concat(b), 6, 0, t <= hs ? 'They make it' : 'Too tired'); h.say(c, `The horses’ Stamina ${hs}; you roll ${t}.`); return t <= hs ? [to(502)] : [to(380)]; },
  well425(c, s, h){ const r = h.roll(1), n = Math.ceil(r[0] / 2) + 1; h.rec('The holy water: one die, halved and 1 added', r, 6, 0); chgN(c, -n, h, 'the healing well'); return []; },
  heal119(c, s, h){ const n = Math.ceil(num(c.stI) / 2); h.chg(c, 'st', n, {why:'the healing broth'}); return []; },
  hue277(c, s, h){ const r = h.roll(1); h.rec('The changing potion: one die', r, 6, 0); const k = r[0] <= 2 ? 'sk' : r[0] <= 4 ? 'st' : 'lk'; c[k] = Math.max(num(c[k]), num(c[k + 'I'])); h.say(c, `${r[0]}: your ${({sk:'Skill', st:'Stamina', lk:'Luck'})[k]} is restored to ${c[k]}.`); return []; },
  acid148(c, s, h){ const r = h.roll(1), n = Math.ceil(r[0] / 2) + 3; h.rec('The acidic slime: one die, halved and 3 added', r, 6, 0); return hurtN(c, vig(c, n), h, 'the acid slime'); },
  pit489(c, s, h){ const r = h.roll(1); let n = r[0] + 1; if(F0(c).ab_quick) n = Math.ceil(n / 2); h.rec('The pit-trap: one die and 1', r, 6, 1); return hurtN(c, vig(c, n), h, 'the pit-stakes'); },
  swarm405(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('The blood-red spiders: one die and 1', r, 6, 1); const out = hurtN(c, vig(c, n), h, 'the spiders’ bites'); if(n >= 5) chgN(c, 1, h, 'the spiders’ bites'); return out; },
  hurtV(c, s, h){ return hurtN(c, vig(c, num(s.n)), h, s.why); },
  dryTinder(c, s, h){ return []; },
  arrows104(c){ const F = F0(c); F.arr = num(F.arr); return [ch(`Archer’s Arrows: 1 Gold Piece for three arrows (${3 - F.arr} go${3 - F.arr === 1 ? '' : 'es'} left).`, ['Play (1 Gold Piece)', [gold(-1), fT('arrow104', {i:1}, ['167', '117'])], ['gold>=1', () => F.arr < 3]], ['Stop playing', [fT('done104', {}, ['167', '117'])]])]; },
  arrow104(c, s, h){ const F = F0(c), i = num(s.i), r = h.roll(2), t = r[0] + r[1] + (i - 1), ok = t <= num(c.sk); h.rec(`Arrow ${i}: Test your Skill${i > 1 ? `, adding ${i - 1}` : ''}`, r, 6, i - 1, ok ? 'A hit' : 'A miss'); h.say(c, `${t} against your Skill of ${num(c.sk)}: ${ok ? 'a hit' : 'a miss'}.`);
    if(!ok){ F.arr++; return [fn('arrows104')]; } if(i < 3) return [fT('arrow104', {i:i + 1}, ['167', '117'])]; F.arr = 3; c.gold = num(c.gold) + 5; h.say(c, `All three targets: you win 5 Gold Pieces. Gold ${c.gold}.`); return [fT('done104', {}, ['167', '117'])]; },
  done104(c){ return F0(c).wRetsis ? [to(117)] : [to(167)]; },
  pistol450(c, s, h){ const F = F0(c); if(!(num(F.lead) + num(F.silverShot))){ h.say(c, 'Your pistol is not loaded.'); return []; } F.p450 = Math.floor(num(c.sk) / 4); h.say(c, `${F.p450} shot${F.p450 === 1 ? '' : 's'} before he is on you.`); return [fn('shot450')]; },
  shot450(c, s, h){ const F = F0(c); if(num(F.p450) <= 0 || !(num(F.lead) + num(F.silverShot))) return []; F.p450--; const sv = num(F.silverShot) > 0; if(sv) F.silverShot--; else F.lead--; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec(`A ${sv ? 'silver' : 'lead'} bullet: Test your Skill`, r, 6, 0, ok ? 'A hit' : 'A miss'); if(ok){ F.varcDmg = num(F.varcDmg) + (sv ? 3 : 2); h.say(c, `${t}: a hit, ${sv ? 3 : 2} Stamina off the Werewolf.`); } else h.say(c, `${t}: a miss.`); return num(F.p450) > 0 ? [fn('shot450')] : []; },
  bolt372(c, s, h){ const F = F0(c), n = F.silverQuarrels ? 3 : 2; F.varcDmg = num(F.varcDmg) + n; F.quarrels = Math.max(0, num(F.quarrels) - 1); h.say(c, `The bolt strikes: ${n} Stamina off the Werewolf.`); return []; },
  ten463(c, s, h){ const F = F0(c); if(!hasI(c, 'Lantern and tinderbox') || F.wetSec === String(c.g.sec)){ h.say(c, 'You cannot light your lantern.'); return []; } F.tenLit = 1; return [fn('ten463r')]; },
  ten463r(c, s, h){ const r = h.roll(2), y = r[0] + 7; h.rec('Lighting the lantern: the first Tenebrae’s attack (two dice and 7) against your defense', r, 6, 7); h.chg(c, 'st', -2, {why:'the Tenebrae’s claws while you light the lantern'}); return num(c.st) <= 0 ? [end('dead', 'The Tenebrae tear you apart.')] : []; },
  /* fights built in code */
  hatch14(c, s, h){ const r = h.roll(1), n = r[0] + 1; h.rec('How many hatchlings: one die and 1', r, 6, 1); return [fight(Array.from({length:n}, (_, i) => foe(`Spider Hatchling ${i + 1}`, 6, 2, {insect:1})), {})]; },
  vermin38(c, s, h){ const r = h.roll(1); h.rec('The Vermin-Host’s Stamina: one die and 5', r, 6, 5); return [fight(foe('Vermin-Host', 6 + (r[0] === 6 ? 1 : 0), r[0] + 5), {win:143})]; },
  wolves37(c){ return [ch('Who covers which way in? Choose the one you guard.', ['You guard the door', [fn('wolves37r', {me:'door'})]], ['You guard the first window', [fn('wolves37r', {me:'w1'})]], ['You guard the second window', [fn('wolves37r', {me:'w2'})]])]; },
  wolves37r(c, s, h){ const F = F0(c), i = num(s.i) || 1, W = F.w37 || (F.w37 = {door:0, w1:0, w2:0}); const r = h.roll(1), k = r[0] <= 2 ? 'door' : r[0] <= 4 ? 'w1' : 'w2'; W[k]++; h.rec(`Wolf ${i} of 8: one die`, r, 6, 0, ({door:'The door', w1:'The first window', w2:'The second window'})[k]); if(i < 8) return [fn('wolves37r', {me:s.me, i:i + 1})];
    const other = ['door', 'w1', 'w2'].filter(x => x !== s.me), ul = other[0], gz = other[1], at = x => Math.max(0, W[x] - (x === 'door' ? 1 : 0)); const mine = at(s.me), extra = Math.max(0, at(ul) - 2) + Math.max(0, at(gz) - 1); delete F.w37;
    h.say(c, `${mine} wolf${mine === 1 ? '' : 'ves'} at your post; ${extra} more get past Ulrich and Grandmother Zekova.`); const n = mine + extra; if(!n) return [fT('ring37', {}, ['369', '326'])];
    return [fight(Array.from({length:n}, (_, j) => foe(`Wolf ${j + 1}`, 6, 5)), {skMod:1, note:'You defend a narrow opening: +1 Attack Strength (the wolves that got past are fought without it in the book; the guide keeps it).', win:[fT('ring37', {}, ['369', '326'])]})]; },
  ring37(c){ return hasI(c, 'Signet Ring') ? [to(369)] : [to(326)]; },
  wolves191(c){ return [fight([foe('First Wolf', 7, 6), foe('Second Wolf', 6, 5)], {mode:'all', rounds:2, after:[fT('wolves191b', {}, ['271'])], win:[fT('wolves191b', {}, ['271'])]})]; },
  wolves191b(c){ const F = F0(c), S0 = F._foeSts || [6, 5], L = [foe('Black Wolf', 8, 9, {were:1})]; if(S0[0] > 0) L.push(foe('First Wolf', 7, S0[0])); if(S0[1] > 0) L.push(foe('Second Wolf', 6, S0[1])); return [fight(L, Object.assign({mode:'all', rounds:2, after:271, win:271}, lowGo(7, 271)))]; },
  cadaver86(c, s, h){ const r = h.roll(1); h.rec('What Doktor Kafka has removed: one die', r, 6, 0); let sk = 8, st = 9; if(r[0] <= 2 || r[0] === 5) sk -= 1; if((r[0] >= 3 && r[0] <= 4) || r[0] === 5) st -= 2; h.say(c, `${r[0]}: ${['', 'the brain', 'the brain', 'the heart', 'the heart', 'the brain and heart', 'only the intestines'][r[0]]}. Cadaver Skill ${sk}, Stamina ${st}.`);
    return [fight(foe('Cadaver', sk, st, {undead:1}), {vrLate:2, noVR:1, onRound:'cad86', win:73})]; },
  cad86(c, st, f, h){ if(f.rnd === 2 && !f._vr){ f._vr = 1; f.allies = (f.allies || []).concat([{n:'Van Richten', sk:10, st:99, st0:99, id:'a0'}]); h.say(c, 'Van Richten joins the fight: two attacks to the Cadaver’s one. Its blows fall on you.'); } if(f.lostRow >= 2 && f._thr !== f.rnd){ f._thr = f.rnd; h.chg(c, 'st', -2, {why:'the Cadaver’s throttling grip'}); } },
  bauer270(c){ return [fight([foe('Farmer Bauer', 6, 4), foe('Mistress Bauer', 5, 4)], {mode:'all', skMod:-1, note:'Disarm them: two won Attack Rounds against each. Their blows hurt you as normal.', win:[fT('bauer270b', {}, ['137'])]})]; },
  bauer270b(c, s, h){ const F = F0(c); F.chgBoost = Math.max(4, num(F._fRounds)); h.say(c, `It took ${F.chgBoost} Attack Rounds: the Changeling grows.`); return [to(137)]; },
  circus294(c){ return [fight([foe('Grendel', 8, 10), foe('Strongman', 9, 8), foe('Fire-Eater', 7, 6)], {mode:'all', front:2, onWound:'grendel294', postRound:'fire294', win:[cw('Rellik'), ch('All three are beaten.', ['Flee the Carnivale', 29], ['Go on searching the camp', 281])]})]; },
  grendel294(c, st, f, r, h){ const p = f.pend; if(!p || String(p.from) !== '0') return null; if(!r) return {label:'The Grendel’s club-fist: one die (6: 3 points)', n:1}; if(r[0] === 6) h.chg(c, 'st', -1, {why:'the Grendel’s club-fist'}); return null; },
  fire294(c, st, f, r, h){ if(f.lostRow === 2 && f._fire !== f.rnd && f.foes[2].st > 0){ f._fire = f.rnd; h.chg(c, 'st', -2, {why:'the Fire-Eater’s flame'}); } return null; },
  bats273(c){ const n = Math.max(1, 15 - num(c.sk)); return [fight(foe('Flock of Bats', 5, 10), {rounds:n, after:7, win:7, note:`Survive ${n} Attack Rounds (15 less your Skill) to escape.`})]; },
  igor169(c){ const F = F0(c), n = F._igorSt != null ? Math.max(1, F._igorSt) : 7; return [fight(foe('Hunchback', 6, n), {winBy:{rounds:5, late:[to(184)]}, win:197})]; },
  silent100(c, s, h){ const ok = hasI(c, 'Silver Dagger') || hasI(c, 'Wulfen Sword'); if(!ok) return [end('dead', 'Only magic or silver can harm the Silent Death, and you have neither. It slays you where you stand.')];
    return [ch('Only magic or silver can harm the Silent Death.', ['Fight with the Wulfen Sword', [fn('wield', {n:'Wulfen Sword'}), fight(foe('Silent Death', 10, 10, {demon:1}), {win:459})], 'has:Wulfen Sword'], ['Fight with the Silver Dagger', [fn('wield', {n:'Silver Dagger'}), fight(foe('Silent Death', 10, 10, {demon:1}), {win:459})], 'has:Silver Dagger'])]; },
  vanRichten(c, s, h){ F0(c).vr = 9; h.say(c, 'Van Richten fights at your side (Skill 10, Stamina 9).'); return []; },
  maggot426(c){ const F = F0(c); return [fight(foe('Maggot', F.maggotHalf ? 3 : 6, F.maggotHalf ? 8 : 16, {silverHurt:1}), {onWound:'acid426', win:114})]; },
  acid426(c, st, f, r, h){ if(!r) return {label:'The maggot’s bite: one die (6: acid slime, 3 points)', n:1}; if(r[0] === 6) h.chg(c, 'st', -1, {why:'the acidic slime'}); return null; },
  vamp228(c, s, h){ const F = F0(c), n = Math.max(1, (num(F._foeSt) || 13) - (F.ab_cursed ? 3 : 0)); if(F.ab_cursed) h.say(c, 'The Cursed Bloodline: 3 Stamina off the Vampiress.'); return [fight(foe('Vampiress', 10, n, {undead:1}), Object.assign({}, lowGo(4, 245)))]; },
  fall36(c, s, h){ const F = F0(c); if(F.ab_quick) h.chg(c, 'st', -3, {why:'the fall'}); else { h.chg(c, 'st', -4, {why:'the fall'}); h.chg(c, 'sk', -1, {why:'the fall'}); } if(num(c.st) <= 0) return [end('dead', 'The fall kills you.')]; return [fight(foe('Werebat', 8, Math.max(1, num(F._foeSt) || 8), {were:1}), {win:68})]; },
  arch150(c, s, h){ const F = F0(c); let sk = 12, st = 16; if(F.varcUp){ sk += 1; st += 3; } if(F.wulfenVs && wpnN(c) === 'Wulfen Sword') sk -= 1; if(F.silverVarc && wpnN(c) === 'Silver Dagger' && F.castleDagger) sk -= 1; st -= num(F.varcDmg); delete F.varcDmg; st = Math.max(1, st);
    return [fight(foe('Arch-Lycanthrope', sk, st, {were:1}), Object.assign({onWound:'varcW', rounds:7, after:503, win:[fn('varcWin'), to(300)]}, lowGo(6, 503), F.wulfenVs && wpnN(c) === 'Wulfen Sword' ? {first:'win', firstWhy:'The Wulfen Sword: an uncontested strike.'} : {}))]; },
  arch189(c, s, h){ const F = F0(c), n = Math.max(1, num(F._foeSt)) + 4; h.say(c, 'The moonlight works on him: +4 Stamina.'); return [fight(foe('Arch-Lycanthrope', 12 + (F.varcUp ? 1 : 0), n, {were:1}), {onWound:'varcW', win:[fn('varcWin'), to(300)]})]; },
  varcWin(c){ const F = F0(c); if(wpnN(c) === 'Wulfen Sword') F.wulfenKill = 1; return []; },
  varcW(c, st, f, r, h){ if(!f._ch){ f._ch = 1; chgN(c, 1, h, 'the Werewolf’s wound'); } return null; },
  varc300(c){ const F = F0(c); if(F.wDegnahc) return [to(399)]; if(!num(F.daggers)) return [to(133)]; return [ch('The demon raises Count Varcolac again.', ['You have five daggers and know what to do: turn to the page you noted', [fT('pz', {key:300, q:'The page number'}, ['216', '464'])], 'n:daggers>=5'], ['You have fewer than five, or do not know', 464])]; },
  /* in fights */
  foeLow(c, st, f, h){ const x = f.foes[0]; if(st.key === 'igor' && x) F0(c)._igorSt = Math.max(0, x.st); if(x && x.st <= num(st.lowAt) && st.lowGo) return st.lowGo; },
  wch(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === num(st.wchN) + 1) chgN(c, 1, h, 'the wounds'); return null; },
  bear35(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === 3) chgN(c, 1, h, 'the Werebear’s wounds'); return null; },
  rabies275(c, st, f, r, h){ if(!f._rb){ f._rb = 1; chgN(c, 1, h, 'the rabid bite'); } return null; },
  plague282(c, st, f, r, h){ f._w = num(f._w) + 1; if(f._w === 3){ h.chg(c, 'sk', -1, {why:'the Yellow Death'}); chgN(c, 1, h, 'the Yellow Death'); } return null; },
  crone65(c, st, f, r, h){ if(!r) return {label:'The Crone’s wand: one die', n:1}; const d = r[0]; if(d >= 3 && d <= 4) h.chg(c, 'st', -1, {why:'the wand'}); if(d === 5) h.chg(c, 'sk', -1, {why:'the wand'}); if(d === 6){ h.chg(c, 'lk', -1, {why:'the wand'}); chgN(c, 1, h, 'the wand'); } return null; },
  golem152(c, st, f, r, h){ if(!r) return {label:'The Golem’s grip: one die (5–6: an electric shock, 3 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -1, {why:'the electric shock'}); return null; },
  toad280(c, st, f, r, h){ if(!r) return {label:'The toad’s tongue: one die (5–6: 4 points)', n:1}; if(r[0] >= 5) h.chg(c, 'st', -2, {why:'the poisonous tongue'}); return null; },
  ice218(c, st, f, r, h){ if(!r) return {label:'The sprite’s touch: one die (5–6: you are numbed)', n:1}; if(r[0] >= 5){ f.skB = num(f.skB) - 1; h.say(c, 'Numbed: −1 to your Attack Strength.'); } return null; },
  beast206(c, st, f, r, h){ if(!r) return {label:'The Werebeast’s wound: one die (6: you fall from the roof)', n:1}; if(r[0] === 6) return {end:[to(351)]}; return null; },
  shock198(c, st, f, r, h){ h.chg(c, 'st', -2, {why:'the electric shock'}); return null; },
  wax208(c, st, f, r, h){ if(!(c.sorW && c.sorW.edge)) return null; if(!r) return {label:'Your blade in the wax: one die (6: it sticks)', n:1}; if(r[0] === 6){ f._stuck = f.rnd + 1; h.say(c, 'Your blade sticks: −2 to your Attack Strength next round.'); } return null; },
  glass424(c, st, f, r, h){ if(!(c.sorW && c.sorW.blunt)) return null; if(!r) return {label:'Your mace against the glass: one die (6: it shatters)', n:1}; if(r[0] === 6){ f.foes[0].st = 0; h.say(c, 'The Glass Knight shatters.'); } return null; },
  spider252(c, st, f, r, h){ const p = f.pend; if(p && p.swarm){ h.chg(c, 'st', -r[0], {why:'the spider-swarm'}); f.foes[0].st -= 2; h.say(c, 'The swarm costs Aranaea 2 Stamina.'); return null; } if(!r) return {label:'Aranaea’s attack: one die', n:1}; const d = r[0];
    if(d === 3){ f._down = f.rnd + 1; h.say(c, 'Knocked down: −1 to your Attack Strength next round.'); } if(d === 4){ c.st = num(c.st) + 2; f._web = f.rnd + 1; h.say(c, 'Web-spit: no wound, but you cannot defend yourself next round.'); } if(d === 5) h.chg(c, 'st', -2, {why:'the venomous bite'}); if(d === 6){ c.st = num(c.st) + 2; return {label:'The spider-swarm: one die of Stamina', n:1, swarm:1}; } return null; },
  snake370(c, st, f, r, h){ const n = f.rnd; if(n <= 2) h.chg(c, 'st', -1, {why:'the constricting coils'}); else if(n === 3){ h.chg(c, 'st', -2, {why:'the cobra’s kiss'}); h.chg(c, 'sk', -1, {why:'the cobra’s kiss'}); } else if(n === 4){ f._down = f.rnd + 1; h.say(c, 'Knocked off your feet: −1 next round.'); } return null; },
  drown388(c, st, f, h){ if(f.foes[0].st > 0 && f.rnd + 1 >= num(c.sk)) return [end('dead', 'You drown in the cold embrace of the Water-Wyrd.')]; },
  ulrich473(c, st, f, r, h){ if(f.foes[0].st <= 0) return null; if(!r) return {label:'Ulrich’s Attack Strength: two dice and 8', n:2}; const u = r[0] + r[1] + 8, w = f.as && f.as.them ? f.as.them[0] : 0; if(u > w){ f.foes[0].st -= 2; h.say(c, `Ulrich ${u} to the pack’s ${w}: he wounds them, Stamina ${Math.max(0, f.foes[0].st)}.`); } else h.say(c, `Ulrich ${u} to the pack’s ${w}: no wound.`); return null; },
  rounds473(c){ return num(F0(c)._fRounds) <= 7 ? [to(440)] : [to(486)]; },
  vrSplit(c, st, f, r, h){ if(!r) return {label:'Whose wound? One die (1–3: yours, 4–6: Van Richten’s)', n:1}; if(r[0] >= 4){ c.st = num(c.st) + num(f.pend.d); const F = F0(c); F.vr = num(F.vr) - 2; h.say(c, `Van Richten takes the wound: his Stamina ${Math.max(0, F.vr)}.`); if(F.vr <= 0) h.say(c, 'Van Richten falls: you go on alone.'); } return null; }
};
const vig = (c, n) => F0(c).ab_vigour ? Math.max(0, n - 1) : n;
const book0 = {id:'ff:Howl of the Werewolf', sys:'ff', title:'Howl of the Werewolf', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:10,
  rulings:[
    {k:'r37', q:'Paragraph 37: the wolves that get past Ulrich or Grandmother Zekova.', why:'The book gives +1 for defending a narrow opening against the wolves at your post, and does not say whether the ones inside are fought with it.', a:'+1 against every wolf', b:'+1 against every wolf'},
    {k:'r73', q:'Paragraph 73: Van Richten at your side.', why:'The book gives you two attacks against one foe and has its wounds fall on you only on 1–3.', a:'He rolls his own attack; a die decides whose each wound is', b:'He rolls his own attack; a die decides whose each wound is'},
    {k:'r463', q:'Paragraph 463: the Attack Round spent lighting the lantern.', why:'The book says you are vulnerable to attack but not what that costs.', a:'You take one wound (2 Stamina)', b:'You take one wound (2 Stamina)'}],
  kit:['Leather Armor', 'Backpack', 'Lantern and tinderbox'], weapon:(c) => c.sorW ? c.sorW.n : 'No weapon (−3)',
  noWeapon:(c) => F0(c).ab_claw ? 0 : -3,
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], d3st:(c, st) => [st.q, st.dice || 3, ''], chgR:(c, st) => [st.q, st.dice || 2, ''], abilR:() => ['A new change: one die', 1, ''], foeSk:(c, st) => [`Test ${st.who}’s Skill`, 2, ''], skill3:(c, st) => [`Test your Skill, ${num(st.i) || 1} of 3`, 2, ''], lady477:() => ['Her stare: two dice against your Change', 2, ''], moon503:() => ['The full moon: three dice against your Change', 3, ''], bridgeR:() => ['The horses’ Stamina (one die) and four dice', 5, ''], well425:() => ['The holy water: one die', 1, ''], hue277:() => ['The changing potion: one die', 1, ''], acid148:() => ['The acid slime: one die', 1, ''], pit489:() => ['The pit-trap: one die', 1, ''], swarm405:() => ['The spiders: one die', 1, ''], arrow104:(c, st) => [`Arrow ${num(st.i)}: Test your Skill`, 2, ''], shot450:() => ['A pistol shot: Test your Skill', 2, ''], ten463r:() => ['Lighting the lantern', 2, ''], hatch14:() => ['How many hatchlings: one die', 1, ''], vermin38:() => ['The Vermin-Host’s Stamina: one die', 1, ''], wolves37r:(c, st) => [`Wolf ${num(st.i) || 1} of 8: one die`, 1, ''], cadaver86:() => ['What has been removed: one die', 1, ''], hoard364:() => ['The hoard: two dice', 2, ''], gold414:() => ['The treasure: one die', 1, ''], wet499:() => ['Spoiled Provisions: one die', 1, '']},
  kitText:'Your sword, leather armor, a backpack, a lantern and tinderbox, and Provisions for 10 meals. Gold Pieces: two dice plus 6.',
  startLine:'Night falls on the forests of Lupravia.',
  onRoll(c){ c.sk = c.skI = Math.ceil(d6() / 2) + 7; c.st = c.stI = d6() + d6() + 10; c.lk = c.lkI = d6() + 6; c.prov = 10; c.gold = d6() + d6() + 6; c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; },
  onEnter(c, id){ const F = F0(c); if(F.wetSec && F.wetSec !== String(id)) delete F.wetSec; if(F.wetTinder && LAMPSECS.has(String(id))){ delete F.wetTinder; F.wetSec = String(id); } return []; },
  test(c, t){ const F = F0(c);
    if(t === 'shoot') return (hasI(c, 'Crossbow') && num(F.quarrels) > 0) || (hasI(c, 'Flintlock Pistol') && num(F.lead) + num(F.silverShot) > 0);
    if(t === 'lamp') return hasI(c, 'Lantern and tinderbox') && F.wetSec !== String(c.g.sec);
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._stStart = num(c.st);
    if(F.vodkaAS){ delete F.vodkaAS; f.skB = num(f.skB) + 1; h.say(c, 'The vodka fortifies you: +1 Attack Strength in this fight.'); }
    if(sec === '18' && F.shuckWeak){ delete F.shuckWeak; const q = f.foes[0]; q.sk -= 1; q.st -= 2; q.st0 = q.st; h.say(c, 'The Shuck cowers: Skill 6, Stamina 5.'); }
    if(F.expertNext){ delete F.expertNext; f.skB = num(f.skB) + 1; h.say(c, 'The Flask of Expertise: +1 Attack Strength in this fight.'); }
    if(sec === '137' && num(F.chgBoost)){ const q = f.foes[0], n = num(F.chgBoost); q.st += n; q.sk += Math.ceil(n / 2); q.st0 = q.st; delete F.chgBoost; h.say(c, `The Changeling has grown: Skill ${q.sk}, Stamina ${q.st}.`); }
    if(st.fightStart === 'ten448' && F.tenLit){ f.foes.forEach(q => { q.sk -= 1; q.st -= 2; q.st0 = q.st; }); h.say(c, 'The lantern’s light: each Tenebrae −1 Skill, −2 Stamina.'); }
    if(st.fightStart === 'demon464' && num(F.daggers)){ const q = f.foes[0]; q.st = Math.max(1, q.st - 2 * num(F.daggers)); q.st0 = q.st; h.say(c, `Your Silver Daggers: the Wolf Demon’s Stamina ${q.st}.`); }
    if(st.fightStart === 'coils370') f._coil = 1;
    if(st.fightStart === 'jump97') f._jump = 1;
    if(st.fightStart === 'griffin232') f._griffin = 1;
    if(sec === '415' && F._tangled){ delete F._tangled; f._tangle = 2; }
    if(num(F.vr) > 0 && !st.noVR && sec !== '89'){ if(f.foes.length > 1 && f.mode !== 'all'){ f.foes.slice(1).forEach(q => { q.st = 0; }); h.say(c, 'Van Richten deals with the others; you need only fight the first.'); } else if(f.foes.length === 1){ f.allies = (f.allies || []).concat([{n:'Van Richten', sk:10, st:F.vr, st0:9, id:'a0'}]); f._vrOn = 1; } } },
  onWoundAll(c, st){ const F = F0(c), f = c.g.fight; if(f && f._vrOn && num(F.vr) > 0) return 'vrSplit'; if(hasI(c, 'Breastplate')) return 'breast'; return null; },
  fightWon(c, st, h){ const F = F0(c), lost = Math.max(0, num(F._stStart) - num(c.st)); if(F.ab_vigour && lost > 1){ const n = Math.floor(lost / 2); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Unnatural Vigour: you recover ${n} Stamina.`); } const f = c.g.fight; if(f && f._vrOn && f.allies && f.allies[0]) F.vr = Math.max(0, Math.min(num(F.vr), f.allies[0].st));  },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), w = c.sorW || {};
    if(kind === 'sk'){ let k = v; if(f){ if(f._stuck === f.rnd) k -= 2; if(f._down === f.rnd) k -= 1; if(f._web === f.rnd) k -= 99; if(f._coil && f.won < 2) k -= 1; if(f._jump && f._jumpAt === f.rnd) k -= 1; } if(st.unarmed){ k -= num((c.sorW || {}).atk); if(!F.ab_claw) k -= 1; } if(st.quickSk && !(F.ab_quick || (st.vigourOk && F.ab_vigour))) k += num(st.quickSk); if(F.windmillSk && ['120', '152', '169', '197'].includes(String(c.g.sec))) k -= 1; return k; }
    if(kind === 'foe'){ let k = v; if(hasI(c, 'Shield')) k -= 1; if(F.ab_call && x && !(x.magic || x.construct || x.undead)) k -= 1; return k; }
    if(kind === 'dmg'){ let d = v; if(f && f._tangle && f.rnd <= 2) return 0; if(f && f._griffin) return w.blunt ? 2 : 1; if(x && x.demon && !(w.silver || w.magic)) return 0; if(isWere(x) && (w.silver || w.magic)) d = 3; if(x && x.silverHurt && w.silver) d = 3; return d; }
    if(kind === 'foeDmg'){ return v; }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2;
    if(f.rnd === 0 && !st._xb && hasI(c, 'Crossbow') && num(F.quarrels) > 0) A2.push({label:`Shoot the crossbow at ${x0.n} (${F.quarrels} quarrels): Test your Skill, 2 Stamina off`, n:2, run:(c, f, r, h) => { st._xb = 1; F.quarrels--; const t = r[0] + r[1]; if(t <= num(c.sk)){ x0.st -= F.silverQuarrels && isWere(x0) ? 3 : 2; h.say(c, `${t}: a hit. ${x0.n} Stamina ${Math.max(0, x0.st)}.`); } else h.say(c, `${t}: a miss.`); return null; }});
    const shots = num(F.lead) + num(F.silverShot); if(hasI(c, 'Flintlock Pistol') && shots > 0 && f.rnd === 0 && !st.noPistol){ const diff = num(c.sk) - num(x0.sk), allowed = diff < 0 ? 0 : diff === 0 ? 1 : diff; if(num(st._shots) < allowed) A2.push({label:`Fire the Flintlock Pistol at ${x0.n} (${num(st._shots) + 1} of ${allowed}; ${num(F.silverShot)} silver, ${num(F.lead)} lead): Test your Skill, then one die (6 kills)`, n:3, run:(c, f, r, h) => { st._shots = num(st._shots) + 1; const sv = num(F.silverShot) > 0 && (isWere(x0) || x0.undead || x0.demon || !num(F.lead)); if(sv) F.silverShot--; else F.lead--; const t = r[0] + r[1];
      if(t > num(c.sk)){ h.say(c, `${t}: the shot misses.`); return null; } if(r[2] === 6){ x0.st = 0; h.say(c, `${t}, then a 6: a kill shot. ${x0.n} is dead.`); return null; } if(!sv && (x0.undead || x0.demon)){ h.say(c, 'A lead bullet cannot hurt it.'); return null; } const d = sv && isWere(x0) ? 3 : 2; x0.st -= d; h.say(c, `${t}: a hit, ${d} Stamina off. ${x0.n} Stamina ${Math.max(0, x0.st)}.`); return null; }}); }
    return A2; },
  anyOpts(c){ const F = F0(c), o = []; if(c.g && c.g.fight) return o;
    if(hasI(c, 'Healing Potion')) o.push(['Drink the Healing Potion (Stamina to Initial, Change −2)', [drop('Healing Potion'), {t:'restore', a:['st']}, fn('chg', {n:-2, why:'the Healing Potion'})]]);
    if(hasI(c, 'Elixir of Expertise')) o.push(['Drink the Elixir of Expertise (Skill to Initial, +1 in your next fight)', [drop('Elixir of Expertise'), {t:'restore', a:['sk']}, flag('expertNext')]]);
    if(hasI(c, 'Potion of Fortune')) o.push(['Drink the Potion of Fortune (Luck to Initial)', [drop('Potion of Fortune'), {t:'restore', a:['lk']}]]);
    if(hasI(c, 'Fare-Thee-Well')) o.push(['Drink the Fare-Thee-Well (Luck to Initial; your next Test of Luck is Lucky)', [drop('Fare-Thee-Well'), {t:'restore', a:['lk']}, flag('fareWell')]]);
    if(F.vodkaTots && num(c.st) < num(c.stI)) o.push([`Drink a tot of vodka (${F.vodkaTots} left)`, [fn('vodka')]]);
    if(!F.wolf) for(const w of ['Wulfen Sword', 'Sword', 'Rapier', 'Silver Dagger', 'Dagger', 'Mace']) if(hasI(c, w) || (w === 'Sword' && !hasI(c, 'Sword') && false)) if(wpnN(c) !== w) o.push([`Fight with the ${w}${WPN[w].atk ? ` (${WPN[w].atk > 0 ? '+' : ''}${WPN[w].atk})` : ''}`, [fn('wield', {n:w})]]);
    if(!F.wolf && wpnN(c) !== 'Sword' && !hasI(c, 'Sword') && c.sorW0 !== false) {}
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Change', String(num(F.change))]]; if(F.alarm != null) r.push(['Alarm', String(num(F.alarm))]);
    const ab = Object.keys(ABN).filter(k => F[k]).map(k => ABN[k]); if(ab.length) r.push(['Abilities', ab.join(', ')]);
    const W = Object.keys(F).filter(k => /^w[A-Z]/.test(k) && F[k]).map(k => k.slice(1)); if(W.length) r.push(['Codewords', W.join(', ')]);
    if(num(F.note)) r.push(['Noted', String(F.note)]); if(num(F.daggers)) r.push(['Silver Daggers found', String(F.daggers)]); if(num(F.vr) > 0) r.push(['Van Richten', `Stamina ${F.vr}`]);
    if(num(F.lead) + num(F.silverShot)) r.push(['Bullets', `${num(F.silverShot)} silver, ${num(F.lead)} lead`]); if(num(F.quarrels)) r.push(['Quarrels', String(F.quarrels)]); if(num(F.coffins)) r.push(['Coffins destroyed', String(F.coffins)]);
    return r; }
};
fnx.vodka = (c, s, h) => { const F = F0(c); F.vodkaTots--; F.vodkaSk = 1; F.vodkaAS = 1; h.chg(c, 'st', 3, {why:'a tot of vodka'}); return []; };
fnx.breast = (c, st, f, r, h) => { if(!r) return {label:'Your Breastplate: one die (1–3: 1 point less)', n:1}; if(r[0] <= 3){ c.st = num(c.st) + 1; h.say(c, 'The Breastplate takes 1 point.'); } return null; };
fnx.coils370 = () => null; fnx.jump97 = () => null; fnx.griffin232 = () => null; fnx.ten448 = () => null; fnx.demon464 = () => null; fnx.widow252 = () => null; fnx.wyrd388 = () => null;
fnx.tangle415 = (c, s, h) => { const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk); h.rec('The Tangleweb’s net: Test your Skill', r, 6, 0, ok ? 'You evade it' : 'Ensnared'); if(!ok){ F0(c)._tangled = 1; h.say(c, `${t}: ensnared. For two Attack Rounds you cannot hurt the spider.`); } else h.say(c, `${t}: you evade the net.`); return [fight(foe('Tangleweb Spider', 6, 7, {insect:1}), {})]; };
book0.fnDice.tangle415 = () => ['The Tangleweb’s net: Test your Skill', 2, ''];
fnx.hounds56 = (c, s, h) => { if(num(F0(c)._fRounds) > 6) return fnx.alarmUp(c, s, h); return []; };
/* the jumping spiders knock you down when they win their first round */
fnx.jumpW = (c, st, f, r, h) => { const x = f.foes.find(y => String(y.id) === String((f.pend || {}).from)); if(x && x.wins === 1 && !F0(c).ab_quick){ f._jumpAt = f.rnd + 1; h.say(c, `${x.n} knocks you down: −1 next round.`); } return null; };
/* non-combat wounds go through Unnatural Vigour */
const VW = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach((y, i) => { if(y && y.t === 'st' && y.n < 0 && !y.init) x[i] = fn('hurtV', {n:-y.n, why:y.why}); else VW(y); }); return; } if(x.t === 'fight') { for(const k of ['win', 'lose', 'after', 'lowTo', 'loseRowTo', 'winRowTo', 'noLossTo']) VW(x[k]); return; } for(const k in x) if(k !== 't') VW(x[k]); };
for(const k of Object.keys(S)) VW(S[k].s);
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
const T2M = {shop54:[], shop170:[], noted:NOTED, abil20:Object.values(ABIL).map(String).concat(NOTED), abilR:Object.values(ABIL).map(String), wolves37:['369', '326'], wolves37r:['369', '326'], ring37:['369', '326'], wolves191:['271'], wolves191b:['271'], cadaver86:['73'], bauer270:['137'], bauer270b:['137'], circus294:['29', '281'], bats273:['7'], igor169:['197', '184'], silent100:['459'], maggot426:['114'], vamp228:['245'], fall36:['68'], arch150:['503', '300'], arch189:['300'], varc300:['399', '133', '216', '464'], gift349:['312', '381', '306'], alarmVs:['448', '477'], lady477:['10', '52'], moon503:['25', '285'], bridge239:['502', '380'], arrows104:['167', '117'], done104:['167', '117'], hatch14:[], vermin38:['143'], rounds473:['440', '486'], tangle415:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = x.f === 'pz' ? [PZA[x.key], PZF[x.key] === 'back' ? x.key : PZF[x.key]].filter(v => v != null).map(String) : [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'to']){ if(k === 'n' && x.y === undefined) continue; const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ffe29 = book0;
})();
