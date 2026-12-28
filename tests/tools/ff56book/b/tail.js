const RULINGS = [
  ['Special Skills', 'You choose four Special Skills in the first steps, at least one Warrior Skill and one Priest Skill. If you choose Weapon, you also choose the axe, lance, mace or spear. The guide checks your skills wherever the book asks.'],
  ['Honor and time', 'Your Honor starts at 6 and the guide changes it where the book says. The Time Elapsed starts at 0 days; the guide adds a day where the book says and checks it where the book asks.'],
  ['Eating and potions', 'You start with no Provisions or gold. Out of a fight you may eat a meal (up to 4 Stamina) or use the potions and salves you carry: they are offered among your choices.'],
  ['Weapons and armor', 'You fight with one weapon at a time; others ride on Firemane. Fighting unarmed costs 2 from your Attack Strength. Lothar’s axe and Havgar’s mace cost 1 unless you have that Weapon skill; the war-hammer costs 1; the spear and Aelgar can be used hand-to-hand only with the Spear Weapon skill (Aelgar then adds 1). Silvered chainmail and the breastplate take 1 off the damage you take (the breastplate also costs 1 Attack Strength). One shield at a time takes 1 off your enemy’s Attack Strength, and the Shield Ring 1 more.'],
  ['Holy Strike, Holy Oil, crossbow, lance and grenades', 'Where the book lets you use them in a fight, the guide offers them as actions in the fight: Holy Strike once (2 Stamina and 1 Skill off an undead or Demon), a dose of Holy Oil the same, a crossbow bolt or the lance once before you close (Test your Skill, adding 2 without Target or the Lance skill; a hit does 2), a grenade at any time (one die: 1 a dud, 2–5 one die of damage, 6 it hurts you) and Khrizat’s Gift once (4 Stamina).'],
  ['Engage in Battle', 'Each time the book says Engage in Battle, the guide rolls two dice for each side and adds its Battle Strength. A tie costs both sides 1 and you roll again; otherwise the side with the lower total loses 2. If your Battle Strength reaches 0 you turn to 207; if the enemy’s reaches 2 or less you turn to 149; otherwise the guide turns where the book says for the side that had the advantage.'],
  ['Turning to a number you work out', 'Where the book has you work out a number (the Necromage’s name, the password, the spell-lock, the Raven, the Celastrix, the Words of Power, Aelgar’s clues, the bands of runes, the alchemist’s grid), the guide asks you for it and turns there. A wrong number takes you where not knowing leads.'],
  ['Dragon’s Hoard', 'The guide plays the board game with you on the board shown in the book: you move the warrior one square at a time, the dragon moves straight towards you, and escaping to your corner wins back your stake plus every Gold Piece you picked up.']
];
const PZA = {door42:270, feather120:333, words129:196, pass307:97, aelfgar308:378, lock313:6, raven360:127, bands396:11, grid227:34};
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const rulOf2 = (c, k) => ((c.sf || {}).rul || {})[k] || 'a';
const WSK = ['Battle Tactics', 'Ride', 'Target', 'Tracking', 'Weapon'], PSK = ['Arcane Lore', 'Banish Spirit', 'Commune', 'Holy Strike'];
const hasSk = (c, n) => !!F0(c)['sk_' + n] || (n === 'Commune' && !!F0(c).revel);
const wsk = (c, k) => F0(c).wsk === k;
const UNDEAD = /Morgwyn|Wyrd|Spectral|Haunt|Deathshead|Cadaver|Lich|Undead|Skeletal|Assassin|Cailleach|Horseman|Chaos Knight|Belgaroth|Spectre|Ghost|Poltergeist/;
const DEMON = /Demonic|Hellhound|Night-mare|Demon/;
const isUnd = x => UNDEAD.test(x.n), isDem = x => DEMON.test(x.n);
const SHIELDS = ['Flame shield', 'Dragon shield', 'Lion shield', 'Moon shield', 'Griffin Shield'];
const shieldOf = c => SHIELDS.find(x => hasI(c, x)) || '';
const W = c => c.sorW || null;
const magicW = c => { const w = W(c); return !!(w && w.magic && !(w.kind === 'spear' && !wsk(c, 'spear'))); };
const MYRTON = ['31', '44', '195', '234', '215', '381', '94', '337', '376', '190', '289', '153', '243', '16', '361', '391', '109', '304', '63', '42', '214', '131', '320', '270', '116', '56', '199', '358', '275', '5', '224', '249'];
const ARMORS = ['Chainmail coat', 'Silvered chainmail', 'Breastplate', 'Eagle helmet', 'Iron Gauntlets'];
const metalItems = c => { const o = []; for(const x of ARMORS.concat(SHIELDS, ['Lantern', 'Small iron key', 'Paladin’s Lance', 'Assassin’s Dagger'])) if(hasI(c, x)) o.push(x); if(W(c)) o.push('Weapon: ' + W(c).n); for(const w of (c.sorWs || [])) o.push('Spare weapon: ' + w.n); if(num(F0(c).gren) > 0) o.push('A grenade'); return o; };
const dropMetal = (c, x) => { const F = F0(c); if(x.startsWith('Weapon: ')) { c.sorW = (c.sorWs || []).length ? c.sorWs.shift() : null; return; } if(x.startsWith('Spare weapon: ')){ const n = x.slice(14); const i = (c.sorWs || []).findIndex(w => w.n === n); if(i >= 0) c.sorWs.splice(i, 1); return; } if(x === 'A grenade'){ F.gren = num(F.gren) - 1; return; } H2.drop(c, x); };
const fnx = {
  lkT(c, s, h){ const F = F0(c); if(num(F.zir) > 0){ F.zir--; h.say(c, `The Ziridian Charm: you are Lucky without losing Luck (${F.zir} left).`); return s.y; }
    const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `Test your Skill: ${t} against ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  skLt(c, s, h){ return fnx.skR(c, s, h); },
  /* Test your Skill with adds that depend on what you have: add is a number or {test: n} */
  skS(c, s, h){ let m = 0; if(typeof s.add === 'number') m = s.add; else if(s.add) for(const [k, v] of Object.entries(s.add)) if(h.test(c, k.startsWith('has:') || k.startsWith('!') ? k : (WSK.concat(PSK).includes(k) ? 'sk:' + k : k))) m += v; return [fn('skR', {y:A(s.y), n:A(s.n), mod:m, q:s.q + (m ? ` (${m > 0 ? '+' : ''}${m} to the roll)` : '')})]; },
  skN(c, s, h){ F0(c).skn = 0; return [fn('skN2', s)]; },
  skN2(c, s, h){ const F = F0(c); if(num(F.skn) >= s.n) return [to(s.y)]; F.skn = num(F.skn) + 1; const m = s.ride && hasSk(c, 'Ride') ? s.ride : 0; return [fn('skR', {y:[fn('skN2', s)], n:[to(s.n2)], mod:m, q:`${s.q}: Test your Skill (${F.skn} of ${s.n})${m ? `, ${m} for Ride` : ''}`})]; },
  pz(c, s, h){ const F = F0(c), a = PZA[s.key], known = !s.need || F[s.need] || (s.need === 'clue3' && F.ballad && F.ballad2); return [{t:'num', q:s.q, k:'pzv', min:1, max:400, btn:'Turn to it', simAns:known && a ? a : 1}, fT('pz2', s, [String(a)].concat(typeof s.fail === 'number' ? [String(s.fail)] : []))]; },
  pz2(c, s, h){ const v = num(F0(c).pzv), a = PZA[s.key]; if(v === a && a) return [to(a)]; h.say(c, `${v} is not the number.`); return A(s.fail); },
  r3st(c, s, h){ const t = num(F0(c).r3); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  r4st(c, s, h){ const t = num(F0(c).r4); h.say(c, `${t} against your Stamina of ${num(c.st)}.`); return A(t <= num(c.st) ? s.y : s.n); },
  /* the hero */
  kit0(c, s, h){ c.sorW = {n:'Magic sword', atk:0, dmg:2, sword:true, edge:true, magic:true}; c.sorWs = []; const F = F0(c); F.hon = 6; F.day = 0; return []; },
  pickSk(c, s, h){ const F = F0(c), got = WSK.concat(PSK).filter(k => F['sk_' + k]), n = got.length; if(n >= 4) return [fn('pickW')];
    const needW = !WSK.some(k => F['sk_' + k]) && n === 3, needP = !PSK.some(k => F['sk_' + k]) && n === 3;
    const o = []; for(const k of WSK) if(!F['sk_' + k] && !needP) o.push([`Warrior Skill: ${k}`, [flag('sk_' + k), fn('pickSk')]]); for(const k of PSK) if(!F['sk_' + k] && !needW) o.push([`Priest Skill: ${k}`, [flag('sk_' + k), fn('pickSk')]]);
    return [ch(`Choose a Special Skill (${n + 1} of 4; at least one Warrior and one Priest Skill)${n ? '. So far: ' + got.join(', ') : ''}.`, ...o)]; },
  pickW(c, s, h){ if(!F0(c).sk_Weapon || F0(c).wsk) return []; return [ch('Weapon Skill: which weapon have you specialized in?', ...['axe', 'lance', 'mace', 'spear'].map(k => [k[0].toUpperCase() + k.slice(1), [flag('wsk', k)]]))]; },
  hon(c, s, h){ const F = F0(c); F.hon = num(F.hon) + num(s.n); h.say(c, `Honor ${s.n > 0 ? '+' : ''}${s.n}: ${F.hon}.`); return []; },
  day(c, s, h){ const F = F0(c); F.day = num(F.day) + 1; h.say(c, `Time Elapsed: ${F.day} day${F.day > 1 ? 's' : ''}.`); return []; },
  day0(c, s, h){ return []; },
  halfSt(c, s, h){ const n = Math.ceil(num(c.stI) / 2); c.st = Math.min(num(c.stI), num(c.st) + n); h.say(c, `Stamina +${n}: ${c.st}.`); return []; },
  restFight(c, s, h){ const F = F0(c); if(F._st286 != null){ c.st = Math.max(num(c.st), num(F._st286)); delete F._st286; h.say(c, `Your wounds in the shrine were illusions: Stamina ${c.st}.`); } return []; },
  noFear(c, s, h){ const F = F0(c); delete F.fearSp; delete F.fearSn; delete F.fearH; h.say(c, 'You are free of your fear.'); return []; },
  payInn(c, s, h){ c.gold = Math.max(0, num(c.gold) - s.n); h.say(c, `You pay ${s.n} Gold Pieces: ${c.gold}.`); return []; },
  /* equipment */
  weapon(c, s, h){ const w = {n:s.n, kind:s.kind, magic:!!s.magic, undead:!!s.undead, dmg:num(s.dmg) || 2, atk:0, sword:s.kind === 'sword', edge:['sword', 'axe', 'dagger', 'spear'].includes(s.kind), blunt:0};
    c.sorWs = c.sorWs || []; c.sorWs.push(w); h.say(c, `You carry ${s.n} (on Firemane if you are not using it).`); fnx.wFix(c); return []; },
  wFix(c){ for(const w of [W(c)].concat(c.sorWs || [])){ if(!w) continue; let a = 0, d = num(w.dmg) || 2;
      if(w.n === 'Lothar’s axe' && !wsk(c, 'axe')) a -= 1; if(w.n === 'Havgar’s mace'){ d = 3; if(!wsk(c, 'mace')) a -= 1; } if(w.n === 'War-hammer'){ d = 3; a -= 1; }
      if((w.n === 'Spear' || w.n === 'Aelgar') && !wsk(c, 'spear')) a -= 2; if(w.n === 'Aelgar' && wsk(c, 'spear')) a += 1; w.atk = a; w.dmg = d; } },
  newSword(c, s, h){ if(!W(c) && !(c.sorWs || []).length){ c.sorW = {n:'Sword', atk:0, dmg:2, sword:true, edge:true}; h.say(c, 'The townspeople give you a new sword.'); } return []; },
  armor(c, s, h){ if(s.n === 'Silvered chainmail') H2.drop(c, 'Chainmail coat'); c.inv.push(s.n); h.say(c, `You wear the ${s.n}.`); return []; },
  shield(c, s, h){ const old = shieldOf(c); if(old) H2.drop(c, old); c.inv.push(s.n); h.say(c, old ? `You leave the ${old} and take the ${s.n}.` : `You take the ${s.n}.`); return []; },
  restPot(c, s, h){ F0(c).tots = num(F0(c).tots) + s.n; return []; },
  crossbow230(c, s, h){ const F = F0(c); c.inv.push('Crossbow'); F.bolts = num(F.bolts) + 6; F.blessed = num(F.blessed) + 3; return []; },
  grenades390(c, s, h){ const n = Math.max(0, 4 - num(F0(c).gren)); return [ch('Take grenades (up to four in all).', ...[0, 1, 2, 3, 4].filter(k => k <= n).map(k => [k ? `Take ${k}` : 'Take none', [flag('gren', num(F0(c).gren) + k)]]))]; },
  lantern234(c, s, h){ if(!hasI(c, 'Lantern')) return [ch('A battered but usable lantern.', ['Take it', item('Lantern')], ['Leave it', []])]; return []; },
  useOil(c, s, h){ const F = F0(c); F.oil = Math.max(0, num(F.oil) - 1); h.say(c, `You use a dose of Holy Oil (${F.oil} left).`); return []; },
  dropPot(c, s, h){ const o = ['Witherwell']; for(const x of o) H2.drop(c, x); return []; },
  potRefund(c, s, h){ const F = F0(c); if(num(F.potPaid)){ c.gold = num(c.gold) + F.potPaid; h.say(c, `Pyritees gives you back ${F.potPaid} Gold Pieces.`); F.potPaid = 0; } return []; },
  healConnor(c, s, h){ const F = F0(c); if(hasI(c, 'Healing Draught')) H2.drop(c, 'Healing Draught'); else F.tots = num(F.tots) - 1; return []; },
  shop248(c, s, h){ const F = F0(c), o = [], L = [['Rope', 1, () => item('Rope')], ['Lantern', 1, () => item('Lantern')], ['6 Crossbow bolts', 3, () => flag('bolts', num(F.bolts) + 6)], ['Extra Provisions (one meal)', 1, () => prov(1)], ['Breastplate', 5, () => fn('armor', {n:'Breastplate'})], ['Mirror', 2, () => item('Mirror')], ['Healing Salve', 4, () => item('Healing Salve')], ['War-hammer', 6, () => fn('weapon', {n:'War-hammer', kind:'hammer', dmg:3})], ['Flask of Holy Oil (2 doses)', 7, () => flag('oil', num(F.oil) + 2)], ['Spear', 3, () => fn('weapon', {n:'Spear', kind:'spear'})], ['Ziridian Charm', 4, () => flag('zir', num(F.zir) + 2)]];
    F.b248 = F.b248 || {}; for(const [n, p, it] of L) if(num(c.gold) >= p && (n.startsWith('Extra') || !F.b248[n])) o.push([`${n} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), it(), fn('mark248', {n}), fn('shop248')]]);
    if(!hasI(c, 'Lantern') && !F.b248.Lantern) return [ch(`You must buy a lantern here if you have none. Gold ${num(c.gold)}.`, ...o.filter(x => /^Lantern/.test(x[0])), ...(num(c.gold) < 1 ? [['You cannot afford one', []]] : []))];
    o.push(['Finish shopping', []]); return [ch(`The market of Havalok. Gold ${num(c.gold)}.`, ...o)]; },
  mark248(c, s, h){ F0(c).b248[s.n] = 1; return []; },
  shop193(c, s, h){ const F = F0(c), o = [], L = [['Witherwell', 4], ['Antitoxin (two doses)', 3], ['Healing Draught', 3], ['Revelation', 6]]; F.b193 = F.b193 || {};
    for(const [n, p] of L) if(num(c.gold) >= p && !F.b193[n]) o.push([`${n} (${p} Gold Pieces)`, [gold(-p), n.startsWith('Antitoxin') ? flag('anti', num(F.anti) + 2) : item(n), fn('mark193', {n, p}), fn('shop193')]]);
    o.push(['Finish', []]); return [ch(`Pyritees’ potions. Gold ${num(c.gold)}.`, ...o)]; },
  mark193(c, s, h){ const F = F0(c); F.b193[s.n] = 1; F.potPaid = num(F.potPaid) + s.p; return []; },
  armory356(c, s, h){ const F = F0(c), L = [['Havgar’s Mace', 336], ['Paladin’s Lance', 9], ['The Crossbow of Shamar the Shield-Maiden', 230], ['The Axe of Lothar of Crun', 71], ['The Griffin Shield', 32], ['Dwarven Breastplate', 177], ['The Helmet of Ventarc', 91], ['Iron Gauntlets', 389]];
    F.arm = F.arm || {}; const n = Object.keys(F.arm).length; const o = n >= 2 ? [] : L.filter(([k]) => !F.arm[k]).map(([k, t]) => [k, [fn('mark356', {k}), to(t)]]);
    o.push(['Finish choosing your equipment', [fn('two356'), to(80)]]); return [ch(`Werne’s vault: choose up to two items (${2 - n} left).`, ...o)]; },
  mark356(c, s, h){ F0(c).arm[s.k] = 1; return []; },
  two356(c, s, h){ const ws = (c.sorWs || []).filter(w => ['Havgar’s mace', 'Lothar’s axe'].includes(w.n)); if(ws.length >= 2 && W(c) && W(c).n === 'Magic sword'){ c.sorW = c.sorWs.shift(); h.say(c, 'To take two weapons from the armory you leave your magic sword behind.'); } return []; },
  /* the hunt, the army and the battle */
  army306(c, s, h){ const F = F0(c); let bs = 0; if(F.varenSoldiers) bs += 4; if(F.stronn) bs += 5; if(F.assartArmy) bs += 3; if(F.carass) bs += 4; if(hasSk(c, 'Battle Tactics')) bs += 2; F.bsYou = bs; h.say(c, `Your army’s Battle Strength: ${bs}.`); return [to(num(F.day) > 6 ? 355 : 184)]; },
  bsInit(c, s, h){ const F = F0(c); F.bsThem = s.beast - (num(F.day) <= s.early ? 2 : 0); h.say(c, `The Beast Men’s Battle Strength: ${F.bsThem}.`); return []; },
  bsAdj(c, s, h){ const F = F0(c); F.bsThem = num(F.bsThem) + num(s.beast); h.say(c, `The Beast Men’s Battle Strength: ${F.bsThem}.`); return []; },
  battle(c, s, h){ return [dz('b1', '2d6', `Engage in Battle: roll two dice for your army (Battle Strength ${num(F0(c).bsYou)})`), dz('b2', '2d6', `Roll two dice for the Beast Men (Battle Strength ${num(F0(c).bsThem)})`), fT('battle2', s, ['207', '149', String(s.adv), String(s.dis)])]; },
  battle2(c, s, h){ const F = F0(c), a = num(F.b1) + num(F.bsYou), b = num(F.b2) + num(F.bsThem); h.say(c, `Your army ${a}, the Beast Men ${b}.`);
    if(a === b){ F.bsYou = num(F.bsYou) - 1; F.bsThem = num(F.bsThem) - 1; h.say(c, 'A tie: both sides lose 1.'); if(F.bsYou <= 0) return [to(207)]; if(F.bsThem <= 2) return [to(149)]; return [fn('battle', s)]; }
    if(a > b) F.bsThem = num(F.bsThem) - 2; else F.bsYou = num(F.bsYou) - 2; h.say(c, `Battle Strength: yours ${num(F.bsYou)}, theirs ${num(F.bsThem)}.`);
    if(F.bsYou <= 0) return [to(207)]; if(F.bsThem <= 2) return [to(149)]; return [to(a > b ? s.adv : s.dis)]; },
  army35(c, s, h){ const F = F0(c); delete F.varenSoldiers; F.bsYou = num(F.bsYou) - 4; if(!F.stronn && !F.assartArmy && !F.carass) return [end('dead', 'Lord Varen’s soldiers turn on you: greatly outnumbered, you soon fall.')];
    return [fight0(foe('Soldier', 7, 7), {rounds:4, after:[to(207)], win:[to(302)], note:'If the battle lasts more than four Attack Rounds, turn to 207.'})]; },
  judge368(c, s, h){ const F = F0(c); let p = 3; if(F.boarHunt) p += 2; if(hasI(c, 'Ironbane')) p += 2; if(hasI(c, 'Cleric’s Talisman')) p -= 1; if(hasI(c, 'Twisted staff')) p -= 1; if(hasI(c, 'Witherwell')) p += 4; if(hasI(c, 'Elven Amulet')) p -= 1; if(F.v37) p -= 1; if(F.v69) p += 4; if(F.wodeKill) p += 5;
    F.judge = p; h.say(c, `Your points in the forest: ${p}.`); return [dz('jg', '2d6', 'The Lord of the Forest’s judgement: roll two dice'), fT('judge2', {}, ['92', '280'])]; },
  judge2(c, s, h){ const F = F0(c); h.say(c, `${F.jg} against ${F.judge}.`); return [to(num(F.jg) <= num(F.judge) ? 92 : 280)]; },
  race295(c, s, h){ const F = F0(c), a = num(F.d1), b = num(F.d2); h.say(c, `The distance ${a}; you cover ${b}.`); if(b < a) return [to(359)]; if(b > a) return [to(398)]; return [fn('lkT', {y:[to(398)], n:[to(359)], q:'Neck and neck: Test your Luck'})]; },
  rune138(c, s, h){ const F = F0(c), t = num(F.hr) + 7 + (hasI(c, 'Moon shield') ? 2 : 0); h.say(c, `${t} against your Honor of ${num(F.hon)}.`); return [to(t <= num(F.hon) ? 218 : 107)]; },
  knights229(c, s, h){ const F = F0(c), k = Math.min(12, num(F.kn) + 5 + (hasSk(c, 'Holy Strike') ? 1 : 0)), left = 12 - k; h.say(c, `${k} Chaos Knights succumb; ${left} remain.`); if(!left) return [to(138)];
    return [fight0(Array.from({length:left}, (_, i) => foe(`Chaos Knight ${i + 1}`, 10, 12)), {dmgAdj:-1, onWound:'knight229', note:'One at a time. Their black armor takes 1 off your blows; when a knight hits you, roll one die: odd, its weapon does 3.', win:[to(138)]})]; },
  gauntlet5(c, s, h){ return [dz('gn', '2d6', 'Run the gauntlet: roll two dice for the undead that strike you'), fn('gaunt2')]; },
  gaunt2(c, s, h){ let n = num(F0(c).gn); if(hasSk(c, 'Holy Strike')) n -= 2; if(hasI(c, 'Paladin’s Lance')) n -= 2; n = Math.max(0, n); return [st(-2 * n, `${n} undead strike you`), iff('st<=0', end('dead', 'The undead villagers drag you down.'), [])]; },
  arrows37(c, s, h){ const n = Math.floor(num(F0(c).ar) / 2); return [st(-2 * n, `${n} arrow${n === 1 ? '' : 's'}`), iff('st<=0', end('dead', 'The Wolf-Riders’ arrows bring you down.'), [])]; },
  grubs56(c, s, h){ const n = num(F0(c).fg) + 1; return [st(-n, `${n} Flesh Grubs`), iff('st<=0', end('dead', 'The Flesh Grubs devour you.'), [])]; },
  spider339(c, s, h){ const F = F0(c); let n = num(F.sp) + 2; if(num(F.anti) > 0){ F.anti--; n = Math.floor(n / 2); h.say(c, 'You take a dose of Antitoxin.'); } return [st(-n, 'the Spiderlings’ poison'), iff('st<=0', end('dead', 'The Spiderlings’ venom kills you.'), [])]; },
  thorns143(c, s, h){ const n = num(F0(c).th) + 2; return [st(-n, `${n} thorns`), iff('st<=0', end('dead', 'The Darkthorn’s thorns kill you.'), [])]; },
  famine64(c, s, h){ const F = F0(c); if(num(c.prov) >= 3){ c.prov -= 3; h.say(c, 'You eat three meals without gaining Stamina.'); } else if(num(F.tots) > 0){ F.tots--; h.say(c, 'You drink a tot of Restorative Potion without gaining Stamina.'); } else { c.prov = 0; h.say(c, 'You eat all you have.'); } return []; },
  sepSk(c, s, h){ F0(c).sep = 1; h.say(c, 'While you remain in the Sepulchre your Skill counts 1 less.'); return []; },
  elfSpear11(c, s, h){ return [fn('skR', {y:[to(400)], n:[to(144)], mod:hasSk(c, 'Target') ? -2 : 0, q:'Hurl Aelgar: Test your Skill'})]; },
  magicOnly(c, s, h){ if(magicW(c)) return A(s.to); return [end('dead', s.dead)]; },
  morgWin(c, s, h){ if(!num(F0(c).morgHit)) return []; return [dz('mw', '1d6', 'Morgwyn’s life-draining touch: roll one die (a 6 costs 1 Skill)'), fn('morgW2')]; },
  morgW2(c, s, h){ if(num(F0(c).mw) === 6){ c.skI = num(c.skI) - 1; c.sk = Math.min(num(c.sk), num(c.skI)); h.say(c, 'Morgwyn’s touch: −1 Skill.'); } return []; },
  rabid331(c, s, h){ if(!F0(c).bit331) return []; const n = h.test(c, 'cw:Eugalp') ? 4 : 2; return [st(-n, 'the rabid bite'), iff('st<=0', end('dead', 'The rabid bite kills you.'), [])]; },
  whipEnd(c, s, h){ return []; },
  bowShot(c, s, h){ return [fn('shoot', {y:[to(s.y)], n:[to(s.n)]})]; },
  shoot(c, s, h){ const F = F0(c); F.bolts = Math.max(0, num(F.bolts) - 1); return [fn('skR', {y:A(s.y), n:A(s.n), mod:hasSk(c, 'Target') ? 0 : 2, q:'Fire the crossbow: Test your Skill' + (hasSk(c, 'Target') ? '' : ', adding 2')})]; },
  missile343(c, s, h){ if(!hasI(c, 'Crossbow') || num(F0(c).bolts) <= 0) return []; return [ch('The boar flees: fire your crossbow once?', ['Fire', [fn('shoot', {y:[flag('preDmg', 2)], n:[]})]], ['Do not', []])]; },
  reverse321(c, s, h){ F0(c).rv = 0; F0(c).rvF = 0; return [fn('rev2')]; },
  rev2(c, s, h){ const F = F0(c); if(num(F.rv) >= 3) return [to(128)]; if(num(F.rvF) >= 2) return [to(13)];
    return [ch(`Reverse the spell (${F.rv} of 3 read).`, ['Read on: Test your Skill, adding 1', [fn('skR', {y:[flag('rv', num(F.rv) + 1), flag('rvF', 0), fn('rev2')], n:[st(-3, 'the Slayer strikes while your guard is down'), iff('st<=0', end('dead', 'The Demonic Slayer cuts you down.'), []), flag('rvF', num(F.rvF) + 1), fn('rev2')], mod:1, q:'Read the spell backwards: Test your Skill, adding 1'})]], ['Abandon it and fight', [to(13)]])]; },
  search274(c, s, h){ const F = F0(c); F.s274 = F.s274 || {n:0, got:{}}; if(F.s274.n >= 3) return [to(166)]; return [dz('sr', '1d6', `Search the debris (roll ${F.s274.n + 1} of 3)`), fT('search2', {}, ['305', '52', '111', '161', '166'])]; },
  search2(c, s, h){ const F = F0(c), r = num(F.sr), S0 = F.s274; S0.n++; const T = {1:305, 2:52, 3:111, 4:161}[r]; if(T && !S0.got[r]){ S0.got[r] = 1; return [to(T)]; } h.say(c, 'You find nothing of value.'); return [fn('search274')]; },
  owl166(c, s, h){ const F = F0(c); F.o166 = num(F.o166) + (F.o166go ? 1 : 0); F.o166go = 0; if(num(F.o166) >= 2) return [to(15)];
    return [ch(`Herluin’s cell: carry out two of these (${2 - F.o166} left).`, ['Read the large open book', [flag('o166go'), to(119)]], ['Look at the red book', [flag('o166go'), to(392)]], ['Search through the wreckage', [flag('o166go'), to(274)]], ['Leave immediately', [to(49)]])]; },
  gate167(c, s, h){ const o = [];
    if(hasI(c, 'Ironbane')) o.push(['Rust the lock with Ironbane', [drop('Ironbane'), to(294)]]);
    if(num(F0(c).gren) > 0) o.push(['Use a grenade', [flag('gren', num(F0(c).gren) - 1), dz('gr', '1d6', 'The grenade: roll one die (1 a dud, 6 it explodes on you)'), fT('gren167', {}, ['294'])]]);
    const w = W(c); if(w && ['mace', 'hammer'].includes(w.kind)) o.push(['Smash the gate with your ' + w.n, [to(294)]]); else if(w) o.push(['Break the lock with your ' + w.n + ' (−1 Stamina)', [st(-1, 'breaking the lock'), to(294)]]);
    o.push(['Decide against this route', [to(363)]]); return [ch('A padlocked iron gate.', ...o)]; },
  gren167(c, s, h){ const r = num(F0(c).gr); if(r === 1){ h.say(c, 'A dud.'); return [fn('gate167')]; } if(r === 6) return [dz('gd', '1d6', 'It explodes on you: roll one die for the damage'), fn('grenSelf'), fn('gate167')]; return [to(294)]; },
  grenSelf(c, s, h){ const n = num(F0(c).gd); return [st(-n, 'your own grenade'), iff('st<=0', end('dead', 'Your grenade explodes in your hand.'), [])]; },
  rust132(c, s, h){ F0(c).rustN = num(F0(c).ib); return [fn('rustPick')]; },
  rust174(c, s, h){ F0(c).rustN = Math.ceil(num(F0(c).ib) / 2); return [fn('rustPick')]; },
  rustPick(c, s, h){ const F = F0(c), L = metalItems(c); if(num(F.rustN) <= 0 || !L.length) return []; return [ch(`Ironbane: cross off ${F.rustN} piece${F.rustN > 1 ? 's' : ''} of metal.`, ...L.map(x => [x, [fn('rustOne', {x})]]))]; },
  rustOne(c, s, h){ const F = F0(c); dropMetal(c, s.x); F.rustN--; h.say(c, `${s.x} rusts away.`); return [fn('rustPick')]; },
  hounds115(c, s, h){ return [dz('hn', '1d6', 'The Hellhounds: roll one die and add 1'), fn('hound2')]; },
  hound2(c, s, h){ const n = num(F0(c).hn) + 1; h.say(c, `${n} Hellhounds try to enter through your window.`); return [fight0(Array.from({length:n}, (_, i) => foe(`Hellhound ${i + 1}`, 7, 6)), {skMod:1, holy:1, bow:1, dagger:1, hounds:1, postRound:'flame310', note:'One at a time at the window: +1 to your Attack Strength. After each round, 1–2 on one die and its breath burns you for 1. Before each dog you may use one Holy Strike, a dose of Holy Oil, a crossbow bolt or a thrown dagger.', win:[to(24)]})]; },
  /* Dragon’s Hoard */
  hoard(c, s, h){ const F = F0(c); F.hd = {w:[4, 0], d:[0, 3], coins:['0,1', '0,3', '1,0', '1,2', '1,4', '2,1', '2,3', '3,0', '3,2', '3,4', '4,1', '4,3'], got:0, moved:0}; return [fn('hdTurn')]; },
  hdTurn(c, s, h){ return [dz('hr', '2d6', `Dragon’s Hoard: roll two dice (you have ${F0(c).hd.got} Gold Pieces)`), fn('hdMove')]; },
  hdMove(c, s, h){ const F = F0(c), r = num(F.hr), T = r === 2 ? [2, 0] : r <= 4 ? [2, 1] : r <= 6 ? [1, 2] : r === 7 ? [1, 1] : r <= 9 ? [2, 1] : r <= 11 ? [1, 2] : [0, 2]; F.hd.mw = T[0]; F.hd.md = T[1]; return [fn('hdStep')]; },
  hdStep(c, s, h){ const F = F0(c), D = F.hd; if(num(D.mw) <= 0) return [fn('hdDrag')]; const [y, x] = D.w, o = [];
    for(const [nm, dy, dx] of [['North', -1, 0], ['South', 1, 0], ['West', 0, -1], ['East', 0, 1]]) { const ny = y + dy, nx = x + dx; if(ny >= 0 && ny < 5 && nx >= 0 && nx < 5) o.push([`Move ${nm}${D.coins.includes(ny + ',' + nx) ? ' (a Gold Piece)' : ''}${ny === 4 && nx === 0 ? ' (your start: escape)' : ''}`, [fn('hdGo', {y:ny, x:nx})]]); }
    o.push(['Stay where you are', [flag('hdStop'), fn('hdGo', {y, x})]]); return [ch(`Your warrior is at row ${y + 1}, column ${x + 1}; the dragon at row ${D.d[0] + 1}, column ${D.d[1] + 1}. ${D.mw} move${D.mw > 1 ? 's' : ''} left.`, ...o)]; },
  hdGo(c, s, h){ const F = F0(c), D = F.hd; if(F.hdStop){ delete F.hdStop; D.mw = 0; return [fn('hdDrag')]; } D.w = [s.y, s.x]; D.mw--; D.moved = 1; const k = s.y + ',' + s.x, i = D.coins.indexOf(k); if(i >= 0){ D.coins.splice(i, 1); D.got++; h.say(c, `A Gold Piece (${D.got}).`); }
    if(s.y === 4 && s.x === 0 && D.moved && D.got > 0) return [ch('You are back at your start.', ['Escape with your winnings', [fn('hdEnd', {win:1})]], ['Play on', [fn('hdStep')]])]; return [fn('hdStep')]; },
  hdDrag(c, s, h){ const F = F0(c), D = F.hd; for(let i = 0; i < num(D.md); i++){ const [y, x] = D.d, [wy, wx] = D.w; if(y === wy && x === wx) break; if(Math.abs(wy - y) >= Math.abs(wx - x)) D.d = [y + Math.sign(wy - y), x]; else D.d = [y, x + Math.sign(wx - x)]; }
    if(D.d[0] === D.w[0] && D.d[1] === D.w[1]) return [fn('hdEnd', {win:0})]; if(!D.coins.length) return [ch('The board is bare.', ['Head for your start', [fn('hdTurn')]])]; return [fn('hdTurn')]; },
  hdEnd(c, s, h){ const F = F0(c), D = F.hd; delete F.hd; if(s.win){ c.gold = num(c.gold) + 6 + D.got; h.say(c, `You escape: your stake back and ${D.got} Gold Pieces.`); } else h.say(c, 'The dragon lands on your warrior: you lose your stake.'); return [to(40)]; },
  /* fight hooks */
  ball25(c, st, f, r, h){ if(!r) return {label:'The spiked ball: roll one die (5–6 does 3)', n:1}; if(r[0] >= 5){ h.chg(c, 'st', -1, {why:'the spiked ball'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  breath27(c, st, f, r, h){ if(!r) return {label:'The Cockatrice’s breath: roll one die', n:1}; const v = r[0]; if(v === 6) return {end:[end('dead', 'The Cockatrice’s poisonous breath paralyzes you: it is fatal.')]}; const n = v >= 3 ? v - 2 : 0; if(n){ c.sk = num(c.sk) - n; h.say(c, `Its breath: −${n} Skill (${c.sk}).`); } return null; },
  giant88(c, st, f, r, h){ if(!r) return {label:'The Giant’s club: roll one die (5 does 3; 6 knocks you down)', n:1}; if(r[0] === 5) h.chg(c, 'st', -1, {why:'a heavy blow'}); if(r[0] === 6) h.chg(c, 'st', -2, {why:'knocked off your feet: his unopposed strike'}); return num(c.st) <= 0 ? 'dead' : null; },
  blade53(c, st, f, r, h){ if(!r) return {label:'His jagged blade: roll one die (4–6 does 3)', n:1}; if(r[0] >= 4){ h.chg(c, 'st', -1, {why:'the jagged blade'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  merc53(c, st, f, h){ const x = f.foes[0]; if(f.yd && f.yd.length === 2 && f.yd[0] === 6 && f.yd[1] === 6 && f.as && f.as.rnd === f.rnd && f.as.you > (f.as.them[x.id] || 0)) return [to(117)]; if(x.st <= 4) return [to(117)]; return null; },
  cent60w(c, st, f, r, h){ if(!r) return {label:'The Centaur’s chaotic weapon: roll one die (odd does 3)', n:1}; if(r[0] % 2){ h.chg(c, 'st', -1, {why:'the chaotic weapon'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  cent60h(c, st, f, r, h){ if(!r) return {label:'The Centaur’s armor: roll one die (odd takes 1 off your blow)', n:1}; if(r[0] % 2){ const x = f.foes.find(y => String(y.id) === String(f.pend && f.pend.to)); if(x){ x.st += 1; h.say(c, `${x.n}’s armor takes 1 off your blow.`); } } return null; },
  shaman171(c, st, f, r, h){ if(f.rnd === 1){ h.chg(c, 'st', -3, {why:'the shaman’s bolt of dark energy'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  whip124(c, st, f, r, h){ if(st._whip) return null; if(!r) return {label:'The Ogre’s bullwhip: roll one die (a 6 pulls your weapon away)', n:1}; if(r[0] === 6){ st._whip = 1; st._m = num(st._m) - 3; h.say(c, 'The whip pulls your weapon from your grasp: −3 to your Skill for this fight.'); } return null; },
  bit331(c, st, f, r, h){ F0(c).bit331 = 1; return null; },
  rune162(c, st, f, r, h){ const F = F0(c); F.hon = num(F.hon) - 1; h.say(c, `The Runesword drains your Honor: ${F.hon}.`); if(F.hon <= 0) return {end:[end('dead', 'Your Honor is gone: you come under Belgaroth’s control as his new champion.')]}; return null; },
  knight229(c, st, f, r, h){ if(!r) return {label:'The Chaos Knight’s weapon: roll one die (odd does 3)', n:1}; if(r[0] % 2){ h.chg(c, 'st', -1, {why:'the Chaos Knight’s weapon'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  flame310(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return null; if(!r) return {label:'Its fiery breath: roll one die (1–2 burns you for 1)', n:1}; if(r[0] <= 2){ h.chg(c, 'st', -1, {why:'the Hellhound’s fiery breath'}); if(num(c.st) <= 0) return 'dead'; } return null; },
  morg29(c, st, f, r, h){ if(f.rnd > 2 || !(f.as && f.as.rnd === f.rnd)) return null; const x = f.foes[0]; if(!(f.as.them[x.id] > f.as.you)) return null; F0(c).morgHit = 1; const n = f.rnd === 1 ? 2 : 4; h.chg(c, 'st', -n, {why:f.rnd === 1 ? 'a bolt of black lightning' : 'the phantasmal fiends'}); return num(c.st) <= 0 ? 'dead' : null; },
  joust296(c, st, f, r, h){ if(!(f.as && f.as.rnd === f.rnd) || st._jdone) return null; const x = f.foes[0], th = f.as.them[x.id]; if(th > f.as.you) st._hw = num(st._hw) + 1; else if(f.as.you > th) st._yw = num(st._yw) + 1;
    if(num(st._hw) >= 2){ st._jdone = 1; h.chg(c, 'st', -2, {why:'unhorsed: the lance hits for 4'}); st._m = -2; h.say(c, 'You are unhorsed: you fight on with your weapon at −2.'); return num(c.st) <= 0 ? 'dead' : null; }
    if(num(st._yw) >= 2){ st._jdone = 1; if(hasI(c, 'Paladin’s Lance')){ st._m = num(st._m) + 2 + (st._lpen || 0); h.say(c, 'You unhorse him: +2 to your Attack Strength.'); } else st._jdone = 1; } return null; },
  semerle(){ return null; },
  golem382(c, st, f, h){ if(f.yd && f.yd.length === 2 && f.yd[0] === f.yd[1] && !st._broke){ st._broke = 1; st._m = num(st._m) - 3; h.say(c, 'A double: your weapon breaks against the Golem (−3 for the rest of the fight).'); } if(f.lostRow >= 2 && !st._thrown){ st._thrown = f.rnd; const d = 1 + Math.floor(Math.random() * 6); h.chg(c, 'st', -d, {why:'the Golem throws you against a wall'}); f.lostRow = 0; st._thrown = 0; if(num(c.st) <= 0) return [end('dead', 'The Iron Golem crushes you.')]; } return null; },
  kills2(c, st, f, h){ if(f.foes.filter(x => x.st <= 0).length >= 2) return [to(293)]; return null; },
  mare176(c, st, f, h){ if(f.foes[0].st <= 6) return [to(120)]; return null; },
  bel162(c, st, f, h){ if(f.foes[0].st <= 7) return [ch('Belgaroth is weakening.', ['You have the word Reggad', [to(238)], 'cw:Reggad'], ['You have not', [to(251)], '!cw:Reggad'])]; return null; },
  mud283(c, st, f, h){ if(f.rnd === 3){ st._m = num(st._m) - 1; h.say(c, 'The road has turned to mud: −1 to your Attack Strength.'); } return null; },
  dbl206(){ return null; },
  mirror90(c, s, h){ h.say(c, 'The Cockatrice sees its reflection and drops dead.'); return [ch('The Cockatrice is dead.', ['You have the word Enorc', [to(221)], 'cw:Enorc'], ['You have not', [to(168)], '!cw:Enorc'])]; },
  cadKeep(c, st, f, h){ F0(c).cad = f.foes[0].st; return null; },
  shriek345(c, st, f, r, h){ if(!r) return {label:'The Banshee’s shriek: Test your Skill (fail and you lose this round)', n:2}; const ok = r[0] + r[1] <= num(c.sk); h.say(c, ok ? 'You steel yourself against the shriek.' : 'The shriek transfixes you: you lose this round.'); f._trans = ok ? 0 : f.rnd + 1; return null; }
};
const book0 = {id:'ff:56', sys:'ff', title:'Knights of Doom', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, gold0:0, prov0:0,
  rulings:[{k:'r64', q:'Section 64 says you must eat three meals or drink one tot of Restorative Potion before the day is out, but not what happens if you cannot.', why:'The book gives no penalty.', a:'The guide takes what you have and nothing more', b:'The guide takes what you have and nothing more'}],
  kit:['Chainmail coat', 'Templar tunic', 'Firemane'], weapon:'Magic sword', bareLabel:'none <small>(−2 to your Attack Strength until you find one)</small>',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, '']},
  kitText:'A fine chainmail coat, the white tunic of the Templars, your magic sword and your steed Firemane. No backpack, Provisions or gold yet; you choose your four Special Skills in the first steps.',
  startLine:'The court of King Rannor of Ruddlestone.',
  onRoll(c){ const F = F0(c); F.hon = 6; F.day = 0; c.gold = 0; c.prov = 0; c.sorW = {n:'Magic sword', atk:0, dmg:2, sword:true, edge:true, magic:true}; },
  noWeapon(c){ return -2; },
  test(c, t){ const F = F0(c), m = t.match(/^sk:(.+)$/); if(m) return hasSk(c, m[1]); const cw = t.match(/^cw:(.+)$/); if(cw) return !!F['cw:' + cw[1]];
    if(t === 'helmet') return hasI(c, 'Eagle helmet'); if(t === 'shield') return !!shieldOf(c); if(t === 'oil') return num(F.oil) > 0; if(t === 'mirror') return hasI(c, 'Mirror');
    if(t === 'healItem') return hasI(c, 'Healing Draught') || num(F.tots) > 0; if(t === 'anyFear') return !!(F.fearSp || F.fearSn || F.fearH); if(t === 'noFears') return !(F.fearSp || F.fearSn || F.fearH);
    if(t === 'noDark') return !(hasSk(c, 'Holy Strike') || hasSk(c, 'Banish Spirit') || hasI(c, 'Cleric’s Talisman') || hasI(c, 'Witherwell'));
    if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; st._m = num(st._m); fnx.wFix(c);
    if(F._st286 == null && ['165', '273', '366', '222', '113', '58'].includes(sec)) F._st286 = num(c.st);
    if(num(F.preDmg) && f.foes[0]){ f.foes[0].st -= F.preDmg; h.say(c, `Your earlier hit: ${f.foes[0].n} −${F.preDmg}.`); delete F.preDmg; }
    if(st.fightStart === 'ride37' && !hasSk(c, 'Ride')) st._m -= 1; if((st.fightStart === 'centaur60' || st.fightStart === 'ride275') && !hasSk(c, 'Ride')) st._m -= 2;
    if(st.fightStart === 'cadaver116'){ if(F.fearSp) st._m -= 1; if(F.cad != null) f.foes[0].st = F.cad; }
    if(st.fightStart === 'lich283' && F.lich65){ const n = 2 * num(F.hs); f.foes[0].st -= n; h.say(c, `The holy blast took ${n} from the Lich.`); delete F.lich65; }
    if(st.fightStart === 'joust296'){ if(!hasI(c, 'Paladin’s Lance') || !wsk(c, 'lance')){ st._m -= 1; st._lpen = 1; } if(!hasSk(c, 'Ride')) st._m -= 1; }
    if(st.fightStart === 'snakes300'){ if(F.snake300){ st._m -= 2; } if(num(F.anti) > 0){ F.anti--; h.say(c, 'You drink a dose of Antitoxin.'); } else st._snk = 1; }
    if(st.fightStart === 'iron329') st._iron = 1;
    if(st.fightStart === 'hound331') st.shared = 1;
    if(st.fightStart === 'gore254') st._gore = 1;
    if(st.cock1 || F.cock1){ delete F.cock1; c.st = num(c.st) - 2; h.say(c, 'The Cockatrice has already won the first round: −2 Stamina.'); }
    if(st.fightStart === 'morg29') F.morgHit = 0;
    if(st.preRoll === undefined && String(c.g.sec) === '345') st.preRoll = 'shriek345';
    if(st.bow386 && hasI(c, 'Crossbow') && num(F.bolts) > 0 && !F.noBow386) st.bow = 1; delete F.noBow386; },
  fightWon(c, st, h){ const F = F0(c); if(String(c.g.sec) === '116') delete F.cad; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c), sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v + num(st._m); if(f && f._trans === f.rnd + 1) k -= 99; if(F.sep) k -= 1; if(hasI(c, 'Breastplate')) k -= 1; const w = W(c); if(w && w.undead && x && isUnd(x)) k += 1; return k; }
    if(kind === 'foe'){ let k = v; if(shieldOf(c)) k -= 1; if(hasI(c, 'Shield Ring') && F.shieldRing) k -= 1; if(F.bell234 && MYRTON.includes(sec) && x && isUnd(x)) k -= 1; return k; }
    if(kind === 'dmg'){ let d = v; const w = W(c); if(w && w.undead && x && isUnd(x)) d = 3; if(st.dmgAdj) d += st.dmgAdj; if((sec === '358' || sec === '391') && w && w.edge) d = 1; return Math.max(0, d); }
    if(kind === 'foeDmg'){ let d = v; if(st._snk) d = 4; if(!st.noArmor && hasI(c, 'Silvered chainmail')) d -= 1; if(!st.noArmor && hasI(c, 'Breastplate')) d -= 1;
      if(st._iron){ const a = ARMORS.find(z => hasI(c, z)); if(a){ H2.drop(c, a); } }
      if(st._gore && f && f.lostRow >= 1 && f.lostRow % 2 === 1){ d += 0; }
      return Math.max(1, d); }
    return v; },
  fightActs(c, st, f){ const F = F0(c), A2 = [], x0 = f.foes.find(y => y.st > 0); if(!x0) return A2; const N = (label, run, hint) => A2.push({label, noRoll:true, run, hint:hint || ''}), R = (label, n, run, hint) => A2.push({label, n, run, hint:hint || ''});
    const unholy = isUnd(x0) || isDem(x0);
    if(st.holy && hasSk(c, 'Holy Strike') && !st._holy && unholy) N(`Use Holy Strike on ${x0.n} (−2 Stamina, −1 Skill)`, (c, f, r, h) => { st._holy = 1; x0.st -= 2; x0.sk -= 1; h.say(c, `Holy Strike: ${x0.n} Stamina ${Math.max(0, x0.st)}, Skill ${x0.sk}.`); return null; });
    if(num(F.oil) > 0 && unholy && (st.holy || st.hounds) && !st._oil) N(`Use a dose of Holy Oil on ${x0.n} (${F.oil} left)`, (c, f, r, h) => { F.oil--; st._oil = 1; x0.st -= 2; x0.sk -= 1; h.say(c, `The Holy Oil burns ${x0.n}.`); return null; });
    if((st.bow || st.hounds) && f.rnd === 0 && hasI(c, 'Crossbow') && num(F.bolts) > 0 && !st._bow) R(`Fire your crossbow at ${x0.n} (Test your Skill${hasSk(c, 'Target') ? '' : ', adding 2'})`, 2, (c, f, r, h) => { st._bow = 1; F.bolts--; const t = r[0] + r[1] + (hasSk(c, 'Target') ? 0 : 2); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `Your bolt hits ${x0.n}: −2.`); } else h.say(c, 'Your bolt misses.'); return null; });
    if(st.lance && f.rnd === 0 && hasI(c, 'Paladin’s Lance') && !st._bow) R(`Charge ${x0.n} with the Paladin’s Lance (Test your Skill${wsk(c, 'lance') ? '' : ', adding 2'})`, 2, (c, f, r, h) => { st._bow = 1; const t = r[0] + r[1] + (wsk(c, 'lance') ? 0 : 2); if(t <= num(c.sk)){ x0.st -= 2; h.say(c, `The lance strikes ${x0.n}: −2.`); } else h.say(c, 'The lance misses.'); return null; });
    if(st.hounds && hasI(c, 'Assassin’s Dagger') && !st._dag) R(`Throw the dagger at ${x0.n} (Test your Skill${hasSk(c, 'Target') ? '' : ', −2 from your Skill'})`, 2, (c, f, r, h) => { st._dag = 1; H2.drop(c, 'Assassin’s Dagger'); const t = r[0] + r[1]; if(t <= num(c.sk) - (hasSk(c, 'Target') ? 0 : 2)){ x0.st -= 2; h.say(c, `The dagger hits ${x0.n}: −2.`); } else h.say(c, 'The dagger misses.'); return null; });
    if(num(F.gren) > 0 && (hasI(c, 'Tinderbox') || hasI(c, 'Lantern'))) R(`Light and hurl a grenade at ${x0.n} (${F.gren} left)`, 2, (c, f, r, h) => { F.gren--; const a = r[0], b = r[1]; if(a === 1) h.say(c, 'A dud.'); else if(a === 6){ h.chg(c, 'st', -b, {why:'your grenade explodes too soon'}); if(num(c.st) <= 0) return 'dead'; } else { x0.st -= b; h.say(c, `The grenade hits ${x0.n}: −${b}.`); } return null; }, 'First die: 1 a dud, 2–5 a hit, 6 it explodes on you. Second die: the damage.');
    if(F.khrizat && !F.khrizatUsed) N(`Conjure Khrizat’s Gift at ${x0.n} (−4 Stamina, once)`, (c, f, r, h) => { F.khrizatUsed = 1; x0.st -= 4; h.say(c, `A ball of fire strikes ${x0.n}: −4.`); return null; });
    return A2; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [], low = num(c.st) < num(c.stI);
    if(low && num(c.prov) > 0) o.push([`Eat a meal (up to 4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(low && num(F.tots) > 0) o.push([`Drink a tot of Restorative Potion (Stamina to its Initial level; ${F.tots} left)`, [flag('tots', num(F.tots) - 1), st(99, 'the Restorative Potion')]]);
    if(low && hasI(c, 'Healing Draught')) o.push(['Drink the Healing Draught (half your Initial Stamina)', [drop('Healing Draught'), fn('halfSt')]]);
    if(low && hasI(c, 'Healing Salve')) o.push(['Use the Healing Salve (up to 6 Stamina)', [drop('Healing Salve'), st(6, 'the Healing Salve')]]);
    if(hasI(c, 'Revelation') && !F.revel) o.push(['Drink Revelation (as if you had the Commune skill, for a while)', [drop('Revelation'), flag('revel')]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), sk = WSK.concat(PSK).filter(k => F['sk_' + k]).map(k => k === 'Weapon' && F.wsk ? `Weapon (${F.wsk})` : k); const r = [['Honor', String(num(F.hon))], ['Time Elapsed', `${num(F.day)} days`]]; if(sk.length) r.push(['Special Skills', sk.join(', ')]);
    const fe = [F.fearSp && 'Spiders', F.fearSn && 'Snakes', F.fearH && 'Heights'].filter(Boolean); if(fe.length) r.push(['Fear of', fe.join(', ')]);
    const w = Object.keys(F).filter(k => k.startsWith('cw:') && F[k]).map(k => k.slice(3)); if(w.length) r.push(['Words', w.join(', ')]);
    if(num(F.tots)) r.push(['Restorative Potion', `${F.tots} tot${F.tots > 1 ? 's' : ''}`]); if(num(F.oil)) r.push(['Holy Oil', `${F.oil} dose${F.oil > 1 ? 's' : ''}`]); if(num(F.anti)) r.push(['Antitoxin', `${F.anti} dose${F.anti > 1 ? 's' : ''}`]); if(num(F.bolts)) r.push(['Crossbow bolts', String(F.bolts)]); if(num(F.gren)) r.push(['Grenades', String(F.gren)]);
    if(F.bsYou != null) r.push(['Battle Strength', `${num(F.bsYou)}${F.bsThem != null ? ` against ${num(F.bsThem)}` : ''}`]); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['199'].s.unshift(unflag('sep')); S['7'].s.unshift(unflag('sep')); S['249'].s.unshift(unflag('sep')); S['374'].s.unshift(unflag('sep'));
S['56'].s.unshift(fn('cadSave')); fnx.cadSave = (c, s, h) => { return []; };
const T2M = {army306:['355', '184'], battle:['207', '149'], race295:['359', '398'], rune138:['218', '107'], knights229:['138'], search274:['305', '52', '111', '161', '166'], owl166:['119', '392', '274', '49', '15'], gate167:['294', '363'], judge368:['92', '280'], hoard:['40'], armory356:['336', '9', '230', '71', '32', '177', '91', '389', '80'], reverse321:['128', '13'], army35:['207', '302'], hounds115:['24'], mirror90:['221', '168'], elfSpear11:['400', '144'], skN:[], magicOnly:[]};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    for(const k of ['y', 'n', 'n2', 'win', 'to', 'fail', 'adv', 'dis']){ const v = x[k]; if(typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) v.forEach(z => { if(z && z.t === 'goto') o.push(String(z.to)); }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(x.f === 'pz' && PZA[x.key]) o.push(String(PZA[x.key])); if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
window.BOOKS.ff56 = book0;
})();
