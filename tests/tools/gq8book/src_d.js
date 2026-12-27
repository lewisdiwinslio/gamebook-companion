
/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const allyList = f => f.allies || (f.allies = []);
const fighting = a => a.lp > 0;
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;
const ALLY = {skel:{n:'the skeleton', hit:5, dmg:2, lpK:'skelLP'}, tiger:{n:'the orang-utiger', hit:4, dmg:3, lpK:'tigerLP', fast:true}, dragon:{n:'the gold-eyed dragon', hit:6, dmg:0, lpK:'dragonLP'}};
const addAlly = (c, f, k, H) => { if(allyList(f).some(a => a.k === k)) return; const A_ = ALLY[k]; allyList(f).push({k, n:A_.n, lp:num(c[A_.lpK]), hit:A_.hit, dmg:A_.dmg, fast:A_.fast}); joinNow(f, k); pickTank(c, f, H); };
const syncAllies = c => { const f = c.g && c.g.fight; if(!f) return; for(const a of allyList(f)) c[ALLY[a.k].lpK] = Math.max(0, a.lp); };
const PACK = [];

/* the castle map (page 41): rooms and their doors; the guard post (150) stands between the inner courtyard and the east */
const CROOM = {'92':'the open courtyard', '97':'the stables', '101':'the hay store', '107':'the groom\u2019s room', '113':'the inner courtyard', '118':'the waiting room', '125':'the room of the palace nerd', '133':'the Audience Chamber', '138':'the loo', '144':'the conservatory', '156':'the dressing room', '164':'the king\u2019s bedchamber', '170':'the Light Tower', '181':'the Dark Tower'};
const CADJ = {'92':['97', '107', '113', '101'], '97':['92'], '101':['92'], '107':['92'], '113':['92', '118', '138', '164', '156', '170'], '118':['113', '125'], '125':['118', '133'], '138':['113'], '144':['133', '181', '170'], '181':['144'], '170':['144', '164', '156', '113'], '164':['113', '156', '170'], '156':['113', '164', '170']};
const EAST = ['164', '156', '170', '144', '181'];
/* the dungeon (page 45): where you fell in, the stairs up (98) to the torture chamber, the crossroads (96) */
const DROOM = {'f':'where you fell in', '102':'the torture chamber', '96':'the crossroads', '108':'the chamber of the barred pit', '114':'the passage of cells', '119':'the stairs to daylight'};
const DADJ = {'f':['102', '96'], '102':['f'], '96':['f', '108', '114', '119'], '108':['96'], '114':['96'], '119':['96']};
const VPLACES = [[200, 'the Pogolfit field'], [208, 'the haggis farm'], [216, 'the moonshine distillery'], [126, 'the blacksmith\u2019s forge'], [230, 'the general store'], [180, 'the tavern'], [134, 'the duckpond'], [163, 'the thatched cottages'], [151, 'the Wee Kirk'], [189, 'Castle MacHoot']];
const RATING = n => n <= 0 ? 'Adventurer Lord' : n <= 5 ? 'Adventurer Knight' : n <= 10 ? 'Master Adventurer' : n <= 15 ? 'Senior Adventurer' : n <= 20 ? 'Adventurer Novice' : 'Bungling Nincompoop';
const cap1 = s => s[0].toUpperCase() + s.slice(1);

const FN = {
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]) * (st.mult || 1), {why:st.why}); return num(c.lp) <= 0 ? [die()] : []; },
  fullLP(c, st, H){ const n = H.cap(c) - num(c.lp); if(n > 0) H.chgLP(c, n, {why:'every LIFE POINT restored'}); return []; },
  heal(c, st, H){ const n = Math.min(st.n, Math.max(0, H.cap(c) - num(c.lp))); if(n) H.chgLP(c, n, {why:st.why}); return []; },
  perm20(c, st, H){ c.perm = num(c.perm) + 20; c.lp = num(c.lp) + 20; H.say(c, `20 PERMANENT LIFE POINTS (${c.perm} in all).`); return []; },
  poolSkin(c, st, H){ const s = F_(c); if(s.got_pool) return []; if(['Waterskin (full)', 'Wineskin (full)', 'Whiskeyskin (full)'].some(x => hasC(c, x))){ s.got_pool = 1; c.pool = 6; H.say(c, 'You fill your skin: six doses of the pool\u2019s water, each restoring you to full LIFE POINTS.'); } return []; },
  knarCharges(c, st, H){ c.knar = 2 * num(c.sf.knarN); H.say(c, `The Amulet of Knar has ${c.knar} charges.`); return []; },
  batCharges(c, st, H){ c.bat = num(c.sf.batN); H.say(c, `The vampire ring has ${c.bat} ${c.bat === 1 ? 'charge' : 'charges'}.`); return []; },
  wandCharges(c, st, H){ c.wand = num(c.sf.wandN); H.say(c, `The Lotus Wand has ${c.wand} ${c.wand === 1 ? 'use' : 'uses'}, once you know its word.`); return []; },
  skelJoin(c, st, H){ c.skelLP = 30; return []; },
  tigerJoin(c, st, H){ c.tigerLP = 30; return []; },
  shapes(c, st, H){ const n = Math.ceil(Math.max(0, num(c.sf.shp) - 2) / 2);
    if(!n){ H.say(c, 'You touched none of them.'); return [to(st.to)]; }
    return [fight(Array.from({length:n}, (_, i) => ({n:`weird shape ${i + 1}`, lp:10, hit:6, kill11:true})), {note:`${n} ${n === 1 ? 'shape' : 'shapes'}, 10 LIFE POINTS each; a throw of 11 or 12 from any kills you outright.`, win:[to(st.to)]})]; },
  wolves(c, st, H){ const n = Math.max(1, num(c.sf.wolfN)); return [fight(Array.from({length:n}, (_, i) => ({n:`timber wolf ${i + 1}`, lp:20, hit:6, dmg:2})), {note:`${n} wolves, 20 LIFE POINTS each, fangs +2. The wolf you attacked won\u2019t fight back.`, win:51})]; },
  ghosts(c, st, H){ const n = Math.max(1, num(c.sf.ghostN)); return [fight(Array.from({length:n}, (_, i) => ({n:`ghost ${i + 1}`, lp:10, hit:6, flat:0, kill11:true})), {note:`${n} ghosts, 10 LIFE POINTS each. On 6 or better a ghost frightens you but does no damage; on 11 or 12 its chill hand plucks out your heart.`, win:142})]; },
  vamps204(c, st, H){ const n = Math.max(1, Math.ceil(num(c.sf.vampN) / 2)); return [fight(Array.from({length:n}, (_, i) => ({n:`vampire ${i + 1}`, lp:25, hit:6, kill12:true, hum:true})), {note:`${n} ${n === 1 ? 'vampire' : 'vampires'}, 25 LIFE POINTS each, scores on 6, dice damage only; a double six drains every drop of your blood.`, win:212})]; },
  ninjas(c, st, H){ const n = Math.max(1, num(c.sf.ninjaN)); return [fight(Array.from({length:n}, (_, i) => ({n:`Astral Ninja ${i + 1}`, lp:15, hit:4, dmg:3})), {fr:false, note:`${n} Astral Ninjas, 15 LIFE POINTS each, strike on 4, +3. 5 LIFE POINTS back for every one you defeat.`, win:[fn('heal', {n:5 * n, why:'the Ninjas defeated'}), ...WAKE]})]; },
  kiltFall(c, st, H){ const v = num(c.g.lastRoll); H.chgLP(c, -v, {why:'the fall from the kilt rope'}); if(num(c.lp) <= 0) return [die('The kilt knots gave.')]; return [note('You must try the climb again.'), to(221)]; },
  creeperDone(c, st, H){ return []; },
  r84(c, st, H){ const h = H.test(c, 'rul:r84=b') ? 71 : 72; return [ch('Next.', ['Change your mind: the village, at 66', 66], ['The cliffs, at 68', 68], [`Chase the horses, at ${h}`, h], ['Walk south, at 77', 77])]; },
  alcohol(c, st, H){ if(hasC(c, 'Temperance card')) return [die('Alcohol! The Temperance card explodes and blows your head off.')]; return []; },
  smith(c, st, H){ F_(c).realLP = num(c.lp); return [fight([{n:'Smith the smith', lp:45, hit:6, id:'smith'}], {fr:false, pseudo:true, you:{hit:6, noWeapons:true}, note:'A test of strength in PSEUDO LIFE POINTS: 45 for him; yours start at your LIFE POINTS less the 5 he has just bonked off. Without EJ you need 6, dice damage only. Nobody dies: bring him to zero and you win.', win:[fn('realLP'), to(174)], dead:[fn('realLP'), note('He wins the test.'), ...VILLAGE]})]; },
  realLP(c, st, H){ const s = F_(c); if(s.realLP != null){ c.lp = s.realLP; delete s.realLP; H.say(c, 'The test is over: your real LIFE POINTS are as they were.'); } return []; },
  guards(c, st, H){ const half = Math.ceil(num(c.lp) / 2); const G = [1, 2].map(i => ({n:`sergeant-at-arms ${i}`, lp:20, hit:5, dmg:3, arm:2, koAt:10}));
    return [fight(G, {fr:false, koBelow:half + 1, note:`Two sergeants, 20 LIFE POINTS each, strike on 5, +3; their chain mail takes 2 off your damage. Not to the death: halve each of theirs (to 10) and you pass; if they halve yours (below ${half + 1}) they sling you back to the courtyard.`, win:[flag('guardsPast'), note('You may pass.'), fn('castle', {at:F_(c).wantE ? null : '113', go:F_(c).wantE})], ko:[note('They sling you all the way back to the courtyard.'), to(92)]})]; },
  castle(c, st, H){ const s = F_(c); const r = st.at || s.croom || '92'; const o = [];
    for(const n of CADJ[r] || ['92']){ if(n === '133' && r === '125' && !s.nerdDead) continue;
      const lbl = `${cap1(CROOM[n])}, at ${n}`;
      if(EAST.includes(n) && !EAST.includes(r) && !s.guardsPast) o.push([`${lbl} (past the guard post, at 150)`, [fn('wantE', {to:n}), to(150)]]);
      else o.push([lbl, [to(n)]]); }
    if(r === '92'){ o.push(['Buy a clockwork monkey, at 104', [to(104)]]); o.push(['Leave over the drawbridge, back to 48', [to(48)]]); }
    if(st.go){ delete s.wantE; return [to(st.go)]; }
    return [{t:'choose', q:`The castle map: you are in ${CROOM[r] || 'the castle'}.`, o}]; },
  wantE(c, st, H){ F_(c).wantE = st.to; return []; },
  dungeon(c, st, H){ const s = F_(c); const r = s.droom || 'f'; const o = [];
    for(const n of DADJ[r] || []){ o.push([n === 'f' ? 'Back to where you fell in' : `${cap1(DROOM[n])}, at ${n}`, [fn('dgo', {to:n})]]); }
    return [{t:'choose', q:`The dungeon map: you are at ${DROOM[r] || 'the dungeon'}.`, o}]; },
  dgo(c, st, H){ const s = F_(c), from = s.droom || 'f', t = st.to;
    if((from === 'f' && t === '102') || (from === '102' && t === 'f')){ s.dest = t; return [to(98)]; }
    if(t === 'f'){ s.droom = 'f'; return [note('Back where you fell in.'), fn('dungeon')]; }
    return [to(t)]; },
  stairs98(c, st, H){ const s = F_(c), dest = s.dest || '102', back = dest === '102' ? 'f' : '102';
    return [ch('The rickety stairs.', ['Go back the way you came', [fn('dset', {r:back}), fn('dungeon')]], ['Risk them', [roll('The stairs: two dice, 6 or more', 2, [[2, 5, [...HURT('Thrown down the stairs: a double dice roll of LIFE POINTS', 2, 'the rickety stairs')]], [6, 12, []]], {luck:false}), dest === '102' ? to(102) : fn('dset', {r:'f'}), ...(dest === 'f' ? [fn('dungeon')] : [])]])]; },
  dset(c, st, H){ F_(c).droom = st.r; return []; },
  village(c, st, H){ const o = VPLACES.map(([n, nm]) => [`${cap1(nm)}, at ${n}`, [to(n)]]);
    o.push(['Leave: the cliffs, at 68', [to(68)]], ['Leave: chase the horses, at 72', [to(72)]], ['Leave: walk south, at 77', [to(77)]]);
    return [{t:'choose', q:'Ochnatoberlochnaburry: the village map. Choose a place.', o}]; },
  goBack(c, st, H){ const p = c.path || [], back = p.length > 1 ? p[p.length - 2] : '8'; return [to(back === '220' ? '8' : back)]; },
  score(c, st, H){ const d = num(c.deaths); H.say(c, `DEATHOMETER: ${d} ${d === 1 ? 'death' : 'deaths'}. Adventure Score ${1000 - d}: ${RATING(d)}.`); return []; },
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('8')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  /* Section 14 */
  dead14(c, st, H){ c.deaths = num(c.deaths) + 1; const back = c.g.prev; const o = [];
    if(back && back !== '14' && back !== 'start') o.push([`Re-roll your LIFE POINTS and start again at the section where you were slaughtered (${/^d/.test(back) ? 'the Dreamtime' : back})`, [fn('restart', {to:/^d/.test(back) ? (F_(c).sleptAt || '8') : back})]]);
    o.push(['Re-roll your LIFE POINTS and start again from the beginning (1)', [fn('restart', {to:'1', fresh:true})]]);
    return [note(`DEATHOMETER: box ${c.deaths} blocked in.`), {t:'choose', q:'One late Pip. Re-roll your LIFE POINTS (once, this time), then choose.', o}]; },
  restart(c, st, H){ const d = H.roll(2); c.lpTries = [H.sum(d) * 4]; c.lpS = c.lpTries[0]; c.lp = c.lpS + num(c.perm); H.rec('LIFE POINTS', d, 6, 0, 'times four');
    const s = F_(c), fresh = st.fresh || H.test(c, 'rul:r14=b'), keep = {};
    for(const k of ['rul', 'lotusWord', 'password']) if(s[k] != null) keep[k] = s[k];
    if(!fresh) for(const k of Object.keys(s)) if(!['sleptAt', 'dreamQ', 'blind', 'frog', 'cold', 'jadeDrain', 'ej2dNow'].includes(k)) keep[k] = s[k];
    if(fresh){ H.kit(c, book, true); c.pool = 0; c.cube = 0; c.knar = 0; c.brandy = 0; c.tea = 0; c.bat = 0; c.wand = 0; c.dragon = 0; c.skelLP = 0; c.tigerLP = 0; c.ej2d = 0; c.redface = 0; c.creeperN = 0; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp}.${fresh ? ' A repeat journey: what you found is lost, and enemies you killed are back with half their LIFE POINTS.' : ' You keep what you carried.'}`);
    if(fresh) delete c.sf.lifeKilled;
    return [to(st.to)]; }
};
FN.coldOn = (c, st, H) => { F_(c).cold = 10; delete F_(c).frog; H.say(c, 'A real streamer: 2 off any damage you score for ten sections.'); return []; };
FN.unblind = (c, st, H) => { delete F_(c).blind; H.say(c, 'A double 6: you can see again.'); return []; };
FN.ejStrike = (c, st, H) => { dropC(c, 'Excalibur Junior'); c.inv.push('EJ (on strike)'); c.sf.wpn = 'fist'; return []; };
FN.wrestleEnd = (c, st, H) => { const s = F_(c); if(s.realW != null){ if(H.test(c, 'rul:rWrestle=b')){ c.lp = s.realW; H.say(c, 'Your LIFE POINTS are as they were before the wrestle.'); } delete s.realW; } if(num(c.lp) < 1) c.lp = 1; return []; };

const FA = {
  skel(c, st, f, H){ addAlly(c, f, 'skel', H); f.last = 'You send the skeleton in.'; H.say(c, f.last); },
  bat(c, st, f, H){ c.bat = num(c.bat) - 1; f.bat = 1; st.you = Object.assign({}, st.you || {}, {hit:6, noWeapons:true}); f.last = `You turn into a vampire bat (${c.bat} ${c.bat === 1 ? 'charge' : 'charges'} left): 6 to hit, a 10, 11 or 12 drains your foe dead, and your foes need 2 more to hit you.`; return 'turn'; },
  sunR(c, st, f, H){ dropC(c, 'Sunstone'); for(const x of f.list){ x.lp = 0; x.dead = true; } f.last = 'You crush the Sunstone in your right hand: every opponent facing you is destroyed.'; H.say(c, f.last); return 'win'; },
  monkey(c, st, f, H){ f.monkeyTry = 1; ask(f, {k:'monkey', q:'Wind up the clockwork monkey: one die, 4 or more', n:1, hint:'Your opponent then misses every second blow'}); },
  anointed(c, st, f, H){ f.anointTry = 1; ask(f, {k:'anoint', q:'The Protection of the Anointed: two dice, 10 or more', n:2, hint:'10, 11 or 12 and the enemy refuses to fight an Anglican vicar'}); },
  knar2(c, st, f, H){ c.knar = num(c.knar) - 1; f.knar2 = 1; f.last = `The Amulet of Knar: +2 on your damage in this combat (${c.knar} charges left).`; H.say(c, f.last); },
  knarKO(c, st, f, H){ c.knar = num(c.knar) - 1; for(const x of f.list) if(!x.noKO) x.koAt = Math.max(num(x.koAt), 10); f.last = `The Amulet of Knar: you knock out an enemy at 10 in this combat (${c.knar} charges left).`; H.say(c, f.last); if(!f.list.some(x => !x.dead && (x.kill || x.lp > (x.koAt != null ? x.koAt : 5)))) return 'win'; },
  knar1(c, st, f, H){ c.knar = num(c.knar) - 1; f.add1 = 1; st.you = Object.assign({}, st.you || {}, {add:num((st.you || {}).add) + 1}); f.last = `The Amulet of Knar: 1 added to your next strike (${c.knar} charges left).`; H.say(c, f.last); },
  germ(c, st, f, H){ f.germTry = 1; ask(f, {k:'germ', q:'The giant germ: two dice, above 8', n:2, hint:'Above 8 your enemy\u2019s damage is halved; a 2 and you catch it, and do half damage'}); },
  tiger(c, st, f, H){ f.tigerTry = 1; ask(f, {k:'tiger', q:'Will the orang-utiger join in? Two dice, 10 or more', n:2, hint:'It will not fight to your orders'}); }
};
const SA = {
  cube(c, H){ c.cube = num(c.cube) - 1; return [roll('A side of the ivory cube: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the ivory cube', luck:false})]; },
  pool(c, H){ c.pool = num(c.pool) - 1; return [fn('fullLP')]; },
  brandy(c, H){ if(hasC(c, 'Temperance card')) return [die('Alcohol! The Temperance card explodes.')]; c.brandy = num(c.brandy) - 1; F_(c).drunk = 1; return [fn('fullLP'), note('Drunk: you miss every third blow in your next combat.')]; },
  tea1(c, H){ c.tea = 0; return [fn('fullLP')]; },
  tea2(c, H){ c.tea = 0; c.teaCups = 3; return [roll('Mrs MacHoot\u2019s tea: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the tea', luck:false})]; },
  tea3(c, H){ c.teaCups = num(c.teaCups) - 1; return [roll('Mrs MacHoot\u2019s tea: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the tea', luck:false})]; },
  knarH(c, H){ c.knar = num(c.knar) - 1; return [roll('The Amulet of Knar: a double dice roll of LIFE POINTS', 2, [], {heal:true, why:'the Amulet of Knar', luck:false})]; },
  knarG(c, H){ c.knar = num(c.knar) - 1; return [gold(1000, 'the Amulet of Knar')]; },
  knarF(c, H){ c.knar = num(c.knar) - 1; F_(c).knarFR = 1; H.say(c, 'Your next Friendly Reaction test has double the chance.'); },
  wandGold(c, H){ c.wand = num(c.wand) - 1; return [fn('fullLP')]; },
  wandBlue(c, H){ c.wand = num(c.wand) - 1; F_(c).wandBlue = 1; H.say(c, 'An Armor of Light: 3 off any damage in your next combat.'); },
  wandRed(c, H){ c.wand = num(c.wand) - 1; F_(c).wandRed = 1; H.say(c, 'The red band: +2 on your damage in your next combat.'); },
  wandGreen(c, H){ c.wand = num(c.wand) - 1; F_(c).wandGreen = 1; H.say(c, 'The green band: your next Friendly Reaction is sure.'); },
  wandSilver(c, H){ c.wand = num(c.wand) - 1; H.say(c, 'Terribly good-looking for three sections.'); },
  skelHeal(c, H){ c.pot = num(c.pot) - 1; return [roll('A dose of Healing Potion for the skeleton: two dice', 2, [], {k:'skH', luck:false}), fn('skelHeal')]; }
};
FN.skelHeal = (c, st, H) => { c.skelLP = Math.min(30, num(c.skelLP) + num(c.sf.skH)); H.say(c, `The skeleton is back to ${c.skelLP} LIFE POINTS.`); return []; };

const book = {id:'gq:8', sys:'gq', title:'Legion of the Dead', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, freeShop:true, firstDefault:'roll2', repeatHalf:true, lifeDead:true,
  startLine:'Cody\u2019s Net Spell: the Legion of the Dead is marching on Avalon.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you; at 2 you choose six items.',
  armor:{'armored kilt':3},
  shop:[['The room of junk', ITEMS2.map(x => [x, 0, {one:true}])]],
  shopNote(c){ return 'Six items only, or you can\u2019t fight properly.'; },
  secTitle(id){ return id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead.`; },
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes one spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock a section, on 6 or more'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head: half your LIFE POINTS)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^lk:(\w+)$/))) return !!((c.sf || {}).lifeKilled || {})[m[1]]; },
  onEnter(c, id, H){ const s = F_(c), out = [];
    if(CROOM[id]) s.croom = id;
    if(DROOM[id]) s.droom = id; if(id === '87') s.droom = 'f';
    if(id === '14' || /^d\d/.test(id) || id === 'start') return out;
    if(num(c.redface) > 0) c.redface--;
    if(s.jadeDrain) out.push(lp(-2, 'the Jade Vampire\u2019s drain'));
    if(num(s.cold) > 0){ s.cold--; if(!s.cold) H.say(c, 'Your cold is gone.'); }
    if(num(s.frog) > 0){ s.frog--; out.push(roll('Catching cold? One die: above 3 and you have a streamer', 1, [[4, 6, [fn('coldOn')]], [1, 3, []]], {luck:false})); }
    if(s.blind && s.lastSec && s.lastSec !== id) out.push(roll('Does the blindness wear off? Two dice: a double 6', 2, [[12, 12, [fn('unblind')]], [2, 11, []]], {luck:false}));
    s.lastSec = id;
    return out; },
  fightStart(c, st, f, H){ const s = F_(c), dream = /^d\d/.test(c.g.sec);
    if(dream) return;
    if(num(c.ej2d) > 0){ c.ej2d--; f.ej2d = 1; H.say(c, `EJ is still two-dimensional: 8 to hit with him, 1 off your damage (${c.ej2d} more ${c.ej2d === 1 ? 'fight' : 'fights'}).`); }
    if(s.drunk){ delete s.drunk; f.drunk = 1; H.say(c, 'The brandy: you miss every third blow in this combat.'); }
    if(num(c.creeperN) > 0){ c.creeperN--; f.creeperHalf = 1; H.say(c, `Weakened by the Crawling Creeper: half damage in this fight (${c.creeperN} more).`); }
    if(s.wandBlue){ delete s.wandBlue; f.armX = 3; } if(s.wandRed){ delete s.wandRed; f.wandRed = 1; }
    if(num(c.dragon) > 0 && num(c.dragonLP || 7000) > 0){ if(c.dragonLP == null) c.dragonLP = 7000; c.dragon--; f.dragonIn = 1; }
    if(st.miss23) f.miss23 = 1; if(s.blind) f.blindFight = 1;
    if(st.fast) f.fast = 1;
    if(st.wrestle) s.realW = num(c.lp);
    for(const x of f.list) if(x.id === 'welsh') { x.lp = H.test(c, 'rul:rWelsh=b') ? 15 : 25; x.lp0 = x.lp; }
    if(st.pseudo){ f.pseudo = 1; H.chgLP(c, -5, {why:'PSEUDO LIFE POINTS: the smith\u2019s bonk'}); } },
  firstStrike(c, st, f, H){ if(num(c.redface) > 0) return 'you'; return null; },
  needAdj(c, st, base){ const f = c.g && c.g.fight; let b = base; if(f && f.ej2d && (c.sf || {}).wpn !== 'fist' && hasC(c, 'Excalibur Junior') && !(st.you || {}).noWeapons) b = Math.max(b, 8); if(f && f.fast) b += 1; return b; },
  roundAdj(c, st, f, q, H){
    if(f.dragonIn && !allyList(f).some(a => a.k === 'dragon')){ addAlly(c, f, 'dragon', H); H.say(c, `The gold-eyed dragon fights for you (${c.dragon} more ${c.dragon === 1 ? 'combat' : 'combats'} after this).`); }
    if(num(f.indig) > 0){ f.indig--; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'The leek\u2019s indigestion: you cannot strike or cast this round.'); } }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  foeAdd(c, st, x, f, H, d){ const tot = d ? d.reduce((a, b) => a + b, 0) : 0; f.lastTot = tot; f.curFoe = x; x.hitThis = false; x.nStrike = num(x.nStrike) + 1;
    let add = 0;
    if(x.stiff && f.rnd % 3 === 0) add -= 3;
    if(f.bat) add -= 2;
    if(f.monkey){ x.monkeyN = num(x.monkeyN) + 1; if(tot === 12){ f.monkey = 0; dropC(c, 'clockwork monkey'); H.say(c, 'A 12: the clockwork monkey shatters.'); } else if(x.monkeyN % 2 === 0){ return -100; } }
    return add; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight, t = f.lastTot; x.hitThis = true;
    if((x.kill11 || x.drag11) && t >= 11){ c.lp = 0; return `a ${t}: ${x.drag11 ? 'it drags you over the edge' : 'it kills you outright'}.`; }
    if((x.kill12 || x.roll12 || x.vine12) && t === 12){ c.lp = 0; return `a 12: ${x.roll12 ? 'it rolls on you' : x.vine12 ? 'it sends you to 14' : 'it drains every drop of your blood'}.`; }
    if(x.jade3){ x.runN = num(x.runN) + 1; if(x.runN >= 3 && !F_(c).jadeDrain){ F_(c).jadeDrain = 1; H.say(c, 'Three hits in a row: her vampiric talents. 2 LIFE POINTS every new section from now on.'); } }
    if(x.run3 && x.nStrike > 1){ x.runN = num(x.runN) + 1; if(x.runN >= 3){ c.lp = 0; return 'three successful strikes running: he drains every drop of your blood.'; } }
    if(x.spats7 && t === 7){ f.blindN = 3; H.say(c, 'A 7: his spats blind you. You miss your next three hits.'); }
    if(x.leek){ f.indig = 2; }
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    if(x.bite2 && f.lastTot >= 11){ d *= 2; H.say(c, 'The poison bite: double damage.'); }
    if(x.leek) d = 3 * Math.max(0, f.lastTot - x.hit);
    if(f.germ) d = Math.floor(d / 2);
    if(F_(c).legion) d = Math.max(0, d - 1);
    if(x.creeper && num(c.lp) - d < 1) d = Math.max(0, num(c.lp) - 1);
    return Math.max(0, d); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [], n = num(f.myN) + 1;
    if(f.blindN > 0){ f.blindN--; return {dm:0, note:'Blinded by the spats: a miss.'}; }
    if((f.miss23 || f.blindFight) && n % 3 !== 0) return {dm:0, note:f.blindFight ? 'Blind: you hit only on every third roll.' : 'Too drunk: you miss two of every three throws.'};
    if(f.drunk && n % 3 === 0) return {dm:0, note:'The brandy: a missed blow.'};
    if(f.bat && lastSum(f) >= 10){ return {dm:x.lp, note:'A vampire bat\u2019s bite: drained dead.'}; }
    if(f.ej2d && (c.sf || {}).wpn !== 'fist' && !(st.you || {}).noWeapons){ d = Math.max(0, d - 1); notes.push('Two-dimensional EJ: -1.'); }
    if(F_(c).finger){ d = Math.max(0, d - 1); notes.push('The lost finger: -1.'); }
    if(num(F_(c).cold) > 0){ d = Math.max(0, d - 2); notes.push('The streamer: -2.'); }
    if(f.knar2) d += 2; if(f.wandRed) d += 2;
    if(f.germSelf || f.creeperHalf) d = Math.floor(d / 2);
    return {dm:d, note:notes.join(' ')}; },
  afterStrike(c, st, f, who, H){
    if(who === 'you'){ f.myN = num(f.myN) + 1; if(f.add1){ f.add1 = 0; st.you.add = num(st.you.add) - 1; } const v = lastSum(f); delete f.atkD;
      if(st.wrestle && v === 12 && f.list.some(x => x.pin12)){ for(const x of f.list){ x.lp = 0; x.dead = true; } H.say(c, 'A natural 12: you pin the MacHoot.'); } }
    if(who === 'foe' && f.curFoe && !f.curFoe.hitThis) f.curFoe.runN = 0;
    syncAllies(c); if(f.tank && !fighting(f.tank)) pickTank(c, f, H); },
  tankGone(c, f, H){ syncAllies(c); pickTank(c, f, H); },
  afterWin(c, st, f, H){ syncAllies(c); if(f.list.some(x => x.creeper)){ c.creeperN = num(f.rnd); H.say(c, `The Crawling Creeper took ${f.rnd} rounds: half damage in your next ${f.rnd} ${f.rnd === 1 ? 'fight' : 'fights'}.`); } return []; },
  frBoost(c, H){ const s = F_(c); if(s.wandGreen){ delete s.wandGreen; return 'auto'; } if(s.knarFR){ delete s.knarFR; return 'double'; } return 0; },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec); if(dream) return o;
    if(num(c.skelLP) > 0 && !allyList(f).some(a => a.k === 'skel')) o.push([`Send in the skeleton (${c.skelLP} LIFE POINTS)`, 'skel']);
    if(num(c.tigerLP) > 0 && !f.tigerTry && !allyList(f).some(a => a.k === 'tiger')) o.push(['Will the orang-utiger join in? (two dice, 10 or more)', 'tiger']);
    if(hasC(c, 'giant germ') && !f.germTry) o.push(['The giant germ: two dice at the start of the encounter', 'germ']);
    if(F_(c).anointed && !f.anointTry && num(f.rnd) <= 1) o.push(['The Protection of the Anointed: two dice, 10 or more', 'anointed']);
    if(hasC(c, 'clockwork monkey') && !f.monkeyTry && num(f.rnd) <= 1) o.push(['Wind up the clockwork monkey (one die, 4 or more)', 'monkey']);
    if(hasC(c, 'vampire ring') && num(c.bat) > 0 && !f.bat) o.push([`Turn into a vampire bat (${c.bat} ${c.bat === 1 ? 'charge' : 'charges'})`, 'bat']);
    if(hasC(c, 'Sunstone')) o.push(['Crush the Sunstone in your right hand: destroy every opponent facing you', 'sunR']);
    if(hasC(c, 'Amulet of Knar') && num(c.knar) > 0){ if(!f.knar2) o.push(['The Amulet of Knar: +2 on your damage this combat', 'knar2']); o.push(['The Amulet of Knar: knock out at 10 this combat', 'knarKO']); if(!f.add1) o.push(['The Amulet of Knar: add 1 to your next strike', 'knar1']); }
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'monkey'){ if(v >= 4){ f.monkey = 1; H.say(c, `${v}: the monkey\u2019s antics fascinate your opponent, who misses every second blow.`); } else H.say(c, `${v}: you can\u2019t wind it up.`); r = 'turn'; }
    if(A_.k === 'anoint'){ if(v >= 10){ for(const x of f.list){ x.lp = 0; x.dead = true; } H.say(c, `${v}: your enemy will not fight an Anglican vicar.`); r = 'win'; } else H.say(c, `${v}: the Protection does not hold this time.`); }
    if(A_.k === 'germ'){ if(v > 8){ f.germ = 1; H.say(c, `${v}: the germ has them: their damage is halved.`); } else if(v === 2){ f.germSelf = 1; H.say(c, '2: you catch it yourself, and do half damage.'); } else H.say(c, `${v}: they are immune.`); }
    if(A_.k === 'tiger'){ if(v >= 10){ addAlly(c, f, 'tiger', H); H.say(c, `${v}: the orang-utiger joins in.`); } else H.say(c, `${v}: the orang-utiger stays out of it.`); }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    const dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], idle = !fi && c.g && c.g.q[0] && ['choose', 'goto'].includes(c.g.q[0].t), low = num(c.lp) < H.cap(c);
    if(idle && low && hasC(c, 'ivory cube') && num(c.cube) > 0) o.push([`Use a side of the ivory cube: two dice back (${c.cube} left)`, 'cube']);
    if(idle && low && num(c.pool) > 0) o.push([`Drink a dose of the pool\u2019s water: full LIFE POINTS (${c.pool} left)`, 'pool']);
    if(idle && low && num(c.brandy) > 0 && hasC(c, 'Amulet of Knar')) o.push([`A slug of the brandy: full LIFE POINTS, but drunk next combat (${c.brandy} left)`, 'brandy']);
    if(idle && low && num(c.tea) > 0){ o.push(['Mrs MacHoot\u2019s tea: full LIFE POINTS once', 'tea1']); o.push(['Mrs MacHoot\u2019s tea: two dice, three times', 'tea2']); }
    if(idle && low && num(c.teaCups) > 0) o.push([`Another cup of Mrs MacHoot\u2019s tea: two dice (${c.teaCups} left)`, 'tea3']);
    if(idle && hasC(c, 'Amulet of Knar') && num(c.knar) > 0){ if(low) o.push([`The Amulet of Knar: two dice of LIFE POINTS (${c.knar} charges)`, 'knarH']); o.push([`The Amulet of Knar: a thousand gold pieces (${c.knar} charges)`, 'knarG']); if(!s.knarFR) o.push(['The Amulet of Knar: double your next Friendly Reaction chance', 'knarF']); }
    if(idle && hasC(c, 'Lotus Wand') && s.lotusWord && num(c.wand) > 0){ if(low) o.push(['Hollyhocks: the GOLD band, full LIFE POINTS', 'wandGold']); o.push(['Hollyhocks: the BLUE band, an Armor of Light next combat', 'wandBlue'], ['Hollyhocks: the RED band, +2 damage next combat', 'wandRed'], ['Hollyhocks: the GREEN band, a sure Friendly Reaction', 'wandGreen'], ['Hollyhocks: the SILVER band', 'wandSilver']); }
    if(idle && num(c.skelLP) > 0 && num(c.skelLP) < 30 && num(c.pot) > 0) o.push(['Give the skeleton a dose of Healing Potion', 'skelHeal']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [], M = [];
    if(num(c.skelLP) > 0) M.push(`the skeleton: ${c.skelLP} of 30 LIFE POINTS`); if(num(c.tigerLP) > 0) M.push(`the orang-utiger: ${c.tigerLP} LIFE POINTS`); if(num(c.dragon) > 0) M.push(`the gold-eyed dragon: ${c.dragon} more combats`);
    if(hasC(c, 'Amulet of Knar')) M.push(`Amulet of Knar: ${num(c.knar)} charges`); if(hasC(c, 'vampire ring')) M.push(`vampire ring: ${num(c.bat)} charges`); if(hasC(c, 'Lotus Wand')) M.push(`Lotus Wand: ${num(c.wand)} uses${s.lotusWord ? '' : ' (you do not know its word)'}`);
    if(s.anointed) M.push('the Protection of the Anointed'); if(s.ode) M.push('the Fiend\u2019s Battle Ode'); if(s.password) M.push('the password: Googlie-Bong Two Twenty');
    if(M.length) r.push(['With you', M.join('; ')]);
    const W = []; if(num(c.ej2d) > 0) W.push(`EJ two-dimensional: ${c.ej2d} more fights`); if(hasC(c, 'EJ (on strike)')) W.push('EJ on strike'); if(s.jadeDrain) W.push('the Jade Vampire\u2019s drain: 2 a section'); if(s.blind) W.push('blind from moonshine'); if(num(s.cold) > 0) W.push(`a streamer: ${s.cold} more sections`); if(s.finger) W.push('a lost finger: 1 less damage'); if(num(c.creeperN) > 0) W.push(`weak: half damage, ${c.creeperN} more fights`); if(s.legion) W.push('Roman training: foes do 1 less'); if(num(c.redface) > 0) W.push(`red face: first strike, ${c.redface} more sections`);
    if(W.length) r.push(['You', W.join('; ')]);
    r.push(['Deathometer', `${num(c.deaths)} ${num(c.deaths) === 1 ? 'death' : 'deaths'}: score ${1000 - num(c.deaths)}, ${RATING(num(c.deaths))}`]);
    return r; },
  fnTargets(x){ const T = {r84:['66', '68', '72', '71', '77'], wolves:['51'], ghosts:['142'], vamps204:['212'], shapes:[], kiltFall:['221'], smith:['174', '106'], guards:['92'], dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:['1'], restart:['1'], goBack:[], wantE:[],
      castle:Object.keys(CROOM).concat(['150']), dungeon:['98', '96', '102', '108', '114', '119'], dgo:['98', '96', '102', '108', '114', '119'], stairs98:['102'], village:VPLACES.map(p => String(p[0])).concat(['68', '72', '77']), alcohol:[]};
    if(x.f === 'shapes') return [x.to];
    if(x.f === 'castle' && x.at === '92') return T.castle.concat(['104', '48']);
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you start again at the section where you were slaughtered, what stays as it was?', why:'Section 14 lets you restart at the beginning or where you died; the rules card says enemies come back with half their LIFE POINTS on a repeat journey, and items are lost.', a:'All of it: what you carry, and the enemies you killed, stay as they were; only starting from the beginning is a repeat journey', b:'Every death begins a repeat journey: your finds are lost and killed enemies come back with half their LIFE POINTS'},
    {k:'r84', q:'At 84 the horses are printed as 71 (the skeleton guards). Where do the horses lead?', why:'Everywhere else the horses are at 72; 71 is a fight in the bone corridor far away.', a:'To 72, the horses', b:'To 71, as printed'},
    {k:'rWrestle', q:'Are the LIFE POINTS lost wrestling the MacHoot (66) real?', why:'66 says the contest ends below 10 and nobody dies, but not whether the points come back; the smith\u2019s test (146) says PSEUDO LIFE POINTS.', a:'Yes: real points, though it cannot kill you', b:'No: your LIFE POINTS are as they were afterwards'},
    {k:'rWelsh', q:'The Welsh haggis farmer\u2019s LIFE POINTS are not printed at 213. How many?', why:'213 gives only his leek: 9 to hit, triple dice damage, two rounds of indigestion.', a:'25', b:'15'},
    {k:'rAlly', q:'When the skeleton, the orang-utiger or the dragon fights for you, whom do your enemies strike?', why:'The book does not say how enemies divide their blows.', a:'The first companion still fighting, while it lasts', b:'Only you'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || (/^d/.test(k) ? 110 : k === 'win' ? 106 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq8 = book;
})();
