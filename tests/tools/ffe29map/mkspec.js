global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ffe29.js'); const bk=window.BOOKS.ffe29, S=bk.S; const X=require('/tmp/e26/extra.js');
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); for(const t of X(x)) add(k,t);
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ffe29.spec.json', JSON.stringify({key:"ffe29", title:'Howl of the Werewolf', sections:Object.keys(S), stay:['20','51','106','248','305','354','469','400'], edges}));
console.log(edges.length, Object.keys(S).length);
