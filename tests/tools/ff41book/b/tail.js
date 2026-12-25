const RULINGS = [
  ['Starting with nothing', 'You start with no weapon, armor, Provisions or Gold. Bare fists wound for 1; a Lucky punch wounds for 2 in all and an Unlucky one does no harm. Without leather armor and a shield you fight at Skill \u22122. The Half-Ogre\u2019s arena lends you armor, shield and sword for that fight only.'],
  ['Your three Skills', 'You choose three of the six Skills before the first section. Boots of Stealth count as the Move Silently Skill.'],
  ['Notoriety', 'The guide keeps your NOTORIETY. Once it is 8 or more, the next time you choose where to go in Ashkyos you must leave the city (243).'],
  ['Meals you must eat', 'Where the book says you must eat a meal, the guide takes 1 Provision for each, or 2 Stamina for each you cannot eat. These meals restore nothing.'],
  ['Carrying Provisions', 'You can carry 12 Provisions in a backpack, 4 without one, and 12 more in a camel\u2019s saddle-bags. Any more are left behind.'],
  ['Fights where only the highest strikes (109, 225, 293, 11)', 'Each fighter rolls; only the one with the highest Attack Strength does damage that round. If the highest is tied, no one is hurt. When you are highest you strike the first foe still standing.'],
  ['Thirty seconds (3, 267)', 'The guide counts the seconds for you: each action you take uses the time the book gives, and you go on when the time is used or you choose to stop.'],
  ['Shanzikuul at 2 Stamina (289)', 'If a blow takes him from above 2 to 0 or below, the guide still turns to 306, as the book gives no other way on.'],
  ['Robbed (303)', 'You lose all your Gold except 2 Pieces (if you had them), every magic item and potion, and your weapons.']
];
const SKL = [['hear', 'Acute Hearing'], ['animal', 'Animal Wisdom'], ['blind', 'Blindsight'], ['climb', 'Climbing'], ['silent', 'Move Silently'], ['track', 'Tracking']];
const MAGIC = ['Luck Ring', 'Ring of Endurance', 'Boots of Stealth', 'Shanzikuul\u2019s Ring', 'Moon Sword', 'Book of 330 Incantations', 'Silver Amulet', 'Metal Torch', 'Bronze Bracelet', 'Dull Amulet'];
const noto = c => num(F0(c).noto);
const provMax = c => (hasI(c, 'Backpack') ? 12 : 4) + (hasI(c, 'Camel') ? 12 : 0);
const armorOn = c => hasI(c, 'Leather Armor and Shield') || F0(c).loanA;
const curW = c => c.sorW;
const magicW = c => [c.sorW].concat(c.sorWs || []).some(w => w && w.magic);
const SWORD = {n:'Sword', dmg:2, sword:true, edge:true};
const out = (c, alt) => F0(c).shopTo ? to(F0(c).shopTo) : to(alt || 229);
const capProv = c => { const m = provMax(c); if(num(c.prov) > m){ const x = num(c.prov) - m; c.prov = m; return x; } return 0; };
const mySk = c => { let k = num(c.sk); const w = curW(c); if(w && w.atk){ k += num(w.atk); if(w.capInit && num(c.skI) >= 11) k = Math.min(k, Math.max(num(c.sk), num(c.skI))); } if(!armorOn(c)) k -= 2; if(F0(c).tipsy) k -= 1; return k; };
const myHit = c => curW(c) || F0(c).loanW ? 2 : 1;
const fnx = {
  noto(c, s, h){ const F = F0(c); F.noto = noto(c) + num(s.n); h.say(c, `+${s.n} NOTORIETY: ${F.noto}${F.noto >= 8 ? ' \u2014 you must leave Ashkyos as soon as you can' : ''}.`); return []; },
  meal(c, s, h){ const o = []; for(let i = 0; i < num(s.n); i++){ if(num(c.prov) > 0){ c.prov = num(c.prov) - 1; h.say(c, `You eat a meal you must eat: Provisions left ${c.prov}.`); } else o.push(st(-2, 'going without a meal')); } return o; },
  skPick(c, s, h){ const F = F0(c), got = SKL.filter(([k]) => F[k]).length; if(got >= 3) return [note(`Your Skills: ${SKL.filter(([k]) => F[k]).map(x => x[1]).join(', ')}.`), to(1)];
    return [ch(`Choose your ${['first', 'second', 'third'][got]} Skill (of three)`, ...SKL.filter(([k]) => !F[k]).map(([k, n]) => [n, [flag(k), fn('skPick')]]))]; },
  provBuy(c, s, h){ const F = F0(c), m = provMax(c), room = m - num(c.prov), lim = s.lim ? num(s.limN) - num(F[s.lim + 'B']) : 99, o = [];
    if(room > 0 && lim > 0 && num(c.gold) >= num(s.p)){ const n = Math.min(num(s.per), room, lim); o.push([`Buy ${n} meal${n > 1 ? 's' : ''} of Provisions for ${s.p} Gold Piece${s.p > 1 ? 's' : ''}`, [gold(-num(s.p)), prov(n), fn('provAdd', {k:s.lim, n}), fn('provBuy', s)]]); }
    o.push(['Buy no more', []]); return [ch(`Provisions: you carry ${num(c.prov)} of ${m}.`, ...o)]; },
  provAdd(c, s, h){ if(s.k){ const F = F0(c); F[s.k + 'B'] = num(F[s.k + 'B']) + num(s.n); } return []; },
  foeKeep(c, s, h){ F0(c)[s.k] = num(F0(c)._foeSt); return []; },
  takeSword(c, s, h){ return [ch('A sword lies here.', ['Take the sword', {t:'wpnAdd', w:SWORD}], ['Leave it'])]; },
  guardSwords(c, s, h){ return [ch('Both guards carry swords.', ['Take one sword', {t:'wpnAdd', w:SWORD}], ['Take both (one to sell)', [{t:'wpnAdd', w:SWORD}, {t:'wpnAdd', w:SWORD}]], ['Take neither'])]; },
  loan(c, s, h){ const F = F0(c); if(!armorOn(c)){ F.loanA = 1; h.say(c, 'You are lent leather armor and a shield for the fight.'); } if(!curW(c)){ F.loanW = 1; c.sorW = Object.assign({}, SWORD, {n:'Lent sword'}); h.say(c, 'You are lent a sword for the fight.'); } return []; },
  unloan(c, s, h){ const F = F0(c); if(F.loanA){ delete F.loanA; h.say(c, 'You hand back the lent armor and shield.'); } if(F.loanW){ delete F.loanW; if(c.sorW && c.sorW.n === 'Lent sword') c.sorW = null; h.say(c, 'You hand back the lent sword.'); } return []; },
  jesGo(c, s, h){ if(hasI(c, 'Jesper')){ h.dropItem(c, 'Jesper'); F0(c).jesAway = 1; h.say(c, 'Jesper goes off; the Silver Whistle will call him when you leave town.'); } return []; },
  brandy(c, s, h){ F0(c).brandy = 2; h.say(c, 'You keep the hip-flask of brandy: two nips, 4 Stamina each.'); return []; },
  dropSaffron(c, s, h){ h.dropItem(c, 'Saffron (240 grammes)'); return []; },
  saffron(c, s, h){ return hasI(c, 'Saffron (240 grammes)') ? [note('Your saffron weighs 240 grammes.'), to(240)] : [to(116)]; },
  scimitar(c, s, h){ h.say(c, 'Captain Shagrot\u2019s scimitar is a Magic Sword: +1 Skill when you use it (above your Initial Skill only if that is below 11), and it gives light.'); F0(c).light = 1; return [{t:'wpnAdd', w:{n:'Shagrot\u2019s Magic Scimitar', atk:1, dmg:2, magic:true, capInit:true, sword:true}}]; },
  moonSword(c, s, h){ F0(c).moon = 3; h.say(c, 'The Moon Sword: +1 Skill when you use it, and three charges (each restores one die plus 1 Stamina, not in a fight).'); return [{t:'wpnAdd', w:{n:'Moon Sword', atk:1, dmg:2, magic:true, sword:true}}]; },
  moonDraw(c, s, h){ const r = h.roll(1); h.rec('Draw a charge from the Moon Sword', r, 6, 1); F0(c).moon = num(F0(c).moon) - 1; h.chg(c, 'st', r[0] + 1, {why:'the Moon Sword\u2019s charge'}); h.say(c, `${num(F0(c).moon)} charge${F0(c).moon === 1 ? '' : 's'} left.`); return []; },
  luckRing(c, s, h){ const r = h.roll(1); h.rec('Use the Luck Ring', r, 6, 0); h.dropItem(c, 'Luck Ring'); h.chg(c, 'lk', Math.ceil(r[0] / 2), {why:'the Luck Ring'}); return []; },
  drink(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) - 1; if(s.k === 'potH') h.chg(c, 'st', 5, {why:'a Potion of Healing'}); else if(s.k === 'potS') h.chg(c, 'st', Math.ceil(num(c.stI) / 2), {why:'the Potion of Stamina'}); else if(s.k === 'brandy') h.chg(c, 'st', 4, {why:'a nip of brandy'}); return []; },
  spiceMeat(c, s, h){ const F = F0(c); F.spice = num(F.spice) - 1; const room = Math.max(0, provMax(c) - num(c.prov)), n = Math.min(6, room); return [prov(n), note(`The spices preserve ${n} meal${n === 1 ? '' : 's'} of venison.`)]; },
  spoil(c, s, h){ return [dz('sp390', '1d6', 'Roll one die and halve it, rounding up: the Provisions that spoil'), fn('spoilB')]; },
  spoilB(c, s, h){ const n = Math.ceil(num(F0(c).sp390) / 2), l = Math.min(n, num(c.prov)); c.prov = num(c.prov) - l; h.say(c, `${n} Provision${n === 1 ? '' : 's'} spoil in the heat; you throw away ${l}. Provisions left ${c.prov}.`); return []; },
  robbed(c, s, h){ const F = F0(c); c.gold = Math.min(num(c.gold), 2); for(const m of MAGIC) while(hasI(c, m)) h.dropItem(c, m); for(const k of ['potH', 'potS', 'brandy', 'moon']) delete F[k]; if(hasI(c, 'Book of 330 Incantations')) h.dropItem(c, 'Book of 330 Incantations');
    if(F.shanRing && num(c.sk) > num(c.skI)) c.sk = Math.max(num(c.skI), num(c.sk) - 2); c.sorW = null; c.sorWs = []; delete F.light;
    h.say(c, `You have been robbed: ${num(c.gold)} Gold Pieces left in your boot-heels, and no magic items or weapons.`); return []; },
  r3(c, s, h){ const r = h.roll(3), t = r[0] + r[1] + r[2], ok = t <= num(c.sk); h.rec(s.q, r, 6, 0, ok ? 'Success' : 'Failure'); h.say(c, `${t}: ${ok ? 'you succeed' : 'you fail'}.`); return [to(ok ? s.y : s.n)]; },
  spikes(c, s, h){ const F = F0(c); F.sp79 = num(F.sp79) + 1; const r = h.roll(2), t = r[0] + r[1], hit = t > num(c.sk); h.rec(`Spike ${F.sp79} of 4: two dice against your Skill`, r, 6, 0, hit ? 'Hit' : 'Missed');
    const o = hit ? [st(-2, 'a Manticore spike')] : [note(`${t}: the spike misses.`)]; if(F.sp79 < 4) o.push(fn('spikes', s)); else { delete F.sp79; o.push(to(s.to)); } return o; },
  deer(c, s, h){ const F = F0(c); F.dShots = 0; F.dHits = 0; return [fn('deerAsk')]; },
  deerAsk(c, s, h){ const F = F0(c), o = [];
    if(num(F.dShots) < 3 && num(F.bolts) + num(F.mbolts) > 0){ if(num(F.bolts) > 0) o.push([`Shoot a bolt (shot ${num(F.dShots) + 1} of 3)`, [fn('deerShot', {m:0})]]); if(num(F.mbolts) > 0) o.push([`Shoot a magic bolt (+1 Skill; shot ${num(F.dShots) + 1} of 3)`, [fn('deerShot', {m:1})]]); }
    o.push([num(F.dShots) ? 'Stop shooting' : 'Do not shoot', [fn('deerEnd')]]); return [ch(`Hits so far: ${num(F.dHits)}. Two hits kill a deer.`, ...o)]; },
  deerShot(c, s, h){ const F = F0(c); F.dShots = num(F.dShots) + 1; if(s.m) F.mbolts = num(F.mbolts) - 1; else F.bolts = num(F.bolts) - 1; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.sk) + (s.m ? 1 : 0);
    h.rec('Shoot at a deer: two dice against your Skill', r, 6, 0, ok ? 'Hit' : 'Miss'); if(ok) F.dHits = num(F.dHits) + 1; h.say(c, `${t}: ${ok ? 'a hit' : 'a miss'}.`); return [fn('deerAsk')]; },
  deerEnd(c, s, h){ const F = F0(c), k = num(F.dHits) >= 2; if(k){ F.bolts = Math.min(10, num(F.bolts) + num(F.dShots)); h.say(c, 'You kill a deer and get your bolts back.'); } return [to(k ? 312 : 190)]; },
  bolts2(c, s, h){ F0(c).mbolts = num(F0(c).mbolts) + 2; h.say(c, 'Two magic crossbow bolts: each +1 Skill when fired, once.'); return []; },
  helm(c, s, h){ const F = F0(c); F.helmN = num(F.helmN);
    return [ch(`Grab the helm (try ${F.helmN + 1} of 3)? Two dice plus 2 against your Skill; a miss gives the guard a free strike (\u22122 Stamina).`, ['Try to grab it', [fn('helmTry')]], ['Fight him normally', [to(159)]])]; },
  helmTry(c, s, h){ const F = F0(c), r = h.roll(2), t = r[0] + r[1] + 2, ok = t <= num(c.sk); h.rec('Grab the helm: two dice plus 2', r, 6, 2, ok ? 'Success' : 'Failure'); F.helmN = num(F.helmN) + 1;
    if(ok){ delete F.helmN; return [to(286)]; } const o = [st(-2, 'the guard\u2019s free strike')]; if(F.helmN >= 3){ delete F.helmN; o.push(note('Three tries: you cannot grab it.'), to(159)); } else o.push(fn('helm')); return o; },
  handItem(c, s, h){ const it = inv(c).filter(x => x !== 'Iron Key' && x !== 'Jesper'); const w = [c.sorW].concat(c.sorWs || []).filter(Boolean).map(x => x.n);
    const o = it.concat(w).map(x => [x, [x === 'Metal Torch' ? flag('handTorch') : unflag('handTorch'), note(`You hold the ${x} ready.`), to(280)]]); o.push(['Nothing', [unflag('handTorch'), to(280)]]);
    return [ch('Which item will you hold ready in your other hand?', ...o)]; },
  amulet(c, s, h){ return [ch('The Silver Amulet: turn to the number of its rays.', ['Turn to 29 (twenty-nine rays)', 29])]; },
  giveBook(c, s, h){ const o = []; if(hasI(c, 'Book of 330 Incantations') && (h.test(c, 'seen:84') || h.test(c, 'seen:338')) && !h.test(c, 'seen:330')) o.push(['Give the book to Kanestin (turn to 330)', 330]); if(!o.length) return [to(s.back)]; o.push(['Go elsewhere in the ruins', s.back]); return [ch('You know where the book is wanted.', ...o)]; },
  giveSphere(c, s, h){ const o = []; if(h.test(c, 'seen:131') && !h.test(c, 'seen:56') && !F0(c).noNomads) o.push(['Give the Sphere to Baalberith (Skill \u00d7 Stamina of the Mutant Scorpion: 7 \u00d7 8, turn to 56)', 56]); o.push(['Visit another area in the ruins', 4]); return [ch('The golden ball reads Hazdur.', ...o)]; },
  kanestin(c, s, h){ const b = hasI(c, 'Book of 330 Incantations');
    return [b ? ch('Kanestin wants the lost tome.', ['Give him the book (turn to 330, the number in its title)', 330], ['Attack him', 324], ['Leave and search elsewhere', 4]) : ch('Kanestin wants the lost tome.', ['Promise to help find it', 338], ['Refuse and go elsewhere', 4])]; },
  nomadGift(c, s, h){ const o = [];
    return [ch('Baalberith gives you any of: a lantern with oil, some rope, a sword, Provisions for 6 meals.', ['Take all you need', [fn('ngAll')]], ['Take nothing', []]), ch('And one magic item:', ['A Potion of Stamina', [fn('addK', {k:'potS', n:1, x:'A Potion of Stamina (restores half your Initial Stamina, rounded up).'})]], ['A fine scimitar, a Magic Sword (+1 Skill in fights)', {t:'wpnAdd', w:{n:'Baalberith\u2019s Magic Scimitar', atk:1, dmg:2, magic:true, sword:true}}]), st(4, 'a night with the nomads'), to(4)]; },
  ngAll(c, s, h){ const o = []; if(!hasI(c, 'Lantern')) o.push(item('Lantern')); if(!hasI(c, 'Rope')) o.push(item('Rope')); if(!h.test(c, 'w:sword')) o.push({t:'wpnAdd', w:SWORD}); o.push(prov(6)); return o; },
  addK(c, s, h){ const F = F0(c); F[s.k] = num(F[s.k]) + num(s.n); if(s.x) h.say(c, s.x); return []; },
  nomadFood(c, s, h){ return [fn('provBuy', {p:1, per:2, lim:'nom', limN:10}), to(4)]; },
  camel(c, s, h){ const o = []; if(!hasI(c, 'Camel') && num(c.gold) >= num(s.p)) o.push([`Buy the camel for ${s.p} Gold Pieces (stabled until you leave)`, [gold(-num(s.p)), item('Camel'), note('A camel: 12 more Provisions in its saddle-bags.'), fn('camel', s)]]);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch(s.p === 13 ? 'Bokhannon comes down to 13 Gold Pieces. You may come back and buy it later.' : 'The camel costs 18 Gold Pieces.', ...o)]; },
  bokhannon(c, s, h){ const o = []; if(!hasI(c, 'Riverboat Ticket') && num(c.gold) >= 10) o.push(['Buy passage on the riverboat to Rahasta (10 Gold Pieces)', [gold(-10), item('Riverboat Ticket'), fn('bokhannon')]]);
    if(!hasI(c, 'Camel')) o.push(['Buy the camel (18 Gold Pieces)', [to(379)], 'gold>=18']); if(!hasI(c, 'Camel') && h.test(c, 'seen:121')) o.push(['Buy the camel at the haggled price (13 Gold Pieces)', [to(121)], 'gold>=13']);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch('Bokhannon\u2019s Stables and Travel Shop.', ...o)]; },
  ali(c, s, h){ const F = F0(c), o = [], buy = (lab, p, steps, cond) => { if(num(c.gold) >= p && cond) o.push([`${lab} (${p} Gold Piece${p > 1 ? 's' : ''})`, [gold(-p), ...steps, ...(p > 2 && !hasI(c, 'Waterskin') ? [item('Waterskin')] : []), fn('ali')]]); };
    buy('Backpack', 2, [item('Backpack'), item('Waterskin')], !hasI(c, 'Backpack')); buy('Crossbow', 4, [item('Crossbow'), N(1)], !hasI(c, 'Crossbow')); buy('Five crossbow bolts', 1, [fn('addK', {k:'bolts', n:5})], num(F.bolts) <= 5);
    buy('Lantern with oil', 4, [item('Lantern')], !hasI(c, 'Lantern')); buy('Leather armor with shield', 8, [item('Leather Armor and Shield'), N(1)], !hasI(c, 'Leather Armor and Shield')); buy('Sword', 5, [{t:'wpnAdd', w:SWORD}, N(1)], !h.test(c, 'w:sword'));
    const sw = [c.sorW].concat(c.sorWs || []).filter(w => w && w.n === 'Sword').length; if(sw) o.push(['Sell a sword (3 Gold Pieces)', [{t:'wDrop', n:'Sword'}, gold(3), fn('ali')]]); if(hasI(c, 'Lantern')) o.push(['Sell a lantern (2 Gold Pieces)', [drop('Lantern'), gold(2), fn('ali')]]);
    o.push(['More shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch(`Ali Haji-Sheikh\u2019s Weapons Store. Bolts carried: ${num(F.bolts)} (up to 10).`, ...o)]; },
  hotsalt(c, s, h){ const F = F0(c), o = [], b = (lab, k, p) => { if(num(F[k]) < 2 && num(c.gold) >= p) o.push([`${lab} (${p} Gold Pieces)`, [gold(-p), fn('addK', {k, n:1}), fn('hotsalt')]]); };
    b('A bag of medicinal herbs', 'herbs', 2); b('A bag of preservative spices', 'spice', 2); b('A Potion of Healing (restores 5 Stamina)', 'potH', 4);
    o.push(['Continue shopping', [to(384)]], ['Go elsewhere in town', [out(c)]]); return [ch('Hotsalt the Herbalist: up to two of each.', ...o)]; },
  suki(c, s, h){ const F = F0(c), o = []; const first = !F.sukiIn; if(first){ F.sukiIn = 1; F.sukiN = 0; }
    const b = (lab, p, steps, cond, inf) => { o.push([`Read about the ${lab} (turn to ${inf})`, [to(inf)]]); if(cond && num(c.gold) >= p) o.push([`Buy the ${lab} (${p} Gold Pieces${num(F.sukiN) === 1 ? ', 2 off for a second item' : ''})`, [gold(-p), ...steps, fn('sukiBuy'), fn('suki')]]); };
    b('Luck Ring', 6, [item('Luck Ring')], !hasI(c, 'Luck Ring'), 207); b('Potion of Stamina', 7, [fn('addK', {k:'potS', n:1})], true, 69); b('Ring of Endurance', 9, [item('Ring of Endurance')], !hasI(c, 'Ring of Endurance'), 340); b('Boots of Stealth', 12, [item('Boots of Stealth')], !hasI(c, 'Boots of Stealth'), 222);
    o.push(['Continue shopping', [unflag('sukiIn'), to(384)]], ['Go elsewhere', [unflag('sukiIn'), out(c)]]); return first ? [N(1), ch('Sukifiri\u2019s Magic Shop.', ...o)] : [ch('Sukifiri\u2019s Magic Shop.', ...o)]; },
  sukiBuy(c, s, h){ const F = F0(c); F.sukiN = num(F.sukiN) + 1; if(F.sukiN === 2){ c.gold = num(c.gold) + 2; h.say(c, 'Two items this visit: Suki knocks 2 Gold Pieces off.'); } return []; },
  shops(c, s, h){ const F = F0(c);
    return [ch('The shops of Ashkyos.', ['Food shops', 33], ['Bokhannon\u2019s Stables and Travel Shop', 150], ['Ali Haji-Sheikh\u2019s Weapons Store', 91], ['Hotsalt the Herbalist', 195], ['Sukifiri\u2019s Magic Shop', 275], [F.shopTo ? 'Finish your last-minute shopping' : 'Leave the shops', [out(c)]])]; },
  town(c, s, h){ const F = F0(c); F.town = 1; if(noto(c) >= 8) return [note(`Your NOTORIETY is ${noto(c)}: you must leave Ashkyos at once.`), to(243)];
    return [ch('Where in Ashkyos will you go?', ['The shops', 384], ['The warehouses', 185], ['Entertainer\u2019s Square', 53], ['The markets', 126, '!f:noMarket'], ['The docks', 5], ['The infamous Old Quarter', 26], ['Leave the city', 243])]; },
  ruins(c, s, h){ const F = F0(c), A = ['Ruined Senate House (NW)', 42], o = [];
    const area = (lab, n, cond) => { if(cond) o.push([lab, n]); };
    area('Ruined Senate House (NW)', 42, !h.test(c, 'seen:42')); area('Back to the Senate House stairs, with a light', 85, F.sen106 && h.test(c, 'has:Lantern|light') && !h.test(c, 'seen:85'));
    area('Ruined houses (W)', 155, !h.test(c, 'seen:155')); area('Old Temple (SSW)', 321, !h.test(c, 'seen:321')); area('Mausoleum (S)', 109, !h.test(c, 'seen:109')); area('Warehouses (SE)', 146, !h.test(c, 'seen:146'));
    area('Ruined Coliseum (E/SE)', 356, !h.test(c, 'seen:356')); area('Nomad camp (E and NE)', 398, !F.noNomads && !h.test(c, 'seen:56'));
    if(F.pits) o.push(['Enter the Chaos Pits (173)', 173]);
    if(hasI(c, 'Book of 330 Incantations') && (h.test(c, 'seen:84') || h.test(c, 'seen:338')) && !h.test(c, 'seen:330')) o.push(['Give the book to Kanestin (330)', 330]);
    if(hasI(c, 'Sacred Sphere of Hazdur') && h.test(c, 'seen:131') && !h.test(c, 'seen:56') && !F.noNomads) o.push(['Give the Sphere to Baalberith (56)', 56]);
    if(!o.length) return [end('fail', 'You have searched every part of the ruins without finding the way into the Chaos Pits.')];
    return [ch('The ruins of Kabesh: each area may be visited once.', ...o)]; },
  secs(c, s, h){ const F = F0(c), key = 'secs' + s.to; if(F[key] == null) F[key] = num(s.s); const left = num(F[key]), o = [];
    const use = (lab, t, steps, cond) => { if(cond && left >= t) o.push([`${lab} (${t} seconds)`, [fn('secsUse', {k:key, dt:t}), ...steps, fn('secs', s)]]); };
    const jump = (lab, t, n, cond) => { if(cond && left >= t) o.push([`${lab} (${t} seconds)`, [fn('secsUse', {k:key, dt:t}), to(n)]]); };
    use(num(c.prov) > 0 ? 'Eat a meal of Provisions' : 'Eat a meal from the table', 30, [num(c.prov) > 0 ? prov(-1) : note('You eat from the table.'), st(4, 'a hasty meal')], true);
    use('Drink a Potion of Healing', 10, [fn('drink', {k:'potH'})], num(F.potH) > 0); use('Drink a Potion of Stamina', 10, [fn('drink', {k:'potS'})], num(F.potS) > 0);
    use('Use the Luck Ring', 10, [fn('luckRing')], hasI(c, 'Luck Ring')); use('Draw a charge from the Moon Sword', 10, [fn('moonDraw')], num(F.moon) > 0);
    if(!s.mage){ use('Gulp down a goblet of wine', 10, [st(4, 'a goblet of wine')], true); jump('Leaf through the magical book: 330 divided by 3', 30, 110, hasI(c, 'Book of 330 Incantations')); }
    else { jump('Read the magical book', 30, 149, hasI(c, 'Book of 330 Incantations')); jump('Take a ring from Shanzikuul\u2019s hand', 10, 50, !F.shanRing); jump('Run like the wind out of here', 30, 90, true); jump('Retrieve the Staff of Power', 30, 147, true); jump('Take the amulet from Shanzikuul\u2019s neck', 10, 120, !hasI(c, 'Dull Amulet')); }
    o.push([left > 0 ? 'Do nothing more' : 'Your time is up', [to(s.to)]]); return [ch(`You have ${left} seconds left.`, ...o)]; },
  secsUse(c, s, h){ F0(c)[s.k] = num(F0(c)[s.k]) - num(s.dt); return []; },
  provCap(c, s, h){ return []; },
  bribe(c, s, h){ return [dz('b350', '1d6', 'Roll one die, rolling again on a 1: the Gold Pieces they demand'), fn('bribeB')]; },
  bribeB(c, s, h){ const F = F0(c), v = num(F.b350); if(v === 1) return [note('A 1: roll again.'), fn('bribe')];
    return [ch(`They want ${v} Gold Pieces.`, ['Pay them', [gold(-v), flag('rahLeave'), ch('You must leave Rahasta at once.', ['Buy food first (54)', 54], ['Leave for Kabesh (114)', 114])], `gold>=${v}`], ['You cannot or will not pay', [to(371)]])]; },
  oneAct(c, s, h){ h.say(c, 'You have time for one quick action, such as drinking a potion, but not a meal.'); return []; },
  tri(c, s, h){ F0(c).tri = {foes:s.foes.map(x => ({n:x.n, sk:x.sk, st:x.st})), ally:s.ally || null, win:s.win, rnd:0}; return [fn('triR')]; },
  triR(c, s, h){ const T = F0(c).tri, live = T.foes.filter(x => x.st > 0); if(!live.length) return [fn('triNext')]; T.rnd++;
    const yr = h.roll(2), ys = mySk(c), you = yr[0] + yr[1] + ys, tgt = live[0]; h.rec(`Attack round ${T.rnd}`, yr, 6, ys, '', {you, name:tgt.n});
    const all = [{w:'you', a:you}].concat(live.map(x => { const r = h.roll(2); return {w:x, a:r[0] + r[1] + num(x.sk)}; })); if(T.ally && T.ally.st > 0){ const r = h.roll(2); all.push({w:'ally', a:r[0] + r[1] + num(T.ally.sk)}); }
    const top = Math.max(...all.map(x => x.a)), best = all.filter(x => x.a === top), txt = all.map(x => `${x.w === 'you' ? 'you' : x.w === 'ally' ? T.ally.n : x.w.n} ${x.a}`).join(', ');
    T.last = null;
    if(best.length > 1) h.say(c, `Round ${T.rnd}: ${txt}. The highest is tied: no one is hurt.`);
    else if(best[0].w === 'you'){ const d = myHit(c); tgt.st -= d; T.last = {t:'hit', x:T.foes.indexOf(tgt), d}; h.say(c, `Round ${T.rnd}: ${txt}. You are highest: you wound ${tgt.n}, \u2212${d}, Stamina ${Math.max(0, tgt.st)}.`); }
    else if(best[0].w === 'ally'){ tgt.st -= 2; h.say(c, `Round ${T.rnd}: ${txt}. ${T.ally.n} is highest and wounds ${tgt.n}, \u22122, Stamina ${Math.max(0, tgt.st)}.`); }
    else { h.chg(c, 'st', -2, {quiet:true}); T.last = {t:'wound'}; h.say(c, `Round ${T.rnd}: ${txt}. ${best[0].w.n} is highest and wounds you, \u22122, Stamina ${num(c.st)}.`); }
    return [fn('triNext')]; },
  triNext(c, s, h){ const T = F0(c).tri; if(num(c.st) <= 0) return [end('dead', 'You fall in the fight.')];
    if(!T.foes.some(x => x.st > 0)){ const w = T.win; F0(c)._foeSt = 0; delete F0(c).tri; return [note('You win the fight.'), to(w)]; }
    if(T.last && !T.last.luck && num(c.lk) > 0) return [ch(T.last.t === 'hit' ? 'Test your Luck on that wound?' : 'Test your Luck on that blow?', ['Test your Luck', [fn('triLuck')]], ['Fight on', [fn('triR')]])];
    return [fn('triR')]; },
  triLuck(c, s, h){ const T = F0(c).tri, L = T.last; L.luck = 1; const r = h.roll(2), t = r[0] + r[1], ok = t <= num(c.lk); c.lk = Math.max(0, num(c.lk) - 1); h.rec('Test your Luck', r, 6, 0, ok ? 'Lucky' : 'Unlucky');
    if(L.t === 'hit'){ const x = T.foes[L.x], fist = L.d === 1; if(ok){ x.st -= fist ? 1 : 2; h.say(c, `Lucky: ${fist ? 'the punch does 2 in all' : 'a severe wound, 2 more'}. ${x.n} Stamina ${Math.max(0, x.st)}.`); } else { x.st += 1; h.say(c, `Unlucky: ${fist ? 'the punch glances off' : 'only a graze'}. ${x.n} Stamina ${x.st}.`); } }
    else { if(ok){ c.st = num(c.st) + 1; h.say(c, `Lucky: you take 1 less. Stamina ${c.st}.`); } else { h.chg(c, 'st', -1, {quiet:true}); h.say(c, `Unlucky: 1 more lost. Stamina ${c.st}.`); } }
    return [fn('triNext')]; },
  necAlly(c, s, h){ const F = F0(c); return [fn('tri', {foes:[{n:'Necromancer', sk:10, st:F.necSt == null ? 15 : num(F.necSt)}], ally:{n:'Your unseen helper', sk:10, st:99}, win:'177'})]; },
  necHit(c, s, h){ const F = F0(c); F.necSt = num(F.necSt) - num(s.n); h.say(c, `The black blade wounds the Necromancer: \u2212${s.n}, Stamina ${Math.max(0, F.necSt)}.`); return [to(F.necSt <= 0 ? s.dead : s.live)]; },
  nec32(c, s, h){ const F = F0(c), o = {key:'nec', win:156}; if(F.necClaw){ o.skMod = -1; o.postRound = 'claw'; o.note = 'The spectral hand: \u22121 Skill, and a die each round'; } if(!F.nec372){ o.lowSt = 4; o.lowTo = [fn('foeKeep', {k:'necSt'}), to(372)]; }
    return [fight(foe('Necromancer', 10, F.necSt == null ? 15 : num(F.necSt)), o)]; },
  necSpell(c, s, h){ const F = F0(c); return [fight(foe('Necromancer', 10, F.necSt == null ? 15 : num(F.necSt)), {tag:'necSpell', rounds:1, postRound:'nsWho', after:[fn('foeKeep', {k:'necSt'}), fn('necSpellB')], win:[fn('foeKeep', {k:'necSt'}), to(156)], note:'First round: if he has the higher Attack Strength he casts a spell instead of striking'})]; },
  necSpellB(c, s, h){ const F = F0(c), w = F.nsWho; delete F.nsWho; if(w === 'him') return [note('He has the higher Attack Strength and casts his spell.'), to(63)]; if(w === 'you') return [note('You strike him and stop the spell.'), to(32)]; return [note('Neither is higher: he tries again.'), fn('necSpell')]; },
  necResume(c, s, h){ F0(c).nec372 = 1; return [to(32)]; },
  necCast(c, s, h){ if(num(F0(c)._foeSt) <= 0) return [to(123)]; return [fight(foe('Necromancer', 9, num(F0(c)._foeSt)), {tag:'necCast', loseRow:1, loseRowTo:217, win:123, note:'If he has the higher Attack Strength in any round, he casts his spell'})]; },
  footpad2(c, s, h){ const F = F0(c), d = F.footSt == null ? 0 : 6 - num(F.footSt); if(d > 0) h.say(c, `Your bolts have already taken ${d} from him.`); return [fight(foe('Footpad', 8, 7 - d), {win:118})]; },
  xbowFight(c, s, h){ const F = F0(c); if(F.footSt == null) F.footSt = 6; return [fn('xbowAsk')]; },
  xbowAsk(c, s, h){ const F = F0(c), o = []; if(num(F.bolts) > 0) o.push(['Shoot a bolt (one Attack Round)', [fight(foe('Footpad', 7, num(F.footSt)), {tag:'xbow', rounds:1, onWound:'dart6', after:[fn('foeKeep', {k:'footSt'}), fn('xbowBolt0'), fn('xbowAsk')], win:[fn('xbowBolt0'), to(118)]})]]);
    o.push(['Charge up the stairs with your sword', [to(374)]]); return [ch(`The blowgun user (Stamina ${num(F.footSt)}). Bolts left: ${num(F.bolts)}.`, ...o)]; },
  shan(c, s, h){ const F = F0(c), o = {key:'shan'}; if(F.shan68){ o.win = 349; } else { o.lowFoe = 2; o.lowFoeTo = [fn('foeKeep', {k:'shanSt'}), to(306)]; o.win = [to(306)]; }
    return [fight(foe('Shanzikuul', 13, F.shan68 ? num(F.shanSt) : 16), o)]; },
  shanBack(c, s, h){ const F = F0(c); F.shan68 = 1; F.shanSt = num(F.shanSt) + 6; h.say(c, `Shanzikuul has healed himself: Stamina ${F.shanSt}. If you win, turn at once to 349.`); return [to(289)]; },
  shanAmulet(c, s, h){ return [dz('sa1', '2d6', 'Your Attack Strength: two dice plus your Skill'), dz('sa2', '2d6', 'Shanzikuul\u2019s: two dice plus his Skill'), fn('shanAmuletB')]; },
  shanAmuletB(c, s, h){ const F = F0(c), y = num(F.sa1) + mySk(c), m = num(F.sa2) + 13 - (F.shanRing ? 2 : 0); h.say(c, `You ${y}, Shanzikuul ${m}.`); if(y > m) return [to(349)]; if(m > y) return [to(3)]; return [note('Equal: roll again.'), fn('shanAmulet')]; },
  demon(c, s, h){ const F = F0(c); const ds = F.demonSt == null ? 8 : num(F.demonSt); if(F.demonHit && ds <= 0) return [to(230)]; if(F.demonHit) return [fight(foe('Fire Demon', 10, ds), {postRound:'fire', win:230, note:'Its breath: roll a die each round'})];
    return [fight(foe('Fire Demon', 10, 10), {postRound:'fire', winRow:1, winRowTo:[fn('foeKeep', {k:'demonSt'}), to(137)], win:[fn('foeKeep', {k:'demonSt'}), to(137)], note:'Its breath: roll a die each round. The first time you wound it, turn to 137.'})]; },
  /* fight hooks */
  d12x2(c, st, f, r, h){ if(!r) return {label:'Roll one die: on a 1 or 2 the wound is doubled', n:1}; if(r[0] <= 2){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `${r[0]}: double damage, 2 more. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the usual wound.`); },
  dagger(c, st, f, r, h){ if(!r) return {label:'Roll one die: on 4 to 6 the dagger does only 1', n:1}; if(r[0] >= 4){ c.st = num(c.st) + 1; h.say(c, `${r[0]}: only 1 point. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the full 2 points.`); },
  dart6(c, st, f, r, h){ if(!r) return {label:'Roll one die: on a 6 the dart is poisoned', n:1}; if(r[0] === 6) return {end:[fn('foeKeep', {k:'footSt'}), fn('xbowBolt0'), to(67)]}; h.say(c, `${r[0]}: the little dart costs you only 1 point.`); },
  claw(c, st, f, r, h){ if(!r) return {label:'Roll one die for the spectral claw: 1 to 3 costs 1 Stamina', n:1}; if(r[0] <= 3){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${r[0]}: the claw\u2019s pain, \u22121. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: you bear the pain.`); },
  fire(c, st, f, r, h){ if(!r) return {label:'Roll one die for the Demon\u2019s breath: 1 to 4 burns you for 2', n:1}; if(r[0] <= 4){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, `${r[0]}: its fiery breath, \u22122. Stamina ${num(c.st)}.`); } else h.say(c, `${r[0]}: the breath misses.`); },
  bitF(c, st, f, r, h){ F0(c).bitten = 1; },
  sq1(c, st, f, r, h){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `The squeeze: \u22121 Stamina, ${num(c.st)}.`); },
  nsWho(c, st, f, r, h){ const a = f.as; if(!a) return; const m = Math.max(...Object.values(a.them)); F0(c).nsWho = a.you > m ? 'you' : m > a.you ? 'him' : 'tie'; },
  fx(c, st, f, H){ const L = f.last, x = L && f.foes.find(y => y.id === L.id);
    if(L && L.t === 'hit' && x){ if(!L.luck) f._fx = {id:x.id, st:x.st}; else if(!L.fx && L.d === 1 && f._fx && f._fx.id === x.id && x.st === f._fx.st - 2){ x.st += 1; L.fx = 1; H.say(c, 'Bare fists: a Lucky punch does 2 in all, so 1 of that comes back.'); } }
    if(st.lowFoe != null && f.foes.some(y => y.st <= st.lowFoe) ) return st.lowFoeTo; }
};
fnx.xbowBolt0 = (c, s, h) => { const F = F0(c); F.bolts = Math.max(0, num(F.bolts) - 1); return []; };
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), note('You start with nothing but the clothes you stand up in: no weapon, armor, Provisions or Gold.'), fn('skPick'));
const book0 = {id:'ff:41', sys:'ff', title:'Master of Chaos', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:0, gold0:0, eatAny:4, potion:false, w0:null, kit:[],
  fnDice:{triR:(c, st) => ['Roll the dice for this Attack Round (two dice for each fighter)', 2, ''], spikes:(c, st) => ['Roll two dice: does the spike hit?', 2, ''], helmTry:(c, st) => ['Roll two dice plus 2 to grab the helm', 2, ''], deerShot:(c, st) => ['Roll two dice: do you hit?', 2, ''], r3:(c, st) => [st.q, 3, ''], moonDraw:(c, st) => ['Roll one die plus 1 for the charge', 1, ''], luckRing:(c, st) => ['Roll one die for the Luck Ring', 1, ''], triLuck:(c, st) => ['Test your Luck', 2, '']},
  kitText:'You begin with nothing at all: you must find, earn or steal a weapon, armor, Provisions and Gold in Ashkyos. Before the first section you choose three of the six Skills.',
  startLine:'A galley-slave on the Diablo, you must escape, equip yourself in Ashkyos and take the Staff of Power from Shanzikuul, the Master of Chaos.',
  noWeapon:c => 0,
  bareLabel:'bare fists <small>(a punch wounds for 1)</small>',
  weapon:c => c.sorW ? c.sorW.n : 'Bare fists',
  begin(c){ const F = F0(c); F.noto = noto(c); F.bolts = num(F.bolts); },
  fightStart(c, st, f){ if(!st.onRound) st.onRound = 'fx'; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(!armorOn(c)) v -= 2; if(F.tipsy) v -= 1; const w = curW(c); if(w && w.capInit && w.atk && num(c.skI) >= 11) v -= (num(c.sk) + 1) - Math.min(num(c.sk) + 1, Math.max(num(c.sk), num(c.skI))); return v; }
    if(kind === 'dmg'){ if(st.tag === 'ball' || st.tag === 'xbow') return 2; return curW(c) ? v : 1; }
    if(kind === 'foe'){ if(x && x.n === 'Shanzikuul' && F.shanRing) return v - 2; return v; }
    if(kind === 'foeDmg'){ if(st.tag === 'pois3' && x && x.wins < 3) return 4; if(st.tag === 'priest3' && x && x.wins < 3) return 3; if(st.tag === 'xbow') return 1; if((st.tag === 'necSpell' || st.tag === 'necCast')) return 0; return v; }
    return v; },
  onEnter(c, id){ const F = F0(c), n = parseInt(id, 10), o = [];
    if([220, 175, 184, 48, 233, 301, 86, 353, 287, 377, 89].includes(n)) delete F.tipsy;
    const x = capProv(c); if(x) o.push(note(`You cannot carry more than ${provMax(c)} Provisions: ${x} left behind.`));
    if(n === 66) F.shopTo = '388';
    if(n === 388) delete F.shopTo;
    return o; },
  anyOpts(c){ if(c.g && c.g.fight) return []; const F = F0(c), o = [];
    if(num(F.potH) > 0) o.push(['Drink a Potion of Healing (+5 Stamina)', [fn('drink', {k:'potH'})]]);
    if(num(F.potS) > 0) o.push(['Drink the Potion of Stamina (half your Initial Stamina)', [fn('drink', {k:'potS'})]]);
    if(num(F.brandy) > 0) o.push(['A nip of brandy (+4 Stamina)', [fn('drink', {k:'brandy'})]]);
    if(num(F.moon) > 0) o.push(['Draw a charge from the Moon Sword', [fn('moonDraw')]]);
    if(hasI(c, 'Luck Ring')) o.push(['Use the Luck Ring', [fn('luckRing')]]);
    return o; },
  test(c, t){ const F = F0(c);
    if(t === 'iron') return hasI(c, 'Iron Key') || hasI(c, 'Iron Ring');
    if(t === 'light') return !!F.light;
    if(t === 'magic') return magicW(c);
    if(t === 'saffron') return hasI(c, 'Saffron (240 grammes)'); },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [['Skills', SKL.filter(([k]) => F[k]).map(x => x[1]).join(', ') || 'not chosen yet'], ['NOTORIETY', String(noto(c))]];
    if(!armorOn(c)) r.push(['Armor', 'none: Skill \u22122 in fights']);
    if(num(F.bolts) || num(F.mbolts)) r.push(['Crossbow bolts', `${num(F.bolts)}${num(F.mbolts) ? ` and ${num(F.mbolts)} magic` : ''}`]);
    const k = [['potH', 'Potions of Healing'], ['potS', 'Potions of Stamina'], ['herbs', 'bags of medicinal herbs'], ['spice', 'bags of preservative spices'], ['brandy', 'nips of brandy'], ['moon', 'Moon Sword charges']].filter(([x]) => num(F[x]) > 0).map(([x, n]) => `${num(F[x])} ${n}`);
    if(k.length) r.push(['Also', k.join(', ')]); if(F.mark) r.push(['Mark', 'the Mark of the Death Stealer on your forehead']);
    return r; }
};
window.BOOKS.ff41 = book0;
})();
