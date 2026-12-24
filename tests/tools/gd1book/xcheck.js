const fs=require('fs');global.window={};
require('/home/claude/gamebook/books/gd1.js');
const B=window.BOOKS.gd1, secs=JSON.parse(fs.readFileSync('/tmp/gd1/secs.json'));
function targets(x,out){ if(Array.isArray(x)) x.forEach(y=>targets(y,out)); else if(x&&typeof x==='object'){ if(x.t==='goto') out.add(String(x.to)); if(x.t==='fight'){ if(x.flee) out.add(String(x.flee.to)); x.rows.forEach(r=>r[2].go&&out.add(String(r[2].go))); } for(const k in x) if(k!=='to') targets(x[k],out);} return out;}
const FNT={lr:['34','237']};
function fns(x,out){ if(Array.isArray(x)) x.forEach(y=>fns(y,out)); else if(x&&typeof x==='object'){ if(x.t==='fn') (FNT[x.f]||[]).forEach(t=>out.add(t)); for(const k in x) fns(x[k],out);} return out;}
let bad=0;
for(const id in secs){ const txt=secs[id].replace(/(\d) (\d)/g,'$1$2'); const want=new Set(); for(const m of txt.matchAll(/\b[Tt]urn to (\d{1,3})\b/g)) want.add(m[1]);
  const have=fns(B.S[id].s,targets(B.S[id].s,new Set())); const miss=[...want].filter(x=>!have.has(x)), extra=[...have].filter(x=>!want.has(x));
  if(miss.length||extra.length){console.log(id,'miss',miss.join(','),'extra',extra.join(','));bad++;}}
console.log('diffs',bad);
