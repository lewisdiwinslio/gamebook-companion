/* GD4 unit checks */
global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync(process.env.GDG || '/tmp/gd4/gdg.js', 'utf8')); require(process.env.BK || '/tmp/gd4/gd4.js');
let dq = []; const F_ = (...v) => dq.push(...v); let s = 5; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GDG(api), bk = BOOKS.gd4; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (sec, inv) => { const c = {name:'T', book:bk.title, sys:'gd'}; G.A.kpre(c, 0); G.A.kstart(c); c.vig = c.vigN = 30; c.agi = c.agiN = 7; c.psi = c.psiN = 7; (inv || []).forEach(x => c.inv.push(x)); G.enter(c, String(sec)); return c; };
const btn = (c, a) => new RegExp(`data-a="${a}"`).test(G.card(c));
/* Dagger of the Mind before the first roll */
let c = fresh(268); ok(btn(c, 'kbact'), 'Dagger offered at the start'); G.A.kbact(c, 'fight:dm'); ok(c.g.fight.list[0].vig === 10 && c.sf.used.includes('Dagger of the Mind'), 'Dagger: Kappa 12 -> 10');
F_(1, 1); G.A.katk(c); ok(!/fight:dm/.test(G.card(c)), 'Dagger not offered again');
/* Invulnerability: undo a wound */
ok(c.vig === 27 && /fight:ivu/.test(G.card(c)), 'hit for 3, undo offered'); G.A.kbact(c, 'fight:ivu'); ok(c.vig === 30 && c.sf.used.includes('Invulnerability'), 'Invulnerability undoes it');
/* a lethal wound asks first */
c = fresh(268); c.vig = 3; F_(1, 1); G.A.katk(c); ok(c.vig === 3 && /pend:iv/.test(G.card(c)), 'lethal wound waits for Invulnerability'); G.A.kbact(c, 'pend:iv'); ok(c.vig === 3 && !c.g.over, 'no wound taken');
c = fresh(268); c.vig = 3; c.sf.used = ['Invulnerability']; F_(1, 1); G.A.katk(c); ok(c.g.over === 'dead', 'without the spell the wound kills');
/* the shield */
c = fresh(268, ['shield']); F_(1, 1); G.A.katk(c); ok(/kshield/.test(G.card(c)), 'shield roll asked'); F_(6); G.A.kshield(c); ok(c.vig === 30, 'a 6 deflects');
F_(1, 1); G.A.katk(c); F_(3); G.A.kshield(c); ok(c.vig === 27, 'a 3 does not');
/* the Kraken: two dice of wounds */
c = fresh(110); F_(2, 3); G.A.katk(c); ok(/kdmg/.test(G.card(c)), 'Kraken asks for the wound dice'); F_(4, 5); G.A.kdmg(c); ok(c.vig === 21, 'Kraken: 9 off -> ' + c.vig);
/* the plank: a footing roll each round */
c = fresh(153); F_(6, 6); G.A.katk(c); ok(/kchk/.test(G.card(c)), 'footing roll after the round'); F_(3); G.A.kchk(c); ok(!c.g.over && /katk/.test(G.card(c)), 'footing kept'); F_(6, 6); G.A.katk(c); F_(6); c.agi = 5; G.A.kchk(c); ok(c.g.over === 'dead', 'a 6 against AGILITY 5: you fall');
/* Dodge passes an AGILITY roll; three dice at 66 */
c = fresh(37); ok(/test:do/.test(G.card(c)), 'Dodge offered on an AGILITY roll'); G.A.kbact(c, 'test:do'); G.A.kgoto(c); ok(c.g.sec === '90', 'Dodge: on to 90');
c = fresh(66); c.sf.used = ['Dodge']; F_(2, 2, 2); G.A.ktest(c); G.A.kgoto(c); ok(c.g.sec === '206', 'three dice 6 against 7: 206');
/* Healing from the sheet, not in a fight */
c = fresh(274); c.vig = 10; ok(/kuse/.test(G.card(c)), 'Healing on the sheet'); G.A.kuse(c, '0'); ok(c.vig === 25, 'Healing +15');
/* the Glove: +1 and a double 6 kills */
c = fresh(50, []); c.sf.glove = true; c.inv.push('Glove of Unerring Dexterity'); F_(6, 6); G.A.katk(c); G.A.kgoto(c); ok(c.g.sec === '183', 'double 6 kills Nuckelavee outright');
c = fresh(268); c.sf.glove = true; c.inv.push('Glove of Unerring Dexterity'); F_(2, 3); G.A.katk(c); ok(c.g.fight.list[0].vig === 9, 'Glove: 5 + 1 = 6 hits the Kappa');
/* the snapped sword */
c = fresh(149); ok(c.inv.includes('snapped sword'), 'sword snapped'); G.enter(c, '268'); F_(3, 3); G.A.katk(c); ok(c.vig === 27, 'snapped: 6 - 1 = 5 is a hit on you');
/* bare hands: no sword penalty, foe loses 2 */
c = fresh(92); F_(5, 5); G.A.katk(c); ok(c.g.fight.list[0].vig === 10, 'bare hands: Blood Fiend loses 2');
/* FLEE with Dodge */
c = fresh(270); G.A.kflee(c); ok(/flee:do/.test(G.card(c)), 'Dodge offered on FLEE'); G.A.kbact(c, 'flee:do'); G.A.kgoto(c); ok(c.g.sec === '274' && c.vig === 30, 'fled with no parting blow');
c = fresh(270); c.sf.used = ['Dodge', 'Invulnerability']; G.A.kflee(c); F_(6, 6); G.A.kfleeroll(c); ok(c.vig === 18, 'the Idol\u2019s 12-point parting blow');
/* Jacks */
c = fresh(77); F_(4); G.A.kroll(c); c._num = '2'; G.A.knum(c); F_(1); G.A.kroll(c); G.A.kgoto(c); ok(c.vig === 26 && c.g.sec === '118', 'Jacks: 2 caltrops (-4), he gets 1: you win');
/* Mix-Up */
c = fresh(235); G.A.kchoose(c, '0'); c._num = '2'; G.A.knum(c); c._num = '7'; G.A.knum(c); F_(3, 4); G.A.kroll(c); ok(c.agi === 5 && c.psi === 9 && c.psiN === 9, 'Mix-Up win: AGILITY 7 -> 5, PSI 7 -> 9');
/* Finger of Fate: the Staff and the Hourglass */
c = fresh(15, ['quill pen']); c.vig = 20; F_(5); G.A.kroll(c); ok(c.vig === 23, 'Staff +3');
c = fresh(15, ['quill pen']); c.sf.used = ['ESP']; c.vig = 12; F_(2); G.A.kroll(c); G.A.kgoto(c); ok(c.g.sec === '226', 'Hourglass to 226'); G.A.kgoto(c); ok(c.g.sec === '53' && c.vig === 30 && c.sf.used.length === 0 && !c.inv.includes('quill pen'), 'back to the start with everything reset');
/* the swim */
c = fresh(87, ['quill pen', 'pegleg', 'Glove of Unerring Dexterity']); F_(2); G.A.kroll(c); F_(6); G.A.kroll(c); F_(6); G.A.kroll(c); ok(!c.inv.includes('hipflask of fresh water') && c.inv.includes('quill pen') && c.inv.includes('pegleg') && c.inv.includes('Glove of Unerring Dexterity'), 'swim: the flask is lost, the rest kept, the Glove not rolled for');
/* Nuckelavee neutralizes magic */
c = fresh(151); G.A.kgoto && 0; ok(!/kbact/.test(G.card(c)), 'no spells at 151'); G.enter(c, '50'); ok(!/kbact/.test(G.card(c)), 'no Dagger against Nuckelavee');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
