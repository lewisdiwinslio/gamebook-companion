global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync(process.env.GDG || '/tmp/gd4/gdg.js', 'utf8')); require(process.env.BK || '/tmp/gd5/gd5.js');
let dq = []; const F_ = (...v) => dq.push(...v); let s = 5; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GDG(api), bk = BOOKS.gd5; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (sec, inv) => { const c = {name:'T', book:bk.title, sys:'gd'}; G.A.kpre(c, 0); G.A.kstart(c); c.vig = c.vigN = 30; c.agi = c.agiN = 7; c.psi = c.psiN = 7; (inv || []).forEach(x => c.inv.push(x)); G.enter(c, String(sec)); return c; };
/* Ahmed's shop */
let c = fresh(65); G.A.kchoose(c, '3'); G.A.kchoose(c, '3'); ok(c.gold === 26 && c.inv.filter(x => x === 'Potion of Swiftness').length === 2, 'two Potions of Swiftness for 4 Gold Pieces');
G.A.kchoose(c, '0'); ok(c.inv.includes('pair of snake-proof gloves') && c.gold === 21, 'gloves for 5');
/* the two potions at 77 */
c = fresh(77, ['Potion of Swiftness', 'Potion of Swiftness']); G.A.kgoto(c); ok(c.g.sec === '293' && !c.inv.includes('Potion of Swiftness'), 'two potions: 293');
c = fresh(77, ['Potion of Swiftness']); G.A.kgoto(c); ok(c.g.sec === '196', 'one potion: 196');
/* gambling */
c = fresh(218); c.gold = 10; G.A.kchoose(c, '0'); G.A.kgoto(c); F_(4, 4); G.A.kroll(c); ok(c.gold === 12, 'stake 2, win 4: 12'); G.A.kchoose(c, '0'); F_(6, 6); G.A.kroll(c); ok(c.gold === 20, 'stake 2 more, jackpot 10: 20');
/* the staff */
c = fresh(262); ok(c.sf.bolts === 3, 'staff holds 3'); G.A.kchoose(c, '0'); G.A.kgoto(c); ok(c.sf.bolts === 2, '239 uses one'); G.enter(c, '277'); G.A.kgoto(c); ok(c.g.sec === '8', 'two bolts: 8'); ok(!c.inv.includes('glowing staff'), 'staff spent after 8');
/* the bet */
c = fresh(1); c.gold = 0; G.enter(c, '183'); ok(c.gold === 20, '20 from the bag'); G.A.kchoose(c, '0'); G.A.kgoto(c); ok(c.gold === 0 && c.sf.bet === 20, 'bet placed'); G.enter(c, '259'); ok(c.gold === 60, 'bet pays 60');
/* the assailant surrenders after two wounds */
c = fresh(63); F_(6, 6); G.A.katk(c); F_(6, 6); G.A.katk(c); G.A.kgoto(c); ok(c.g.sec === '300', 'two wounds: he surrenders');
/* Leon: VIGOR under 6 */
c = fresh(87); c.vig = 8; F_(1, 1); G.A.katk(c); G.A.kgoto(c); ok(c.g.sec === '144' && !c.g.over, 'VIGOR 2: thrown out to 144');
/* the mirror */
c = fresh(281); c.vig = 22; ok(c.sf.mirrorV === 30, 'box written'); c.sf.mirrorV = 22; G.enter(c, '252'); ok(c.g.fight && c.g.fight.list[0].vig === 22, 'Mirror Warrior has the box\u2019s VIGOR');
/* stash */
c = fresh(24, ['flying carpet', 'Potion of Levitation']); ok(!c.inv.includes('flying carpet') && c.inv.includes('half a stone tablet'), 'equipment hidden, tablet kept');
/* 220 */
c = fresh(220); c.vig = 9; F_(5, 5); G.A.kroll(c); G.A.kgoto(c); ok(c.g.sec === '95', '10 against VIGOR 9: 95');
/* the double */
c = fresh(136, ['flying carpet']); ok(c.inv.filter(x => x === 'flying carpet').length === 2, 'two of each item');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
