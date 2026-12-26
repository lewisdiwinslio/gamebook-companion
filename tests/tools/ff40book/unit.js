global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require('/home/claude/gamebook/books/ff40.js');
let s = 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), save: () => {}, render: () => {}, say: () => {}};
const G = window.SORG(api); const bk = BOOKS.ff40;
const btns = c => [...G.card(c).matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?[^>]*>(?:<span>)?([^<]*)/g)].map(m => [m[1], m[2], m[3]]);
const press = (c, re) => { const b = btns(c).find(x => re.test(x[2]) || re.test(x[0])); if(!b) throw new Error('no button ' + re + ' in ' + JSON.stringify(btns(c).map(x => x[2]))); G.A[b[0]](c, b[1]); return b; };
const mk = () => { const c = {name: 'T', book: bk.title, sys: bk.sys, inv: [], sf: {}}; G.A.sgroll(c); G.A.sgstart(c); return c; };
let c = mk(); console.log('at', c.g.sec, btns(c).map(x => x[2]).slice(0, 9));
press(c, /^BANISH/); press(c, /^HOLY CIRCLE/); press(c, /^DARK VEIL/);
console.log('talents', Object.keys(c.sf).filter(k => /^t[A-Z]/.test(k)), 'hw', c.sf.hw, 'evil', c.sf.evil, 'gold', c.gold, 'prov', c.prov, 'w', c.sorW && c.sorW.n);
for(let i = 0; i < 3 && c.g.sec !== '1'; i++) press(c, /Turn to|sggoto/);
console.log('sec', c.g.sec);
// maze
c = mk(); G.enter(c, '386'); press(c, /Heptagon/); console.log('after wrong', c.g.sec, c.sf.m386); while(c.g.q.length && c.g.q[0].t === 'goto') press(c, /Turn to/);
console.log('back', c.g.sec, c.sf.m386); press(c, /Square/); while(!c.g.over && c.g.q[0] && c.g.q[0].t === 'goto') press(c, /Turn to/); console.log('third visit over?', c.g.over, c.g.sec, c.sf.m386);
c = mk(); G.enter(c, '386'); for(const d of [/Circle/, /Triangle/, /Square/, /Pentagon/, /Hexagon/, /Heptagon/]){ press(c, d); while(c.g.q[0] && c.g.q[0].t === 'goto') press(c, /Turn to/); } console.log('maze end at', c.g.sec);
// Myurr
c = mk(); c.sf.hw = 2; c.sk = 12; G.enter(c, '398'); console.log('398 btns', btns(c).map(x => x[2]));
{ const b = btns(c).filter(x => x[0]==="sgfact"); console.log(b); G.A.sgfact(c, b[0][1]); } console.log('myurr st', c.g.fight.foes.map(x => x.st), 'hw', c.sf.hw, 'rnd', c.g.fight.rnd);
press(c, /candles/); console.log('at', c.g.sec, 'st', c.st); while(c.g.q[0] && c.g.q[0].t === 'goto') press(c, /Turn to/);
console.log('back at', c.g.sec, c.g.fight && c.g.fight.foes.map(x => x.st), 'rnd', c.g.fight && c.g.fight.rnd, btns(c).map(x => x[2]).filter(x => /destroy/.test(x)));
// farm
c = mk(); G.enter(c, '156'); for(let i = 0; i < 5; i++) press(c, /Entrance/); press(c, /sgffn|Roll|dice/i); console.log('farm', c.sf.ent156, c.g.sec, c.g.fight ? c.g.fight.foes.length + ' foes' : 'no fight', c.g.q[0] && c.g.q[0].t);
