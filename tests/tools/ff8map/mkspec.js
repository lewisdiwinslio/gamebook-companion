global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff8.js'); const bk=window.BOOKS.ff8, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={wager:[180,19],halicar:[343],statueAfter:[241,193,326]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff8.spec.json', JSON.stringify({key:'ff8', title:'Scorpion Swamp', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
