/* GD3 unit checks: run with node unit.js */
global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync(process.env.GDG || '/home/claude/gamebook/gdg.js', 'utf8')); require(process.env.BK || '/home/claude/gamebook/books/gd3.js');
let s = 5; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
let dq = []; const F_ = (...v) => dq.push(...v); const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GDG(api), bk = BOOKS.gd3; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (sec, inv) => { const c = {name:'T', book:bk.title, sys:'gd'}; G.A.kpre(c, 3); G.A.kstart(c); c.vig = c.vigN = 30; c.agi = c.agiN = 7; c.psi = c.psiN = 7; (inv || []).forEach(x => c.inv.push(x)); G.enter(c, String(sec)); return c; };
const q = c => c.g.q[0] || {};
/* gamble: stake 3, roll a 6 → +6 */
let c = fresh(86); c.gold = 8; c._num = '3'; G.A.knum(c); F_(6); G.A.kroll(c); ok(c.gold === 14, 'gamble win: 8 + 2×3 = ' + c.gold);
c = fresh(86); c.gold = 8; c._num = '3'; G.A.knum(c); F_(2); G.A.kroll(c); ok(c.gold === 5, 'gamble loss: 8 − 3 = ' + c.gold);
/* toll: 50 → box; 120 back */
c = fresh(50); c.gold = 8; G.A.kchoose(c, '0'); ok(c.gold === 0 && c.sf.toll === 8, 'toll box holds 8');
G.enter(c, '120'); G.A.ktakedone(c); G.A.kchoose(c, '0'); ok(c.gold === 20, 'gold back from the box plus 12: ' + c.gold);
/* Ghoul: four wounds paralyze → 255 */
c = fresh(240); for(let i = 0; i < 4; i++){ F_(2, 2); G.A.katk(c); } G.A.kgoto(c); ok(c.g.over === 'dead' && c.g.sec === '255', 'Ghoul: four wounds → 255 (' + c.g.sec + ')');
/* Basilisk asp: second bite kills */
c = fresh(137); F_(3, 4); G.A.katk(c); ok(!c.g.over && c.g.fight.list[0].vig === 9, 'asp: Basilisk 12 → 9, alive');
F_(3, 4); G.A.katk(c); ok(c.g.over === 'dead', 'second asp bite kills');
/* Giant Rat: unwounded → 91, wounded → 297 */
c = fresh(185); for(let i = 0; i < 4; i++){ F_(6, 6); G.A.katk(c); } G.A.kgoto && G.A.kgoto(c); ok(c.g.sec === '91', 'rat unhurt → 91 (' + c.g.sec + ')');
c = fresh(185); F_(1, 1); G.A.katk(c); for(let i = 0; i < 4; i++){ F_(6, 6); G.A.katk(c); } G.A.kgoto && G.A.kgoto(c); ok(c.g.sec === '297', 'rat bitten → 297 (' + c.g.sec + ')');
/* Darkrobe: two rounds at 139 carry into 157 */
c = fresh(139); F_(6, 6); G.A.katk(c); F_(5, 5); G.A.katk(c); ok(c.sf.dark && c.sf.dark.v[0] === 9 && q(c).t === 'goto' && q(c).to === '298', 'after two rounds: Darkrobe 18 − 9 = ' + (c.sf.dark && c.sf.dark.v[0]) + ', on to 298');
G.enter(c, '157'); ok(c.g.fight && c.g.fight.list[0].vig === 9, 'Darkrobe keeps 9 at 157');
/* Gauntlet of Weakness: −2 */
c = fresh(179, ['Gauntlet of Weakness']); F_(4, 4); G.A.katk(c); ok(c.vig === 27, 'gauntlet: 8 − 2 = 6 hits you (VIGOR ' + c.vig + ')');
/* Bronze Warrior shock row */
c = fresh(176); F_(4, 4); G.A.katk(c); ok(c.vig === 29 && c.g.fight.list[0].vig === 12, 'shock: you −1, Warrior −3');
/* healing scroll between fights */
c = fresh(65, ['healing scroll']); c.vig = 10; const h = G.card(c); ok(/data-a="kuse"/.test(h), 'scroll offered on the sheet'); G.A.kuse(c, '0'); ok(c.vig === 30 && !c.inv.includes('healing scroll'), 'scroll heals to 30 and is gone');
c = fresh(179, ['healing scroll']); c.vig = 10; ok(!/data-a="kuse"/.test(G.card(c)), 'not offered mid-fight');
/* password */
c = fresh(182); G.A.kchoose(c, '0'); G.enter(c, '207'); ok(q(c).to === '164' || c.g.sec === '207', 'password noted'); ok(c.sf.pw === true, 'pw flag');
/* golden egg */
c = fresh(113, ['Throwing Dagger', 'acorn']); G.A.kchoose(c, '0'); ok(!c.inv.includes('Throwing Dagger') && c.inv.some(x => /golden egg/.test(x)) && c.agi === 6 && c.inv.includes('sword'), 'egg: backpack emptied, −1 AGILITY, sword kept');
/* Charon: one coin left */
c = fresh(221); c.gold = 30; G.enter(c, '221'); ok(c.gold === 1, 'Charon leaves one coin');
/* the Ruffians: 169 → 251 → 214 keep VIGOR */
c = fresh(169); for(let i = 0; i < 2; i++){ F_(6, 6); G.A.katk(c); if(c.g.fight && c.g.fight.pick) G.A.kpick(c, '0'); } G.A.kgoto(c);
ok(c.g.sec === '251' && c.g.fight.list[0].vig === 0, '251 starts with the first Ruffian down');
for(let i = 0; i < 3; i++){ F_(6, 6); G.A.katk(c); if(c.g.fight && c.g.fight.pick) G.A.kpick(c, '1'); } G.A.kgoto(c);
ok(c.g.sec === '214' && c.g.fight.list.filter(x => x.vig > 0).length === 1, '214: one Ruffian left');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
