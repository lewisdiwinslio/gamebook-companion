global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff46.js'); const bk=window.BOOKS.ff46, S=bk.S; const X=require('/tmp/ff46/extra.js');
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); for(const t of X(x)) add(k,t);
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff46.spec.json', JSON.stringify({key:'ff46', title:'Tower of Destruction', sections:Object.keys(S), stay:['146','36','176','301','377'], edges}));
console.log(edges.length, Object.keys(S).length);
