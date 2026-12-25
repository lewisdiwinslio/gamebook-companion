global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff44.js'); const bk=window.BOOKS.ff44, S=bk.S; const X=require('/tmp/ff44/extra.js');
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); for(const t of X(x)) add(k,t);
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff44.spec.json', JSON.stringify({key:'ff44', title:'Legend of the Shadow Warriors', sections:Object.keys(S), stay:["8","394","259","183","245","223","335","16","229","303","133","346","377","117","91","37","131","31","365","297","369","380","305","336","34","257","313","266","363","341","208","4"], edges}));
console.log(edges.length, Object.keys(S).length);
