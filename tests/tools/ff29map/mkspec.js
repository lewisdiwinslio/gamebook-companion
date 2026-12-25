global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff29.js'); const bk=window.BOOKS.ff29, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={toHouse:[156,276], clues:[392], footpadResume:[218], spiderResume:[353]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fight'&&x.onRound==='footpad') add(k,'166');
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); for(const q of ['y','n','w','ok','bad']) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff29.spec.json', JSON.stringify({key:'ff29', title:'Midnight Rogue', sections:Object.keys(S), stay:['260','275'], edges}));
console.log(edges.length, Object.keys(S).length);
