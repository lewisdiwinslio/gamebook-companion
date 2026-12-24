global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff19.js'); const bk=window.BOOKS.ff19, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={batfeed:[390],batfight:[390],batLeft:[390],gamble:[138],toolShop:[150],toolsLeft:[150],pearlArmy:[236,51,274,313],ogre109:[163]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
E.add('123>222'); const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff19.spec.json', JSON.stringify({key:'ff19', title:'Demons of the Deep', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
