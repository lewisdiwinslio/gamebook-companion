global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync(process.env.GQG || '/tmp/gq4/gqg.js', 'utf8')); require(process.env.BK || '/tmp/gq4/gq4.js');
let dq = []; const F_ = (...v) => dq.push(...v);
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 3, roll: n => Array.from({length:n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.GQG(api), bk = BOOKS.gq4; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (inv, extra) => { const c = {name:'Pip', book:bk.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c); c.lp = 30; dq = []; (inv || []).forEach(x => c.inv.push(x)); Object.assign(c, extra || {}); return c; };
const btns = c => [...G.card(c).matchAll(/data-a="(q\w+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(b => b[0] !== 'qrule');
const tap = (c, re, v) => { const b = btns(c).find(x => re.test(x[0]) && (v == null || x[1] === v)); if(!b) return false; G.A[b[0]](c, b[1]); return true; };
const fight = (c, foes, more) => { c.g.q = [Object.assign({t:'fight', foes, fr:false, win:[{t:'note', x:'WON'}]}, more || {})]; G.run(c); };
const foe = c => c.g.fight && c.g.fight.list[0];
/* the crossbow: first strike, hits on 3, 15 damage, a bolt each */
let c = fresh(['crossbow'], {bolts:3}); fight(c, [{n:'Brute', lp:40, hit:6, id:'b'}]); F_(2, 2); ok(tap(c, /qatk/), 'crossbow: you strike first'); ok(foe(c).lp === 25 && c.bolts === 2, 'a 4 hits: 15 damage, 2 bolts left');
/* the poison stiletto: 2 more every round, and it runs out */
c = fresh(['poison stiletto'], {stil:1}); fight(c, [{n:'Brute', lp:40, hit:6, id:'b'}]); while(!btns(c).find(b => b[0] === 'qatk') && tap(c, /qinit|qfightgo|qdef/)); F_(6, 6); tap(c, /qatk/); ok(foe(c).pois === 2 && !c.inv.includes('poison stiletto') && c.inv.includes('Greek dagger'), 'stiletto: poison 2 a round, then it is a Greek dagger');
/* Greek armor: two pieces, a shatter roll after the first blow at 11 */
c = fresh(['Greek breastplate', 'Greek helmet']); fight(c, [{n:'Brute', lp:40, hit:2, id:'b'}], {first:'foe'}); for(let i = 0; i < 4 && !/qask/.test(G.card(c)); i++){ F_(6, 6); tap(c, /qinit|qfightgo|qdef|qatk/); }
ok(/qask/.test(G.card(c)) && /11 or more/.test(G.card(c)), 'two pieces: shatter on 11 or more'); F_(6, 5); tap(c, /qask/); ok(!c.inv.includes('Greek breastplate') && !c.inv.includes('Greek helmet'), 'an 11: the armor shatters');
/* Vulcan's breastplate: the first two blows stopped, then 4 off */
c = fresh(['Vulcan\u2019s breastplate']); fight(c, [{n:'Brute', lp:60, hit:2, id:'b'}], {first:'foe'}); let l0 = c.lp, seen = [];
for(let i = 0; i < 12 && c.g.fight && seen.length < 3; i++){ const d = btns(c).some(b => b[0] === 'qdef'); if(d){ F_(6, 6); tap(c, /qdef/); seen.push(l0 - c.lp); l0 = c.lp; } else { F_(1, 1); tap(c, /qinit|qfightgo|qatk/); } }
ok(seen[0] === 0 && seen[1] === 0 && seen[2] === 6, 'Vulcan: two blows stopped, then a 12 against 2 is 10, less 4 = 6 (' + seen + ')');
/* the Wallbanger Ritual: half your LIFE POINTS, six rounds paralysed */
c = fresh(['Wallbanger scroll']); fight(c, [{n:'Brute', lp:60, hit:2, id:'b'}]); ok(tap(c, /qff|qbkf|qsa/, 'wall'), 'Wallbanger offered'); ok(c.lp === 15 && c.g.fight.wall === 6, 'half your LIFE POINTS, six rounds');
/* Dragon's Teeth: sow two, a 6 grows two warriors */
c = fresh([], {teeth:3}); fight(c, [{n:'Brute', lp:60, hit:6, id:'b'}]); ok(tap(c, /qff|qbkf|qsa/, 'teeth2'), 'sow two teeth'); ok(c.teeth === 1, 'one tooth left');
for(let i = 0; i < 4 && !/qask/.test(G.card(c)); i++){ F_(1, 1); tap(c, /qinit|qfightgo|qdef|qatk/); } F_(3, 3); tap(c, /qask/); ok((c.g.fight.allies || []).length === 2, 'a 6: two warriors');
/* sea chart: 5 or more to arrive, else cross-eyed */
c = fresh(); G.enter(c, 'sea'); ok(btns(c).some(b => b[0] === 'qchoose'), 'the sea chart offers islands');
/* the folding boat: nearest island, no roll */
c = fresh(['folding boat']); c.sf.isle = 12; G.enter(c, 'sea'); ok(/folding boat to the nearest island/.test(G.card(c)), 'folding boat: nearest island offered');
/* the siren: a 6 on a new section takes you to 116 */
c = fresh(); c.g.q = [{t:'fn', f:'siren', to:'127'}]; G.run(c); F_(6); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === '14' && /starve/.test(JSON.stringify(c.g.log || '') + G.card(c)), 'siren: a 6 goes to 116, rooted until you starve');
c = fresh(); c.g.q = [{t:'fn', f:'siren', to:'127'}]; G.run(c); F_(2); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === '127', 'siren: a 2 goes on to 127');
/* repeatHalf: a foe killed before comes back at half after a death */
c = fresh(); (c.pp = c.pp || {}).killed = {b:1}; fight(c, [{n:'Brute', lp:41, hit:6, id:'b'}]); ok(foe(c).lp === 21 && foe(c).again, 'killed before: back at 21 of 41');
/* dodge at 155: equal throws again */
c = fresh(); c.g.lastDice = [3, 3]; c.g.q = [{t:'fn', f:'dodge155'}]; G.run(c); ok(/qroll/.test(G.card(c)), 'dodge: level, throw again'); F_(2, 5); tap(c, /qroll/); tap(c, /qgoto/); ok(c.g.sec === '200', 'dodge: higher second throw, 200');
/* chart navigation: two dice, 5 or more arrives; under 5, cross-eyed navigation */
c = fresh(); G.enter(c, 'sea'); tap(c, /qchoose/, '0'); F_(1, 2); tap(c, /qroll/); ok(/Cross-Eyed Navigation/.test(G.card(c)) && btns(c).some(b => b[0] === 'qroll'), 'a 3: cross-eyed navigation, one die to see where');
c = fresh(); G.enter(c, 'sea'); tap(c, /qchoose/, '0'); for(let i = 0; i < 3 && !btns(c).some(b => b[0] === 'qroll'); i++) tap(c, /qchoose|qgoto/); F_(3, 3); tap(c, /qroll/); for(let i = 0; i < 3 && c.g.sec === 'sea'; i++) if(!tap(c, /qgoto/)) break; ok(c.g.sec !== 'sea' && !/^ce/.test(c.g.sec), 'a 6: you arrive (' + c.g.sec + ')');
/* the Battle Royal at 113 */
c = fresh(); G.enter(c, '113'); ok(c.g.fight || btns(c).length > 0, 'the Battle Royal starts');
/* the shadows at 109 */
c = fresh(); G.enter(c, '109'); ok(btns(c).length > 0, 'the shadows: a tap waits');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
