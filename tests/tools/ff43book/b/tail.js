const RULINGS = [
  ['Resolve', 'Your RESOLVE (one die plus 5) is rolled for you as you set out. Testing it is like Testing your Luck: roll two dice, and succeed on your RESOLVE or less. A success adds 1 to it and a failure takes 1 off; it never goes below 2 or above 12. A Potion of Resolve makes your next two tests succeed without a roll, and without the point.'],
  ['Alarm Value', 'The guide keeps your Alarm Value from 0. The Shadow Cloak takes 1 off every addition of 2 or more.'],
  ['The Ring of Communing', 'It has three charges; the guide offers it only while one is left and counts each one used.'],
  ['The Ivory Spear of Qadarnai', 'Once you take it, you fight with it; it doubles the damage you do to the Undead, but not to the Skull Beast. Thrown, it can strike Mortis or Kandogor where the book says.'],
  ['Items used at any time', 'The Elixir of Lhyss, the Potions of Healing and the healing herbs are offered on any choice. So is the Charm of Disruption, as the book allows: spoken at the wrong moment it is wasted, and you go back to where you were.'],
  ['The Polished Shield', 'It takes 1 off the Skill of one undead opponent at a time: the first of them still standing.'],
  ['The quiet night (94)', 'The number of Stamina points restored is lost in the binding of this scan; the guide restores 3.'],
  ['Wrestling Baracas (167)', 'You lose 5 when he has you in a hold and you fail to break it; he loses 5 when he fails to get a hold and you succeed. Otherwise nothing happens that round.'],
  ['Lord Mortis\u2019s Stamina (250)', 'The last digit of his Stamina is lost in the binding of this scan; only a leading 2 shows. The guide gives him 20.'],
  ['Fighting Mortis bare-handed (234)', 'If the spear misses, the book says you fight him without a weapon but gives no penalty for it; the guide adds none beyond the Resolve result.'],
  ['Two at a time', 'Where only two foes can reach you at once (297, 381), the others wait, harmless, until one of the first two falls.']
];
const res = c => num(F0(c).res);
const NKEYS = ['Ivory Spear of Qadarnai'];
const undeadOf = (f) => f.foes.find(x => x.u && x.st > 0);
const fnx = {
  setup43(c, s, h){ const F = F0(c); if(F.res == null || F.resNew){ delete F.resNew; const r = h.roll(1); F.res = r[0] + 5; F.resI = F.res; h.rec('RESOLVE: one die plus 5', r, 6, 5, String(F.res)); }
    if(F.ring == null) F.ring = 3; F.alarm = num(F.alarm); h.say(c, `Your RESOLVE is ${F.res}. The Ring of Communing has ${F.ring} charges.`); return []; },
  ring(c, s, h){ const F = F0(c); F.ring = Math.max(0, num(F.ring) - 1); h.say(c, `One charge of the Ring of Communing used: ${F.ring} left.`); if(!F.ring) return [drop('Ring of Communing')]; return []; },
  resT(c, s, h){ const F = F0(c);
    if(num(F.resPot) > 0){ F.resPot--; h.say(c, `The Potion of Resolve: you succeed without a roll (${F.resPot} left).`); return s.y; }
    const r = h.roll(2), t = r[0] + r[1] + num(s.mod), ok = t <= res(c);
    h.rec(s.q || 'Test your Resolve', r, 6, num(s.mod), ok ? 'Success' : 'Failure');
    if(ok) F.res = Math.min(12, res(c) + 1); else F.res = Math.max(2, res(c) - 1);
    h.say(c, `${t} against your RESOLVE: ${ok ? 'you hold your nerve' : 'fear grips you'}. RESOLVE ${F.res}.`); return ok ? s.y : s.n; },
  res(c, s, h){ const F = F0(c); F.res = Math.max(2, Math.min(12, res(c) + num(s.n))); h.say(c, `RESOLVE ${s.n > 0 ? '+' : ''}${s.n}: ${F.res}.`); return []; },
  resI(c, s, h){ const F = F0(c); F.res = Math.max(2, Math.min(12, res(c) + num(s.n))); F.resI = num(F.resI) + num(s.n); h.say(c, `RESOLVE ${s.n > 0 ? '+' : ''}${s.n} for good: ${F.res}.`); return []; },
  resPot(c, s, h){ F0(c).resPot = num(s.n); h.say(c, `The Potion of Resolve: your next ${s.n} tests of Resolve succeed.`); return []; },
  al(c, s, h){ const F = F0(c); let n = num(s.n); if(n > 1 && h.has(c, 'Shadow Cloak')) n -= 1; F.alarm = Math.max(0, num(F.alarm) + n); h.say(c, `Alarm Value ${n >= 0 ? '+' : ''}${n}${num(s.n) > 1 && n !== num(s.n) ? ' (the Shadow Cloak muffles you)' : ''}: ${F.alarm}.`); return []; },
  alRounds(c, s, h){ return [AL(num(F0(c)._fRounds))]; },
  al355(c, s, h){ const r = h.roll(2), d = r[0] - r[1]; h.rec('Roll one die twice: the first less the second', r, 6, 0, d > 0 ? '+' + d : 'nothing'); return d > 0 ? [AL(d)] : [note('No noise carried.')]; },
  alarmRoll(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 3, F = F0(c), hit = t <= num(F.alarm); h.rec('Roll two dice and add 3, against your Alarm Value', r, 6, 3, hit ? 'Heard' : 'Unnoticed'); h.say(c, `${t} against your Alarm Value of ${num(F.alarm)}.`); return [to(hit ? 222 : 133)]; },
  alarm377(c, s, h){ const r = h.roll(2), t = r[0] + r[1] + 4, F = F0(c), hit = t <= num(F.alarm); h.rec('Roll two dice and add 4, against your Alarm Value', r, 6, 4, hit ? 'Heard' : 'Unnoticed'); h.say(c, `${t} against your Alarm Value of ${num(F.alarm)}.`); return [to(hit ? 76 : 315)]; },
  heal(c, s, h){ const g = Math.min(num(s.n), Math.max(0, num(c.stI) - num(c.st))); c.st = num(c.st) + g; h.say(c, `+${g} Stamina: ${c.st}.`); return []; },
  charm(c, s, h){ F0(c).charmFrom = String(s.from || c.g.sec); return [drop('Charm of Disruption'), to(253)]; },
  charmGo(c, s, h){ const M = {'66':69, '204':98, '245':69, '250':338, '293':84, '358':338}, f = F0(c).charmFrom, t = M[f];
    if(t) return [to(t)]; return [note('The Charm has no effect here: it is spent for nothing. You go back to where you were.'), to(f || 1)]; },
  spearW(c, s, h){ return [{t:'wpnAdd', w:{n:'Ivory Spear of Qadarnai', dmg:2, spear:true}}]; },
  halberd(c, s, h){ c.sorW = {n:'Hachiman halberd', dmg:2}; h.say(c, 'You take up the halberd and leave your old weapon.'); return []; },
  dropWeapon(c, s, h){ if(c.sorW) h.say(c, `You drop your ${c.sorW.n}.`); c.sorW = null; return []; },
  sharpen(c, s, h){ const w = c.sorW; if(w && !w.spear){ w.dmg = 3; w.n = 'Sharpened sword'; h.say(c, 'Your sword is sharpened: 3 damage a wound from now on.'); } return []; },
  rnd42(c, s, h){ return [to(num(F0(c)._fRounds) <= 7 ? 226 : 284)]; },
  skel6(c, s, h){ const F = F0(c), L = F._foeSts || [], foes = [foe('First Skeleton Warrior', 9, 8, {u:1}), foe('Second Skeleton Warrior', 9, 8, {u:1})].map((x, i) => Object.assign(x, {st:L[i] != null ? L[i] : x.st})).filter(x => x.st > 0);
    if(!foes.length) return [to(104)]; return [note('Six Attack Rounds are gone: fight on.'), fight(foes, {win:104, flee:{to:[to(159)]}})]; },
  z379(c, s, h){ return [fight([foe('First Undead Guard', 7, 9, {u:1}), foe('Second Undead Guard', 6, 10, {u:1})], {skMod:-num(s.pen), win:[K('w379')], note:num(s.pen) ? 'You are trembling: Skill \u22121 in this fight' : ''})]; },
  w379(c, s, h){ const L = c.g.lastFight || {}; return [to(num(L.lost) >= 2 ? 188 : 384)]; },
  /* shops and bets */
  shop64(c, s, h){ const F = F0(c), o = [];
    if(!h.has(c, 'Puffball') && num(c.gold) >= 45) o.push(['A Puffball: 45 Gold Pieces', [gold(-45), item('Puffball'), fn('shop64')]]);
    if(num(F.heal64) < 2 && num(c.gold) >= 30) o.push(['A Potion of Healing: 30 Gold Pieces', [gold(-30), fn('buyHeal'), fn('shop64')]]);
    if(!h.has(c, 'Ring of Skill') && num(c.gold) >= 70) o.push(['The Ring of Skill: 70 Gold Pieces', [gold(-70), item('Ring of Skill'), sk(1, 'the Ring of Skill', {init:1}), fn('shop64')]]);
    if(!h.has(c, 'Fine armor') && num(c.gold) >= 65) o.push(['The suit of fine armor: 65 Gold Pieces', [gold(-65), item('Fine armor'), fn('shop64')]]);
    o.push(['Talk to the innkeeper', [to(34)]], ['Talk to the farmers', [to(135)]], ['You have done talking', [to(273)]]);
    return [ch(`The merchant\u2019s goods. Gold ${num(c.gold)}.`, ...o)]; },
  buyHeal(c, s, h){ const F = F0(c); F.heal64 = num(F.heal64) + 1; F.healPot = num(F.healPot) + 1; return [item('Potion of Healing')]; },
  shop105(c, s, h){ const o = [];
    if(!F0(c).p105 && num(c.gold) >= 15) o.push(['Three Provisions: 15 Gold Pieces', [gold(-15), prov(3), flag('p105'), fn('shop105')]]);
    if(!F0(c).s105 && num(c.gold) >= 50) o.push(['The Potion of Skill: 50 Gold Pieces', [gold(-50), flag('s105'), sk(1, 'the Potion of Skill', {init:1}), fn('shop105')]]);
    o.push(['Stay to hear Garond sing', [to(333)]], ['Carry on towards Keladon', [to(165)]]);
    return [ch(`The merchant\u2019s cart. Gold ${num(c.gold)}.`, ...o)]; },
  bet137(c, s, h){ return [{t:'num', q:'How many Gold Pieces will you bet?', min:0, max:num(c.gold), k:'bet', btn:'Bet', simAns:Math.min(5, num(c.gold))}, fn('bet137b')]; },
  bet137b(c, s, h){ const F = F0(c), b = Math.min(num(F.bet), num(c.gold)); F.bet = b; c.gold = num(c.gold) - b; h.say(c, `You stake ${b} Gold Pieces.`); return [ch('Which fighter do you back?', ['Grom the Ogre', [to(387)]], ['Baracas', [to(248)]])]; },
  betWin(c, s, h){ const F = F0(c), b = num(F.bet); delete F.bet; c.gold = num(c.gold) + 2 * b; h.say(c, `You collect ${2 * b} Gold Pieces.`); return []; },
  betLose(c, s, h){ delete F0(c).bet; return []; },
  wrestle(c, s, h){ F0(c).wr = {you:num(c.st), him:15, rnd:0}; h.say(c, 'You wrestle Baracas (Skill 10, Stamina 15). Weapons do not count, and Stamina lost here comes back afterwards.'); return [fn('wrR')]; },
  wrR(c, s, h){ const W = F0(c).wr; W.rnd++; const b = h.roll(2), y = h.roll(2), B = b[0] + b[1] <= 10, Y = y[0] + y[1] <= num(c.sk);
    h.rec(`Wrestling round ${W.rnd}: Baracas, then you`, b.concat(y), 6, 0, (B ? 'hold' : 'no hold') + ', ' + (Y ? 'you succeed' : 'you fail'));
    if(B && !Y){ W.you -= 5; h.say(c, `He has you in a hold and you cannot break it: \u22125, your wrestling Stamina ${W.you}.`); }
    else if(!B && Y){ W.him -= 5; h.say(c, `You get him in a lock: Baracas \u22125, ${Math.max(0, W.him)}.`); }
    else h.say(c, B ? 'He gets a hold, but you break it.' : 'Neither of you gets a grip.');
    if(W.you <= 0){ delete F0(c).wr; return [note('Baracas beats you.'), to(347)]; }
    if(W.him <= 0){ delete F0(c).wr; return [to(227)]; }
    return [fn('wrR')]; },
  wrestleWin(c, s, h){ c.gold = num(c.gold) + 25; h.say(c, 'You collect 25 Gold Pieces.'); return []; },
  /* fights that stop and go on */
  thrFight(c, s, h){ const F = F0(c), stv = F.thrSt != null ? F.thrSt : 13; return [fight(foe('Thrasher', 7, stv), {onRound:'thrash', win:[fn('thrClr'), to(92)], note:'If the Thrasher rolls 11 or 12 for its Attack Strength, its tail sweeps you down'})]; },
  thrClr(c, s, h){ delete F0(c).thrSt; return []; },
  thrash(c, st, f, h){ const d = (f.fd || {})[0] || []; if(d.length === 2 && d[0] + d[1] >= 11 && f.foes[0].st > 0){ F0(c).thrSt = f.foes[0].st; return [to(152)]; } },
  golemFight(c, s, h){ const F = F0(c), stv = F.golSt != null ? F.golSt : 17; return [fight(foe('Rock Golem', 9, stv), {onHit:'golem', win:[fn('golClr'), to(316)], note:'Each time you hit it, roll a die: on a 1 it strikes back with lightning'})]; },
  golClr(c, s, h){ delete F0(c).golSt; return []; },
  golem(c, st, f, r, h){ if(!r) return {label:'Roll one die after your blow', n:1}; if(r[0] === 1 && f.foes[0].st > 0){ F0(c).golSt = f.foes[0].st; h.say(c, 'A 1: the Golem\u2019s eyes blaze.'); return {end:[to(276)]}; } h.say(c, `${r[0]}: fight on.`); },
  lotFight(c, s, h){ const F = F0(c); F.bite = 0; F.lotSet = s.set; F.lotPen = num(s.pen);
    const V = s.set === 'weak' ? [foe('First Vampire', 5, 5, {u:1}), foe('Second Vampire', 5, 5, {u:1}), foe('Lady Lotmora', 9, 11, {u:1, lot:1})] : [foe('First Vampire', 7, 9, {u:1}), foe('Second Vampire', 6, 8, {u:1}), foe('Lady Lotmora', 11, 18, {u:1, lot:1})];
    if(s.set === 'kando') V.push(foe('Kandogor', 7, 7, {kando:1}));
    const o = {mode:'all', lot:1, skMod:-num(s.pen), onWound:'bite', win:s.set === 'kando' ? 257 : 386, note:'Whenever Lady Lotmora wounds you, roll a die: on 1 or 2 her bite costs you 1 Skill until the fight is won'};
    if(s.set === 'kando') o.postRound = 'kando';
    if(s.rounds){ o.rounds = s.rounds; o.after = 363; }
    return [fight(V, o)]; },
  bite(c, st, f, r, h){ const x = f.foes.find(y => y.id === (f.pend || {}).from); if(!x || !x.lot) return; if(!r) return {label:'Roll one die: does Lady Lotmora bite?', n:1};
    if(r[0] <= 2){ F0(c).bite = num(F0(c).bite) + 1; h.say(c, `${r[0]}: her fangs pierce you: Skill \u22121 for this fight (\u2212${F0(c).bite} in all).`); } else h.say(c, `${r[0]}: no bite.`); },
  kando(c, st, f, r, h){ const k = f.foes.find(x => x.kando); if(k && k.st > 0 && k.st <= 3){ k.st = 0; h.say(c, 'Kandogor, down to 3 Stamina or less, steps back to watch.'); } },
  lotNight(c, s, h){ const F = F0(c), L = F._foeSts || [], base = [foe('First Vampire', 5, 5, {u:1}), foe('Second Vampire', 5, 5, {u:1}), foe('Lady Lotmora', 9, 11, {u:1, lot:1})];
    const foes = base.map((x, i) => Object.assign(x, {st:L[i]})).filter(x => num(x.st) > 0).map(x => Object.assign(x, {sk:x.sk + 2, st:x.st + 5}));
    if(!foes.length) return [to(386)];
    return [fight(foes, {mode:'all', lot:1, skMod:-num(F.lotPen), onWound:'bite', win:386, note:'Night has fallen: each Vampire has +2 Skill and +5 Stamina'})]; },
  mortisDam(c, s, h){ return [ch('Lord Mortis climbs the dam towards you.', ['Use an item against him', [to(145)]], ['Invoke the Charm of Disruption', [K('charm', {from:'250'})], 'has:Charm of Disruption'], ['Face him', [RES([fn('mortis', {fail:0})], [fn('mortis', {fail:1})])]])]; },
  mortis(c, s, h){ return [fight(foe('Lord Mortis', 10, 20, {u:1}), Object.assign({skMod:-1, win:400, note:num(s.fail) ? 'Your fear takes 1 off your Skill, and every blow you land does only 1 damage' : 'Your fear takes 1 off your Skill'}, num(s.fail) ? {dmg:1} : {}))]; },
  /* round hooks */
  drain1(c, st, f, r, h){ if(f.foes.some(x => x.st > 0) || true){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `The staff drains you: \u22121, Stamina ${num(c.st)}.`); } },
  whip(c, st, f, r, h){ const fd = f.fd || {}; for(const x of f.foes){ const d = fd[x.id]; if(x.st > 0 && d && d.length === 2 && d[0] + d[1] >= 11){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${x.n} rolled ${d[0] + d[1]}: its tail lashes you, \u22121.`); } } },
  archers(c, st, f, r, h){ const live = f.foes.filter(x => x.st > 0), tgt = live[0], sh = live.slice(1); if(!sh.length || !tgt) return;
    if(!r) return {label:`Roll two dice for each archer who shoots (${sh.length})`, n:2 * sh.length};
    for(let i = 0; i < sh.length; i++){ const t = r[2 * i] + r[2 * i + 1]; if(t <= 7){ h.chg(c, 'st', -1, {quiet:true}); h.say(c, `${t}: an arrow hits you, \u22121.`); } else { tgt.st -= 1; h.say(c, `${t}: the arrow hits ${tgt.n}, \u22121.`); } } },
  centaur(c, st, f, r, h){ if(!f.foes.some(x => x.st > 0)) return; if(!r) return {label:'Roll one die for the Centaur\u2019s javelin', n:1};
    const v = r[0]; if(v === 1){ h.chg(c, 'st', -2, {quiet:true}); h.say(c, '1: the javelin hits you, \u22122.'); } else if(v >= 4){ f.foes[0].st -= 2; h.say(c, `${v}: the javelin hits the wolves, \u22122.`); } else h.say(c, `${v}: the javelin misses.`); },
  guardian(c, st, f, r, h){ if(!r) return {label:'Roll one die for the luck of your blow', n:1}; const x = f.foes[0];
    if(r[0] <= 4){ x.st += 1; h.say(c, `${r[0]}: a ludicrous mischance: 1 less damage.`); } else { x.st -= 1; h.say(c, `${r[0]}: a preposterous stroke of fortune: 1 more damage.`); } },
  two(c, st, f, h){ const live = f.foes.filter(x => x.st > 0); live.forEach((x, i) => { x.skNow = i < 2 ? null : -50; }); }
};
def('start', note('How this guide plays the book:'), RULINGS.map(r => note(r[0] + '. ' + r[1])), fn('setup43'), to(1));
const book0 = {id:'ff:43', sys:'ff', title:'The Keep of the Lich-Lord', series:'Fighting Fantasy', start:'start', S, fn:fnx, rulings:[], prov0:10, eatAny:4, gold0:0, potion:false, kit:['Sword', 'Leather armor', 'Backpack', 'Map of Stayng Island', 'Ring of Communing'],
  fnDice:{resT:(c, st) => [num(F0(c).resPot) > 0 ? 'The Potion of Resolve: tap to pass this test' : (st.q || 'Test your Resolve'), 2, ''], alarmRoll:() => ['Roll two dice against your Alarm Value', 2, ''], alarm377:() => ['Roll two dice against your Alarm Value', 2, ''], al355:() => ['Roll one die twice', 2, ''], wrR:() => ['Roll for this round of wrestling', 4, '']},
  kitText:'A sword, leather armor, a backpack with Provisions for ten meals, a map of Stayng Island, and the Ring of Communing with three charges.',
  startLine:'Lord Mortis has risen from his tomb and taken Bloodrise Keep: you must destroy him.',
  begin(c){ const F = F0(c); if(F.res == null){ F.res = F.resI = 8; F.resNew = 1; } if(F.ring == null) F.ring = 3; },
  fightAdj(c, st, kind, x, v, f){ const F = F0(c);
    if(kind === 'dmg' && x && x.u && c.sorW && c.sorW.spear && !st.noSpear) return v * 2;
    if(kind === 'dmg' && st.dmg != null) return num(st.dmg) * (x && x.u && c.sorW && c.sorW.spear && !st.noSpear ? 2 : 1);
    if(kind === 'foeDmg' && hasI(c, 'Fine armor')) return Math.max(1, v - 1);
    if(kind === 'foe' && x && x.u && hasI(c, 'Polished Shield') && f && undeadOf(f) === x) return v - 1;
    if(kind === 'sk' && st.lot) return v - num(F.bite);
    return v; },
  anyOpts(c){ if(!c.g || c.g.fight || c.g.sec === 'start') return []; const o = [];
    if(hasI(c, 'Elixir of Lhyss')) o.push(['Drink the Elixir of Lhyss', [drop('Elixir of Lhyss'), callTo(35)]]);
    if(hasI(c, 'Potion of Healing') && num(c.st) < num(c.stI)) o.push(['Drink a Potion of Healing', [fn('drinkHeal')]]);
    if(hasI(c, 'Healing herbs') && num(c.st) < num(c.stI)) o.push(['Use the healing herbs', [drop('Healing herbs'), fn('heal', {n:6})]]);
    if(hasI(c, 'Charm of Disruption')) o.push(['Invoke the Charm of Disruption', [fn('charm')]]);
    return o; },
  test(c, t){ const F = F0(c), seen = n => !!(c.g && c.g.seen && c.g.seen[n]);
    if(t === 'khall' || t === 'khall3') return ['37', '38', '71', '251', '291'].every(n => sTest(c, 'seen:' + n));
    let m = /^prov:(\d+)$/.exec(t); if(m) return num(c.prov) >= +m[1]; },
  pdfPage:(s) => PG[parseInt(s, 10)] || PG0,
  pdfEnd:(s) => PE[parseInt(s, 10)] || PG[parseInt(s, 10)] || PG0,
  pdfPages:[PGN],
  statusLines(c){ const F = F0(c); const r = [['RESOLVE', String(num(F.res))], ['Alarm Value', String(num(F.alarm))], ['Ring of Communing', `${num(F.ring)} charge${num(F.ring) === 1 ? '' : 's'}`]];
    if(num(F.resPot)) r.push(['Potion of Resolve', `${F.resPot} test${F.resPot === 1 ? '' : 's'} left`]); return r; }
};
fnx.golemWin = (c, s, h) => [lk(3, 'the favor of Lhyss', {init:1}), sk(1, 'the favor of Lhyss'), st(4, 'the favor of Lhyss')];
fnx.sb = (c, s, h) => { const F = F0(c), d = num(s.mace) ? 2 : 1; let stv = 10; if(F.free2){ delete F.free2; stv -= 2 * d; h.say(c, `You took it by surprise: the first two Attack Rounds are yours (\u2212${2 * d}).`); }
  return [fight(foe('Skull Beast', 9, stv), num(s.mace) ? {win:267, note:'The iron mace smashes its brittle shell: normal damage'} : {noLuck:true, dmg:1, noSpear:true, win:267, note:'Its shell is so hard you do only 1 damage, and Luck cannot add to it'})]; };
fnx.drinkHeal = (c, s, h) => { const F = F0(c); F.healPot = Math.max(0, num(F.healPot) - 1); c.st = num(c.stI); h.say(c, `The Potion of Healing: Stamina ${c.st}.`); return [drop('Potion of Healing')]; };
fnx.charmGo253 = fnx.charmGo;
const sTest = (c, t) => { const m = /^seen:(\S+)$/.exec(t); return !!(m && c.g && ((c.maps||{})[c.g.book]||{n:{}}).n[m[1]]); };
window.BOOKS.ff43 = book0;
})();
