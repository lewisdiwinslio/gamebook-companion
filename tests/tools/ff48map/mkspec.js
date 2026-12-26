global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff48.js'); const bk=window.BOOKS.ff48, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); if(Array.isArray(x.to2)) for(const t of x.to2) add(k,String(t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff48.spec.json', JSON.stringify({key:"ff48", title:'Moonrunner', sections:Object.keys(S), stay:['24','49','136','187','209','312','352'], edges}));
console.log(edges.length, Object.keys(S).length);
