global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require('/home/claude/gamebook/books/ff41.js');
let s = 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api);
const bk=BOOKS.ff41; const c = {name:'Sim', book:bk.title, sys:bk.sys, inv:[], sf:{}}; G.A.sgroll(c); G.A.sgstart(c); c.gold = 30;
G.enter(c, process.argv[2]);
for(let i=0;i<+process.argv[3];i++){ const h = G.card(c); const btn=[...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m=>[m[1],m[2]]).filter(([a])=>!['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule'].includes(a));
 console.log(i, c.g.sec, JSON.stringify(c.g.q[0]).slice(0,200), btn.map(b=>b.join(':')).join(' '));
 if(!btn.length||c.g.over) break; const [a,v]=btn[0]; G.A[a](c,v); }
console.log((c.g.log||[]).slice(0,14).map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\n'));
