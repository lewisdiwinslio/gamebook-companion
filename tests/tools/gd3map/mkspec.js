global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/gd3.js'); const bk=window.BOOKS.gd3, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call'||x.t==='flee') add(k,String(x.to)); if(x.flee&&x.flee.to) add(k,String(x.flee.to)); if(Array.isArray(x.to2)) for(const t of x.to2) add(k,String(t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k); add('185','297'); add('185','91');
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gd3.spec.json', JSON.stringify({key:"gd3", title:'The Lord of Shadow Keep', sections:Object.keys(S), stay:[], edges}));
console.log(edges.length, Object.keys(S).length);
