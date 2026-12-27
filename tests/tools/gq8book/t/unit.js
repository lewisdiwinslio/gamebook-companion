global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync(process.env.GQG || '/tmp/gq8/gqg.js', 'utf8')); require(process.env.BK || '/tmp/gq8/gq8.js');
let dq = []; const F_ = (...v) => dq.push(...v);
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : [3, 4, 5][(api._t = ((api._t || 0) + 1) % 3)], roll: n => Array.from({length:n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', pdfOpen: () => {}, lastRoll: () => ''};
const G = window.GQG(api), bk = BOOKS.gq8; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (inv, extra) => { const c = {name:'Pip', book:bk.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c); c.lp = 40; c.lpS = 40; dq = []; (inv || []).forEach(x => c.inv.push(x)); Object.assign(c, extra || {}); return c; };
const btns = c => [...G.card(c).matchAll(/<button[^>]*data-a="(q\w+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(b => b[0] !== 'qrule');
const tap = (c, re, v) => { const b = btns(c).find(x => re.test(x[0]) && (v == null || x[1] === v)); if(!b) return false; G.A[b[0]](c, b[1]); return true; };
const opt = (c, re) => { const st = c.g.q[0]; const L = st && st.o ? st.o.map((o, i) => [o, i]) : []; const f = L.find(([o]) => re.test(o[0])); return !!f && tap(c, /qchoose/, String(f[1])); };
const T = c => G.card(c).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const go1 = c => tap(c, /qgoto/);
const go = c => { for(let i = 0; i < 6 && tap(c, /qgoto/); i++); };
const rul = (c, k, v) => { c.sf.rul = c.sf.rul || {}; c.sf.rul[k] = v; };
const start = (c, fs) => { tap(c, /qfightgo/); F_(...fs); tap(c, /qinit/); };


/* the start: six items */
let c = fresh(); G.enter(c, '2'); for(const i of [0, 1, 2, 3, 4, 5, 6]) tap(c, /qbuy/, '0:' + i); ok(c.inv.length === 1 + 6, 'six items, no more');
c = fresh(); G.enter(c, '4'); tap(c, /qfightgo/); ok(/Two dice for you, then two/.test(T(c)), 'first strike: two dice each');
/* the rock dwarf: needs 8 every third round */
c = fresh(); G.enter(c, '13'); tap(c, /qfightgo/); F_(1, 1); tap(c, /qatk/); F_(3, 3); tap(c, /qdef/); ok(c.lp === 40 - (6 - 5 + 2), 'rock dwarf hits on 5, +2');
/* kraken: 11 drags you over */
c = fresh(); G.enter(c, '19'); start(c, [1, 1, 6, 6]); F_(5, 6); tap(c, /qdef/); ok(c.g.sec === '14', 'the kraken: 11 kills');
/* puzzles */
c = fresh(); G.enter(c, '20'); c._num = '70'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '70', 'the head: 70');
c = fresh(); G.enter(c, '58'); c._num = '75'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '75', 'the lily: 75');
c = fresh(); G.enter(c, '82'); c._num = '100'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '100', 'the door: 100');
c = fresh(); G.enter(c, '155'); c._num = '174'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '174', 'the sheep: 174');
c = fresh(); G.enter(c, '178'); c._num = '190'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '190', 'the hats: 190');
c = fresh(); c.sf.password = 1; G.enter(c, '172'); opt(c, /password/); go1(c); c._num = '227'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '227', 'the password: 227');
c = fresh(); G.enter(c, '188'); c._num = '220'; tap(c, /qsecret/); go1(c); ok(c.g.sec === '220', '220 limbo'); tap(c, /qgoto/); ok(c.g.sec === '188', 'limbo: back where you came from');
/* the castle map */
c = fresh(); G.enter(c, '76'); go(c); ok(c.g.sec === '92' && /open courtyard/.test(T(c)) && /inner courtyard, at 113/.test(T(c)), 'castle map from the courtyard');
opt(c, /inner courtyard/); go1(c); opt(c, /^No/); ok(/past the guard post/.test(T(c)), 'guard post on the east');
opt(c, /bedchamber/); go1(c); ok(c.g.sec === '150', 'to the guard post');
/* the guards: not to the death */
c = fresh(); c.lp = 40; G.enter(c, '150'); start(c, [6, 6, 1, 1]); c.g.fight.list[0].lp = 11; c.g.fight.list[1].lp = 11; F_(5, 4); tap(c, /qatk/); ok(c.g.fight && c.g.fight.list[0].lp <= 10, 'first guard halved');
/* the nerd and the Sunstone */
c = fresh(); c.gold = 1000; G.enter(c, '145'); opt(c, /Bribe/); go(c); ok(c.sf.castleGone && c.inv.includes('Sunstone'), 'the Sunstone; the castle gone');
opt(c, /Keep it/); go1(c); ok(c.g.sec === '48' && /castle in the forest is gone/.test(T(c)), 'back to 48');
/* the Sunstone wins */
c = fresh(); c.inv.push('Sunstone'); G.enter(c, '235'); opt(c, /sunstone/i); go(c); ok(c.g.over === 'win', 'the Sunstone cures Merlin: PIP TRIUMPHANT');
c = fresh(); G.enter(c, '235'); ok(!/sunstone, at 237/i.test(T(c)), 'no Sunstone: only the fight'); opt(c, /Fight/); go(c); ok(c.path.includes('57'), 'Merlin sends you to 57');
/* sunstone crushed in the right hand */
c = fresh(); c.inv.push('Sunstone'); G.enter(c, '109'); start(c, [6, 6, 1, 1]); ok(tap(c, /qbkf/, 'sunR'), 'crush the Sunstone'); go1(c); ok(c.g.sec === '128', 'every opponent destroyed');
/* Nessie and the doughnut */
c = fresh(); c.inv.push('chocolate doughnut'); G.enter(c, '117'); opt(c, /doughnut/); go1(c); opt(c, /Chocolate/); go(c); ok(c.sf.password && c.g.sec === '123', 'chocolate: the password');
c = fresh(); c.inv.push('cream doughnut'); G.enter(c, '132'); opt(c, /Cream/); go(c); ok(c.g.sec === '109', 'cream: Nessie fights');
/* MacHoot: natural 12 pins */
c = fresh(); G.enter(c, '66'); start(c, [6, 6, 1, 1]); F_(6, 6); tap(c, /qatk/); go(c); ok(c.path.includes('78'), 'a natural 12 pins the MacHoot');
c = fresh(); c.lp = 12; G.enter(c, '66'); start(c, [1, 1, 6, 6]); F_(6, 6); tap(c, /qdef/); go(c); ok(c.lp >= 1 && !c.path.includes('14'), 'losing the wrestle is not death');
/* the smith: pseudo LIFE POINTS */
c = fresh(); c.lp = 30; G.enter(c, '146'); start(c, [1, 1, 6, 6]); ok(c.lp === 25, 'the bonk: 5 pseudo'); c.g.fight.list[0].lp = 45; F_(6, 6); tap(c, /qdef/);
/* dungeon */
c = fresh(); G.enter(c, '87'); opt(c, /Explore/); go1(c); ok(/where you fell in/.test(T(c)), 'dungeon map'); opt(c, /crossroads/); go1(c); ok(c.g.sec === '96', 'to the crossroads trap');
opt(c, /one cut/); ok(/the crossroads/.test(T(c)) && /chamber of the barred pit/i.test(T(c)), 'trap blocked: on from 96');
c = fresh(); G.enter(c, '96'); opt(c, /more than one cut/); ok(!c.inv.includes('Excalibur Junior') && c.inv.includes('EJ (on strike)'), 'EJ on strike');
/* 127 logic */
c = fresh(); G.enter(c, '127'); opt(c, /Barney/); go1(c); ok(c.g.sec === '157', 'Barney did it');
/* allies */
c = fresh(); c.skelLP = 30; G.enter(c, '4'); start(c, [6, 6, 1, 1]); ok(tap(c, /qbkf/, 'skel'), 'send in the skeleton');
c = fresh(); c.dragon = 7; G.enter(c, '4'); start(c, [6, 6, 1, 1]); ok(c.dragon === 6, 'the dragon fights (6 more)');
/* bat */
c = fresh(); c.inv.push('vampire ring'); c.bat = 2; G.enter(c, '4'); start(c, [6, 6, 1, 1]); tap(c, /qbkf/, 'bat'); F_(1, 1); tap(c, /qdef/); F_(5, 5); tap(c, /qatk/); go1(c); ok(c.g.sec === '10', 'bat: a 10 drains the Thing');
/* the Temperance card */
c = fresh(); c.inv.push('Temperance card'); G.enter(c, '185'); ok(c.g.sec === '14' || c.path.includes('14'), 'the card explodes');
/* the Jade Vampire's drain */
c = fresh(); c.sf.jadeDrain = 1; G.enter(c, '46'); ok(c.lp === 38, 'jade drain: 2 a section');
/* death */
c = fresh(); G.enter(c, '30'); go(c); ok(c.g.sec === '14' && c.deaths === 1, 'Deathometer');
opt(c, /beginning/); go1(c); ok(c.g.sec === '1' && c.lpTries.length === 1, 'one roll after a death');
/* village */
c = fresh(); G.enter(c, '78'); go(c); ok(/duckpond, at 134/.test(T(c)) && /Castle MacHoot, at 189/.test(T(c)), 'the village map');
/* the germ */
c = fresh(); c.inv.push('giant germ'); G.enter(c, '4'); start(c, [6, 6, 1, 1]); tap(c, /qbkf/, 'germ'); F_(5, 5); tap(c, /qask/); ok(c.g.fight.germ, 'the germ halves their damage');
console.log(bad ? `${bad} FAILED` : 'ALL OK');
