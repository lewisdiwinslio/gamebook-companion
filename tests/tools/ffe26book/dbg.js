global.window = global; global.BOOKS = {};
const fs = require('fs'); eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require('/home/claude/gamebook/books/ffe26.js');
let s = 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; }; Math.random = R;
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api); const bk = BOOKS.ffe26;
const sec = process.argv[2];
for (let r = 0; r < 60; r++) { const c = {name:'Sim', book:bk.title, sys:bk.sys, inv:[], sf:{}}; G.A.sgroll(c); G.A.sgstart(c); c.gold = Math.floor(R()*40); G.enter(c, sec); let steps = 0, trail = [];
  while (c.g && !c.g.over && steps < 3000) { steps++; const h = G.card(c); const btn = [...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(([a]) => !['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule'].includes(a)); if(!btn.length) break; const [a, v] = btn[Math.floor(R() * btn.length)]; if (a === 'sgnum') c._num = String(1 + Math.floor(R() * 3)); trail.push(c.g.sec+':'+a+(v||'')); G.A[a](c, v); }
  if (steps >= 3000) { console.log('LOOP', trail.slice(-30).join(' ')); console.log(JSON.stringify(c.g.q[0]).slice(0,400)); break; } }
