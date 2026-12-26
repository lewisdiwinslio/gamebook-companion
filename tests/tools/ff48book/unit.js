global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require('/home/claude/gamebook/books/ff48.js');
let s = 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), save: () => {}, render: () => {}, say: () => {}};
const G = window.SORG(api); const bk = BOOKS.ff48;
const btns = c => [...G.card(c).matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?[^>]*>(?:<span>)?([^<]*)/g)].map(m => [m[1], m[2], m[3]]);
const press = (c, re) => { const b = btns(c).find(x => re.test(x[2]) || re.test(x[0])); if(!b) throw new Error('no button ' + re + ' in ' + JSON.stringify(btns(c).map(x => x[2]))); G.A[b[0]](c, b[1]); return b; };
const mk = () => { const c = {name: 'T', book: bk.title, sys: bk.sys, inv: [], sf: {}}; G.A.sgroll(c); G.A.sgstart(c); return c; };
const show = c => btns(c).map(x => x[2]).filter(Boolean);
const goOn = c => { for(let i = 0; i < 30 && !c.g.over; i++){ const b = btns(c); const g = b.find(x => /^Turn to|^Go on/.test(x[2])); if(!g || b.filter(x=>x[0]==='sgchoose').length > 1) return; G.A[g[0]](c, g[1]); } };
// 1 skill pick
let c = mk(); console.log('start', c.g.sec, show(c).slice(0, 4));
press(c, /^Acrobatics/); press(c, /^Combat/); press(c, /^Sneak/); press(c, /^Tracking/);
console.log('skills', Object.keys(c.sf).filter(k => /^s[A-Z]/.test(k)), 'gold', c.gold, 'prov', c.prov, 'w', c.sorW && c.sorW.n); goOn(c); console.log('sec', c.g.sec, show(c));
// 2 hub & hours
c = mk(); c.path = []; G.enter(c, '200'); console.log('200', c.st, c.prov, c.gold, show(c)); c.sf.hrs = 7; G.enter(c, '269'); goOn(c); console.log('after 269 (1h) ->', c.g.sec, c.sf.hrs);
c.sf.hrs = 8; G.enter(c, '186'); goOn(c); console.log('after 186 (3h) ->', c.g.sec, c.sf.hrs);
// 3 Gruul loop
c = mk(); c.inv = ['Skull of Mora Tao', 'Angevin Shroud', 'Mask of Belthegor', 'Chain of Argolis', 'Hand of Glory', 'Blood of Baron Milescu']; c.st = 30; G.enter(c, '300');
for(let i = 0; i < 40 && !c.g.over && c.g.sec !== '30'; i++){ const b = btns(c); const d = b.find(x => /sgfn|sgffn|sgdice|sgroll/.test(x[0]) && !/sgroll$/.test(x[0])) || b.find(x => /Turn to/.test(x[2])); if(!d){ console.log('stuck', c.g.sec, show(c)); break; } G.A[d[0]](c, d[1]); }
console.log('gruul end', c.g.sec, c.g.over, 'nt', c.sf.nt, 'st', c.st, 'noEat', c.sf.noEat);
const all = c => [...G.card(c).matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]);
const drive = (c, stop, pick, n) => { for(let i = 0; i < (n||200) && !c.g.over; i++){ if(stop(c)) return; const b = all(c).filter(([a]) => !['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule','sgluck','sgflee','sgrewind','sgpeek'].includes(a));
  const p = (pick && pick(c, b)) || b.find(x => ['sgfight','sgdice','sgpre','sgpend','sgfn'].includes(x[0])) || b.find(x => x[0]==='sggoto') || b.find(x=>x[0]==='sgchoose'); if(!p){ console.log('  (no button at', c.g.sec, ')'); return; } G.A[p[0]](c, p[1]); } };
// 4 blood: force unlucky
c = mk(); c.inv = ['Blood of Baron Milescu', 'Stake']; c.lk = 1; c.sk = 14; c.st = 40; c.stI = 40; G.enter(c, '212');
drive(c, c => c.g.sec === '92' || c.g.sec === '120');
console.log('blood path', c.path.slice(-8).join(' '), 'inv', c.inv, 'stack', (c.g.stack||[]).length, 'sec', c.g.sec);
// 5 Jai-Hulud x3
c = mk(); c.st = 60; c.stI = 60; G.enter(c, '362'); let lg = [];
drive(c, c => c.g.sec === '54' || (c.g.fight && c.g.fight.rnd >= 6), null, 60);
console.log('jai', c.g.sec, 'st', c.st, (c.g.log||[]).filter(x => typeof x === 'string' && /third die|two highest|Round|wounds you|parried/.test(x)).slice(0, 10));
// 6 combat mAll at 264
c = mk(); c.sf.sCombat = 1; c.sk = 12; c.st = 40; G.enter(c, '264'); drive(c, c => c.g.fight && c.g.fight.rnd >= 3, null, 30);
console.log('mAll', c.g.fight && c.g.fight.foes.map(x => x.st), (c.g.log||[]).filter(x => typeof x === 'string' && /Combat:/.test(x)).slice(0,3));
// 7 chain bind
c = mk(); c.inv = ['Chain of Argolis']; G.enter(c, '212'); console.log('chain btns', show(c).filter(x => /Chain/.test(x)));
{ const b = all(c).find(x => x[0] === 'sgfact'); G.A.sgfact(c, b[1]); } drive(c, c => c.g.sec === '243', null, 10); console.log('chain ->', c.g.sec, c.inv);
// 8 corpse master luck
c = mk(); const lk0 = c.lk; G.enter(c, '104'); console.log('104 luck', lk0, '->', c.lk); c.sk = 14; c.st = 60; drive(c, c => c.g.sec === '175', null, 80); console.log('after', c.g.sec, 'luck', c.lk);
// 9 river losses
c = mk(); c.inv = ['A', 'B', 'C']; G.enter(c, '309'); drive(c, c => c.g.sec === '2' || c.g.sec === '44' || all(c).filter(x=>x[0]==='sgchoose').length > 1, null, 5); console.log('309 inv', c.inv, 'w', c.sorW && c.sorW.n, 'gold', c.gold, 'prov', c.prov);
// 10 skull hunger
c = mk(); c.inv = ['Skull of Mora Tao']; G.enter(c, '263'); press(c, /^Refuse/); console.log('hungry', c.sf.hungry, 'meal opt', all(c).some(x => x[0]==='sgany'));
