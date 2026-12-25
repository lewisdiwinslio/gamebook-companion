global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff31.js'); const bk=window.BOOKS.ff31, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={obj2:[361,1], arrows135:[89], arr1:[89], lm36:[89], flytrap:[194], ft1:[194]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));

  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); for(const q of (['match','oneStrike','os1','tab','fuel'].includes(x.f)?['y','w','fail','l']:['y','n','w','ok','bad','fail','l','yes','no'])) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);

const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff31.spec.json', JSON.stringify({key:'ff31', title:'Battleblade Warrior', sections:Object.keys(S), stay:['42'], edges}));
console.log(edges.length, Object.keys(S).length);
