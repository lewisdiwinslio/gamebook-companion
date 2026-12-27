
/* ---------- the plans, the Sea Chart and the islands ---------- */
const PLAN1 = [[5, 'the stairs at the stern'], [47, 'next to your room'], [18, ''], [57, ''], [67, ''], [52, ''], [13, ''], [11, 'the stairs at the bow'], [20, 'across from your room'], [64, ''], [26, ''], [74, ''], [31, '']];
const ISLES = [[12, 'Demondim Isle', 290, 395], [109, 'Skull Island', 380, 165], [128, 'Dragon Island', 190, 245], [122, 'Lost Island', 365, 315], [118, 'Maiden Call', 585, 230], [137, 'Shipwreck Island', 690, 330],
  [85, 'the Five Fingers: 85', 640, 95], [102, 'the Five Fingers: 102', 690, 85], [79, 'the Five Fingers: 79', 735, 105], [142, 'the Five Fingers: 142', 665, 125], [147, 'the Five Fingers: 147', 712, 125]];
const ISLE_OF = {};
for(const [s, n] of ISLES) ISLE_OF[s] = s;
for(const s of [19,23,53,63,73,21,33,38,86,131,25,92,34,58,143,71,141,45,148,103,48,27,32,107,29,144,68,66,151,28,36,55]) ISLE_OF[s] = 12;
for(const s of [117,172,124,167,193,189,184]) ISLE_OF[s] = 109;
for(const s of [199,162,154,183,177,169,191,101,115,156,83,108,121,134,175,188,164]) ISLE_OF[s] = 128;
for(const s of [153,119,192,187,196,203]) ISLE_OF[s] = 122;
for(const s of [111,116,127,81,99,157,181,93,166,170,178,186,202]) ISLE_OF[s] = 118;
for(const s of [49,39,51,96,78,61,126,84,173,112,132,114,159,140,123,65,76,120,87,160,80,98,197,110,198,180,190,89,176,130,136,158,195,149,174,138,106,146,152,104,94,97,41,56,88,46,69,43,59,42,75]) ISLE_OF[s] = 137;
for(const s of [129,201]) ISLE_OF[s] = 85;
for(const s of [161,194]) ISLE_OF[s] = 102;
for(const s of [179,168,91,185]) ISLE_OF[s] = 79;
for(const s of [133,163]) ISLE_OF[s] = 142;
for(const s of [165,182,155,200,171]) ISLE_OF[s] = 147;
const P2DOORS = {'160':['146', '80', '104'], '146':['160', '152'], '152':['146'], '80':['160', '136', '110'], '136':['80', '110'], '110':['136', '80', '89', '149', '138', '106'], '149':['110', '106'], '138':['110'], '89':['110'], '106':['110', '149'], '104':['160']};
const GREEK = ['Greek breastplate', 'Greek helmet', 'Greek leg-guards', 'Greek arm-guards'];
const nGreek = c => (c.inv || []).filter(x => GREEK.includes(x)).length;
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const nKeys = c => Object.keys(F_(c)).filter(k => /^k_/.test(k) && c.sf[k]).length + ((c.pp || {}).fkey ? 1 : 0);
const ARGO = (armed) => [{n:'Jason', lp:25, hit:5, dmg:0}, {n:'Hercules', lp:48, hit:6, dmg:4}, {n:'Achilles', lp:30, hit:2, dmg:1, alt:true}].concat([1,2,3,4,5,6,7,8,9,10].map(i => ({n:`Argonaut ${i}`, lp:20, hit:6, dmg:0}))).map(a => Object.assign(a, {dmg:a.dmg + (armed ? 3 : 0)}));
const wpn = c => { const W = F_(c).wpn; return W && hasC(c, W) ? W : null; };

const FN = {
  gem(c, st, H){ c.gems = H.num(c.gems) + st.n; H.say(c, `+${st.why} worth ${st.n} Gold Pieces (gems now ${c.gems}).`); },
  keys(c, st, H){ H.say(c, `Tiny golden keys: ${nKeys(c)} of the ten.`); },
  ankle(c, st, H){ c.sf.ankle = 12; H.say(c, 'A sprained ankle: in a fight in any of the next twelve sections you visit, your opponent gets two bashes for every one of yours.'); },
  trap24(c, st, H){ const [a, b] = c.g.lastDice || [0, 0];
    if(b < a){ H.say(c, `LUCK ${a}, test ${b}: your LUCK holds.`); return [to(9)]; }
    if(b === a && !H.test(c, 'rul:r24=b')){ H.say(c, `LUCK ${a}, test ${b}: level, so you throw again.`); return [roll('Your LUCK: one die, then the test: one die', 2, [], {luck:false}), fn('trap24')]; }
    c.sf.poison2 = 1; H.say(c, `LUCK ${a}, test ${b}: a poison needle. You lose 2 LIFE POINTS every time you visit a new section, until you find an anti-poison potion.`); return [to('24b')]; },
  lock72(c, st, H){ const [a, b] = c.g.lastDice || [0, 0]; if(a > b){ H.say(c, `${a} beats ${b}: the lock opens.`); return [to(17)]; } H.say(c, `${a} against ${b}: you will have to leave it.`); return [to('72b')]; },
  plan1(c, st, H){ const here = String(c.g.sec), s = c.sf;
    const o = PLAN1.filter(([n]) => String(n) !== here && !(n === 20 && s.lock20) && !(n === 52 && s.no52) && !(n === 26 && s.no26)).map(([n, w]) => [`Section ${n}${w ? ` (${w})` : ''}`, n]);
    return [ch('Plan 1: which section?', ...o)]; },
  plan2(c, st, H){ const at = String(st.at || c.g.sec); if(at === '80') delete c.sf.amazons;
    const o = (P2DOORS[at] || []).map(n => [`Section ${n}`, n]); if(at === '80' && !c.sf.no98) o.push(['Climb the marble stairs (98)', 98]);
    if(at === '160') o.push(['Leave the cottage: back to 39', 39]);
    return [ch(`Plan 2: the doors from ${at}`, ...o)]; },
  amazons(c, st, H){ if(c.sf.amazons) return [fn('plan2', {at:'80'})];
    return [fight([1, 2].map(i => ({n:`Amazon Guard ${i}`, lp:25, hit:5, dmg:4, id:'amazon' + i})), {bribe:3, bribeEach:true, note:'At the foot of the stairs. If you come back, there will be new guards.', win:[flag('amazons'), fn('plan2', {at:'80'})]})]; },
  isle39(c, st, H){ const o = [['The mansion by the shore', 51], ['The castle on the hill', 61, '!f:no61'], ['The farm', 112], ['The village', 65], ['The cottage', 120], ['The well', 97], ['The lake', 88], ['Back to the ship', [to('at137')]]];
    return [ch('Shipwreck Isle, with Jason: where will you go?', ...o)]; },
  chart(c, st, H){ c.sf.atSea = 1; const here = ISLE_OF[String(c.g.sec)] || ISLE_OF[String(c.g.prev)] || c.sf.isle; const o = [];
    if(hasC(c, 'folding boat') && here){ const P_ = ISLES.find(x => x[0] === here); if(P_){ const nb = ISLES.filter(x => x[0] !== here && !(x[0] === 12 && c.sf.no12)).map(x => [x, Math.hypot(x[2] - P_[2], x[3] - P_[3])]).sort((a, b) => a[1] - b[1])[0];
      if(nb) o.push([`Sail the folding boat to the nearest island, ${nb[0][1]} (${nb[0][0]}): no navigation roll`, [fn('arrive', {to:nb[0][0]})]]); } }
    for(const [s, n] of ISLES){ if(s === 12 && c.sf.no12) continue; o.push([`${n} (${s})`, [fn('sail', {to:s})]]); }
    return [ch('The Sea Chart: set your course.', ...o)]; },
  sail(c, st, H){ return [roll(`Navigate to ${st.to}: 5 or more`, 2, [[2, 4, [note('Cross-Eyed Navigation!'), fn('ce', {to:st.to})]], [5, 12, [fn('arrive', {to:st.to})]]])]; },
  ce(c, st, H){ c.sf.ceTo = st.to; return [roll('Where has your cross-eyed navigation got you? One die', 1, [[1, 1, [to('ce1')]], [2, 2, [to('ce2')]], [3, 3, [to('ce3')]], [4, 4, [to('ce4')]], [5, 5, [to('ce5')]], [6, 6, [to('ce6')]]])]; },
  ceBack(c, st, H){ const t = c.sf.ceTo; delete c.sf.ceTo; if(!t) return [CHART]; H.say(c, 'You find your bearings and go directly to your chosen destination.'); return [fn('arrive', {to:t})]; },
  arrive(c, st, H){ c.sf.isle = +st.to; return [to(st.to)]; },
  cricri(c, st, H){ c.cricri = H.num(c.cricri) + H.num(c.sf.cricri); H.say(c, `${c.sf.cricri} Cricri eggs: eaten with purple spinach, each heals poison.`); },
  kimono(c, st, H){ if(hasC(c, 'purple spinach')) return [note('The purple spinach patch.'), ...BACKTO];
    return [ch('A Zebra-Striped Kimono Dragon (30 LIFE POINTS, +4 talons, hits on 4) stands between you and the purple spinach.',
      ['Strike first and fight it', [fight([{n:'Zebra-Striped Kimono Dragon', lp:30, hit:4, dmg:4, id:'kimono'}], {first:'you', fr:false, win:[item('purple spinach'), ...BACKTO]})]],
      ['Bribe it with Cricri eggs', [roll('How many eggs will it take? Two dice', 2, [], {k:'kimN', luck:false}), fn('kimBribe')], 'cricri>0'],
      ['Leave it', BACKTO])]; },
  kimBribe(c, st, H){ const n = H.num(c.sf.kimN); if(H.num(c.cricri) >= n){ c.cricri -= n; H.say(c, `It takes ${n} eggs: the spinach is yours.`); return [item('purple spinach'), ...BACKTO]; } H.say(c, `It wants ${n} eggs; you have ${H.num(c.cricri)}.`); return [fn('kimono')]; },
  wreck(c, st, H){ c.inv = []; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; c.anti = 0; c.cricri = 0; delete c.sf.wpn; H.say(c, 'Your weapons and equipment are lost with the boat.'); },
  pillars(c, st, H){ if(st.i === 0) c.sf.pil = (c.g.lastDice || []).slice().sort((a, b) => a - b); const L_ = c.sf.pil || [];
    if(st.i >= L_.length){ H.say(c, 'All six pillars stand.'); return [note('Back to 48 to try another direction.'), to(48)]; }
    const s = L_[st.i]; return [ch(`Pillar ${st.i + 1} (STRENGTH ${s}): two dice must make ${s + 8} or more.`, ['Smash at it', [roll(`Smash the pillar: ${s + 8} or more`, 2, [[2, s + 7, [fn('pillars', {i:st.i + 1})]], [s + 8, 12, [flag('p27'), note('It smashes: you squeeze through.'), to(32)]]])]], ['Give up: back to 48', 48])]; },
  cell114(c, st, H){ const L_ = H.num(c.sf.lock114); return [roll(`Pick the lock: more than ${L_}`, 2, [], {k:'pick114', luck:false}), fn('cell114b', {n:st.n || 1})]; },
  cell114b(c, st, H){ const L_ = H.num(c.sf.lock114), v = H.num(c.sf.pick114);
    if(v > L_) return [note('The door swings open.'), to(159)];
    if(v === L_ && st.n === 1) return [note('Exactly level: one more try.'), roll(`Pick the lock again: more than ${L_}`, 2, [], {k:'pick114', luck:false}), fn('cell114b', {n:2})];
    return [die('The lock defeats you: you starve in the cell.')]; },
  asJason(c, st, H){ if(st.go){ c.sf.pipLP = c.lp; c.lp = H.num(c.sf.jlp) || 25; H.say(c, `Now Jason fights his six (LIFE POINTS ${c.lp}).`); } else { c.sf.jlp = c.lp; c.lp = H.num(c.sf.pipLP); delete c.sf.pipLP; H.say(c, `Back to you: LIFE POINTS ${c.lp}.`); } },
  guards180(c, st, H){ return [roll('Overpowered: 7 or more and they only jail you', 2, [[2, 6, [die('The guards cut you down.')]], [7, 12, [to(114)]]])]; },
  six180(c, st, H){ if(st.n >= 6) return [note('Six 6s: you have slaughtered the guards.'), fn('plan2', {at:'110'})];
    return [roll(`Another 6? Throw ${st.n + 1} of 6`, 1, [[1, 5, [fn('guards180')]], [6, 6, [fn('six180', {n:st.n + 1})]]])]; },
  dice106(c, st, H){ c.sf.cook = c.sf.cook == null ? 5000 : c.sf.cook;
    return [ch(`The cooks\u2019 dice game (the cook has ${c.sf.cook} Gold Pieces; you have ${H.num(c.gold)}).`, ['Stake more than 10 Gold Pieces', [{t:'num', q:'Your stake', k:'stake', min:11, max:Math.max(11, H.num(c.gold)), btn:'Stake it'}, fn('dice106b')], 'gold>10'], ['Leave the kitchens', [fn('plan2', {at:'106'})]])]; },
  dice106b(c, st, H){ const k = Math.min(H.num(c.sf.stake), H.num(c.gold)); if(k <= 10) return [fn('dice106')]; c.sf.stk = k; return [roll(`The cook\u2019s die, then yours: you must be higher (stake ${k})`, 2, [], {luck:false}), fn('dice106c')]; },
  dice106c(c, st, H){ const [a, b] = c.g.lastDice || [0, 0], k = H.num(c.sf.stk);
    if(b > a){ const w = Math.min(k, c.sf.cook); c.gold = H.num(c.gold) + w; c.sf.cook -= w; H.say(c, `The cook ${a}, you ${b}: you win back double your stake (+${w}).`); }
    else { c.gold = H.num(c.gold) - k; c.sf.cook += k; H.say(c, `The cook ${a}, you ${b}: he wins your ${k}.`); }
    if(c.sf.cook <= 0) return [note('The cook has lost all his money.'), fn('plan2', {at:'106'})]; return [fn('dice106')]; },
  swim88(c, st, H){ return [to(H.test(c, 'rul:r88=b') ? 64 : 46)]; },
  lift69(c, st, H){ const w = H.num(c.sf.boatW), v = H.num(c.sf.lift); if(v > w){ H.say(c, `Your ${v} beats the boat\u2019s ${w}: you carry it to the water.`); return [to(43)]; } H.say(c, `The boat\u2019s ${w} is too much for your ${v}.`); return [to(88)]; },
  ramRounds(c, st, H){ H.say(c, `The Ram took ${H.num(c.sf.ramR)} rounds to kill.`); },
  chase42(c, st, H){ const pen = Math.max(0, H.num(c.sf.ramR) - 3), v = H.num(c.sf.chase) - pen, s = H.num(c.sf.sheepV);
    H.say(c, `Your chase ${H.num(c.sf.chase)}${pen ? ` less ${pen}` : ''} = ${v}, against the sheep\u2019s ${s}.`);
    if(v > s) return [to(75)]; return [ch('You have lost the sheep.', ['Back to 39', 39], ['Another bout with the Ram', 59])]; },
  siren(c, st, H){ return [roll('A new section: a 6 and the singing takes you', 1, [[1, 5, [to(st.to)]], [6, 6, [to(116)]]])]; },
  lost122(c, st, H){ const k = nKeys(c);
    const o = [['Return to the Argo', [fn('lostBack')]]]; if(k >= 10) o.unshift(['Fit the ten tiny golden keys', 153]);
    return [note(`A walled island, a bronze door four times your height, and ten tiny keyholes. You have ${k} of the ten keys.`), ch('The bronze door.', ...o)]; },
  lostBack(c, st, H){ const B_ = to('at122'); return [roll('Row back out against the current', 2, [[2, 4, [iff('has:caul', [note('You are dashed against the wall and sink, but the caul saves you from drowning.'), fn('third'), B_], [die('Dashed against the wall, you sink through the icy waters.')])]], [5, 8, [fn('third'), B_]], [9, 12, [B_]]])]; },
  third(c, st, H){ const n = Math.floor(H.num(c.lp) / 3); return [lp(-n, 'exhaustion (a third of your LIFE POINTS)')]; },
  mummyDead(c, st, H){ c.sf.mummyDied = 1; return [die('The Mummy kills you.')]; },
  nuggets(c, st, H){ const n = H.num(c.sf.nugN) * 2, v = H.num(c.sf.nugV) * 50; H.say(c, `${n} nuggets of ${v} each.`); return [gold(n * v, 'gold nuggets')]; },
  rex(c, st, H){ if(c.sf.rexDead) return [ch('The dead Tyrannosaurus.', ['The passage to 191', 191], ['The passage to 115', 115])];
    return [roll('Is it asleep? 9 or more', 2, [[2, 8, [ch('A Tyrannosaurus Rex: never friendly, but open to a bribe of everything you have (except tiny golden keys).', ['Offer it everything', [fn('rexBribe')]], ['Fight it', [fn('rexFight')]])]], [9, 12, [note('It is asleep: you creep past, this time.'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]]])]; },
  rexBribe(c, st, H){ c.inv = []; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; delete c.sf.wpn; H.say(c, 'You offer it everything you have.');
    return [roll('The bribe: 8 or more', 2, [[2, 7, [note('Refused: you must fight it, with no magic or weapons.'), fn('rexFight')]], [8, 12, [note('Accepted.'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]]])]; },
  rexFight(c, st, H){ return [fight([{n:'Tyrannosaurus Rex', lp:80, hit:4, dmg:7, arm:5, id:'rex'}], {fr:false, you:{noWeapons:true, noMagic:true}, note:'No magic or weapons; its hide takes 5 off every blow.', win:[flag('rexDead'), ch('Which passage?', ['To 191', 191], ['To 115', 115])]})]; },
  shadows(c, st, H){ const n = Math.max(1, H.num(c.sf.shadN));
    if(!(hasC(c, 'Ceramic lamp') && hasC(c, 'Flint and steel'))) return [die(`${n} Shadow${n > 1 ? 's' : ''}, and no light to zap them: they absorb all your LIFE POINTS.`)];
    c.sf.shad = {free:n, held:0}; H.say(c, `${n} Shadow${n > 1 ? 's' : ''}. You light your lamp.`); return [fn('shadRound')]; },
  shadRound(c, st, H){ const S_ = c.sf.shad; if(S_.free + S_.held <= 0){ delete c.sf.shad; return [note('The Shadows are gone.'), to(117)]; }
    return S_.free > 0 ? [roll(`The ${S_.free} free Shadow${S_.free > 1 ? 's' : ''} reach for you: 6 or more on two dice each grips`, 2 * S_.free, [], {luck:false}), fn('shadGrip')] : [fn('shadDrain')]; },
  shadGrip(c, st, H){ const S_ = c.sf.shad, d = c.g.lastDice || []; let g = 0; for(let i = 0; i + 1 < d.length; i += 2) if(d[i] + d[i + 1] >= 6) g++; S_.free -= g; S_.held += g; H.say(c, `${g} more grip${g === 1 ? 's' : ''} you.`); return [fn('shadDrain')]; },
  shadDrain(c, st, H){ const S_ = c.sf.shad; if(!S_.held) return [fn('shadRound')]; return [lp(-6 * S_.held, 'the Shadows'), roll(`Zap the ${S_.held} gripping Shadow${S_.held > 1 ? 's' : ''} with light: 4 or more on one die each`, S_.held, [], {luck:false}), fn('shadZap')]; },
  shadZap(c, st, H){ const S_ = c.sf.shad, d = c.g.lastDice || [], k = d.filter(v => v >= 4).length; S_.held -= k; H.say(c, `${k} Shadow${k === 1 ? '' : 's'} zapped.`); return [fn('shadRound')]; },
  dodge155(c, st, H){ const [a, b] = c.g.lastDice || [0, 0]; if(b > a){ H.say(c, `${a}, then ${b}: you dodge the purple light.`); return [to(200)]; } if(b < a){ H.say(c, `${a}, then ${b}: the purple light hits you.`); return [to(171)]; }
    H.say(c, `${a} and ${b}: level, so throw again.`); return [roll('Dodge her purple light: one die, then another', 2, [], {luck:false}), fn('dodge155')]; },
  becomePig(c, st, H){ if(!c.sf.pigOn){ c.sf.pigOn = 1; c.sf.lpS0 = c.lpS; } c.lpS = 15 - H.num(c.perm); c.lp = 15; delete c.sf.wpn; H.say(c, 'Oink! You are a pig with 15 LIFE POINTS.'); },
  frEach(c, st, H){ c.sf.fre = {n:st.n, i:0, ok:[], foe:st.foe, id:st.id, bribe:st.bribe, gpEach:st.gpEach || 0, all:st.all, win:st.win}; return [fn('frNext')]; },
  frNext(c, st, H){ const E = c.sf.fre; if(E.i >= E.n) return [fn('frFight')];
    const cost = [0, 100, 500, 1000, 10000][E.bribe || 0], o = [['Test for a Friendly Reaction', [fr([fn('frRes', {ok:1})], [fn('frRes', {ok:0})], `Guard ${E.i + 1} of ${E.n}: a Friendly Reaction?`)]]];
    if(E.bribe) o.push([`Offer him a bribe of ${cost} Gold Pieces`, [{t:'bribe', cost, y:[fn('frRes', {ok:1})], n:[fn('frRes', {ok:0})]}], 'gold>=' + cost]);
    o.push([`Fight ${E.i ? 'the rest' : 'them all'} now`, [fn('frFight')]]);
    return [ch(`${E.foe.n} ${E.i + 1} of ${E.n}.`, ...o)]; },
  frRes(c, st, H){ const E = c.sf.fre; if(st.ok) E.ok.push(E.i); E.i++; return [fn('frNext')]; },
  frFight(c, st, H){ const E = c.sf.fre; delete c.sf.fre; const L_ = []; for(let i = 0; i < E.n; i++) if(!E.ok.includes(i)) L_.push(Object.assign({}, E.foe, {n:`${E.foe.n} ${i + 1}`, id:`${E.id}_${i}`}));
    if(!L_.length) return E.all;
    return [fight(L_, {fr:false, win:[...(E.gpEach ? [gold(E.gpEach * L_.length, `${E.gpEach} for each guard slain`)] : []), ...E.win]})]; },
  royal(c, st, H){ const armed = !!c.sf.armory; c.sf.royalOn = 1; c.sf.argo = ARGO(armed); c.sf.pir = [2,3,4,5,6,7,8,9,10].map(i => ({n:`Pirate ${i}`, lp:25, hit:6, dmg:3}));
    H.say(c, `The Battle Royal: thirteen Argonauts${armed ? ', armed with swords from the weapon store (+3)' : ', unarmed'}, against ten pirates.`);
    return [note('You take on Pirate 1 yourself; the Argonauts fight the other nine, a round at a time.'), fight([PIRATE(1)], {fr:false, win:[fn('royalGo')], dead:[fn('pipDown')], ko:[fn('pipDown')]})]; },
  pipDown(c, st, H){ c.sf.pipDown = 1; c.lp = 0; H.say(c, 'You are down: you wait to see how the rest of the battle turns out.'); return [fn('royalGo')]; },
  royalGo(c, st, H){ const A_ = (c.sf.argo || []).filter(x => x.lp > 0), P_ = (c.sf.pir || []).filter(x => x.lp > 0);
    if(!P_.length){ if(c.sf.pipDown){ if(A_.some(x => x.n === 'Jason')){ delete c.sf.pipDown; c.lp = H.cap(c); H.say(c, 'Jason blows the magic conch: you rise again with all your LIFE POINTS.'); } else { delete c.sf.royalOn; return [die('Jason has fallen too: there is no one to resurrect you.')]; } }
      delete c.sf.royalOn; H.say(c, `The pirates are beaten; ${A_.length} Argonaut${A_.length === 1 ? '' : 's'} still stand.`); return [to(10)]; }
    if(!A_.length){ if(c.sf.pipDown) return [die('You are all slain.')]; return [note(`The Argonauts have fallen: ${P_.length} pirate${P_.length === 1 ? '' : 's'} left for you.`), fight(P_.map(x => ({n:x.n, lp:x.lp, hit:6, dmg:3})), {fr:false, win:[fn('royalWin')]})]; }
    return [ch(`The battle: ${A_.length} Argonauts (${A_.map(x => `${x.n} ${x.lp}`).join(', ')}) against ${P_.length} pirates (${P_.map(x => x.lp).join(', ')}).`, ['Roll the next round of the battle', [roll('A round of the Argonauts\u2019 battle: every duel at once', 2 * (A_.length + P_.length), [], {luck:false}), fn('royalRound')]])]; },
  royalRound(c, st, H){ const A_ = c.sf.argo.filter(x => x.lp > 0), P_ = c.sf.pir.filter(x => x.lp > 0), d = (c.g.lastDice || []).slice(); let i = 0; const t = () => (d[i++] || 1) + (d[i++] || 1), log = [];
    c.sf.rr = H.num(c.sf.rr) + 1;
    A_.forEach((a, j) => { const v = t(); if(a.alt && c.sf.rr % 2 === 0) return; const p = P_.filter(x => x.lp > 0)[j % Math.max(1, P_.filter(x => x.lp > 0).length)]; if(!p) return; if(v >= a.hit){ const dm = v - a.hit + a.dmg; p.lp = Math.max(0, p.lp - dm); log.push(`${a.n} hits ${p.n} for ${dm}`); } });
    P_.forEach((p, j) => { const v = t(); if(p.lp <= 0) return; const L_ = A_.filter(x => x.lp > 0); const a = L_[j % Math.max(1, L_.length)]; if(!a) return; if(v >= p.hit){ const dm = v - p.hit + p.dmg; a.lp = Math.max(0, a.lp - dm); log.push(`${p.n} hits ${a.n} for ${dm}${a.lp <= 0 ? ', who falls' : ''}`); } });
    H.say(c, log.length ? log.join('; ') + '.' : 'Every blow misses.'); return [fn('royalGo')]; },
  royalWin(c, st, H){ delete c.sf.royalOn; return [to(10)]; },
  dead14(c, st, H){ const o = [];
    if(c.sf.mummyDied) o.push(['Roll new LIFE POINTS and go directly back to Lost Island (122), keys intact', [fn('restart', {to:'122', keepKeys:true})]]);
    if(c.sf.royalOn) o.push(['Roll new LIFE POINTS and bring the Argonauts back for another sortie (113)', [fn('restart', {to:'113', royal:true})]]);
    o.push(['Roll new LIFE POINTS and start again on the Argo (40)', [fn('restart', {to:'40'})]]);
    return [ch('Welcome to the dreaded 14. You lose all your gear; monsters you killed come back, with half their LIFE POINTS.', ...o)]; },
  restart(c, st, H){ if(c.sf.lpS0 != null) c.lpS = c.sf.lpS0; H.rollLP(c);
    const keep = {}; for(const k of ['rul']) if(c.sf[k] != null) keep[k] = c.sf[k];
    if(st.keepKeys){ for(const k of Object.keys(c.sf)) if(/^k_/.test(k)) keep[k] = c.sf[k]; keep.captain = 1; }
    if(st.royal){ for(const k of ['jason', 'armory', 'open18', 'g57', 'cook', 'dog', 'lock20', 'no26', 'no52']) if(c.sf[k]) keep[k] = c.sf[k]; }
    c.sf = keep; c.inv = []; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.bolts = 0; c.stil = 0; c.teeth = 0; c.anti = 0; c.cricri = 0;
    H.say(c, `New LIFE POINTS: ${c.lpS} (best of ${c.lpTries.join(', ')}).`); return [to(st.to)]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('40')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  coffin(c, st, H){ const n = H.num(st.n); if(n > 5) return [die('Your air runs out.')]; return [roll(`Attract their attention: a 6 (try ${n} of 5)`, 1, [[1, 5, [fn('coffin', {n:n + 1})]], [6, 6, [note('They hear you!'), fn('dreamBack')]]])]; },
  bonds(c, st, H){ const b = H.num(c.sf.bonds), e = H.num(c.sf.effort); if(e > b){ H.say(c, `Your effort ${e} beats the bonds\u2019 ${b}: you run.`); return [fn('dreamBack')]; } return [die(`The bonds\u2019 ${b} hold against your ${e}.`)]; },
  leg(c, st, H){ c.sf.legN = 3; H.say(c, 'Your real left leg will be numb for three sections: in a fight you miss every third strike.'); return [fn('dreamBack')]; }
};
