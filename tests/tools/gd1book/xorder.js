const fs=require('fs');global.window={};
require('/home/claude/gamebook/books/gd1.js');
const B=window.BOOKS.gd1, secs=JSON.parse(fs.readFileSync('/tmp/gd1/secs.json'));
function first(x){ if(Array.isArray(x)){ for(const y of x){ const r=first(y); if(r) return r; } return null; } if(x&&typeof x==='object'){ if(x.t==='goto') return String(x.to); for(const k of ['o','y','n','win','tbl']) if(x[k]){ const r=first(x[k]); if(r) return r; } } return null; }
let n=0;
for(const id in secs){ const txt=secs[id].replace(/(\d) (\d)/g,'$1$2'); const seq=[...txt.matchAll(/\b[Tt]urn to (\d{1,3})\b/g)].map(m=>m[1]);
  const chs=B.S[id].s.filter(x=>x.t==='choose'); if(!chs.length) continue; const c=chs[chs.length-1];
  const mine=c.o.map(o=>first(o[1])).filter(Boolean); const s2=seq.filter(x=>mine.includes(x));
  const m2=mine.filter(x=>seq.includes(x));
  if(JSON.stringify([...new Set(s2)])!==JSON.stringify([...new Set(m2)])){ n++; console.log(id,'book',s2.join(','),'mine',m2.join(',')); } }
console.log('order diffs',n);
