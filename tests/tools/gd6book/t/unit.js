global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync(process.env.GDG || '/tmp/gd6/gdg.js', 'utf8')); require(process.env.BK || '/tmp/gd6/gd6.js');
let dq = []; const F_ = (...v) => dq.push(...v); let s = 5; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => dq.length ? dq.shift() : 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => api.rnd(6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GDG(api), bk = BOOKS.gd6; let bad = 0;
const ok = (t, m) => { console.log((t ? 'ok   ' : 'FAIL ') + m); if(!t) bad++; };
const fresh = (sec, inv) => { const c = {name:'T', book:bk.title, sys:'gd'}; G.A.kpre(c, 0); G.A.kstart(c); c.vig = c.vigN = 30; c.agi = c.agiN = 7; c.psi = c.psiN = 7; dq = []; (inv || []).forEach(x => c.inv.push(x)); G.enter(c, String(sec)); return c; };
const card = c => G.card(c);
/* the Undine: a PSI roll after each hit */
let c = fresh(33); F_(2, 2); G.A.katk(c); ok(c.vig === 27 && /kchk/.test(card(c)), 'hit: PSI roll asked'); F_(6, 6); G.A.kchk(c); ok(c.psi === 6, 'failed: PSI 7 -> 6');
c = fresh(33); c.psi = 1; F_(2, 2); G.A.katk(c); F_(6, 6); G.A.kchk(c); G.A.kgoto(c); ok(c.g.sec === '116', 'PSI 0: 116');
/* the Automaton runs down */
c = fresh(96); F_(3, 3); G.A.katk(c); ok(c.vig === 27, 'round 1: 6 hits you'); F_(3, 3); G.A.katk(c); ok(c.g.fight.list[0].vig === 9, 'round 2: 6 + 1 = 7 hits it');
c = fresh(96); for(let i = 0; i < 6; i++){ F_(1, 1); G.A.katk(c); } G.A.kgoto(c); ok(c.g.sec === '136', 'after six rounds: 136');
/* the Luck Charm */
c = fresh(22, ['Luck Charm']); c.sf.charm = 3; G.A.kbact(c, 'fight:charm'); ok(c.g.fight.list[0].vig === 12 && c.sf.charm === 2, 'Charm in a fight: a 12');
c = fresh(239, ['Luck Charm']); c.sf.charm = 1; G.A.kbact(c, 'roll:charm1'); G.A.kgoto(c); ok(c.g.sec === '244' && !c.inv.includes('Luck Charm'), 'Charm on a roll: take 4 to 6, spent');
/* Potion of Strength and the enchanted sword */
c = fresh(22, ['Potion of Strength']); G.A.kbact(c, 'fight:str'); F_(6, 6); G.A.katk(c); ok(c.g.fight.list[0].vig === 11, 'Strength: 4 per wound');
c = fresh(22, ['enchanted ruby-hilted sword']); F_(6, 6); G.A.katk(c); ok(c.g.fight.list[0].vig === 11, 'enchanted sword: 4 per wound');
/* the dagger and bare hands */
c = fresh(280); ok(!c.inv.includes('sword'), 'sword thrown away'); G.enter(c, '22'); F_(4, 4); G.A.katk(c); ok(c.vig === 27, 'dagger: 8 - 1 = 7, a hit on you');
c = fresh(265); c.inv = c.inv.filter(x => x !== 'sword'); G.enter(c, '265'); G.enter(c, '22'); F_(6, 6); G.A.katk(c); ok(c.g.fight.list[0].vig === 13, 'no weapon: 2 per wound');
/* bleeding after a fight */
c = fresh(75); c.sf.bleed = true; F_(1, 1); G.A.katk(c); for(let i = 0; i < 4; i++){ F_(6, 6); G.A.katk(c); } ok(/kroll/.test(card(c)), 'bleeding roll after the fight'); F_(4); G.A.kroll(c); ok(c.vig === 23, 'wounded 3, bled 4');
ok(c.sf.slew === true, 'killing the gypsy counts at 82');
/* the cock fight */
c = fresh(77); c.gold = 10; c._num = '3'; G.A.knum(c); G.A.kchoose(c, '0'); G.A.kgoto(c); ok(c.gold === 12, 'win: 10 - 3 + 5 = 12');
/* the volley */
c = fresh(198); F_(3); G.A.kroll(c); F_(4); G.A.kroll(c); F_(1); G.A.kroll(c); F_(6); G.A.kroll(c); F_(2); G.A.kroll(c); G.A.kgoto(c); ok(c.g.sec === '233', 'three hits: 233');
/* the Salve */
c = fresh(47); c.vig = 20; ok(/kuse/.test(card(c)), 'Salve offered'); G.A.kuse(c, '0'); ok(c.vig === 24 && c.sf.salve === 3, 'Salve +4, 3 left');
/* the Chonchons: seven rounds, then two more */
c = fresh(84); for(let i = 0; i < 7; i++){ F_(1, 1); G.A.katk(c); } G.A.kgoto(c); ok(c.g.sec === '283' && c.g.fight.list.every(x => x.vig === 6), '283 keeps the Chonchons');
/* Gayl's curse */
c = fresh(119); G.enter(c, '22'); F_(4, 4); G.A.katk(c); ok(c.vig === 27, 'curse: 8 - 1 = 7, a hit on you');
console.log(bad ? bad + ' FAILED' : 'ALL OK');
