global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/gd1.js'); const bk=window.BOOKS.gd1, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const FN={lr:['34','237']};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto' && x.to!=null) add(k,String(x.to));
  if(x.t==='fight'){ if(x.flee) add(k,String(x.flee.to)); x.rows.forEach(r=>r[2].go&&add(k,String(r[2].go))); }
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gd1.spec.json', JSON.stringify({key:'gd1', title:bk.title, sections:Object.keys(S), edges, stay:['10']}));
console.log(edges.length, Object.keys(S).length);
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
