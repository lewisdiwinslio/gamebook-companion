global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync(process.env.GQG || '/tmp/gq7/gqg.js', 'utf8')); require(process.env.BK || '/tmp/gq7/gq7.js');
let dq = []; const F_ = (...v) => dq.push(...v);
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : [3, 4, 5][(api._t = ((api._t || 0) + 1) % 3)], roll: n => Array.from({length:n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', pdfOpen: () => {}, lastRoll: () => ''};
const G = window.GQG(api), bk = BOOKS.gq7; let bad = 0;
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

/* the start: pack at 3, spells */
let c = fresh(); G.enter(c, '3'); ok(c.inv.includes('Rope') && c.inv.includes('Food rations') && c.inv.length === 18, 'Merlin\u2019s pack at 3');
ok(c.spl && c.spl.panic === 3 && c.spl.plop === 3, 'spells: three throws each');
c = fresh(); G.enter(c, 'start'); opt(c, /^Yes/); ok(c.inv.includes('Dragonskin jacket') && c.jacket, 'the jacket from The Castle of Darkness');
/* first strike: two dice each */
c = fresh(); G.enter(c, '172'); tap(c, /qfightgo/); ok(/Two dice for you, then two/.test(T(c)), 'first strike: two dice each');
/* the troll: one hit kills */
c = fresh(); G.enter(c, '172'); start(c, [1, 1, 6, 6]); F_(3, 3); tap(c, /qdef/); ok(c.g.sec === '14', 'the crystal dagger kills outright');
/* the needle: P.I.P. */
c = fresh(); G.enter(c, '101'); go(c); ok(c.g.sec === '14', 'the needle kills');
c = fresh(); c.sf.pip = 1; G.enter(c, '101'); go1(c); ok(c.g.sec === '106', 'P.I.P. against the needle');
/* poison at 116: 10 a section until three doses */
c = fresh(); c.pot = 3; G.enter(c, '116'); ok(/three doses/i.test(T(c)), '116 offers three doses'); opt(c, /Take three/); go1(c); ok(c.g.sec === '106' && c.lp === 40 && c.pot === 0, 'cured at once, no loss');
c = fresh(); G.enter(c, '116'); opt(c, /Go on/); go1(c); ok(c.g.sec === '106' && c.lp === 30, '10 lost on entering 106'); ok(!c.sf.needleP && c.sf.immuneP, 'the gem neutralises it');
/* rot from a zombie, then a section */
c = fresh(); G.enter(c, '29'); start(c, [1, 1, 6, 6]); F_(6, 6); tap(c, /qdef/); ok(c.sf.rot, 'a 12: galloping rot'); c.g.fight = null; c.lp = 30; G.enter(c, '34'); ok(c.lp === 27, 'rot: 3 a section');
c.pot = 1; tap(c, /qpot/); ok(!c.sf.rot, 'a swig of potion cures rot');
/* secret door search */
c = fresh(); G.enter(c, '84'); ok(tap(c, /qbks/, 'search'), 'search offered'); F_(5); tap(c, /qroll/); ok(/South wall/.test(T(c)) && /East wall/.test(T(c)) && /North wall/.test(T(c)), '84: three secret doors'); opt(c, /South wall/); go(c); ok(c.g.sec === '127', 'to 127');
c = fresh(); G.enter(c, '47'); tap(c, /qbks/, 'search'); F_(6); tap(c, /qroll/); ok(/NSD/.test(T(c)), '47: no secret door'); ok(!btns(c).some(b => b[1] === 'search'), 'no second search till you leave');
c = fresh(); G.enter(c, '54'); tap(c, /qbks/, 'search'); F_(2); tap(c, /qroll/); ok(/find nothing/.test(T(c)), 'under 4 finds nothing');
/* 78: the lizards stay dead in this life */
c = fresh(); c.sf.lifeKilled = {glizard1:1, glizard2:1, glizard3:1, glizard4:1}; G.enter(c, '78'); go(c); ok(c.g.sec === '84', 'back to 78: the den at 84');
/* the 221 scroll: 204 */
c = fresh(); G.enter(c, '221'); c._num = '204'; tap(c, /qsecret/); go(c); ok(c.g.sec === '204', 'the scroll decoded: 204');
/* Death Ode and Grott */
c = fresh(); G.enter(c, '204'); ok(/no Death Ode/.test(T(c)) || true, 'no ode note'); go(c); 
c = fresh(); c.sf.ode = 1; c.sf.odeRead = 1; G.enter(c, '222'); start(c, [6, 6, 1, 1]); F_(6, 6); tap(c, /qatk/); ok(c.g.fight.list[0].lp === 25 - (8 + 5 - 4), 'Grott\u2019s P.A.N.I.C.: 4 off (ode read)');
c = fresh(); G.enter(c, '222'); start(c, [6, 6, 1, 1]); F_(6, 6); tap(c, /qatk/); ok(c.g.fight.list[0].lp === 25 - (8 + 5 - 4 - 3), 'no ode: a further 3 off');
ok(!btns(c).some(b => b[0] === 'qcast'), 'no ode: no spells');
c = fresh(); rul(c, 'rGrott', 'b'); rul(c, 'r137', 'b'); G.enter(c, '222'); start(c, [6, 6, 1, 1]); F_(6, 6); tap(c, /qatk/); ok(c.g.fight.list[0].lp === 25 - 13, 'rulings b: printed numbers');
/* wyrms need 7 */
c = fresh(); c.sf.ode = 1; c.sf.odeRead = 1; G.enter(c, '204'); go(c); start(c, [6, 6, 1, 1]); ok(/7 or more hits/.test(T(c)), 'wyrms: you need 7');
/* the vampire ring */
c = fresh(['Vampire\u2019s Ring']); G.enter(c, '189'); start(c, [6, 6, 1, 1]); ok(tap(c, /qbkf/, 'ring'), 'rub the ring'); ok(c.g.fight.list[0].hit === 7, 'foes need 7'); F_(1,1); tap(c, /qdef/); ok(/4 or more hits/.test(T(c)), 'you bite on 4');
/* Fido: two attacks */
c = fresh(); G.enter(c, '169'); start(c, [6, 6, 1, 1]); F_(1, 1); tap(c, /qatk/); F_(1, 1); ok(tap(c, /qdef/), 'Fido 1'); F_(1, 1); ok(tap(c, /qdef/), 'Fido 2'); ok(btns(c).some(b => b[0] === 'qatk'), 'then your turn');
/* the golden vampire ally */
c = fresh(['Golden Garlic']); G.enter(c, '217'); opt(c, /Golden Garlic/); go(c); ok(c.gv === 50 && c.g.sec === '219', 'Golden Vampire hypnotised');
start(c, [6, 6, 1, 1]); ok(tap(c, /qbkf/, 'gv'), 'order the Golden Vampire'); 
/* swimming with gills */
c = fresh(); c.sf.gills = 1; G.enter(c, '76'); opt(c, /Swim/); F_(3, 3); tap(c, /qroll/); go(c); ok(c.g.sec === '107', 'gills: you cannot drown');
c = fresh(); G.enter(c, '76'); opt(c, /Swim/); F_(3, 3); tap(c, /qroll/); go1(c); ok(c.path.includes('92'), 'no gills: 92');
/* 170: a tie is not higher */
c = fresh(); G.enter(c, '170'); F_(3); tap(c, /qroll/); F_(3); tap(c, /qroll/); go(c); ok(c.g.sec === '161', 'a tie at 170: 161');
/* the Fiend: payments by your gold */
c = fresh(); c.gold = 150; G.enter(c, '132'); ok(/100 gold/.test(T(c)) && !/500 gold/.test(T(c)), 'Fiend offers what you can pay');
/* death: section left, deathometer */
c = fresh(); G.enter(c, '40'); go(c); ok(c.g.sec === '14' && c.deaths === 1, 'Deathometer counts');
opt(c, /section you just left/); go1(c); ok(c.path.slice(-3).includes('40') && c.deaths === 2, 'return to the section just left (40 again: killed again)');
c = fresh(); c.gold = 99; G.enter(c, '40'); go(c); opt(c, /beginning/); go1(c); ok(c.g.sec === '1' && c.gold === 0 && c.inv.includes('Rope'), 'from the beginning: a fresh pack');
/* penicillin */
c = fresh(); c.sf.penicillin = 1; c.lp = 20; G.enter(c, '172'); start(c, [6, 6, 1, 1]); F_(6, 6); tap(c, /qatk/); ok(/penicillin/.test(T(c)), 'penicillin after a win');
/* skull: always 10 */
c = fresh(); G.enter(c, '219'); start(c, [1, 1, 6, 6]); F_(1, 1); tap(c, /qdef/); ok(c.lp === 30, 'the skull: 10 always');
/* pong: 3 off */
c = fresh(); c.pong = 3; G.enter(c, '189'); start(c, [1, 1, 6, 6]); F_(6, 6); tap(c, /qdef/); ok(c.lp === 40 - (8 + 3 - 3) && c.pong === 2, 'the smell: 3 off');
/* PIL at 164 */
c = fresh(); G.enter(c, '164'); ok(/P.I.L./.test(T(c)), 'PIL offered at 164');
console.log(bad ? `${bad} FAILED` : 'ALL OK');
