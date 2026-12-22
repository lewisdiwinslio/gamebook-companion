global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require(file); for (const b of ["sor1","sor2","sor3"]) require("/home/claude/gamebook/books/"+b+".js");
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api);
const bk = BOOKS[key]; let deaths=0, back=0, errs=0, still=0;
function walk(c, lim){ let n=0; while(c.g && !c.g.over && n++<lim){ const h=G.card(c); const btn=[...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m=>[m[1],m[2]]).filter(([a])=>!['sgquit','sgagain','sglibra','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule','sgrewind','sgeatany'].includes(a)); if(!btn.length) return; const [a,v]=btn[Math.floor(R()*btn.length)]; if(a==='sgnum') c._num=String(1+Math.floor(R()*50)); G.A[a](c,v); } }
for(let r=0;r<K && back<25;r++){ const c={name:'Sim', book:bk.title, sys:bk.sys, inv:[], sf:{}}; try{ G.A.sgroll(c); G.A.sgpotpick(c,'skill'); G.A.sgstart(c); walk(c,600);
  if(c.g && c.g.over && c.g.over!=='win'){ deaths++; const h=G.card(c); { const mm=h.match(/.{0,60}(undefined|NaN|\[object).{0,40}/); if(mm) console.log('badtext', mm[0]); } const bt=[...h.matchAll(/data-a="sgrewind" data-v="(\d+)"/g)]; if(!bt.length){ console.log('none', c.g.sec, (c.g.snaps||[]).length); continue; }
   if(back===0) console.log(h.match(/<div class="grecap">[\s\S]*?<\/div><\/div>/)[0].slice(0,900));
   G.A.sgrewind(c, bt[0][1]); if(c.g.over) still++; back++; walk(c,300); } }catch(e){ errs++; console.log('ERR', e.stack.split('\n').slice(0,3).join(' | ')); } }
console.log(key,'deaths',deaths,'rewound',back,'still',still,'errs',errs);
