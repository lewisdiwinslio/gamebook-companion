global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff10.js'); const bk=window.BOOKS.ff10, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={wordTotal:[265,157,176], food:[172,84,36], pantry:[227], hunch56:[72], dogs78:[383], ghoul2:[29]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn'){ if(x.f==='skTest'){ add(k,String(x.y)); add(k,String(x.n)); } for(const p of ['next','win']) if(x[p]!=null) add(k,String(x[p])); (FN[x.f]||[]).forEach(t=>add(k,String(t))); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
// the old woman's hint: deduct 10 under the cellar stairs, and the return from it
for(const [a,b] of [['61','51'],['320','310']]){ add(a,b); add(b,a); }
// sub-sections back to their section
for(const k in S) if(/b$|c$/.test(k)) {}
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff10.spec.json', JSON.stringify({key:'ff10', title:'House of Hell', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
