global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff14.js'); const bk=window.BOOKS.ff14, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={spells:[12,58,136,194,391,223,264,301,342,367,180],shop:[389],gift:[341]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff14.spec.json', JSON.stringify({key:'ff14', title:'Temple of Terror', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
