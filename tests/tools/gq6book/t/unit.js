global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync(process.env.GQG || '/tmp/gq6/gqg.js', 'utf8')); require(process.env.BK || '/tmp/gq6/gq6.js');
let dq = []; const F_ = (...v) => dq.push(...v);
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : [3, 4, 5][(api._t = ((api._t || 0) + 1) % 3)], roll: n => Array.from({length:n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.GQG(api), bk = BOOKS.gq6; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (inv, extra) => { const c = {name:'Pip', book:bk.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c); c.lp = 40; c.lpS = 40; dq = []; (inv || []).forEach(x => c.inv.push(x)); Object.assign(c, extra || {}); return c; };
const btns = c => [...G.card(c).matchAll(/<button[^>]*data-a="(q\w+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(b => b[0] !== 'qrule');
const tap = (c, re, v) => { const b = btns(c).find(x => re.test(x[0]) && (v == null || x[1] === v)); if(!b) return false; G.A[b[0]](c, b[1]); return true; };
const opt = (c, re) => { const st = c.g.q[0]; const ok_ = st && st.o ? st.o.map((o, i) => [o, i]).filter(([o]) => !o[2] || true) : []; const f = ok_.find(([o]) => re.test(o[0])); return !!f && tap(c, /qchoose/, String(f[1])); };
const T = c => G.card(c).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const go = c => { for(let i = 0; i < 6 && tap(c, /qgoto/); i++); };
const toBlows = c => { for(let i = 0; i < 6 && c.g.fight && !btns(c).some(b => b[0] === 'qatk' || b[0] === 'qdef' || b[0] === 'qally'); i++) tap(c, /qfightgo|qinit/); };
const rul = (c, k, v) => { c.sf.rul = c.sf.rul || {}; c.sf.rul[k] = v; };

/* first strike: two dice each */
let c = fresh(); G.enter(c, '129'); tap(c, /qfightgo/); ok(/Two dice for you, then two/.test(T(c)), 'first strike: two dice each');
/* Merlin: six items */
c = fresh(); G.enter(c, '2'); for(const i of [0, 1, 2, 3, 17, 18, 5]) tap(c, /qbuy/, '0:' + i); ok(c.inv.length === 2 + 6 && c.inv.includes('Stake (wooden, suitable for Vampires)') && !c.inv.includes('Glitter powder'), 'six items, no more');
/* the village map: numbers until visited, and the secret way once known */
c = fresh(); G.enter(c, '34'); ok(/Number 47 on your map/.test(T(c)) && !/secret way/.test(T(c)), 'the map shows numbers');
G.enter(c, '47'); opt(c, /back off/); ok(/47: Acton/.test(T(c)), 'a visited place shows its name'); G.enter(c, '39'); opt(c, /Keep it/); ok(/secret way into Camelot/.test(T(c)), 'the parchment: 60 on the map');
/* Acton: first trip 17, return trip 60 */
c = fresh(); G.enter(c, '70'); ok(/The Castle, at 17/.test(T(c)), 'Acton: the Castle at 17'); c.sf.been17 = 1; G.enter(c, '70'); ok(/return trip to the Castle, at 60/.test(T(c)), 'been there: 60');
/* the Nerd's form and the portable hole */
c = fresh(); G.enter(c, '8'); c._num = '13'; tap(c, /qsecret/); go(c); ok(c.g.sec === '13', 'the form decoded: 13');
c = fresh(); G.enter(c, '21'); c._num = '24'; tap(c, /qsecret/); tap(c, /qgoto/); ok(c.g.sec === '24', 'the portable hole: 24');
c = fresh(); G.enter(c, '78'); c._num = '134'; tap(c, /qsecret/); tap(c, /qgoto/); ok(c.g.sec === '134', 'FREDA: 34 plus 100');
/* the Loch Duckpond Monster: one blow decides */
c = fresh(); G.enter(c, '40'); F_(6, 1); tap(c, /qinit/); F_(2, 3); tap(c, /qatk/); toBlows(c); ok(c.g.fight && !c.g.fight.list[0].dead, 'a miss (5 with EJ needs 4? no: 5 hits)');
c = fresh(); G.enter(c, '40'); F_(6, 6, 1, 1); tap(c, /qinit/); F_(3, 3); tap(c, /qatk/); go(c); ok(c.g.sec === '6', 'one hit kills the monster: 6');
c = fresh(); G.enter(c, '40'); F_(1, 1, 6, 6); tap(c, /qinit/); F_(3, 3); tap(c, /qdef/); ok(c.g.sec === '14' || c.g.over || num0(c) <= 0, 'one savage: 14');
function num0(c){ return +c.lp || 0; }
/* the monks: killing one is fatal */
c = fresh(); G.enter(c, '31'); F_(6, 6, 1, 1); tap(c, /qinit/); c.g.fight.list[0].lp = 6; F_(6, 6); tap(c, /qatk/); ok(c.g.sec === '14' || c.lp <= 0, 'a monk killed: the lightning bolt');
c = fresh(); G.enter(c, '31'); F_(6, 6, 1, 1); tap(c, /qinit/); c.g.fight.list[0].lp = 12; c.g.fight.list[1].lp = 4; F_(4, 4); tap(c, /qatk/); go(c); ok(c.g.sec === '48', 'both below 5: they surrender, 48');
/* Honest Albert: not to the death */
c = fresh(); c.lp = 18; G.enter(c, '16'); tap(c, /qfightgo/); F_(1, 1, 6, 6); tap(c, /qinit/); F_(6, 6); tap(c, /qdef/); go(c); ok(c.g.sec === '16b' && c.lp >= 1, 'Albert leaves when you fall below 15');
/* the rat's poison */
c = fresh(); G.enter(c, '29'); tap(c, /qfightgo/); F_(1, 1, 6, 6); tap(c, /qinit/); F_(4, 4); tap(c, /qdef/); const l1 = c.lp; F_(1, 1); tap(c, /qatk/); F_(1, 1); tap(c, /qdef/); ok(l1 - c.lp === 5, 'the rat: 5 a round after the first bite');
/* the plan: in order */
c = fresh(); G.enter(c, '118'); ok(/Waiting Room, at 164/.test(T(c)) && !/Courtyard/.test(T(c)), 'the Throne Room: not straight to the Courtyard'); opt(c, /Waiting/); go(c); ok(c.g.sec === '164' && /Guardroom, at 172/.test(T(c)), 'the Waiting Room leads to the Guardroom');
G.enter(c, '179'); ok(/west Stables, at 185/.test(T(c)) && /exit passage, at 199/.test(T(c)), 'the Courtyard: stables and the way out');
G.enter(c, '185'); go(c); ok(c.inv.includes('Pendragon\u2019s Mirror Shield') && c.g.sec === '118', 'the stables, the trapdoor, the Shield, back to the Throne Room');
c = fresh(); rul(c, 'r216', 'b'); G.enter(c, '216'); go(c); ok(!c.inv.includes('Pendragon\u2019s Mirror Shield'), 'ruling: no Key, no Shield');
/* 163: the door, by the ruling */
c = fresh(); G.enter(c, '163'); ok(/west wall, at 180/.test(T(c)), '163 north door: 180'); rul(c, 'r163', 'b'); G.enter(c, '163'); ok(/west wall, at 189/.test(T(c)), 'as printed: 189');
/* the Wyrm */
c = fresh(); G.enter(c, '32'); ok(!/Mirrored Shield, at 55/.test(T(c)), 'no Shield: no 55'); c.inv.push('Pendragon\u2019s Mirror Shield'); G.enter(c, '32'); ok(/Mirrored Shield, at 55/.test(T(c)), 'the Shield: 55'); c.sf.wyrmDead = 1; G.enter(c, '32'); go(c); ok(c.g.sec === '99', 'the Wyrm stays dead');
/* the Astral Plane: the Key and Pathwalking */
c = fresh(); G.enter(c, '162'); F_(1, 1); tap(c, /qroll/); go(c); ok(c.g.sec === '120', 'Key 2: A, 120');
c = fresh(); G.enter(c, '162'); F_(3, 3); tap(c, /qroll/); ok(c.sf.pw === 2, 'a 6 on the plain: Pathwalker'); F_(5, 6); tap(c, /qroll/); go(c); ok(c.g.sec === '143' && c.sf.pw === 2, 'roll again for the sphere: 11, H, still two paths');
c = fresh(); c.sf.pw = 0; G.enter(c, '138'); F_(4, 5); tap(c, /qroll/); ok(c.sf.pw === 2 && /walk a path/.test(T(c)), 'a 9: Pathwalker in a sphere'); opt(c, /South-east, to 170/); go(c); ok(c.g.sec === '170' && c.sf.pw === 1, 'one path walked, one left');
opt(c, /North-west, to 138/); go(c); ok(c.g.sec === '138' && c.sf.pw === 0, 'the second path: none left'); ok(/Key/.test(T(c)), 'then the Key again');
c = fresh(); c.sf.pw = 1; G.enter(c, '125'); ok(/Pathwalk north-east, to 120/.test(T(c)) && /144/.test(T(c)), '125: paths and the horizon'); opt(c, /horizon/); go(c); opt(c, /Back to 125/); go(c); ok(c.sf.pw === 1, 'the horizon path uses no Pathwalking');
/* the Pondifilous Maximus: hits add */
c = fresh(); G.enter(c, '201'); F_(6, 6, 1, 1); tap(c, /qinit/); F_(6, 6); tap(c, /qatk/); ok(c.g.fight && c.g.fight.list[0].lp === 12 + 13, 'a hit adds to his LIFE POINTS'); F_(1, 1); tap(c, /qdef/); F_(3, 3); tap(c, /qatk/); go(c); ok(c.g.sec === '158', 'at 30 he calls it off: 158');
/* the plateau: a 5 or 7 */
c = fresh(); G.enter(c, '156'); F_(6, 6, 1, 1); tap(c, /qinit/); F_(3, 4); tap(c, /qatk/); ok(c.g.sec === '14' || c.lp <= 0, 'a 7: over the edge');
/* the Hoopberk lays an egg */
c = fresh(); G.enter(c, '129'); tap(c, /qfightgo/); F_(6, 6, 1, 1); tap(c, /qinit/); for(let i = 0; i < 3; i++){ F_(1, 2); tap(c, /qatk/); F_(1, 1); tap(c, /qdef/); } ok(c.g.fight && c.g.fight.list.length === 2, 'three misses: a second Hoopberk');
/* the forcefield */
c = fresh(); G.enter(c, '202'); go(c); ok(c.g.sec === '14' || c.g.over, 'no Amulet: dead');
c = fresh(['Amulet of Sarabanda']); c.sf.amuletOn = 1; G.enter(c, '202'); go(c); ok(c.g.sec === '210', 'the Amulet worn: the Curse Factory');
c = fresh(['Amulet of Sarabanda']); G.enter(c, '202'); ok(/North-west, to 192|Key/.test(T(c)) && c.g.sec === '202', 'carried only: the paths or the Key');
/* the Helm decides 218 or 219 */
c = fresh(['Helm of Morgref']); c.sf.helmOn = 1; G.enter(c, '211'); go(c); ok(c.g.sec === '218', 'the Bonkers Helm: 218'); c = fresh(); G.enter(c, '211'); go(c); ok(c.g.sec === '219', 'no Helm: 219');
c = fresh(); G.enter(c, '219'); toBlows(c); ok(/you hit on 6/.test(T(c)), 'the near-invisible Grunweazel: 6 to hit');
/* the vampire's bite */
c = fresh(['Stake (wooden, suitable for Vampires)']); G.enter(c, '149'); ok(/wooden stake/.test(T(c)), 'the stake is offered'); opt(c, /Fight him to the death/); F_(1, 1, 6, 6); tap(c, /qinit/); F_(6, 6); tap(c, /qdef/); ok(c.sf.vampNext === 1, 'a 12: fanged');
G.enter(c, '14'); opt(c, /Astral/); go(c); ok(c.lpS <= 33 && c.g.sec === '162', 'the next incarnation: 15 less, back on the Astral Plane');
/* death: the sequence where you died */
c = fresh(['Axe']); G.enter(c, '86'); G.enter(c, '14'); ok(/secret way, at the cave \(60\)/.test(T(c)), 'died in the tunnels: back to 60'); opt(c, /cave/); go(c); ok(c.g.sec === '60' && c.inv.includes('Axe'), 'you keep what you carried');
c = fresh(['Axe']); rul(c, 'r14', 'b'); G.enter(c, '68'); G.enter(c, '14'); opt(c, /dungeons/); go(c); ok(c.g.sec === '95' && !c.inv.includes('Axe'), 'ruling b: only EJ and the jacket');
/* Clarence */
c = fresh(); G.enter(c, '9'); ok(c.sf.dog && c.dogLP === 25, 'Clarence joins'); c.g.q = [{t:'fight', foes:[{n:'Brute', lp:40, hit:6}], fr:false, win:[{t:'note', x:'W'}]}]; G.run(c); toBlows(c); if(c.g.fight.queue[0] !== 'you'){ F_(1, 1); tap(c, /qdef/); } ok(tap(c, /qbkf/, 'dog'), 'set Clarence on them'); F_(3, 3); tap(c, /qatk/); ok(btns(c).some(b => b[0] === 'qally'), 'Clarence strikes after you');
/* Fungoid Rot */
c = fresh(); c.perm = 3; c.sf.rot = 1; c.g.q = [{t:'fight', foes:[{n:'Brute', lp:40, hit:6}], fr:false, win:[]}]; G.run(c); ok(c.perm === 2, 'Fungoid Rot: a PERMANENT LIFE POINT a fight');
/* the green stone */
c = fresh(['green stone'], {stone:2}); c.g.q = [{t:'fight', foes:[{n:'Brute', lp:40, hit:6}], fr:false, win:[]}]; G.run(c); toBlows(c); if(c.g.fight.queue[0] !== 'you'){ F_(1, 1); tap(c, /qdef/); } ok(tap(c, /qbkf/, 'rub'), 'rub the stone in a fight'); F_(2); tap(c, /qask/); F_(5); tap(c, /qask/); ok(c.g.fight.allies.some(a => a.k === 'dragon') && c.stone === 1, 'higher: the Green Dragon fights for you');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
