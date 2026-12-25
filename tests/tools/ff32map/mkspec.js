global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff32.js'); const bk=window.BOOKS.ff32, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={tick:[326,57], chain294:[124,219], chain2:[219], forest:[], windows:[25,151,397,94,218,340], bribe2:[185,30], vsSt:[], herbCode:[335,275], chainLose:[]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));

  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); for(const arr of [x.o||[], x.x||[]]) for(const o of arr) if(o && o[1]!=null) add(k,String(o[1])); if(x.f==='forest') for(const t of [123,132,213,231,312,321]) add(k,String(t)); for(const q of (['match','oneStrike','os1','tab','fuel','heal'].includes(x.f)?['y','w','fail','l']:['y','n','w','ok','bad','fail','l','yes','no'])) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);

const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff32.spec.json', JSON.stringify({key:'ff32', title:'Slaves of the Abyss', sections:Object.keys(S), stay:['57','258','285','369','326'], edges}));
console.log(edges.length, Object.keys(S).length);
