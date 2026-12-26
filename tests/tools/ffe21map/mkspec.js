global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ffe21.js'); const bk=window.BOOKS.ffe21, S=bk.S; const X=require('/tmp/e21/extra.js');
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); for(const t of X(x)) add(k,t);
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ffe21.spec.json', JSON.stringify({key:"ffe21", title:'Eye of the Dragon', sections:Object.keys(S), stay:[], edges}));
console.log(edges.length, Object.keys(S).length);
