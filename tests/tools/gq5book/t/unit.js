global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync(process.env.GQG || '/tmp/gq5/gqg.js', 'utf8')); require(process.env.BK || '/tmp/gq5/gq5.js');
let dq = []; const F_ = (...v) => dq.push(...v);
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 3, roll: n => Array.from({length:n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.GQG(api), bk = BOOKS.gq5; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (inv, extra) => { const c = {name:'Pip', book:bk.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c); c.lp = 30; c.lpS = 30; dq = []; (inv || []).forEach(x => c.inv.push(x)); Object.assign(c, extra || {}); return c; };
const btns = c => [...G.card(c).matchAll(/<button[^>]*data-a="(q\w+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(b => b[0] !== 'qrule');
const tap = (c, re, v) => { const b = btns(c).find(x => re.test(x[0]) && (v == null || x[1] === v)); if(!b) return false; G.A[b[0]](c, b[1]); return true; };
const opt = (c, re) => { const st = c.g.q[0]; const i = st && st.o ? st.o.findIndex(o => re.test(o[0])) : -1; return i >= 0 && tap(c, /qchoose/, String(i)); };
const T = c => G.card(c).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const fight = (c, foes, more) => { c.g.q = [Object.assign({t:'fight', foes, fr:false, win:[{t:'note', x:'WON'}]}, more || {})]; G.run(c); };
const foe = c => c.g.fight && c.g.fight.list[0];
/* Merlin's House: from the Journal, a die, and back where you were */
let c = fresh(); c.sf.mhOk = 1; G.enter(c, '50'); ok(tap(c, /qbks/, 'mh'), 'Merlin\u2019s House offered at the fork'); F_(2); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === 'mh2', 'a 2: the equipment store');
ok(tap(c, /qbuy/, '0:0') && tap(c, /qbuy/, '0:26'), 'take the axe and the saw'); tap(c, /qbuy/, '0:5'); ok(!c.inv.includes('Hammer'), 'not a third item this visit'); tap(c, /qshopdone/); ok(c.g.sec === '50' && c.inv.includes('Axe') && c.inv.includes('Saw'), 'back at 50 with the axe and saw');
tap(c, /qbks/, 'mh'); F_(2); tap(c, /qroll/); tap(c, /qgoto/); tap(c, /qbuy/, '0:5'); ok(c.inv.includes('Hammer'), 'next visit: two more'); tap(c, /qbuy/, '0:0'); ok(c.inv.filter(x => x === 'Axe').length === 1, 'the axe is marked off');
c = fresh(); c.sf.mhOk = 1; G.enter(c, '50'); tap(c, /qbks/, 'mh'); F_(1); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === '14' || /dead|14/.test(T(c)), 'a 1: trapped in the basalt');
c = fresh(); c.sf.mhOk = 1; G.enter(c, '50'); tap(c, /qbks/, 'mh'); F_(6); tap(c, /qroll/); tap(c, /qgoto/); ok(c.lp === 15 && c.g.sec === '50', 'a 6: through the roof, half your LIFE POINTS, back at 50');
/* the magic store: sight unseen, and the uses rolled */
c = fresh(); c.sf.mhOk = 1; G.enter(c, '50'); tap(c, /qbks/, 'mh'); F_(3); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === 'mh3' && !/never misses/.test(T(c)), 'the magic store shows names only');
tap(c, /qbuy/, '1:11'); tap(c, /qshopdone/); ok(c.wandN === 8 && /never miss/.test(T(c)), 'the Lightning Wand: eight charges, and its instructions'); tap(c, /qgoto|qchoose/); 
/* the Dance: the reversed numbers */
c = fresh(); c.sf.voice = 1; G.enter(c, '15'); ok(opt(c, /reversed number/), 'find a mound by its reversed number'); c._num = '62'; tap(c, /qsecret/); tap(c, /qgoto/); ok(c.g.sec === '62', '62: the other mound');
c = fresh(); c.sf.voice = 1; G.enter(c, '15'); opt(c, /reversed number/); c._num = '51'; tap(c, /qsecret/); tap(c, /qgoto/); ok(c.g.sec === '51', '51: the right mound');
/* the city: a patrol, and Court */
c = fresh(); c.gold = 300; G.enter(c, '85'); tap(c, /qchoose/, '0'); F_(2); tap(c, /qroll/); F_(3); tap(c, /qroll/); ok(/patrol of 3/.test(T(c)), 'a nude face: a patrol of three');
tap(c, /qchoose/, '1'); tap(c, /qgoto/); ok(c.gold === 100 && c.g.sec === '104', 'the fine, and on to 104');
c = fresh(['False Beard and Moustache']); G.enter(c, '85'); tap(c, /qchoose/, '0'); tap(c, /qgoto/); ok(c.g.sec === '104', 'a false beard: no patrol');
/* Alf: four rounds */
c = fresh(); c.lp = 50; c.lpS = 50; G.enter(c, '146'); for(let r = 0; r < 4; r++){ F_(3, 3); tap(c, /qroll/); F_(3, 3); tap(c, /qroll/); } tap(c, /qgoto/); ok(c.lp === 10 && c.g.sec === '175', 'four rounds with Alf: 10 left, into the Revolution');
/* the Vron tooth */
c = fresh(['Vron tooth']); G.enter(c, '47'); ok(!c.g.fight && /keeps them off/.test(T(c)), 'the Vron tooth keeps the pack off');
/* the Borfax submits at 65 */
c = fresh(); c.lp = 99; G.enter(c, '36'); const B0 = foe(c); B0.lp = 15; while(!btns(c).some(b => b[0] === 'qatk') && tap(c, /qinit|qfightgo|qdef/)); F_(4, 5); tap(c, /qatk/); tap(c, /qgoto/); ok(c.g.sec === '42', 'the Borfax submits: 42');
/* the Sleep Globe */
c = fresh(); c.globe = 1; fight(c, [1, 2, 3].map(i => ({n:'V' + i, lp:20, hit:5, dmg:3})), {}); ok(tap(c, /qbkf/, 'globe3'), 'Sleep Globe at three'); ok(c.g.fight.list.every(x => x.sleep === 4), 'three asleep for four rounds');
/* the bolt: a 12 kills */
c = fresh(); c.sf.boltOn = 1; fight(c, [{n:'Brute', lp:60, hit:2}], {first:'foe'}); for(let i = 0; i < 3 && c.g.fight && !btns(c).some(b => b[0] === 'qdef'); i++) tap(c, /qinit|qfightgo/); F_(6, 6); tap(c, /qdef/); ok(!c.g.fight || foe(c).dead, 'a 12 on the bolt: the Brute is killed');
/* the Ebony Rod */
c = fresh(['ebony rod', 'small ruby']); G.enter(c, '178'); tap(c, /qchoose/, '0'); tap(c, /qgoto/); ok(c.g.fight && foe(c).lp === 50, 'the rod: the Berkwaddle starts at 50');
/* death: EJ and the Sphere stay */
c = fresh(['Sphere of Warning', 'Axe']); G.enter(c, '14'); tap(c, /qchoose/); tap(c, /qgoto/); ok(c.inv.includes('Excalibur Junior') && c.inv.includes('Sphere of Warning') && !c.inv.includes('Axe') && c.g.sec === '3', 'death: EJ and the Sphere stay, the rest is lost, back to 3');
/* the riddle: Harry */
c = fresh(); G.enter(c, '169'); tap(c, /qchoose/, '2'); tap(c, /qgoto/); ok(c.g.sec === '178', 'Harry, at 178'); tap(c, /qgoto/); ok(c.g.sec === '174', '178 leads to 174, no handicap');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
