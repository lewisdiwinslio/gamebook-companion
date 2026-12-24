const TOOLS = [I.axe, I.saw, I.bore, I.glow];
const SWORD = {n:'Sword', atk:0, dmg:2, sword:true, edge:true};
const hasI = (c, n) => inv(c).includes(n);
const nPearls = c => inv(c).filter(x => x === I.pearl).length;
const RULINGS = [];
const fnx = {
  stTo1(c, s, h){ c.st = 1; h.say(c, 'Your Stamina is down to 1.'); return []; },
  cyrano(c, s, h){ const out = [];
    if(s.pay){ const P = []; if(hasI(c, I.pearl)) P.push(['Pay 1 Black Pearl', [drop(I.pearl)]]); if(num(c.gold) >= 2) P.push(['Pay 2 Gold Pieces', [pay(2)]]); if(P.length > 1) out.push(ch('How will you pay Cyrano?', ...P)); else if(P.length) out.push(...P[0][1]); }
    out.push(fn('cyranoSt')); if(!c.sorW) out.push({t:'wpn', w:SWORD, keep:true}, note('Cyrano tosses you a sword.'));
    return out; },
  cyranoSt(c, s, h){ const before = num(c.st), v = Math.max(before + 2, 10); c.st = Math.min(Math.max(v, before), Math.max(num(c.stI), v)); h.say(c, `Cyrano\u2019s drink: Stamina ${c.st}.`); return []; },
  giveSword(c, s, h){ if(!c.sorW) return [{t:'wpn', w:SWORD, keep:true}, note('He tosses you a sword.')]; return []; },
  skUp(c, s, h){ c.skI = num(c.skI) + s.n; c.sk = num(c.sk) + s.n; h.say(c, `Skill ${c.sk}, Initial Skill ${c.skI}.`); return []; },
  skFull(c, s, h){ c.sk = num(c.skI); return []; },
  stUp(c, s, h){ c.stI = num(c.stI) + s.n; c.st = s.full ? c.stI : num(c.st) + s.n; h.say(c, `Stamina ${c.st}, Initial Stamina ${c.stI}.`); return []; },
  lkUp(c, s, h){ c.lkI = num(c.lkI) + s.n; c.lk = c.lkI; h.say(c, `Luck ${c.lk}, Initial Luck ${c.lkI}.`); return []; },
  halfSt(c, s, h){ const n = Math.floor(num(c.st) / 2); c.st = num(c.st) - n; h.say(c, `You are tired: \u2212${n} Stamina. Stamina ${c.st}.`); return []; },
  hagGift(c, s, h){ return [ch('The Hag restores one score to its Initial value.', ['Your Luck', [restore(['lk'])]], ['Your Stamina', [restore(['st'])]])]; },
  hagPearls(c, s, h){ let n = 0; while(hasI(c, I.pearl)){ h.dropItem(c, I.pearl); n++; } h.say(c, `The Hag takes all ${n} of your Pearls.`); return [restore(['lk', 'st'])]; },
  cursedSword(c, s, h){ c.lkI = num(c.lkI) - 1; c.lk = Math.min(num(c.lk), c.lkI); return [{t:'wpn', w:{n:'Cursed Red Sword', atk:1, dmg:2, sword:true, edge:true}, keep:true}, note('Your Initial Luck is 1 lower; your Attack Strength is +1 with this sword.')]; },
  loseItem(c, s, h){ const L = inv(c).filter(x => !['Leather Armor'].includes(x)); if(!L.length) return [];
    return [ch('Which item do the Octopuses steal?', ...[...new Set(L)].map(x => [x, [drop(x)]]))]; },
  octopus(c, s, h){ return [prov(-2), fn('loseItem'), fn('loseItem')]; },
  stripAll(c, s, h){ c.inv = inv(c).filter(x => x === 'Leather Armor'); c.gold = 0; c.prov = 0; c.sorWs = []; h.say(c, 'They take everything but your weapon.'); return []; },
  ogreFish(c, s, h){ return [ch('The Ogre throws you a piece of fish.', ['Eat it now (4 Stamina)', [st(4, 'the fish')]], ['Keep it as a Provision', [prov(1)]])]; },
  batfeed(c, s, h){ const m = Math.min(4, num(c.prov)); const o = [];
    for(let n = 1; n <= m; n++) o.push([`Throw ${n} Provision${n > 1 ? 's' : ''}`, [prov(-n), fn('batLeft', {n:4 - n})]]);
    return [ch('How many Provisions will you throw to the Batfish?', ...o)]; },
  batLeft(c, s, h){ if(s.n <= 0) return [to(390)]; F0(c).bats = s.n; return [fn('batfight')]; },
  batfight(c, s, h){ const n = num(F0(c).bats) || 4, L = ['First', 'Second', 'Third', 'Fourth'];
    return [fight(L.slice(0, n).map(x => foe(`${x} Batfish`, 6, 4)), {win:390})]; },
  gamble(c, s, h){ const o = [];
    if(hasI(c, I.pearl)) o.push(['Wager a Black Pearl', [LK([item(I.pearl), fn('gamble')], [drop(I.pearl), fn('gamble')], 'Wager a Black Pearl: Test your Luck')]]);
    if(num(c.gold) >= 1) o.push(['Wager a Gold Piece', [LK([gold(1), fn('gamble')], [gold(-1), fn('gamble')], 'Wager a Gold Piece: Test your Luck')]]);
    o.push(['Leave the games room', [to(138)]]);
    return [ch('Will you gamble?', ...o)]; },
  toolShop(c, s, h){ const T = F0(c).toolsBought = F0(c).toolsBought || {}, P = F0(c).tsPay, o = [];
    for(const t of TOOLS){ if(T[t]) continue;
      if(P !== 'pearl' && num(c.gold) >= 2) o.push([`${t} for 2 Gold Pieces`, [pay(2), item(t), fn('toolMark', {t}), fn('toolShop')]]);
      if(P === 'pearl' && hasI(c, I.pearl)) o.push([`${t} for a Black Pearl`, [drop(I.pearl), item(t), fn('toolMark', {t}), fn('toolShop')]]); }
    o.push(['Leave', [to(150)]]); return [ch('Which fish will you buy?', ...o)]; },
  toolMark(c, s, h){ (F0(c).toolsBought = F0(c).toolsBought || {})[s.t] = 1; return []; },
  toolsLeft(c, s, h){ const o = []; for(const t of [I.bore, I.axe, I.glow]) if(!F0(c)['tl' + t]) o.push([`Take the ${t}`, [item(t), flag('tl' + t), fn('toolsLeft')]]);
    o.push(['Go on', [to(150)]]); return [ch('Three fish remain.', ...o)]; },
  reroll(c, s, h){ return [{t:'dice', d:'1d6', k:'rsk', q:'Re-roll your Skill: one die + 6'}, {t:'dice', d:'2d6', k:'rst', q:'Re-roll your Stamina: two dice + 12'}, {t:'dice', d:'1d6', k:'rlk', q:'Re-roll your Luck: one die + 6'}, fn('rerollSet')]; },
  rerollSet(c, s, h){ const F = F0(c); c.skI = c.sk = num(F.rsk) + 6; c.stI = c.st = num(F.rst) + 12; c.lkI = c.lk = num(F.rlk) + 6; h.say(c, `Your new scores: Skill ${c.sk}, Stamina ${c.st}, Luck ${c.lk}.`); return []; },
  pearlArmy(c, s, h){ const n = nPearls(c) - nPearls(c) % 2;
    for(let i = 0; i < n; i++) h.dropItem(c, I.pearl);
    if(n >= 8) return [note(`You throw down ${n} Pearls.`), to(236)];
    if(n === 6) return [note('You throw down 6 Pearls.'), to(51)];
    if(n === 4) return [note('You throw down 4 Pearls.'), to(274)];
    if(n === 2) return [note('You throw down 2 Pearls.'), to(313)];
    return [note('You have no pair of Pearls to throw.'), to(47)]; },
  charmUse(c, s, h){ const F = F0(c); F.charm = num(F.charm) - 1; if(F.charm <= 0){ h.dropItem(c, 'Lucky Charm'); h.say(c, 'The Lucky Charm vanishes.'); } return []; },
  charmGet(c, s, h){ F0(c).charm = s.n; return []; },
  /* fights */
  horror(){},
  sharkPick(c, st, f, r, h){ if(!r) return {label:'Roll one die: even, the Shark attacks you; odd, it attacks the Dolphin', n:1}; f._onYou = r[0] % 2 === 0; if(f._dol == null) f._dol = 9; h.say(c, f._onYou ? 'The Shark turns on you.' : 'The Shark turns on the Dolphin.'); },
  dolphin(c, st, f, r, h){ const x = f.foes[0]; if(!x || x.st <= 0 || num(f._dol) <= 0) return;
    if(!r) return {label:`The Dolphin (Skill 10, Stamina ${f._dol}) against the Shark: roll two dice for the Dolphin, two for the Shark`, n:4};
    const da = r[0] + r[1] + 10, sa = r[2] + r[3] + num(x.sk);
    if(da > sa){ x.st -= 2; h.say(c, `The Dolphin wounds the Shark (${da} to ${sa}). Shark Stamina ${Math.max(0, x.st)}.`); }
    else if(sa > da && !f._onYou){ f._dol -= 2; h.say(c, `The Shark wounds the Dolphin (${sa} to ${da}). Dolphin Stamina ${Math.max(0, f._dol)}.`); if(f._dol <= 0){ F0(c).dolphinDead = 1; h.say(c, 'The Dolphin is dead.'); } }
    else h.say(c, `The Dolphin and the Shark trade no blows (${da} to ${sa}).`); },
  hag(c, st, f, r, h){ if(!r) return {label:'The Sea Hag\u2019s curse: roll one die (1\u20132 Stamina, 3\u20134 Skill, 5\u20136 Luck)', n:1};
    if(r[0] >= 3 && r[0] <= 4){ c.st = num(c.st) + 2; h.chg(c, 'sk', -1, {why:'the curse'}); }
    else if(r[0] >= 5){ c.st = num(c.st) + 2; h.chg(c, 'lk', -2, {why:'the curse'}); } },
  ogreRec(c, st, f, h){ const x = f.foes[0]; if(x) F0(c).ogreSt = Math.max(0, x.st); },
  ogre109(c, s, h){ const o = F0(c).ogreSt; const n = o!=null ? Math.min(18, o + 4) : 18; return [note(o!=null ? `The Ogre has recovered 4 Stamina since your last fight: it has ${n}.` : 'The Ogre is fresh.'), fight(foe('Sea Ogre', 7, n), {win:163})]; },
  relay(c, st, f, h){ const F = F0(c), live = f.foes.filter(x => x.st > 0), Q = F.relayQ || [];
    if(live.length < 2 && Q.length){ const next = Q.shift(); F.relayQ = Q; const foes = live.map(x => foe(x.n, x.sk, x.st)).concat([foe(next[0], next[1], next[2])]);
      h.say(c, `${next[0]} steps up to take his comrade\u2019s place.`);
      return [fight(foes, {mode:'all', onRound:'relay', win:st.win, note:st.note})]; } },
  relayStart(c, s, h){ F0(c).relayQ = [['Third Pirate', 8, 14], ['Fourth Pirate', 9, 12], ['Captain Bloodaxe', 11, 12]]; return []; }
};
const fnDice = {};
const book0 = {id:'ff:19', sys:'ff', title:'Demons of the Deep', series:'Fighting Fantasy', start:'start', S, fn:fnx, fnDice, rulings:RULINGS, eatAny:4, potion:false,
  kit:['Leather Armor', 'Bag'], gold0:0,
  kitText:'You start with a sword, leather armor and a bag holding Provisions for ten meals. There is no potion in this book.',
  startLine:'You are thrown overboard from the Troll.',
  noWeapon:c => -3, bareLabel:'bare hands <small>(\u22123 Attack Strength until you find a weapon)</small>',
  test(c, t){ const F = F0(c);
    if(t === 'tool') return TOOLS.some(x => hasI(c, x));
    if(t === 'trap3') return num(F.trap) <= num(c.st);
    if(t === 'cyranoPay') return hasI(c, I.pearl) || num(c.gold) >= 2;
    if(t === 'charm') return hasI(c, 'Lucky Charm') && num(F.charm) > 0; },
  use:{
    'Healing Potion':{fight:false, x:'You drink the Healing Potion', fn:(c, h) => { c.st = num(c.stI); h.dropItem(c, 'Healing Potion'); }},
    'Potion of Fortune':{fight:false, x:'You drink the Potion of Fortune', fn:(c, h) => { c.lkI = num(c.lkI) + 1; c.lk = c.lkI; h.dropItem(c, 'Potion of Fortune'); }}
  },
  fightStart(c, st, f, h){ const F = F0(c);
    if(st.kraken){ const x = f.foes[0]; if(F.krak4){ x.st -= 4; delete F.krak4; } if(F.krak10){ x.st -= 10; x.sk -= 2; delete F.krak10; } } },
  fightWon(c, st, h){ const f = c.g.fight; if(st.ringFight && F0(c).ringA && f && f.lost > 1){ h.dropItem(c, I.ring); h.say(c, 'Your ring has spent its virtue and vanishes.'); } delete F0(c).ringA; },
  fightActs(c, st, f){ const A = [], x = f.foes.find(y => y.st > 0);
    if(x && hasI(c, 'Swiftstinger')) A.push({label:`Throw Swiftstinger at ${x.n} (it hits for 10 Stamina; you win this round)`, noRoll:true, run:(c, f, r, h) => { x.st -= 10; h.dropItem(c, 'Swiftstinger'); f.rnd++; h.say(c, `Swiftstinger strikes ${x.n}: \u221210, Stamina ${Math.max(0, x.st)}.`); }});
    const L = f.last;
    if(L && !L.luck && hasI(c, 'Lucky Charm') && num(F0(c).charm) > 0 && !st.noCharm) A.push({label:'Use the Lucky Charm on this blow instead of Testing your Luck', noRoll:true, run:(c, f, r, h) => { L.luck = true; const y = f.foes.find(z => z.id === L.id); if(L.t === 'hit'){ y.st -= 2; h.say(c, 'Lucky: a severe wound.'); } else { c.st = num(c.st) + (st.foeDmg === 3 ? 2 : 1); h.say(c, 'Lucky: the blow does less harm.'); } fnx.charmUse(c, {}, h); }});
    if(st.snakeLuck && L && !L.luck) A.push({label:'Test your Luck on this bite', n:2, run:(c, f, r, h) => { L.luck = true; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = num(c.lk) - 1; if(L.t === 'hit'){ const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 2; h.say(c, `Lucky (${t}): a severe wound.`); } else { y.st += 1; h.say(c, `Unlucky (${t}): only a graze.`); } } else if(ok){ c.st = num(c.st) + 2; h.say(c, `Lucky (${t}): the bite costs you only 1.`); } else { c.st = num(c.st) - 1; h.say(c, `Unlucky (${t}): the bite costs you 4.`); } }});
    if(st.hagLuck && L && !L.luck && L.t === 'hit') A.push({label:'Test your Luck on this blow', n:2, run:(c, f, r, h) => { L.luck = true; const t = r[0] + r[1], ok = t <= num(c.lk); c.lk = num(c.lk) - 1; const y = f.foes.find(z => z.id === L.id); if(ok){ y.st -= 2; h.say(c, `Lucky (${t}): a severe wound.`); } else { y.st += 1; h.say(c, `Unlucky (${t}): only a graze.`); } }});
    if(st.clam && !f._clamFree) A.push({label:'Run your sword between the Clam\u2019s shells to free yourself (the Sea Spider hits you once: \u22122 Stamina)', noRoll:true, run:(c, f, r, h) => { f._clamFree = 1; h.say(c, 'You pry the Clam open and pull your leg free, but the Sea Spider bites you as you do.'); h.chg(c, 'st', -2, {why:'the Sea Spider'}); if((+c.st || 0) <= 0) return 'dead'; }});
    if(st.clam && f._clamFree) A.push({label:'Escape (it wounds you as you go: \u22122 Stamina)', noRoll:true, run:(c, f, r, h) => { h.chg(c, 'st', -2, {why:'escaping'}); if((+c.st || 0) <= 0) return 'dead'; return [to(222)]; }});
    return A; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'sk'){ if(hasI(c, 'Jeweled Arm-bracelets')) v += 1; if(F.dull && c.sorW && c.sorW.n === 'Sword') v -= 1; }
    if(kind === 'sk' && st.clam && f && f._clamFree) v += 2;
    if(kind === 'foe' && st.ringFight && F.ringA) v -= 3;
    return v; },
  pdfPage:(s) => s==='start' ? PG0 : PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => s==='start' ? PG0 : PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c), r = [];
    r.push(['Black Pearls', String(nPearls(c))]);
    if(hasI(c, 'Lucky Charm')) r.push(['Lucky Charm', `${num(F.charm)} use${num(F.charm) === 1 ? '' : 's'} left`]);
    if(F.dull) r.push(['Your sword', 'dulled: \u22121 Attack Strength']);
    return r; }
};
window.BOOKS.ff19 = book0;
})();
