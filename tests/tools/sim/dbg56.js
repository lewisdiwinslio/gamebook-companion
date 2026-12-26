global.window = global; global.BOOKS = {};
const fs = require('fs');
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require('/home/claude/gamebook/books/ff56.js');
let s = +process.argv[3] || 7; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api); const bk = BOOKS.ff56;
const c = {name: 'Sim', book: bk.title, sys: bk.sys, inv: [], sf: {}};
G.A.sgroll(c); G.A.sgstart(c); c.gold = 10; c.prov = 3; (process.env.INV||'').split('|').filter(Boolean).forEach(x=>c.inv.push(x)); (process.env.FL||'').split('|').filter(Boolean).forEach(f=>{const [a,b]=f.split('=');c.sf[a]=b==null?1:(isNaN(+b)?b:+b);});
if(process.env.ST){ c.skI=c.sk=12; c.stI=c.st=24; c.lkI=c.lk=12; } G.enter(c, process.argv[2]);
let steps = 0, last=[];
while (c.g && !c.g.over && steps < 3000) { steps++;
  const h = G.card(c); const btn = [...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(([a]) => !['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule'].includes(a));
  if(!btn.length){ console.log('STUCK', c.g.sec, h.replace(/<[^>]+>/g,' ').slice(0,500)); break; }
  const [a, v] = btn[Math.floor(R() * btn.length)]; last.push(c.g.sec+':'+a+':'+(v||'')); if (a === 'sgnum') c._num = '1'; G.A[a](c, v); }
if(process.env.SHOW){ const f=c.g.fight; console.log(JSON.stringify(f&&{rnd:f.rnd,pend:f.pend,held:f.held,foes:f.foes.map(x=>[x.n,x.st])})); console.log(G.card(c).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,900)); }
console.log("steps", steps, 'over', c.g && c.g.over, 'sec', c.g && c.g.sec); console.log(last.slice(-30).join(' ')); console.log((c.log||c.g.log||[]).slice(-12).map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\n').slice(0,2500));
