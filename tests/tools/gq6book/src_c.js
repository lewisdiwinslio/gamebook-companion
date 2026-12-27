
/* the Dreamtime (pages 199 to 201): only when you decide to SLEEP; no magic, weapons or armor */
def('d2', note('You are falling, from a cliff onto jagged rocks.'), roll('The landing: two dice of LIFE POINTS', 2, [], {k:'fall', luck:false}), fn('lossK', {k:'fall', why:'the fall'}), WAKE);
def('d3', note('A wax doll of you, and a vat of healing ointment.'), roll('The Voodoo: one die, above 3 heals', 1, [[1, 3, [roll('The foul mixture: two dice of LIFE POINTS lost', 2, [], {k:'vood', luck:false}), fn('lossK', {k:'vood', why:'the Voodoo'})]], [4, 6, [roll('Two dice of LIFE POINTS back', 2, [], {heal:true, why:'the healing ointment', luck:false})]]]), WAKE);
def('d4', note('You dream you are dreaming you are dreaming\u2026 keep throwing until a double 6.'), roll('Break out of the dream: a double 6', 2, [[2, 11, [to('d4')]], [12, 12, WAKE]], {luck:false}));
def('d5', lp(-10, 'indigestion from a scrambled dragon\u2019s egg'), fn('dragonEgg'), WAKE);
def('d6', note('A swamp infested with Lizard Men: one die for how many.'), roll('How many Lizard Men: one die', 1, [], {k:'lizN', luck:false}), fn('lizards'));
def('d7', note('A banquet of the Borgias: a blue goblet and a red.'), roll('Which goblet: one die, up to 3 the red', 1, [[1, 3, [half('the curare in the red goblet')]], [4, 6, [fn('hemlock')]]], {luck:false}), WAKE);
def('d8', note('Merlin\u2019s perpetual motion spell: back to the start of the Dreamtime.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));
def('d9', note('Three fireballs to dodge: one die each; more than 2 and it misses, and you add your score to your LIFE POINTS.'), ...[1, 2, 3].map(i => roll(`Fireball ${i}: one die`, 1, [[1, 2, [die('The fireball hits.')]], [3, 6, [fn('fbDodge')]]], {luck:false})), WAKE);
def('d10', note('A coded scroll in a musty cave: SPIELUNKER.'), WAKE);
def('d11', flag('fungoidD'), note('A noxious disease from a fungoid forest: one LIFE POINT a section until you chew a warthog\u2019s ear.'), WAKE);
def('d12', note('A warthog, and an almost irresistible urge to chew its ear. It prefers you leave its ears alone.'), ch('The warthog\u2019s ear.', ['Leave it alone', WAKE], ['Chew its ear: fight it to the death first', [fight([{n:'warthog', lp:22, hit:5, dmg:3}], {fr:false, you:DREAM, note:'22 LIFE POINTS, hits on 5, +3. No weapons, armor or magic in the Dreamtime.', win:[unflag('fungoidD'), note('You chew the warthog\u2019s ear.'), ...WAKE]})]]));

/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const KEY = {2:'120', 3:'122', 4:'124', 5:'127', 7:'129', 8:'132', 10:'137', 11:'143'};
const PLACES = [[5, 'the village well'], [7, 'the Gatehouse'], [20, 'the duckpond'], [30, 'the market square'], [38, 'the Abbey'], [42, 'the Almshouse'], [47, 'Acton\u2019s Farm'], [51, 'the Marketmaster\u2019s house'], [54, 'the Town Hall'], [58, 'the stockyard'], [62, 'the Abbey House'], [67, 'the cattle-pen']];
const ROOMS = {'118':'the Throne Room', '164':'the Waiting Room', '172':'the Guardroom', '179':'the Courtyard', '176':'the King\u2019s anteroom', '185':'the west Stables', '190':'the east Stables', '199':'the Entrance and exit passage', '208':'the Throne Room\u2019s north-west door', '212':'the Throne Room\u2019s west door', '217':'the Guardroom\u2019s east door', '221':'the Guardroom\u2019s west door'};
const ADJ = {'118':['164', '208', '212', '176'], '164':['118', '172'], '172':['164', '179', '221', '217'], '179':['172', '185', '190', '199'], '176':['118'], '190':['179'], '185':['179']};
/* where a death sends you back to (Section 14: the start of the sequence where you were killed) */
const SEQ = {village:['34', 'Glastonbury Village'], gate:['17', 'the road to the Castle'], tunnels:['60', 'the secret way, at the cave'], dungeon:['95', 'Camelot dungeons, in the cell where you came in'], plan:['118', 'the Throne Room of the Castle'], tor:['32', 'the Great Marsh'], astral:['162', 'the Astral Plane']};
const seqOf = id => { const n = +id; if(!n) return null;
  if([17, 26, 43].includes(n)) return 'gate';
  if([60, 36, 33, 41, 44, 46, 49, 53, 57, 59, 61, 65, 66, 69, 71, 72, 74, 77, 80, 83, 86, 88, 90, 93, 97, 101].includes(n)) return 'tunnels';
  if([118, 164, 172, 176, 179, 185, 190, 199, 208, 212, 216, 217, 221].includes(n)) return 'plan';
  if([32, 55, 76, 79, 87, 92, 94, 99, 107, 121, 150].includes(n)) return 'tor';
  if([68, 75, 81, 82, 84, 85, 89, 91, 95, 96, 98, 100, 102, 103, 104, 105, 106, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 119, 123, 126, 128, 130, 131, 134, 135, 136, 139, 140, 142, 145, 148, 153, 154, 155, 157, 160, 163, 165, 167, 169, 171, 174, 175, 177, 180, 183, 186, 191, 193, 195, 197, 200, 203, 206].includes(n)) return 'dungeon';
  if(n >= 120 || n === 141 || n === 162) return 'astral';
  if([1, 2, 10, 22, 50].includes(n)) return 'start';
  return 'village'; };

const FN = {
  /* the map of Glastonbury Village */
  village(c, st, H){ const s = F_(c), seen = s.seen = s.seen || {}, o = [];
    for(const [n, nm] of PLACES) o.push([seen[n] ? `${n}: ${nm}` : `Number ${n} on your map`, [to(n)]]);
    if(s.knows60) o.push(['The secret way into Camelot, at 60', [to(60)]]);
    if(!H.test(c, 'rul:r34=b')){ o.push(['Leave by the Road to the Tor, at 32', [to(32)]]); o.push(['Leave, and climb Cadbury Hill to Camelot, at 17', [to(17)]]); }
    return [{t:'choose', q:'Glastonbury Village: the map on page 202. Choose a numbered place.', o}]; },
  /* the Castle Plan: from room to room, in order */
  plan(c, st, H){ const r = st.at || F_(c).room || '118', o = (ADJ[r] || ['118']).map(n => [`${ROOMS[n] ? ROOMS[n][0].toUpperCase() + ROOMS[n].slice(1) : 'Section ' + n}, at ${n}`, [to(n)]]);
    return [{t:'choose', q:`The Castle Plan (page 204): you are in ${ROOMS[r] || 'the Castle'}.`, o}]; },
  /* Section 163, and the northern door in its west wall */
  c163(c, st, H){ const north = H.test(c, 'rul:r163=b') ? '189' : '180';
    return [ch('A north-south corridor: T-junctions at both ends, a branch east midway, a branch west nearer the north, and two doors in the west wall.', ['The east-west corridor to the south, at 148', 148], ['The east-west corridor to the north, at 110', 110], ['The branch corridor east, at 154', 154], ['The branch corridor west, at 111', 111], [`The northernmost door in the west wall, at ${north}`, north], ['The door further south, at 119', 119])]; },
  /* old Acton's offer */
  acton(c, st, H){ const s = F_(c), o = [['Back to your map', [MAP]]];
    if(!s.dog) o.unshift(['Take Clarence with you: turn first to 9', [to(9)]]);
    o.unshift(s.been17 ? ['A return trip to the Castle, at 60', [flag('knows60'), to(60)]] : ['The Castle, at 17', [to(17)]]);
    return [{t:'choose', q:'Old Acton\u2019s advice. Take the mutt or not, then go.', o}]; },
  dogJoin(c, st, H){ if(c.dogLP == null) c.dogLP = 25; return []; },
  /* the green stone and its Green Dragon (12) */
  stoneUse(c, st, H){ c.stone = Math.max(0, num(c.stone) - 1); H.say(c, `You rub the green stone (${c.stone} ${c.stone === 1 ? 'call' : 'calls'} left).`); return []; },
  gdNow(c, st, H){ return [roll('The Green Dragon: one die, and note it', 1, [], {k:'gd1', luck:false}), roll('Again: higher than the first, and it fights for you', 1, [], {k:'gd2', luck:false}), fn('gdOut')]; },
  gdOut(c, st, H){ const a = num(c.sf.gd1), b = num(c.sf.gd2);
    if(b > a){ H.say(c, `${b} beats ${a}: the dragon would fight for you, but nothing is hassling you here, and it fades.`); return [ch('Back to where you were.', ['Climb the steps to your map', [MAP]])]; }
    H.say(c, `${b} against ${a}: the Green Dragon attacks you.`); return [fight([{n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}], {fr:false, note:'40 LIFE POINTS; its breath does 10 on any successful hit, and a throw of 12 turns you to solid gold. A fight to the death.', win:[ch('Back to where you were.', ['Climb the steps to your map', [MAP]])]})]; },
  gdOutside(c, st, H){ const a = num(c.sf.gd1), b = num(c.sf.gd2);
    if(b > a){ H.say(c, `${b} beats ${a}: the dragon would fight for you, but nothing is hassling you now, and it fades.`); return []; }
    H.say(c, `${b} against ${a}: the Green Dragon attacks you.`); return [fight([{n:'Green Dragon', lp:40, hit:6, flat:10, gold12:true}], {fr:false, note:'40 LIFE POINTS; its breath does 10 on any successful hit, and a throw of 12 turns you to solid gold. A fight to the death.'})]; },
  pitHurt(c, st, H){ H.chgLP(c, -num(c.sf.pit), {why:'the pit'}); return []; },
  spearHurt(c, st, H){ H.chgLP(c, -num(c.sf.spear), {why:'the spear'}); return []; },
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]), {why:st.why}); return []; },
  gems(c, st, H){ c.gems = num(c.gems) + 20000; return []; },
  /* the Guardian Wyrm */
  wyrm32(c, st, H){
    if(F_(c).wyrmDead) return [note('The marsh, and the remains of the Guardian Wyrm: enemies you have killed stay dead. The way to the Tor is clear.'), to(99)];
    return [note('The road peters out into a great marsh. EJ complains about testing the ground. The Guardian Wyrm erupts, more than fifty feet of it, with EJ clamped in its teeth: 1,000 LIFE POINTS, strikes on 1, +50. Only Uther Pendragon ever beat it, with a magical Mirrored Shield.'),
      ch('The Guardian Wyrm.', ['Take your chances with the Mirrored Shield, at 55', 55, 'has:Pendragon\u2019s Mirror Shield'], ['Save yourself a lot of pain: go direct to 14', [die('The Guardian Wyrm.')]])]; },
  /* the case in the rubbish under the stables */
  shield216(c, st, H){ const needKey = H.test(c, 'rul:r216=b');
    if(needKey && !hasC(c, 'Universal Key')) return [note('A wooden case tagged \u2018Property of Uther\u2019, under the encyclopaedias, and locked: without the Universal Key you cannot open it. Up the spiral staircase and through a secret door into the throne room.'), to(118)];
    return [once('shield', item('Pendragon\u2019s Mirror Shield')), note('A ladder down, a twisting tunnel, an unlocked oak door, a room of amazing rubbish, and a case tagged \u2018Property of Uther\u2019: Pendragon\u2019s Mirror Shield! Up the spiral staircase and through a secret door into the throne room.'), to(118)]; },
  /* Merlin's vampire butler */
  vamp149(c, st, H){ const dm = H.test(c, 'rul:r149=b') ? 3 : 0, V = (o) => Object.assign({n:'vampire butler', lp:38, hit:3, dmg:dm, vamp:true, hum:true, sex:'m'}, o || {});
    const N = 'He hits on 3; his teeth\u2019s damage is not printed (see the ruling). A 12 from him fangs you in the throat: you die, and lose 15 LIFE POINTS from your next incarnation.';
    const o = [['Fight him to the death with EJ', [fight([V()], {fr:false, note:'38 LIFE POINTS. ' + N, win:204})]]];
    if(hasC(c, 'Stake (wooden, suitable for Vampires)')) o.unshift(['Use the wooden stake: your first successful strike finishes him', [fight([V({staked:true})], {fr:false, you:{hit:6, noWeapons:true}, note:'With the stake, not EJ: you hit on 6, and your first successful strike puts paid to him. ' + N, win:204})]]);
    return [note('Nothing happens, burglar or vandal; then a tap on your shoulder: \u2018I\u2019m the butler. Also the Security Officer\u2026\u2019 A vampire.'), {t:'choose', q:'The vampire.', o}]; },
  /* the Astral Plane: Pathwalking and the Key */
  pwZero(c, st, H){ F_(c).pw = 0; return []; },
  keyRoll2(c, st, H){ return [roll('The Key in 162 again: two dice', 2, [[2, 12, [fn('keyGo2')]]], {luck:false})]; },
  keyGo2(c, st, H){ const v = c.g.lastRoll; if(v === 6 || v === 9 || v === 12){ F_(c).pw = 2; H.say(c, `${v}: still a Pathwalker, for two paths.`); return [fn('keyRoll2')]; } return [note(`${v}: the Key sends you to the sphere at ${KEY[v]}.`), to(KEY[v])]; },
  keyRoll(c, st, H){ return [roll('The Key in 162: two dice', 2, [[2, 12, [fn('keyGo')]]], {luck:false})]; },
  keyGo(c, st, H){ const v = c.g.lastRoll, p = st.p || [];
    if(v === 6 || v === 9 || v === 12){ F_(c).pw = 2; H.say(c, `${v}: you are an Astral Pathwalker, for two paths.`);
      if(!p.length) return [note('You are still on the plain, with no sphere yet: roll on the Key again for the sphere you arrive at, keeping your Pathwalking.'), fn('keyRoll2')];
      return [FN.walkCh(p, 'You are a Pathwalker: walk a path (one more after this).')]; }
    return [note(`${v}: the Key sends you to the sphere at ${KEY[v]}.`), to(KEY[v])]; },
  walkCh(p, q){ return {t:'choose', q, o:p.map(([d, n]) => [`${d}, to ${n}`, [fn('walk'), to(n)]])}; },
  walk(c, st, H){ const s = F_(c); s.pw = Math.max(0, num(s.pw) - 1); H.say(c, s.pw ? 'You walk the path: one more path left.' : 'You walk the path: no Pathwalking left when you arrive.'); return []; },
  astral(c, st, H){ const s = F_(c), p = st.p || [];
    if(num(s.pw) > 0) return [FN.walkCh(p, 'You have Pathwalking left: walk a path.')];
    return [roll('No Pathwalking left: two dice on the Key in 162', 2, [[2, 12, [fn('keyGo', {p})]]], {luck:false})]; },
  ast178(c, st, H){ const w = H.test(c, 'rul:r178=b') ? 164 : 215; return [FN.astral(c, {p:[['North', '132'], ['West', String(w)], ['East', '205']]}, H)].flat(); },
  ast168(c, st, H){ return FN.astral(c, {p:[['West', '122'], ['North-west', '120'], ['South-east', '156']]}, H); },
  ast125(c, st, H){ const o = [['The winding path over the horizon, to 144', [to(144)]], ['The tunnel down, to 152', [to(152)]], ['Throw two dice to visit another sphere', [roll('Two dice on the Key in 162', 2, [[2, 12, [fn('keyGo', {p:[['North-east', '120'], ['South-east', '146']]})]]], {luck:false})]]];
    if(num(F_(c).pw) > 0) o.push(['Pathwalk north-east, to 120', [fn('walk'), to(120)]], ['Pathwalk south-east, to 146', [fn('walk'), to(146)]]);
    return [{t:'choose', q:'The asteroid.', o}]; },
  force202(c, st, H){ const s = F_(c);
    if(hasC(c, 'Amulet of Sarabanda') && s.amuletOn) return [note('Clunk! An invisible forcefield: but you are wearing the Amulet of Sarabanda.'), to(210)];
    if(hasC(c, 'Amulet of Sarabanda')) return [note('Clunk! An invisible forcefield; you carry the Amulet of Sarabanda, but do not wear it.'), FN.astral(c, {p:[['North-west', '192'], ['South-east', '151']]}, H)].flat();
    return [note('Clunk! An invisible forcefield, and no Amulet: the blow on the head kills you within eighteen seconds.'), die('The forcefield.')]; },
  koot(c, st, H){ const a = num(c.sf.kootMe), b = num(c.sf.kootIt);
    if(a === b){ H.say(c, `${a} each: try again.`); return [roll('Your strength: two dice', 2, [], {k:'kootMe'}), roll('The Kootbraker\u2019s strength: two dice', 2, [], {k:'kootIt', luck:false}), fn('koot')]; }
    if(a < b) return [die(`${a} against the Kootbraker\u2019s ${b}: your skull caves in.`)];
    H.say(c, `${a} against ${b}: you break the embrace.`); return [FN.astral(c, {p:H.test(c, 'rul:r124=b') ? [['South-east', '138'], ['More or less east', '133']] : [['South-east', '138'], ['West', '146']]}, H)].flat(); },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('34')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  dragonEgg(c, st, H){ if(num(c.lp) <= 0) return []; const cap = num(c.lpS) + num(c.perm), n = H.test(c, 'rul:rD5=b') ? num(c.lp) * 2 : Math.min(cap, num(c.lp) * 2); c.lp = n; H.say(c, `Dragon power: your LIFE POINTS are doubled, to ${n}.`); return []; },
  hemlock(c, st, H){ const cap = num(c.lpS) + num(c.perm), add = Math.floor(num(c.lp) / 2); H.chgLP(c, Math.min(add, Math.max(0, cap - num(c.lp))), {why:'the hemlock in the blue goblet'}); H.say(c, 'The blue goblet: half your LIFE POINTS added (no more than your starting total).'); return []; },
  fbDodge(c, st, H){ const v = num(c.g.lastRoll), cap = num(c.lpS) + num(c.perm); H.chgLP(c, Math.min(v, Math.max(0, cap - num(c.lp))), {why:'dodging a fireball'}); return []; },
  lizards(c, st, H){ const n = Math.max(1, num(c.sf.lizN)); return [fight(Array.from({length:n}, (_, i) => ({n:`Lizard Man ${i + 1}`, lp:10, hit:6, dmg:2})), {fr:false, you:DREAM, note:`${n} Lizard Men, 10 LIFE POINTS each, hit on 6, +2. Those you kill may come out of the dream to fight for you.`, win:[fn('lizKeep', {n})]})]; },
  lizKeep(c, st, H){ c.liz = (c.liz || []).concat(Array.from({length:st.n}, () => 10)); H.say(c, `${st.n} Lizard Man${st.n > 1 ? 'en' : ''} will fight for you in your adventure, until you or they are killed.`); return WAKE; },
  /* Section 14 */
  dead14(c, st, H){ const s = F_(c), q = SEQ[s.seq] || null, o = [];
    if(q) o.push([`Re-roll your LIFE POINTS and start again at ${q[1]} (${q[0]})`, [fn('restart', {to:q[0]})]]);
    o.push(['Re-roll your LIFE POINTS and go back to the very beginning (2)', [fn('restart', {to:'2', fresh:true})]]);
    return [{t:'choose', q:'Killed stone dead. Re-roll your LIFE POINTS: you need only go back to the start of the sequence where you were killed, unless you want the beginning.', o}]; },
  restart(c, st, H){ H.rollLP(c); const s = F_(c), keep = {}, fresh = st.fresh || H.test(c, 'rul:r14=b');
    for(const k of ['rul', 'seen', 'knows60', 'been17', 'kranTold', 'fiendRhyme', 'churchMan', 'rot', 'dog', 'amuletOn', 'helmOn', 'wyrmDead']) if(s[k] != null) keep[k] = s[k];
    for(const k of Object.keys(s)) if(/^got_/.test(k) && !fresh) keep[k] = s[k];
    if(s.vampNext){ c.lpS = Math.max(1, num(c.lpS) - 15); c.lp = Math.max(1, num(c.lp) - 15); H.say(c, 'The vampire\u2019s bite: 15 LIFE POINTS less in this incarnation.'); }
    if(fresh){ c.inv = ['Excalibur Junior', 'Dragonskin jacket']; c.gold = 0; c.gems = 0; c.pot = 0; c.salve = 0; c.stone = 0; c.madN = 0; c.liz = []; delete keep.amuletOn; delete keep.helmOn; delete keep.dog; c.dogLP = null; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp} (best of ${c.lpTries.join(', ')}).${fresh ? ' Only EJ and your Dragonskin Jacket go with you.' : ' You keep what you carried.'}`);
    if(st.to === '162') return [to(162)];
    return [to(st.to)]; }
};
