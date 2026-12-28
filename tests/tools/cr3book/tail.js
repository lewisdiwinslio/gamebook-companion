
/* ---------- the book's own procedures ---------- */
const PG = __PG__;
const rul = (c, k) => ((c.sf.rul || {})[k] || 'a');
const isSword = w => /sword/i.test(w.n), isKnife = s => /knife|dagger/i.test(s);
const best = L => L.slice().sort((a, b) => (b.m + b.p) - (a.m + a.p))[0];
const PLAQUES = ['flame tile', 'water plaque', 'corn plaque'];
const BEAST = {1:'flame tile', 2:'water plaque', 3:'corn plaque'};
/* the boat-race board (435): columns 0 to 7 from west to east, rows 0 to 10 from north to south */
const BOARD = {w:8, h:11, start:[3, 9],
  rocks:['3,4','4,4','5,4','3,5','4,5','5,5','3,6','4,6','5,6','4,3','5,3','3,7','2,2'], reef:['1,4'],
  track:[[3,9],[4,8],[5,7],[6,6],[6,5],[6,4],[6,3],[5,2],[4,1],[3,1],[2,1],[1,1],[1,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[3,9]]};
const DIRS = ['N','NE','E','SE','S','SW','W','NW'], DV = [[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
const WIND_NAME = ['north','north-east','east','south-east','south','south-west','west','north-west'];
const ang = (x, y) => Math.atan2(-(y - 5), x - 4);
const FN = {
  /* a hint that is not there: Athena spares the Honor (not the Shame), Apollo spares all */
  nohint(c, st, H){ const F = H.F(c), p = H.patron(c); let h = H.num(st.h), s = H.num(st.s);
    if(F.hintFrom){ if(F.noHintPen){ if(h || s) H.say(c, 'You pay no penalty for hints.'); h = 0; s = 0; }
      else if(p === 'Apollo' && !F.patronLost){ if(h || s) H.say(c, 'As a client of Apollo you pay no penalty for this hint.'); h = 0; s = 0; }
      else if(p === 'Athena' && !F.noAthena && !F.patronLost){ if(h) H.say(c, 'As a client of Athena you pay no Honor for this hint.'); h = 0; } }
    delete F.hintFrom; if(h) H.setHon(c, -h, st.why || 'a hint that was not there'); if(s) H.setSh(c, s, st.why || 'a hint that was not there');
    return st.back == null ? [] : [{t:'goto', to:String(st.back)}]; },
  /* obols */
  obol(c, st, H){ const b = H.num(c.gold); c.gold = Math.max(0, b + H.num(st.n)); H.say(c, `Obols ${b} \u2192 ${c.gold}.`); },
  obolRoll(c, st, H){ FN.obol(c, {n:H.num(c.g.lastRoll) + 1}, H); },
  loseObols(c, st, H){ if(H.num(c.gold)) H.say(c, 'Markos takes back the pouch: all your obols are gone.'); c.gold = 0; },
  shUndo(c, st, H){ H.setSh(c, -H.num(st.n), st.why); },
  /* a new Altheus: the Chronicle Sheet the book gives for each patron (Might 5, Protection 11 after the Minotaur) */
  sheet(c, st, H){ const F = H.F(c); c.mN = 5; c.pN = 11; c.hon = st.hon; c.sh = st.sh; c.wd = 0; c.intel = 0; c.gold = 0;
    c.weap = st.weap.map(([n, m, p]) => ({n, m, p})); c.arm = st.arm.map(([n, m, p]) => ({n, m, p, k:n})); c.inv = (st.inv || []).slice(); c.wield = '';
    c.gods = Object.assign({}, st.gods); c.patron = st.patron; if(st.patron === 'Ares') F.ares = true; if(st.patron === 'Athena') F.athena = true;
    if(st.zeusExtra) F.zeusExtra = H.num(F.zeusExtra) + st.zeusExtra;
    H.say(c, `Your Chronicle Sheet: Might 5, Protection 11, Honor ${st.hon}, Shame ${st.sh}; ${st.patron} is your patron.`); },
  /* 353: an Altheus carried on from the last book */
  carryIn(c, st, H){ c.mN = 5; c.pN = 11; c.gold = H.num(c.gold); H.say(c, 'For the Minotaur\u2019s defeat your natural Might is now 5 and your natural Protection 11.'); },
  intelHon(c, st, H){ const n = H.num(c.intel); if(n > 0){ H.setHon(c, 2 * n, `${n} point${n > 1 ? 's' : ''} of Intelligence from Crete`); c.intel = 0; } },
  heal(c, st, H){ c.wd = H.F(c).woundFloor ? 1 : 0; },
  natBoost(c, st, H){ c.mN = H.num(c.mN) + 1; c.pN = H.num(c.pN) + 1; H.say(c, `The Nubians teach you their fighting skills: natural Might ${c.mN}, Protection ${c.pN}.`); },
  /* arms and possessions taken */
  loseAll(c, st, H){ if(H.weap(c).length || H.arm(c).length || H.inv(c).length || H.num(c.gold)) H.say(c, 'You have lost all your arms, armor and possessions.'); c.weap = []; c.arm = []; c.inv = []; c.gold = 0; c.wield = ''; },
  loseArms(c, st, H){ if(H.weap(c).length || H.arm(c).length) H.say(c, 'Your weapons and armor are taken from you.'); c.weap = []; c.arm = []; c.wield = ''; },
  loseWeapons(c, st, H){ if(H.weap(c).length) H.say(c, 'Your weapons are taken from you.'); c.weap = []; c.wield = ''; },
  dropArmor(c, st, H){ const A = H.arm(c), x = A.find(a => /helmet/i.test(a.n) || a.k === 'helmet'); if(x){ A.splice(A.indexOf(x), 1); H.say(c, `You hand over the ${x.n}.`); } },
  dropWeapon(c, st, H){ const W = H.weap(c), x = W.find(w => w.n === st.n); if(x){ W.splice(W.indexOf(x), 1); if(c.wield === x.n) c.wield = ''; H.say(c, `The ${x.n} is taken from you.`); } },
  swordForObol(c, st, H){ const W = H.weap(c), x = best(W.filter(isSword)); if(x){ W.splice(W.indexOf(x), 1); if(c.wield === x.n) c.wield = ''; H.say(c, `You give Markos your ${x.n}.`); } },
  dropKnives(c, st, H){ const W = H.weap(c); for(const w of W.filter(w => isKnife(w.n))){ W.splice(W.indexOf(w), 1); H.say(c, `You cast away the ${w.n}.`); }
    for(const n of H.inv(c).filter(isKnife)){ H.inv(c).splice(H.inv(c).indexOf(n), 1); H.say(c, `You cast away the ${n}.`); } },
  /* 471, 546, 530: armor and other weapons left on the endless steps */
  leaveKit(c, st, H){ const F = H.F(c), W = H.weap(c), keep = best(W.filter(isSword)) || best(W);
    F.steps = {arm:H.arm(c).slice(), weap:W.filter(w => w !== keep)}; c.arm = []; c.weap = keep ? [keep] : []; c.wield = keep ? keep.n : '';
    if(F.steps.arm.length || F.steps.weap.length) H.say(c, `You leave ${[...F.steps.arm, ...F.steps.weap].map(x => 'the ' + x.n).join(', ')} on the steps${keep ? `, carrying only the ${keep.n}` : ''}.`); },
  stepsBack(c, st, H){ const F = H.F(c); if(F.steps){ c.arm = H.arm(c).concat(F.steps.arm); c.weap = H.weap(c).concat(F.steps.weap); if(F.steps.arm.length || F.steps.weap.length) H.say(c, 'You collect what you left on the steps.'); delete F.steps; } },
  stepsLost(c, st, H){ const F = H.F(c); if(F.steps){ if(F.steps.arm.length || F.steps.weap.length) H.say(c, 'What you left on the steps is gone.'); delete F.steps; } },
  /* 25 and 66: the scourge at Olbia */
  scourgeStart(c, st, H){ const F = H.F(c); F.scourge = {w:H.weap(c).slice(), a:H.arm(c).slice()}; c.weap = []; c.arm = []; c.wield = ''; H.say(c, 'You are stripped of all your weapons and armor.'); },
  scourgeEnd(c, st, H){ const F = H.F(c); if(F.scourge){ if(rul(c, 'rScourge') === 'a'){ c.weap = H.weap(c).concat(F.scourge.w); c.arm = H.arm(c).concat(F.scourge.a); if(F.scourge.w.length || F.scourge.a.length) H.say(c, 'The priests give you back your arms and armor.'); } delete F.scourge; } },
  /* 166: Asclepius' curse */
  curse166(c, st, H){ const F = H.F(c); F.woundFloor = true; c.wd = Math.max(1, H.num(c.wd)); H.say(c, 'Asclepius\u2019 curse: you are Wounded, and stay so, until you pay 4 Honor to lift it.'); },
  liftCurse(c, H){ const F = H.F(c); if(!F.woundFloor || H.num(c.hon) < 4) return; H.setHon(c, -4, 'lifting Asclepius\u2019 curse'); delete F.woundFloor; c.wd = 0; H.say(c, 'The curse is lifted: you are Healthy.'); },
  demeterDown(c, st, H){ const v = H.godOf(c, 'Demeter'); if(v === 'F'){ c.gods.Demeter = 'N'; H.say(c, 'Demeter: Neutral to you.'); } else if(v === 'N'){ (c.gods = c.gods || {}).Demeter = 'D'; H.say(c, 'Demeter: you are in Disfavor.'); } else H.setSh(c, 1, 'Demeter\u2019s anger'); },
  /* the three beasts of Scione (44, 107, 149) */
  beastStart(c, st, H){ const F = H.F(c); F.beastN = st.n; F['beast' + st.n] = true; F.honMark = H.num(c.hon); H.say(c, `Beast number ${st.n}. Your Honor now: ${c.hon}.`); },
  beastWon(c, st, H){ const F = H.F(c); F.beastsWon = H.num(F.beastsWon) + 1; const p = BEAST[F.beastN]; if(p){ H.inv(c).push(p); H.say(c, `You hold the ${p}.`); } },
  honRestore(c, st, H){ const F = H.F(c); if(F.honMark != null){ c.hon = F.honMark; F.honLock = c.hon === 0 && F.honLock; H.say(c, `Your Honor is restored to ${c.hon}.`); delete F.honMark; } },
  beastLost(c, st, H){ const F = H.F(c); FN.honRestore(c, st, H); H.setSh(c, H.num(F.beastN), F.beastN ? `failing against beast number ${F.beastN}` : `failing against the beast`); },
  dropPlaques(c, st, H){ c.inv = H.inv(c).filter(x => !PLAQUES.includes(x)); },
  /* the dice games: the Golden Fleece (401) and Markos' Phoenician rules (106) */
  gameItems(c, H){ return (H.F(c).gameItems || []).filter(n => n === 'Achaian sword' ? H.weap(c).some(w => w.n === n) : H.has(c, n)); },
  prize(c, st, H){ const F = H.F(c), n = st.w ? 'Achaian sword' : st.n;
    if(st.w ? H.weap(c).some(w => w.n === n) : H.has(c, n)){ H.say(c, `You have the ${st.w ? 'sword' : n} already: you win nothing.`); return; }
    if(st.w){ H.weap(c).push({n, m:st.w[0], p:st.w[1]}); H.say(c, `You win a sword (Might ${st.w[0]}, Protection ${st.w[1]}).`); } else { H.inv(c).push(n); H.say(c, `You win: ${n}.`); }
    F.gameItems = (F.gameItems || []).concat([n]); },
  lossRoll(c, st, H){ return [{t:'roll', q:'Your losses (two dice)', n:2, tbl:[[2, 4, [{t:'sh', n:1, why:'trying to cheat'}, {t:'goto', to:'401'}]],
    [5, 5, [{t:'fn', f:'lose243', n:'copper ring'}]], [6, 6, [{t:'fn', f:'lose243', n:'small piece of jade'}]], [7, 7, [{t:'fn', f:'lose243', n:'small sapphire'}]],
    [8, 8, [{t:'fn', f:'lose243', n:'amber comb'}]], [9, 9, [{t:'fn', f:'lose243', n:'carved ivory toad'}]], [10, 12, [{t:'hon', n:-1, why:'uncompanionable remarks'}, {t:'goto', to:'401'}]]]}]; },
  lose243(c, st, H){ if(H.has(c, st.n)){ H.inv(c).splice(H.inv(c).findIndex(x => x === st.n), 1); H.say(c, `You lose the ${st.n}.`); return [{t:'goto', to:'401'}]; }
    H.say(c, `You have no ${st.n}: roll again.`); return FN.lossRoll(c, st, H); },
  loseStake(c, st, H){ const L = FN.gameItems(c, H);
    if(L.length) return [{t:'pick', q:'Lose one item you won in the first game', o:L.map(n => [n, [{t:'fn', f:'loseItem', n}, {t:'goto', to:'106'}]])}];
    if(H.num(c.gold) > 0){ FN.obol(c, {n:-1}, H); return [{t:'goto', to:'106'}]; }
    H.say(c, 'You have no items and no obols left.'); return [{t:'goto', to:'91'}]; },
  loseItem(c, st, H){ if(st.n === 'Achaian sword'){ FN.dropWeapon(c, {n:st.n}, H); } else { const i = H.inv(c).indexOf(st.n); if(i >= 0){ H.inv(c).splice(i, 1); H.say(c, `You lose the ${st.n}.`); } } },
  /* 475 and 569: the gold ring */
  ring(c, st, H){ H.F(c).ringZeus = 1; H.say(c, 'The ring of Hephaestus: one extra prayer to Zeus, passed on by the fire god (on a 6 he refuses).'); },
  cursedRing(c, st, H){ const F = H.F(c); F.mBonus = H.num(F.mBonus) - 1; F.pBonus = H.num(F.pBonus) - 1; H.say(c, 'The cursed ring: your Might and Protection are 1 less for the rest of this book.'); },
  zeusCleanse(c, st, H){ if(!H.useZeus(c)) return [{t:'goto', to:'291'}]; c.sh = 0; c.hon = 1; H.F(c).honLock = false; H.say(c, 'Zeus hears you: Shame 0, Honor 1.'); },
  /* 480: the Sirens */
  sirenStart(c, st, H){ H.F(c).sir = {n:0, k:0}; return FN.sirenRoll(c, st, H); },
  sirenRoll(c, st, H){ const S = H.F(c).sir, add = H.F(c).lashed ? 4 : 0;
    return [{t:'roll', q:`Past the Sirens: roll ${S.n + 1} of 6 (two dice${add ? ', +4 for being lashed to the mast' : ''}, +1 for each Honor you spend; 9 or less and you move a step closer; ${S.k} of 3 steps so far)`, n:2, add, addSpend:true,
      tbl:[[-99, 9, [{t:'fn', f:'sirenStep', k:1}]], [10, 999, [{t:'fn', f:'sirenStep', k:0}]]]}]; },
  sirenStep(c, st, H){ const S = H.F(c).sir; S.n++; S.k += st.k; if(st.k) H.say(c, `You move a step closer to the Sirens (${S.k} of 3).`);
    if(S.k >= 3) return [{t:'goto', to:'111'}]; if(S.n >= 6) return [{t:'goto', to:'501'}]; return FN.sirenRoll(c, st, H); },
  /* 515: the mutineers below deck */
  mutineers(c, st, H){ const n = 10 - H.num(H.F(c).mutRoll); if(n <= 0){ H.say(c, 'No mutineer is left to fight you.'); return [{t:'goto', to:'348'}]; }
    return [{t:'fight', foes:Array.from({length:n}, (_, i) => ({n:`Mutineer ${i + 1} (knife)`, m:5, p:10, human:true})), zeus:'74', atSW:'348', surrender:'249', surrRaw:true,
      note:`You must fight ${n} mutineer${n > 1 ? 's' : ''}${H.F(c).mutRoll != null ? ` (10 less your roll of ${H.F(c).mutRoll})` : ''}: each Might 4, Protection 10, with a knife (Might 1). You may not retreat.`}]; },
  /* 454: the fight on the cart */
  cartStart(c, st, H){ H.F(c).cart = {rnd:1, turn:'you'}; },
  /* the boat-race (435) */
  boatStart(c, st, H){ H.F(c).boat = {me:BOARD.start.slice(), oar:0, wind:1, turn:0, wa:0, head:null, honor:false, phase:'head', last:'The oared boat moves first each turn.'}; },
  bookAct(c, v, H){
    if(v === 'curse') return FN.liftCurse(c, H);
    if(v.startsWith('fleece:')) return FN.fleeceAct(c, v.slice(7), H);
    if(v.startsWith('golden:')) return FN.goldenAct(c, v.slice(7), H);
    if(v.startsWith('cart:')) return FN.cartAct(c, v.slice(5), H);
    if(v.startsWith('boat:')) return FN.boatAct(c, v.slice(5), H); },
  fleeceAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'fleece') return;
    if(v === 'roll' && !F.fl){ const d = H.roll(2); H.rec('You and Markos', d, 6, 0, 'choose one of the two'); F.fl = d; H.say(c, `You roll ${d[0]}; Markos rolls ${d[1]}.`); return; }
    if(!F.fl) return; const [a, b] = F.fl;
    const dbl = rul(c, 'rDouble') === 'a' ? (a === b && (a === 1 || a === 6)) : ((a === 1 || a === 6) && (b === 1 || b === 6));
    let to;
    if(v === 'end' && dbl) to = '208';
    else if(/^pick[01]$/.test(v) && !dbl) to = {1:'161', 2:'13', 3:'49', 4:'304', 5:'333', 6:'82'}[F.fl[+v.slice(4)]];
    if(!to) return; delete F.fl; c.g.q.shift(); H.enter(c, to); },
  goldenAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'golden') return; const g = H.num(c.gold);
    if(v === 'retire' && g === 0){ c.g.q.shift(); return H.enter(c, '204'); }
    if(v === 'quit' && g > 0){ c.g.q.shift(); return H.enter(c, '141'); }
    if(v !== 'roll' || g < 1) return;
    const d = H.roll(2), x = d[0] - d[1]; H.rec('The Golden Fleece: you, then your opponent', d, 6, 0, 'yours less his');
    let msg = `You roll ${d[0]}, he rolls ${d[1]}: ${x >= 0 ? '+' : ''}${x}. `;
    if(x >= 3 || x <= -3){ if(rul(c, 'rStake') === 'b'){ c.gold = g - 1; msg += 'Your stake is lost. '; } H.say(c, msg); F.golden = null; c.g.q.shift(); return H.enter(c, x >= 3 ? '14' : '243'); }
    if(x === 2){ c.gold = g + 1; msg += 'You win back your stake and one obol more.'; } else if(x === 1) msg += 'You win back your stake.'; else { c.gold = g - 1; msg += 'You lose your stake.'; }
    F.golden = msg; H.say(c, msg + ` Obols: ${c.gold}.`); },
  cartAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'cartfight') return; const K = F.cart = F.cart || {rnd:1, turn:'you'};
    if(v !== 'roll') return; const d = H.roll(2), t = H.sum(d), me = K.turn === 'you';
    H.rec(me ? 'Your blow' : 'The farmer\u2019s blow', d, 6, 0, '11\u201312 knocks out, 9\u201310 knocks off, 2 the striker falls');
    const go = (to, why) => { H.say(c, why); delete F.cart; c.g.q.shift(); H.enter(c, to); };
    if(t >= 11) return me ? go('199', `You roll ${t}: the farmer is knocked out.`) : go('378', `He rolls ${t}: you are knocked out.`);
    if(t >= 9) return me ? go('199', `You roll ${t}: the farmer falls off the cart.`) : go('517', `He rolls ${t}: you fall off the cart.`);
    if(t === 2) return me ? go('517', 'You roll 2: you fall off the cart yourself.') : go('199', 'He rolls 2: the farmer falls off the cart himself.');
    K.last = `${me ? 'You roll' : 'The farmer rolls'} ${t}: nothing.`; H.say(c, K.last);
    if(me){ K.turn = 'him'; return; } K.turn = 'you'; K.rnd++; if(K.rnd > 5) return go('79', 'Five rounds, and both of you are still on the cart.'); },
  boatFree(x, y){ return x >= 0 && y >= 0 && x < BOARD.w && y < BOARD.h; },
  boatAct(c, v, H){ const st = c.g.q[0], F = H.F(c); if(!st || st.t !== 'boat') return; const B = F.boat; if(!B) return;
    const oarAt = () => BOARD.track[B.oar];
    const finish = (to, why) => { H.say(c, why); delete F.boat; c.g.q.shift(); H.enter(c, to); };
    if(B.phase === 'head'){
      if(v.startsWith('h:')){ B.head = +v.slice(2); return; }
      if(v === 'honor'){ B.honor = !B.honor && H.num(c.hon) > 0; return; }
      if(v !== 'roll' || B.head == null) return;
      /* a) the oared boat advances, unless you are on the square it would move to */
      const nx = BOARD.track[B.oar + 1]; if(!(nx[0] === B.me[0] && nx[1] === B.me[1])) B.oar++;
      if(B.oar >= BOARD.track.length - 1) return finish('485', 'The oared boat is home first.');
      /* b) the wind */
      if(B.honor) H.setHon(c, -1, 'one more on the wind die');
      const d = H.roll(1), r = d[0] + (B.honor ? 1 : 0); H.rec('The wind', d, 6, B.honor ? 1 : 0, '1 current west, 2 backs, 6 veers'); B.honor = false; B.turn++;
      if(r === 1){ B.last = 'Little wind: the current takes you one square west.'; return FN.boatMove(c, B, 6, 1, H, finish); }
      if(r === 2){ B.wind = (B.wind + 7) % 8; B.last = `The wind backs to the ${WIND_NAME[B.wind]}.`; } else if(r >= 6){ B.wind = (B.wind + 1) % 8; B.last = `The wind veers to the ${WIND_NAME[B.wind]}.`; } else B.last = `The wind holds from the ${WIND_NAME[B.wind]}.`;
      const off = Math.min((B.head - B.wind + 8) % 8, (B.wind - B.head + 8) % 8);
      if(off === 0){ B.last += ' You are heading into the wind and cannot move.'; H.say(c, B.last); B.head = null; return; }
      if(off === 1) return FN.boatMove(c, B, B.head, 1, H, finish);
      B.phase = 'dist'; H.say(c, B.last); return; }
    if(B.phase === 'dist' && /^d[12]$/.test(v)){ B.phase = 'head'; return FN.boatMove(c, B, B.head, +v.slice(1), H, finish); } },
  boatMove(c, B, dir, n, H, finish){ const [dx, dy] = DV[dir], oar = BOARD.track[B.oar]; let moved = 0;
    for(let i = 0; i < n; i++){ const x = B.me[0] + dx, y = B.me[1] + dy, k = x + ',' + y;
      if(!FN.boatFree(x, y)){ B.last += ' The edge of the course stops you.'; break; }
      if(oar[0] === x && oar[1] === y){ B.last += ' The oared boat is in the way.'; break; }
      if(BOARD.rocks.includes(k) || BOARD.reef.includes(k)){ B.me = [x, y]; return finish('562', B.last + ` You sail ${DIRS[dir]} on to the ${BOARD.reef.includes(k) ? 'reef' : 'rocks'}.`); }
      let a = ang(x, y) - ang(B.me[0], B.me[1]); if(a > Math.PI) a -= 2 * Math.PI; if(a < -Math.PI) a += 2 * Math.PI; B.wa += a;
      B.me = [x, y]; moved++;
      if(x === BOARD.start[0] && y === BOARD.start[1] && B.wa > 1.6 * Math.PI) return finish('581', B.last + ' You cross the line first.'); }
    if(moved) B.last += ` You move ${moved} square${moved > 1 ? 's' : ''} ${DIRS[dir]}.`; H.say(c, B.last); B.head = null; }
};
const VIEWS = {
  fleece(c, st, K){ const F = c.sf, d = F.fl;
    if(!d) return `${K.L('Phoenician rules', 'Roll one die for you and one for Markos, then choose one of the two rolls: 1 to 161, 2 to 13, 3 to 49, 4 to 304, 5 to 333, 6 to 82. When both are ones or sixes, the game ends (208).')}${K.diceBtn('xbook', 'Roll for you and Markos', 2, 'fleece:roll')}`;
    const dbl = rul(c, 'rDouble') === 'a' ? (d[0] === d[1] && (d[0] === 1 || d[0] === 6)) : ((d[0] === 1 || d[0] === 6) && (d[1] === 1 || d[1] === 6));
    const T = {1:'161', 2:'13', 3:'49', 4:'304', 5:'333', 6:'82'};
    return `${K.L(`You rolled ${d[0]}; Markos rolled ${d[1]}.`, dbl ? 'Ones or sixes: the game is over.' : 'Choose one of the two rolls.')}<div class="gopts">${dbl ? '<button data-a="xbook" data-v="fleece:end"><span>Turn to 208</span></button>' : `<button data-a="xbook" data-v="fleece:pick0"><span>Take your ${d[0]} (turn to ${T[d[0]]})</span></button><button data-a="xbook" data-v="fleece:pick1"><span>Take Markos\u2019 ${d[1]} (turn to ${T[d[1]]})</span></button>`}</div>`; },
  golden(c, st, K){ const g = K.num(c.gold), F = c.sf;
    const head = `<div class="gsum"><div class="crow"><span class="ck">Your obols</span><span class="cv">${g}</span></div></div>${F.golden ? `<p class="hint">${K.esc(F.golden)}</p>` : ''}`;
    if(g === 0) return `${K.L('The Golden Fleece', 'You have no obols left: you must retire.')}${head}<div class="gopts"><button data-a="xbook" data-v="golden:retire"><span>Retire (turn to 204)</span></button></div>`;
    return `${K.L('The Golden Fleece', 'Stake one obol, roll one die for you and one for your opponent, and take his from yours: +3 or more to 14; +2 your stake back and one more; +1 your stake back; 0 to \u22122 you lose the stake; \u22123 or less to 243.')}${head}${K.diceBtn('xbook', 'Stake one obol and roll', 2, 'golden:roll')}<div class="gopts"><button data-a="xbook" data-v="golden:quit"><span>Give in while you still have obols (turn to 141)</span></button></div>`; },
  cartfight(c, st, K){ const C = c.sf.cart || {rnd:1, turn:'you'};
    return `${K.L(`The fight on the cart: round ${Math.min(5, C.rnd)} of 5`, 'Each of you in turn rolls two dice: 11 or 12 knocks the other out, 9 or 10 knocks him off the cart, and 2 means the one who rolled falls off himself.')}${C.last ? `<p class="hint">${K.esc(C.last)}</p>` : ''}${K.diceBtn('xbook', C.turn === 'you' ? 'Your blow' : 'The farmer\u2019s blow', 2, 'cart:roll')}`; },
  boat(c, st, K){ const B = c.sf.boat; if(!B) return '';
    const S = 34, W = BOARD.w * S, Hh = BOARD.h * S, cell = (x, y, cls) => `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" class="${cls}"/>`;
    let svg = `<svg viewBox="-2 -2 ${W + 4} ${Hh + 4}" width="${W + 4}" height="${Hh + 4}" role="img" aria-label="The boat-race course" style="max-width:100%;height:auto">`;
    for(let y = 0; y < BOARD.h; y++) for(let x = 0; x < BOARD.w; x++) svg += `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" fill="none" stroke="currentColor" stroke-opacity=".35"/>`;
    for(const k of BOARD.rocks){ const [x, y] = k.split(',').map(Number); svg += `<rect x="${x * S + 2}" y="${y * S + 2}" width="${S - 4}" height="${S - 4}" rx="6" fill="currentColor" fill-opacity=".75"/>`; }
    for(const k of BOARD.reef){ const [x, y] = k.split(',').map(Number); svg += `<rect x="${x * S + 3}" y="${y * S + 6}" width="${S - 6}" height="${S - 12}" rx="8" fill="none" stroke="currentColor" stroke-dasharray="2 2"/><text x="${x * S + S / 2}" y="${y * S + S / 2 + 3}" font-size="8" text-anchor="middle" fill="currentColor">reef</text>`; }
    svg += `<rect x="${BOARD.start[0] * S}" y="${BOARD.start[1] * S}" width="${S}" height="${S}" fill="currentColor" fill-opacity=".2"/><text x="${BOARD.start[0] * S + S / 2}" y="${(BOARD.start[1] + 1) * S + 12}" font-size="10" text-anchor="middle" fill="currentColor">Start</text>`;
    svg += `<polyline points="${BOARD.track.map(([x, y]) => `${x * S + S / 2},${y * S + S / 2}`).join(' ')}" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/>`;
    const [ox, oy] = BOARD.track[B.oar]; svg += `<circle cx="${ox * S + S / 2}" cy="${oy * S + S / 2}" r="9" fill="none" stroke="currentColor" stroke-width="3"/><text x="${ox * S + S / 2}" y="${oy * S + S / 2 + 3}" font-size="8" text-anchor="middle" fill="currentColor">oars</text>`;
    svg += `<path d="M${B.me[0] * S + 8},${B.me[1] * S + S - 8} L${B.me[0] * S + S - 8},${B.me[1] * S + S - 8} L${B.me[0] * S + S / 2},${B.me[1] * S + 6} Z" fill="currentColor"/>`;
    svg += '</svg>';
    const info = `<p class="hint">Wind from the ${WIND_NAME[B.wind]}. You may not sail straight into it; at 45\u00b0 to it you move one square; any other way you may move two. Leave the black rocks on your left (round them anticlockwise) and be first back to the start; the oared boat follows the dotted track. ${K.esc(B.last || '')}</p>`;
    if(B.phase === 'dist') return `${K.L('How far do you sail?')}${info}${svg}<div class="gopts"><button data-a="xbook" data-v="boat:d2"><span>Two squares ${DIRS[B.head]}</span></button><button data-a="xbook" data-v="boat:d1"><span>One square ${DIRS[B.head]}</span></button></div>`;
    const heads = DIRS.map((d, i) => `<button class="chip${B.head === i ? ' on' : ''}" data-a="xbook" data-v="boat:h:${i}" aria-pressed="${B.head === i}">${d}</button>`).join('');
    return `${K.L(`The boat-race: turn ${B.turn + 1}`, 'Declare your heading, then roll for the wind.')}${info}${svg}<div class="chips">${heads}</div>${K.num(c.hon) > 0 ? `<div class="chips"><button class="chip${B.honor ? ' on' : ''}" data-a="xbook" data-v="boat:honor" aria-pressed="${!!B.honor}">Spend 1 Honor: add one to the die</button></div>` : ''}${B.head != null ? K.diceBtn('xbook', `Head ${DIRS[B.head]} and roll for the wind`, 1, 'boat:roll', '1 current west, 2 backs, 3\u20135 holds, 6 veers') : ''}`; }
};
const RULINGS = [
  {k:'rDouble', q:'Phoenician rules (106): \u201cwhen both rolls are ones or sixes, go to 208\u201d. When does the game end?', a:'When the two dice show the same, both ones or both sixes', b:'When each die shows a one or a six, in any mix', why:'The words fit both: a double one or double six, or any pair of ones and sixes.'},
  {k:'rStake', q:'The Golden Fleece (401): on +3 or more you turn to 14, on \u22123 or less to 243. What becomes of the obol you staked?', a:'It comes back to you', b:'It is lost', why:'The table gives the stake for the other results but says nothing of it for these two.'},
  {k:'rOther', q:'At 218 the book says \u201cHave 1 other point\u201d after the mutineer falls to his knees. What point is that?', a:'1 Honor point, for the victory', b:'No point at all', why:'A misprint: the word that names the point is missing.'},
  {k:'rScourge', q:'At Olbia (25) you are stripped of your arms and armor to scourge yourself. Do you have them again when you leave (66)?', a:'Yes: the priests give them back', b:'No: they stay at Olbia', why:'The book takes them away and never says whether they are returned.'}
];
window.BOOKS['cr3'] = {id:'cr:3', sys:'cr', title:'Return of the Wanderer', series:'The Cretan Chronicles', start:'1', kit:[], S, fn:FN, views:VIEWS, rulings:RULINGS,
  italic:__ITALIC__, unreachable:[],
  /* where the book's own procedures can lead (for the test tools) */
  edges:{'106':['161','13','49','304','333','82','208'], '401':['14','243','204','141'], '13':['106','91'], '49':['106','91'], '161':['106','91'], '304':['106','91'], '243':['401'], '480':['111','501'], '515':['348','74','249'], '454':['199','378','517','79'], '435':['485','581','562'], '497':['291']},
  begin(c){ c.gold = 0; c.intel = c.intel || 0; },
  test(c, t){ const F = c.sf || {};
    if(t === 'shEven') return (+c.sh || 0) % 2 === 0;
    if(t === 'beasts3') return (+F.beastsWon || 0) >= 3;
    if(t === 'gameWon') return (F.gameItems || []).length > 0;
    if(t === 'sword') return (c.weap || []).some(isSword);
    if(t === 'shortsword') return (c.weap || []).some(w => /shortsword/i.test(w.n));
    if(t === 'helmet') return (c.arm || []).some(a => /helmet/i.test(a.n) || a.k === 'helmet');
    return undefined; },
  onEnter(c, id, H){ const F = H.F(c); const s = String(id);
    if(s === '435' && !F.boat) FN.boatStart(c, {}, H);
    if(s === '454') FN.cartStart(c, {}, H);
    if(s === '401') F.golden = null; },
  sheetRows(c){ const F = c.sf, R = [['Obols', String(+c.gold || 0)]];
    if(+c.intel) R.push(['Intelligence', String(+c.intel)]);
    if(F.woundFloor) R.push(['Asclepius\u2019 curse', 'Wounded until you pay 4 Honor']);
    if(F.steps && (F.steps.arm.length || F.steps.weap.length)) R.push(['Left on the steps', [...F.steps.arm, ...F.steps.weap].map(x => x.n).join(', ')]);
    if(F.mBonus || F.pBonus) R.push(['The cursed ring', 'Might and Protection 1 less']);
    return R; },
  extraBtn(c){ if(!c.sf.woundFloor || (+c.hon || 0) < 4) return ''; return `<div class="gopts"><button data-a="xbook" data-v="curse"><span>Pay 4 Honor to lift Asclepius\u2019 curse</span></button></div>`; },
  startLine:'You begin Return of the Wanderer at paragraph 1.',
  pdfPage(sec, np){ const n = PG[String(sec)] || 6; return Math.min(np || 999, n); }};
})();
