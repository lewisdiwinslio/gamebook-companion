const RULINGS = [
  ['Your equipment', 'You start with a pistol, a box of powder and three bullets (two lead, one silver), your broadsword, twelve mirrors, a compass needle, a rope of human hair, undyed clothes, five meals of Provisions and one die of Silver Pieces. Ten Silver Pieces make one Gold Piece; the guide pays with whichever you have and gives change.'],
  ['Words, crosses and circles', 'The guide notes every word the book asks you to write down and counts your crosses (and, once the book asks, your circles), and checks them wherever the book does.'],
  ['Switching bodies', 'Once you know how, wherever your scalp prickles the guide offers the switch it lets you make (the digits of the section added to its number). With the Switch box ticked you use the Companion box’s Skill and Stamina, and your companion uses yours.'],
  ['The secret of the ruby ring', 'Once you know it, wherever the book says you may use the ring, the guide offers it (the digits of the section taken from its number).'],
  ['Places you can go back to', 'Where the book lets you go to the place where you are staying or where you know Mencius is, the guide offers it when you have noted the number.'],
  ['The flying carpet', 'The guide plays the fight on the carpet with you: one row of three squares, Khasim at the front, Reinhardt in the middle and you at the rear. You choose how much Skill to use each round; the loser is pushed back as the chart says and the winner follows.'],
  ['Eating', 'Out of a fight you may eat a meal (4 Stamina) whenever you are hurt: it is offered among your choices.']
];
const fT = (f, o, t) => Object.assign(fn(f, o), {to2:t});
const H2 = {drop:(c, n) => { const i = inv(c).indexOf(n); if(i >= 0) c.inv.splice(i, 1); }};
const digits = n => String(n).split('').reduce((a, b) => a + num(b), 0);
const secN = c => num(c.g && c.g.sec);
const JEWELS = ['Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry', 'Lapis lazuli brooch'];
const jewelOf = c => JEWELS.find(x => hasI(c, x)) || '';
const spAll = c => num(c.gold) * 10 + num(F0(c).sp);
const pay = (c, sp) => { const F = F0(c); let s = num(F.sp); if(s >= sp){ F.sp = s - sp; return; } let need = sp - s; F.sp = 0; const g = Math.ceil(need / 10); c.gold = num(c.gold) - g; F.sp = g * 10 - need; };
const moneyTxt = c => `${num(c.gold)} Gold Pieces${num(F0(c).sp) ? ` and ${F0(c).sp} Silver Pieces` : ''}`;
const priceTxt = sp => sp % 10 === 0 ? `${sp / 10} gp` : `${sp} sp`;
/* the two boxes: yours (c.sk, c.st) and the Companion box (F.cSk, F.cSt); with the Switch box ticked they are exchanged, so c.* is always what you use */
const compSet = (c, sk, st) => { const F = F0(c); F.cSk = sk; F.cSt = st; F.cSkI = sk; F.cStI = st; };
const swapBox = c => { const F = F0(c); if(F.cSk == null) compSet(c, 6, 12); for(const [a, b] of [['sk', 'cSk'], ['st', 'cSt'], ['skI', 'cSkI'], ['stI', 'cStI']]){ const t = c[a]; c[a] = F[b]; F[b] = t; } };
const reinWith = c => { const F = F0(c); return !F.reinDead && !F.missing && !F.abandoned && !F.lost; };
const BUY248 = [['Candles, 12', 1], ['Cloak, fine silk', 180, 'Cloak'], ['Clothing, undyed', 20, 'Undyed clothes'], ['Dagger', 10], ['Gloves, leather', 40], ['Lantern', 30], ['Mirror, small', 5, 'Mirror'], ['Provisions (one meal)', 5, '_prov'], ['Rope, hemp, 10 meters', 70], ['Sword, heavy and curved', 400, 'Curved sword']];
const BUY267 = [['Candles, 12', 1], ['Backpack', 10], ['Cloak, fine silk', 100, 'Cloak'], ['Clothing, undyed', 40, 'Undyed clothes'], ['Dagger', 10], ['Gloves, leather', 30], ['Horse', 400], ['Lantern', 20], ['Mirror, small', 5, 'Mirror'], ['Provisions (one meal)', 8, '_prov'], ['Rope, hemp, 10 meters', 70], ['Sword, heavy and curved', 300, 'Curved sword']];
const SELL267 = [['Horse', 200], ['Ruby ring', 200], ['Gold hex', 5], ['Shauca claw', 30], ['Vizier’s Robe', 400], ['Al-Bakbuk’s glass', 10], ['Crystal goblet', 50], ['Diamond', 1000], ['Magic Amulet', 100], ['Serrated knife', 10], ['Lapis lazuli brooch', 50]];
const itemName = r => r[2] || r[0].replace(/,.*$/, '');
const giveItem = (c, r, h) => { const n = itemName(r); if(n === '_prov'){ c.prov = num(c.prov) + 1; return; } if(n === 'Mirror'){ F0(c).mirrors = num(F0(c).mirrors) + 1; if(!hasI(c, 'Mirrors')) h.addItem(c, 'Mirrors'); return; } h.addItem(c, n); };
const fnx = {
  /* Test your Luck: the trap of 333 springs on the next one */
  lkT(c, s, h){ const F = F0(c); if(F.n333){ delete F.n333; F.t333 = A(s.n); h.say(c, 'Paragraph 333 springs: the guide notes where you are.'); return [to(333)]; }
    const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec(s.q || 'Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1); h.say(c, `Test your Luck: ${t}. ${ok ? 'Lucky' : 'Unlucky'}. Luck ${c.lk}.`); return ok ? s.y : s.n; },
  trap333(c, s, h){ const F = F0(c), t = F.t333 || []; delete F.t333; h.chg(c, 'lk', -2, {why:'the wild-eyed ragamuffin'}); h.say(c, 'You are automatically Unlucky in the roll you just made.'); return t.length ? t : [to(241)]; },
  skT(c, s, h){ return [fn('skR', s)]; },
  skR(c, s, h){ const mod = num(s.mod), r = h.roll(2), t = r[0] + r[1] + mod, ok = t <= num(c.sk); h.rec(s.q || 'Test your Skill', r, 6, mod, ok ? 'Success' : 'Failure'); h.say(c, `${t} against your Skill of ${num(c.sk)}. ${ok ? 'You succeed' : 'You fail'}.`); return ok ? s.y : s.n; },
  st3d(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.st); h.rec('Resist the spell: three dice against your Stamina', r, 6, 0, ok ? 'You resist' : 'You fall asleep'); return ok ? s.y : s.n; },
  d6st(c, s, h){ if(num(c.st) >= num(c.stI)){ h.say(c, 'You are not injured: you leave the first aid kit.'); return []; } const r = h.roll(1); h.rec(s.q, r, 6, 0); h.chg(c, 'st', r[0], {why:'the first aid kit'}); return []; },
  sp0(c, s, h){ const r = h.roll(1); F0(c).sp = r[0]; h.say(c, `You roll ${r[0]}: ${r[0]} Silver Pieces in your Money box.`); return []; },
  kit0(c, s, h){ const F = F0(c); F.sp = num(F.sp); F.mirrors = 12; F.x = 0; F.own0 = {sk:num(c.skI), st:num(c.stI)}; c.sorW = {n:'Broadsword', atk:0, dmg:2, sword:true, edge:true}; return []; },
  cross(c, s, h){ const F = F0(c), n = num(s.n) || 1; F.x = num(F.x) + n; let t = `${n === 1 ? 'A cross' : n + ' crosses'} on your Adventure Sheet (${F.x} in all)`; if(F.n319){ F.circ = num(F.circ) + n; t += `, and ${n === 1 ? 'a circle' : n + ' circles'} (${F.circ})`; } h.say(c, t + '.'); return []; },
  circ0(c, s, h){ const F = F0(c); F.circ = 0; delete F.n319; return []; },
  prov(c, s, h){ c.prov = Math.max(0, num(c.prov) + num(s.n)); h.say(c, `Provisions: ${c.prov}.`); return []; },
  eat1(c, s, h){ if(num(c.prov) > 0){ c.prov--; h.say(c, `You eat a meal of Provisions to keep up your strength (${c.prov} left).`); return []; } h.chg(c, 'st', -num(s.lose), {why:'no Provisions to eat'}); if(num(c.st) <= 0) return [end('dead', 'Without food your strength gives out.')]; return []; },
  full244(c, s, h){ if(num(c.st) < num(c.stI)){ c.st = num(c.stI); h.say(c, `Stamina restored to ${c.st}.`); } return []; },
  globe5(c, s, h){ const F = F0(c); if(num(F.globeSt) <= 0){ delete F.globeSt; return [to(215)]; } h.say(c, 'Back to the fight with the globe.'); return [to(286)]; },
  st1(c, s, h){ if(num(c.st) < 1) c.st = 1; return []; },
  bullet(c, s, h){ const F = F0(c);
    if(s.silver && hasI(c, 'Silver bullet')){ H2.drop(c, 'Silver bullet'); h.say(c, 'You cross off the silver bullet.'); return []; }
    if(s.alt && hasI(c, s.alt) && (hasI(c, 'Lead bullet') || hasI(c, 'Silver bullet'))) return [ch('Which did you fire?', ['A lead bullet', [drop('Lead bullet')], 'has:Lead bullet'], ['The silver bullet', [drop('Silver bullet')], 'has:Silver bullet'], ['The diamond', [drop(s.alt)]])];
    for(const b of ['Lead bullet', 'Silver bullet'].concat(s.alt ? [s.alt] : [])) if(hasI(c, b)){ H2.drop(c, b); h.say(c, `You cross off a ${b.toLowerCase()}.`); return []; }
    return []; },
  /* scalp prickles: once you know how, you may switch bodies */
  prickle(c, s, h){ const F = F0(c), n = secN(c), t = n + digits(n); if(!F.canSwitch || !reinWith(c)) return []; return [ch('Your scalp prickles. You may switch bodies, if you wish.', [`Switch bodies (${n} + ${digits(n)}: turn to ${t})`, [to(t)]], ['Carry on', []])]; },
  comp(c, s, h){ const F = F0(c); if(s.only && F.switch){ c.sk = s.sk; c.st = s.st; c.skI = s.sk; c.stI = s.st; h.say(c, `Your scores (the Companion box): Skill ${s.sk}, Stamina ${s.st}.`); return []; } compSet(c, s.sk, s.st); h.say(c, `Companion: Skill ${s.sk}, Stamina ${s.st}.`); return []; },
  switchBody(c, s, h){ const F = F0(c); if(!(s.keep && F.cSk != null)) compSet(c, s.csk, s.cst); if(!F.switch){ swapBox(c); F.switch = 1; F.everSwitch = 1; } h.say(c, `Switch box ticked. Your Skill ${num(c.sk)}, Stamina ${num(c.st)}; your companion’s Skill ${num(F.cSk)}, Stamina ${num(F.cSt)}.`); return []; },
  switchBack(c, s, h){ const F = F0(c); if(F.switch){ swapBox(c); delete F.switch; h.say(c, `The tick is erased from the Switch box. Your Skill ${num(c.sk)}, Stamina ${num(c.st)}.`); } return []; },
  switchToggle(c, s, h){ const F = F0(c); swapBox(c); if(F.switch){ delete F.switch; h.say(c, 'The tick is erased: you are back in Reinhardt’s body.'); } else { F.switch = 1; F.everSwitch = 1; h.say(c, 'The Switch box is ticked: you are in Mencius’s body.'); } h.say(c, `Your Skill ${num(c.sk)}, Stamina ${num(c.st)}.`); return []; },
  reinGone(c, s, h){ const F = F0(c); delete F.cSk; delete F.cSt; h.say(c, 'Any items Reinhardt was carrying are gone.'); return []; },
  recover3(c, s, h){ const F = F0(c), lost = Math.max(0, num(F._carp0) - num(c.st)), n = Math.floor(lost / 3) * num(s.n || 2); if(n > 0) h.chg(c, 'st', n, {why:'you were not using weapons'}); return []; },
  swap67(c, s, h){ const F = F0(c); for(const x of ['Pistol', 'Lead bullet', 'Silver bullet', 'Box of powder', 'Undyed clothes', 'Mirrors', 'Compass needle']) while(hasI(c, x)) H2.drop(c, x); F.mirrors = 0; F.sp = 0; c.prov = 0;
    for(const x of ['Fine red clothes', 'Rope of human hair', 'Jewelry']) if(!hasI(c, x)) h.addItem(c, x); c.gold = num(c.gold) + 10; c.sorW = {n:'Rapier', atk:0, dmg:2, sword:true, edge:true};
    h.chg(c, 'sk', -3, {init:1, why:'the body you now inhabit'}); h.chg(c, 'st', -6, {init:1, why:'the body you now inhabit'}); return []; },
  swap75(c, s, h){ const F = F0(c); c.inv = ['Fine red clothes', 'Shackles key', 'Jewelry']; F.mirrors = 0; F.sp = 0; c.prov = 0; c.gold = 10; c.sorW = {n:'Rapier', atk:0, dmg:2, sword:true, edge:true};
    h.say(c, 'All your equipment but the rapier, the fine red clothes and the shackles key is gone; you find 10 Gold Pieces and some jewelry.'); h.chg(c, 'sk', -3, {init:1, why:'the body you now inhabit'}); h.chg(c, 'st', -6, {init:1, why:'the body you now inhabit'}); return []; },
  vizier95(c, s, h){ const L = [['Holy Symbol'], ['Book of Craft'], ['Ruby ring'], ['Wizard’s pouch'], ['Gold hex'], ['Vizier’s Robe', 'robe'], ['Magic Amulet'], ['Pistol', 'gun'], ['Serrated knife'], ['Curved sword', 'sword'], ['Short sword', 'sword']];
    const o = L.filter(x => hasI(c, x[0])).map(x => [`Give him the ${x[0].toLowerCase()}${x[1] === 'gun' ? ' and bullets' : ''}`, [fn('give95', {n:x[0], k:x[1] || ''}), to(382)]]); if(c.sorW) o.push([`Give him your ${c.sorW.n.toLowerCase()}`, [fn('give95', {n:'_w', k:'sword'}), to(382)]]);
    return [ch('Offer the vizier something to help him.', ...o, o.length ? null : ['You have nothing to offer him', [to(382)]])]; },
  give95(c, s, h){ const F = F0(c); H2.drop(c, s.n); if(s.k === 'gun') for(const b of ['Lead bullet', 'Lead bullet', 'Silver bullet', 'Box of powder']) H2.drop(c, b); if(s.k === 'robe') F.gaveRobe = 1;
    if(s.n === '_w'){ c.sorW = null; const nx = ['Curved sword', 'Short sword', 'Dagger', 'Sacred mace'].find(x => hasI(c, x)); if(nx){ H2.drop(c, nx); c.sorW = {n:nx, atk:0, dmg:2, sword:true, edge:true}; } else h.say(c, 'You have no other weapon: −2 to your Attack Strength from now on.'); return []; }
    if(s.k === 'sword' && c.sorW && c.sorW.n === s.n){ const nx = ['Rapier', 'Broadsword', 'Curved sword', 'Short sword', 'Dagger', 'Sacred mace'].find(x => hasI(c, x)); c.sorW = nx ? {n:nx, atk:0, dmg:2, sword:true, edge:true} : null; if(!nx) h.say(c, 'You have no other weapon: −2 to your Attack Strength from now on.'); } return []; },
  vizier382(c, s, h){ return F0(c).gaveRobe ? [to(217)] : [to(326)]; },
  goat106(c, s, h){ const F = F0(c), need = 2 + (F.stay158 ? 0 : 2);
    const after = [ch('Then:', ['Go to where you are staying', [to(158)], 'f:stay158'], ['Lie low while feeding the dog', [to(170)]], ['Continue to search the city', [to(261)]])];
    return [ch(`Goat meat costs 2 Gold Pieces${F.stay158 ? '' : ', and food and lodging for yourself another 2'}.`, [`Pay ${need} Gold Pieces`, [gold(-need)].concat(after), `gold>=${need}`], ['You can’t or won’t pay', [to(267)]])]; },
  goat116(c, s, h){ const j = jewelOf(c);
    return [ch('A goat costs 3 Gold Pieces and you need 2 more to live on for the week.', ['Pay 5 Gold Pieces', [gold(-5), to(193)], 'gold>=5'], [`Pay with jewelry (${j || 'none'}) and 2 Gold Pieces`, [drop(j), gold(-2), to(193)], j ? 'gold>=2' : '!items'], ['Pay with the crystal goblet and 2 Gold Pieces', [drop('Crystal goblet'), gold(-2), to(272)], ['has:Crystal goblet', 'gold>=2']], ['Don’t buy the goat', [to(105)]])]; },
  pick108(c, s, h){ c.gold = 0; F0(c).sp = 0; for(const x of JEWELS.concat(['Ruby ring'])) while(hasI(c, x)) H2.drop(c, x); h.say(c, 'He has taken all your money, your jewelry and your ruby ring.'); return []; },
  birdKeep(c, s, h){ F0(c).bird = num(F0(c)._foeSt); h.say(c, `The bird’s Stamina: ${F0(c).bird}.`); return []; },
  birds120(c, s, h){ const b = num(F0(c).bird) || 15; return [fight([foe('Bird of Prodigious Size', 7, b), foe('First Young Bird', 4, 7), foe('Second Young Bird', 4, 6), foe('Third Young Bird', 5, 8)], {win:11, note:'Fight the birds one at a time.'})]; },
  payAny(c, s, h){ return [{t:'num', q:`How many Gold Pieces do you drop in the bowl? (You have ${num(c.gold)}.)`, k:'pay119', min:1, max:Math.max(1, num(c.gold)), btn:'Pay', simAns:1}, fn('payAny2')]; },
  payAny2(c, s, h){ const v = Math.min(num(F0(c).pay119), num(c.gold)); c.gold = num(c.gold) - v; h.say(c, `You drop ${v} Gold Piece${v === 1 ? '' : 's'} in the bowl.`); return []; },
  bribe162(c, s, h){ const F = F0(c), o = [['Wear the vizier’s robe', [to(351)], 'has:Vizier’s Robe'], ['Bribe them with 15 Gold Pieces', [gold(-15), to(351)], 'gold>=15']];
    for(const x of ['Diamond', 'Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry', 'Crystal goblet', 'Ruby ring', 'Lapis lazuli brooch']) if(hasI(c, x)) o.push([`Bribe them with the ${x.toLowerCase()}`, [drop(x), to(351)]]);
    if(F.ringSecret && hasI(c, 'Ruby ring')) o.push(['Use the secret of the ring (162 − 9: turn to 153)', [to(153)]]);
    o.push(['Choose another option altogether', [to(241)]]); return [ch('To obtain an audience you need a vizier’s robe or a bribe.', ...o)]; },
  pz185(c, s, h){ const ans = [hasI(c, 'Silver bullet') && 66, hasI(c, 'Diamond') && 141, hasI(c, 'Lead bullet') && 19].filter(Boolean);
    return [note('Spell out the kind of bullet you load and add up the letters: A 5, D 7, E 4, I 27, L 3, M 42, N 20, O 33, R 13, S 10, V 9.'), {t:'num', q:'What does it add up to?', k:'pz185', min:1, max:400, btn:'Turn to it', simAns:ans[0] || 1}, fT('pz185b', {}, ['19', '66', '141'])]; },
  pz185b(c, s, h){ const v = num(F0(c).pz185), m = {19:'Lead bullet', 66:'Silver bullet', 141:'Diamond'}[v];
    if(m && hasI(c, m)){ H2.drop(c, m); return [to(v)]; } h.say(c, `${v}: that is not a bullet you have.`); return [ch('What now?', ['Work it out again', [fn('pz185')]], ['Choose another action', [to(392)]])]; },
  ringOpt(c, s, h){ const F = F0(c), n = secN(c), o = (s.opts || []).slice();
    if(F.ringSecret && hasI(c, 'Ruby ring') && !(s.noIf && F[s.noIf])) o.splice(Math.max(0, o.length - 1), 0, [`Use the secret of the ring (${n} − ${digits(n)}: turn to ${s.to})`, s.to]);
    return [ch(s.q, ...o)]; },
  goPlace(c, s, h){ const F = F0(c), o = [];
    if(F.m312) o.push(['Go to the place where you know Mencius is (312)', [to(312)]]); if(F.stay158) o.push(['Go to the place where you are staying (158)', [to(158)]]);
    return [ch('Where now?', ...o, ...(s.opts || []))]; },
  hub241(c, s, h){ const F = F0(c);
    if(num(F.x) >= 3 && !F.home){ delete F.early; h.say(c, 'Three crosses and no word “home”.'); return [to(194)]; }
    if(F.fameU) return [to(383)];
    if(F.fame){ F.fameU = 1; h.say(c, 'You underline the word “fame”.'); }
    if(num(F.x) >= 5 && !F.fame){ F.fame = 1; h.say(c, 'Five or more crosses: you write down the word “fame”.'); }
    const o = [['Approach the authorities', [to(47)], 'f:kal'], ['Make enquiries and hunt for clues', [iff('f:kal', to(74), iff('f:basicKal', to(145), to(8)))]], ['Look for a storyteller', [to(323)], 'f:kal|f:basicKal'], ['Use magehunting methods', [to(373)]], ['Go to the market', [to(267)]]];
    if(F.stay158) o.push(['Go to the place where you are staying (158)', [to(158)]]); if(F.m312) o.push(['Go to the place where you know Mencius is (312)', [to(312)]]);
    return [ch('Which action will you take?', ...o)]; },
  /* the markets */
  shop248(c, s, h){ const F = F0(c), j = jewelOf(c), o = [];
    for(const [i, r] of BUY248.entries()) if(spAll(c) >= r[1]) o.push([`Buy ${r[0]} (${priceTxt(r[1])})`, [fn('buy', {k:'248', i}), fn('shop248')]]);
    if(j) o.push([`Use your jewelry (${j}) to buy one article`, [fn('jewBuy', {k:'248', j}), fn('shop248')]]);
    if(hasI(c, 'Crystal goblet')) o.push(['Offer the crystal goblet in exchange for one item', [fn('jewBuy', {k:'248', j:'Crystal goblet', then:272})]]);
    o.push(['Finish your shopping', [iff('f:kurt', to(304), iff('has:Ruby ring', to(130), to(198)))]]);
    return [ch(`The market (you have ${moneyTxt(c)}).`, ...o)]; },
  market267(c, s, h){ const F = F0(c), o = [];
    for(const [i, r] of BUY267.entries()) if(spAll(c) >= r[1]) o.push([`Buy ${r[0]} (${priceTxt(r[1])})`, [fn('buy', {k:'267', i}), fn('market267')]]);
    for(const [i, r] of SELL267.entries()) if(hasI(c, r[0])) o.push([`Sell ${r[0].replace(/^Vizier/, 'the vizier')} (${priceTxt(r[1])})`, [fn('sell', {i}), fn('market267')]]);
    for(const x of ['Seven pieces of jewelry', 'Jeweled necklace', 'Jewelry']) if(hasI(c, x)) o.push([`Sell ${x.toLowerCase()} (one die × 10 gp a piece)`, [fn('sellJ', {n:x}), fn('market267')]]);
    if(F.dog || F.kurt) o.push(['Obtain goat meat for your dog', [to(106)]]);
    if(F.ringSecret && hasI(c, 'Ruby ring')) o.push(['Use the secret of the ring (267 − 15: turn to 252)', [to(252)]]);
    o.push(['You have bought all you need', [K('cross'), to(241)]]);
    return [ch(`Kallamehr’s marketplace (you have ${moneyTxt(c)}).`, ...o)]; },
  buy(c, s, h){ const r = (s.k === '248' ? BUY248 : BUY267)[s.i]; pay(c, r[1]); giveItem(c, r, h); h.say(c, `You buy ${r[0].toLowerCase()} for ${priceTxt(r[1])}.`); return []; },
  jewBuy(c, s, h){ const L = s.k === '248' ? BUY248 : BUY267; return [ch(`What will you take for the ${s.j.toLowerCase()}?`, ...L.map(r => [r[0], [fn('jewBuy2', {j:s.j, r}), ...(s.then ? [to(s.then)] : [])]]))]; },
  jewBuy2(c, s, h){ H2.drop(c, s.j); giveItem(c, s.r, h); h.say(c, `You trade the ${s.j.toLowerCase()} for ${s.r[0].toLowerCase()}.`); return []; },
  sell(c, s, h){ const r = SELL267[s.i]; H2.drop(c, r[0]); const F = F0(c); c.gold = num(c.gold) + Math.floor(r[1] / 10); F.sp = num(F.sp) + r[1] % 10; h.say(c, `You sell the ${r[0].toLowerCase()} for ${priceTxt(r[1])}.`); return []; },
  sellJ(c, s, h){ const r = h.roll(1); h.rec('Sell jewelry: one die × 10 Gold Pieces', r, 6, 0); H2.drop(c, s.n); c.gold = num(c.gold) + r[0] * 10; h.say(c, `You get ${r[0] * 10} Gold Pieces.`); return []; },
  genieShop(c, s, h){ return [ch('The Genie produces any of the items in the market for you.', ...BUY267.map((r, i) => [`Take ${r[0].toLowerCase()}`, [fn('genie2', {i}), fn('genieShop')]]), ['That is all you want', []])]; },
  genie2(c, s, h){ giveItem(c, BUY267[s.i], h); return []; },
  horse249(c, s, h){ const F = F0(c); h.addItem(c, 'Horse'); if(F.reinDead){ if(!hasI(c, 'Shackles key')) h.addItem(c, 'Shackles key'); h.say(c, 'You retrieve Reinhardt’s possessions and the key to Mencius’s shackles.'); } return []; },
  gift372(c, s, h){ const F = F0(c); if(F.g69){ delete F.g69; return []; } const j = jewelOf(c); if(j) H2.drop(c, j); else if(hasI(c, 'Ruby ring')) H2.drop(c, 'Ruby ring'); return []; },
  mirror361(c, s, h){ const F = F0(c); if(num(F.mirrors) < 6) return []; return [ch('Evil lurks inside this tower.', [`Place six or more mirrors in a circle round the tower (you have ${F.mirrors})`, [fn('mir2'), flag('reflect')]], ['Don’t', []])]; },
  mir2(c, s, h){ const F = F0(c); F.mirrors = 0; H2.drop(c, 'Mirrors'); h.say(c, 'You cross off the mirrors.'); return []; },
  cell279(c, s, h){ const F = F0(c); delete F.early; if(reinWith(c) && F.cSk != null){ F.missing = 1; h.say(c, 'There is no sign of your companion: the word “missing”.'); } if(F.kurt) h.say(c, 'Kurt runs up to you, none the worse.'); return num(F.x) >= 1 ? [to(241)] : [to(100)]; },
  home325(c, s, h){ const F = F0(c), o = F.own0 || {sk:num(c.skI), st:num(c.stI)};
    if(hasI(c, 'Shackles key')){ F.lost = 1; h.say(c, 'You had a shackles key: the word “lost”.'); }
    c.skI = o.sk; c.stI = o.st; c.sk = o.sk; c.st = o.st; delete F.switch; delete F.cSk; delete F.cSt;
    c.inv = ['Red clothing', 'Pistol', 'Box of powder', 'Lead bullet']; c.gold = 25; F.sp = 0; c.prov = 2; F.mirrors = 0; F.home = 1; F.early = 1; c.sorW = null;
    h.say(c, 'You are back in your own body, Skill and Stamina at their Initial values; all your possessions are gone.'); return []; },
  mencius331(c, s, h){ return [fight(foe('Mencius', Math.max(1, num(c.skI) - 2), num(c.stI)), {noDmg:0, noHurt:0, foeDmg:0.0001, postRound:'blast29', downAt:2, win:[iff('f:reflect', to(124), to(174))], note:'He attacks with magic: his blast costs you 1 Stamina in the first round and 2 in every round after. Bring him to 2 Stamina or less.'})]; },
  skulk307(c, s, h){ const k = F0(c).skulk || {st:6}; return [fight(foe('Shrouded Skulker', 8, num(k.st) || 6), {win:258})]; },
  snake54(c, s, h){ F0(c)._s54 = num(c.st); return [fight(foe('Al-Azrad the Snake', 6, 6), {lose:[K('st1'), to(151)], win:[K('snakeWin'), to(294)], note:'You cannot die in this fight: if your Stamina reaches zero you lose. Win and you recover 2 Stamina for every 3 lost.'})]; },
  snakeWin(c, s, h){ const lost = Math.max(0, num(F0(c)._s54) - num(c.st)), n = Math.floor(lost / 3) * 2; if(n) h.chg(c, 'st', n, {why:'the wrestling bout is over'}); return []; },
  hw399(c, s, h){ const F = F0(c), comp = reinWith(c) && F.cSk != null;
    if(!comp) return [fight([foe('First Highwayman', 7, 8), foe('Second Highwayman', 6, 7)], {win:80, note:'You are alone: fight them one at a time.'})];
    if(!F.everSwitch) return [fight(foe('First Highwayman', 7, 8), {win:156, note:'Your companion is forced to fight the second highwayman: you fight the first.'})];
    const csk = num(F.cSk) - (F.cArmed === 0 ? 2 : 0);
    return [fight([foe('First Highwayman', 7, 8), foe('Second Highwayman', 6, 7)], {allies:[{n:'Reinhardt', sk:csk, st:num(F.cSt)}], win:249, note:'You fight the first highwayman while your companion fights the second at the same time. If your companion falls, the second waits until your opponent is dead.'})]; },
  /* the bird and the serpent: you may strike either creature each round */
  serp251(c, s, h){ const F = F0(c); F.sb = {b:num(F.bird) || 15, s:9}; return [fn('serpR')]; },
  serpR(c, s, h){ const F = F0(c), S2 = F.sb; if(S2.b <= 0) return [to(60)]; if(S2.s <= 0) return [to(120)];
    return [ch(`The Bird of Prodigious Size (Stamina ${S2.b}) fights the Winged Serpent (Stamina ${S2.s}).`, ['Attack the Winged Serpent', [fn('serpA', {tg:'s'})]], ['Attack the bird', [fn('serpA', {tg:'b'})]], ['Leave them to it', [fn('serpA', {tg:''})]])]; },
  serpA(c, s, h){ const F = F0(c), S2 = F.sb, rb = h.roll(2), rs = h.roll(2), ab = rb[0] + rb[1] + 7, as = rs[0] + rs[1] + 8; h.rec('The bird and the serpent', rb.concat(rs), 6, 0, `Bird ${ab}, Serpent ${as}`);
    if(ab > as){ S2.s -= 2; h.say(c, `The bird wounds the serpent (${ab} to ${as}): serpent ${Math.max(0, S2.s)}.`); } else if(as > ab){ S2.b -= 2; h.say(c, `The serpent wounds the bird (${as} to ${ab}): bird ${Math.max(0, S2.b)}.`); } else h.say(c, 'They trade no blows.');
    if(s.tg){ const ry = h.roll(2), ay = ry[0] + ry[1] + num(c.sk), their = s.tg === 'b' ? ab : as; h.rec('Your Attack Strength', ry, 6, num(c.sk), ay > their ? 'A hit' : 'No wound'); if(ay > their){ S2[s.tg] -= 2; h.say(c, `You wound the ${s.tg === 'b' ? 'bird' : 'serpent'} (${ay} to ${their}).`); } else h.say(c, `You cannot find an opening (${ay} to ${their}).`); }
    return [{t:'roll', d:'1d6', q:'The struggle in the air: roll one die', tbl:[[1, 3, A([fn('serpR')])], [4, 5, A([st(-1, 'a stray blow'), fn('serpR')])], [6, 6, A([note('The bird lets go of you.'), to(60)])]]}]; },
  /* the fight on the flying carpet */
  carpet21(c, s, h){ const F = F0(c); if(F.cSk == null) compSet(c, 6, 12); F.cp = {you:2, rein:1, rst:num(F.cSt), y:0, ry:0}; F._carp0 = num(c.st); return [fn('cpR')]; },
  cpR(c, s, h){ const F = F0(c), P = F.cp; if(P.rst <= 0){ h.say(c, 'Reinhardt is beaten.'); return [to(209)]; }
    return [note(`On the carpet: Khasim at the front, ${P.rein === 1 ? 'Reinhardt in the middle and you at the rear' : P.you === 1 ? 'you in the middle and Reinhardt at the rear' : 'you and Reinhardt'} (Reinhardt’s Stamina ${P.rst}).`), {t:'num', q:`How much of your Skill (up to ${num(c.sk)}) will you use this round?`, k:'cpk', min:0, max:num(c.sk), btn:'Fight the round', simAns:num(c.sk)}, fn('cpA')]; },
  cpA(c, s, h){ const F = F0(c), P = F.cp, k = Math.min(num(F.cpk), num(c.sk)), ry = h.roll(2), rr = h.roll(2), ay = ry[0] + ry[1] + k, ar = rr[0] + rr[1] + num(F.cSk);
    h.rec('Attack round on the carpet', ry, 6, k, '', {you:ay, name:'Reinhardt', dice:rr, adds:num(F.cSk), tot:ar});
    if(ay === ar){ h.say(c, `Both ${ay}: no harm done.`); return [fn('cpR')]; }
    const youWin = ay > ar; if(youWin){ P.rst -= 2; h.say(c, `You win the round (${ay} to ${ar}): Reinhardt −2, Stamina ${Math.max(0, P.rst)}.`); } else { h.chg(c, 'st', -2, {why:`Reinhardt wins the round (${ar} to ${ay})`}); if(num(c.st) <= 0) return [end('dead', 'Reinhardt beats you on the carpet.')]; }
    P.win = youWin ? 'you' : 'rein';
    return [ch('Test your Luck on the blow?', ['Test your Luck', [fn('cpL')]], ['No', []]), {t:'roll', d:'1d6', q:`${youWin ? 'Reinhardt' : 'You'} must fall back: roll one die (1 back to one side, 2–5 straight back, 6 back to the other side)`, k:'cpd', tbl:[[1, 6, A([fn('cpP')])]]}]; },
  cpL(c, s, h){ const F = F0(c), P = F.cp, r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); h.rec('Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky'); c.lk = Math.max(0, num(c.lk) - 1);
    if(P.win === 'you'){ P.rst += ok ? -2 : 1; h.say(c, ok ? 'Lucky: 2 more off Reinhardt.' : 'Unlucky: Reinhardt gets 1 back.'); } else { if(ok){ c.st = num(c.st) + 1; h.say(c, 'Lucky: you take 1 less.'); } else { h.chg(c, 'st', -1, {why:'Unlucky'}); if(num(c.st) <= 0) return [end('dead', 'Reinhardt beats you on the carpet.')]; } } return []; },
  cpP(c, s, h){ const F = F0(c), P = F.cp, d = num(F.cpd), L = P.win === 'you' ? 'rein' : 'you', W2 = P.win, dir = P[W2] > P[L] ? -1 : 1, from = P[L];
    if(d === 1 || d === 6){ h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} forced back off the side of the carpet!`); return L === 'you' ? [to(60)] : [to(72)]; }
    const nx = from + dir; if(nx < 0 || nx > 2){ h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} pushed back over the edge of the carpet!`); return L === 'you' ? [to(60)] : [to(72)]; }
    P[L] = nx; P[W2] = from; h.say(c, `${L === 'you' ? 'You are' : 'Reinhardt is'} pushed back; the winner follows up.`);
    if(nx === 0) return [note('Into Khasim’s square: the whole carpet shakes!'), {t:'roll', d:'2d6', q:'Stay on the carpet: two dice against your Skill', k:'cs1', tbl:[[2, 12, A([fn('cpS')])]]}];
    return [fn('cpR')]; },
  cpS(c, s, h){ const F = F0(c); const youOff = num(F.cs1) > num(c.sk); return [{t:'roll', d:'2d6', q:'Two dice for Reinhardt against his Skill', k:'cs2', tbl:[[2, 12, A([fn('cpS2', {y:youOff ? 1 : 0})])]]}]; },
  cpS2(c, s, h){ const F = F0(c), rOff = num(F.cs2) > num(F.cSk); if(s.y){ h.say(c, rOff ? 'You both fall off the carpet!' : 'You fall off the carpet!'); return [to(60)]; } if(rOff){ h.say(c, 'Reinhardt falls off the carpet!'); return [to(72)]; } h.say(c, 'You both keep your seats.'); return [fn('cpR')]; },
  /* fights */
  blast29(c, st, f, r, h){ if(f.rnd < 1) return null; const n = f.rnd === 1 ? 1 : 2; h.chg(c, 'st', -n, {why:'Mencius’s magical blast'}); return null; },
  kurt1(c, st, f, r, h){ const x = f.foes.find(y => y.st > 0); if(x){ x.st -= 1; h.say(c, `Kurt bites ${x.n}: −1, Stamina ${Math.max(0, x.st)}.`); } return null; },
  skulk53(c, st, f, h){ const x = f.foes[0]; if(f.rnd >= 4 && x.st > 0){ F0(c).skulk = {st:x.st}; h.say(c, `Four rounds: the Skulker has Skill 8, Stamina ${x.st}.`); return [to(307)]; } return null; },
  globeRound(c, st, f, h){ const x = f.foes[0]; if(f.won > 0){ F0(c).globeSt = Math.max(0, x.st); return [to(346)]; } return null; },
  sting229(c, st, f, r, h){ const F = F0(c); if(!r) return f.foes[0].st > 0 ? {label:'The Scorpion’s sting: roll two dice for its second attack', n:2} : null;
    const as = r[0] + r[1] + 8, you = f.as ? num(f.as.you) : 0; if(as > you && !F.stung){ F.stung = 1; F.stungAt = f.rnd; h.say(c, `The sting (${as}) beats your ${you}: you have been stung! Defeat the Scorpion within 4 rounds.`); } else if(as > you) h.say(c, `The sting (${as}) beats your ${you} again.`); else h.say(c, `You parry its sting (${as} to ${you}).`); return null; },
  sting229b(c, st, f, h){ const F = F0(c); if(F.stung && f.foes[0].st > 0 && f.rnd - num(F.stungAt) >= 4) return [end('dead', 'The Scorpion’s venom kills you.')]; return null; },
  crab314(c, st, f, h){ if(f.rnd === 1 && f.lost > 0){ st._grip = 1; h.say(c, 'The crab grasps you in its pincer: −2 to your Attack Strength until you kill it.'); } return null; }
};
const book0 = {id:'ff:57', sys:'ff', title:'Magehunter', series:'Fighting Fantasy', start:'start', S, fn:fnx, potion:false, prov0:5,
  rulings:[
    {k:'r106', q:'Section 106 says that if you have somewhere to stay you turn to “the appropriate paragraph”, but names none.', why:'The book gives no number.', a:'The guide offers the place where you are staying (158) if you have noted it, beside the two choices for feeding the dog', b:'The guide offers the place where you are staying (158) if you have noted it, beside the two choices for feeding the dog'},
    {k:'r399', q:'Section 399 says that if you defeat the first highwayman your companion stops fighting.', why:'The guide’s fight goes on with your companion until both are beaten.', a:'Your companion fights on beside you', b:'Your companion fights on beside you'},
    {k:'r229', q:'Section 229: the Scorpion’s sting is compared with your Attack Strength in the same round.', why:'The book says to compare Attack Strengths as normal.', a:'The guide rolls the sting after each round and compares it with your Attack Strength that round', b:'The guide rolls the sting after each round and compares it with your Attack Strength that round'}
  ],
  kit:['Pistol', 'Box of powder', 'Lead bullet', 'Lead bullet', 'Silver bullet', 'Mirrors', 'Compass needle', 'Rope of human hair', 'Undyed clothes'], weapon:'Broadsword', bareLabel:'none <small>(−2 to your Attack Strength)</small>',
  fnDice:{lkT:(c, st) => [st.q || 'Test your Luck', 2, ''], skR:(c, st) => [st.q || 'Test your Skill', 2, ''], st3d:(c, st) => ['Resist the spell: three dice against your Stamina', 3, ''], sellJ:(c, st) => ['Sell jewelry: one die', 1, '']},
  kitText:'Your pistol with a box of powder and three bullets (two lead, one silver), your basket-hilted broadsword, twelve mirrors, a compass needle, a rope of human hair, clothes of undyed cloth, five meals of Provisions and a die of Silver Pieces.',
  startLine:'The castle of the late Margrave Mechtner.',
  onRoll(c){ const F = F0(c); c.gold = 0; c.prov = 5; c.sorW = {n:'Broadsword', atk:0, dmg:2, sword:true, edge:true}; },
  noWeapon(c){ return -2; },
  test(c, t){ const F = F0(c); if(t === 'meWound') return !!F.switch && !F.healed; if(t === 'wound') return !F.healed && (!!F.switch || (reinWith(c) && F.cSk != null)); if(/^[a-zA-Z]\w*$/.test(t)) return !!F[t]; },
  fightStart(c, st, f, h){ const F = F0(c), sec = String(c.g.sec); if(st._init) return; st._init = 1; F._carp0 = num(c.st);
    if(sec === '286' && F.globeSt != null){ f.foes[0].st = num(F.globeSt); h.say(c, `The fight with the globe goes on: Stamina ${F.globeSt}.`); }
    if(st.pre === 'kurtLost'){ if(F.kurt || F.dog){ delete F.kurt; delete F.dog; h.say(c, 'Kurt falls, cut to pieces by the bronze blades.'); } if(reinWith(c) && F.cSk != null){ F.lost = 1; h.say(c, 'Your companion falls too: the word “lost”.'); } }
    if(sec === '229'){ delete F.stung; delete F.stungAt; } },
  fightAdj(c, st, kind, x, v, f){ const sec = String(c.g.sec);
    if(kind === 'sk'){ let k = v; if(st._grip) k -= 2; if(hasI(c, 'Sacred mace')) k += 4; return k; }
    if(kind === 'foe'){ if(sec === '314' && f && f.rnd === 1) return v + 2; return v; }
    if(kind === 'foeDmg' && st.foeDmg === 0.0001) return 0;
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const F = F0(c), o = [];
    if(num(c.st) < num(c.stI) && num(c.prov) > 0) o.push([`Eat a meal (4 Stamina; ${num(c.prov)} left)`, [prov(-1), st(4, 'a meal')]]);
    if(F.n319 && num(F.circ) >= 4) o.push(['You have four circles: turn to 319', [to(319)]]);
    return o; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Money', moneyTxt(c)], ['Crosses', String(num(F.x))]]; if(F.n319) r.push(['Circles', String(num(F.circ))]);
    const W = [['trail', 'trail'], ['fame', F.fameU ? 'fame (underlined)' : 'fame'], ['early', 'early'], ['kal', 'kal'], ['basicKal', 'basic kal'], ['bath', 'bath'], ['reflect', 'reflect'], ['genie', 'genie'], ['bandage', 'bandage'], ['narco', 'narcolepsism'], ['home', 'home'], ['lost', 'lost'], ['missing', 'missing'], ['abandoned', 'abandoned'], ['kurt', 'Kurt']].filter(x => F[x[0]]).map(x => x[1]);
    if(W.length) r.push(['Words', W.join(', ')]); const N = [F.m312 && '312', F.stay158 && '158', F.n333 && '333'].filter(Boolean); if(N.length) r.push(['Numbers noted', N.join(', ')]);
    if(num(F.mirrors)) r.push(['Mirrors', String(F.mirrors)]);
    if(F.cSk != null) r.push(['Companion box', `Skill ${num(F.cSk)}, Stamina ${num(F.cSt)}${F.switch ? ' (Switch ticked)' : ''}`]); return r; }
};
for(const k of Object.keys(S)) S[k].s.unshift(flag('v' + k));
S['69'].s.unshift(flag('g69'));
const T2M = {globe5:['215', '286'], hub241:['194', '383', '47', '74', '145', '8', '323', '373', '267', '158', '312'], goPlace:['312', '158'], shop248:['304', '130', '198', '272'], market267:['106', '252', '241'], prickle:[], carpet21:['209', '72', '60'], cpR:['209'], cpP:['60', '72'], cpS2:['60', '72'], serp251:['60', '120'], serpR:['60', '120'], serpA:['60'],
  vizier95:['382'], vizier382:['217', '326'], goat106:['158', '170', '261', '267'], goat116:['193', '272', '105'], bribe162:['351', '153', '241'], pz185:['19', '66', '141'], pz185b:['19', '66', '141', '392'], cell279:['241', '100'], trap333:['241'], lkT:['333'], skulk53:['307'], globeRound:['346'], birds120:['11'], skulk307:['258'], snake54:['294', '151'], hw399:['80', '156', '249'], mencius331:['124', '174'], payAny:[], jewBuy:['272']};
const T2 = x => { if(!x || typeof x !== 'object') return; if(Array.isArray(x)){ x.forEach(T2); return; }
  if(x.t === 'fn' && !x.to2){ const o = [...(T2M[x.f] || [])];
    if(x.f === 'prickle'){ /* filled per section below */ }
    if(x.f === 'ringOpt' && x.to) o.push(String(x.to));
    for(const k of ['y', 'n', 'win', 'to', 'opts']){ const v = x[k]; if((typeof v === 'number' && k !== 'n' && v >= 1 && v <= 400 && v === Math.floor(v)) || (typeof v === 'string' && /^\d+$/.test(v))) o.push(String(v)); else if(Array.isArray(v)) JSON.stringify(v, (kk, z) => { if(z && z.t === 'goto') o.push(String(z.to)); if(Array.isArray(z) && typeof z[1] === 'number' && z[1] >= 1) o.push(String(z[1])); return z; }); else if(v && v.t === 'goto') o.push(String(v.to)); }
    if(o.length) x.to2 = [...new Set(o)]; }
  for(const k in x) if(k !== 't') T2(x[k]); };
T2(Object.values(S).map(v => v.s));
for(const k of Object.keys(S)) for(const x of S[k].s) if(x && x.t === 'fn' && x.f === 'prickle') x.to2 = [String(num(k) + digits(k))];
window.BOOKS.ff57 = book0;
})();
