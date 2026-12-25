global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff34.js'); const bk=window.BOOKS.ff34, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={spells188:[61,2,295,16,336,176,133,213], spellCount:[5,298], globe2:[199,78,222,174], mord46:[400], melee:[135,73,21], gamble:[89,217], vsSk:[326,312,11,66,89,217], climb206:[368,119,206], shopEnd:[101,144], scrollNum:[350]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));

  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); for(const arr of [x.o||[], x.x||[]]) for(const o of arr) if(o && o[1]!=null) add(k,String(o[1])); if(x.f==='forest') for(const t of [123,132,213,231,312,321]) add(k,String(t)); for(const q of (['match','oneStrike','os1','tab','fuel','heal'].includes(x.f)?['y','w','fail','l']:['y','n','w','ok','bad','fail','l','yes','no'])) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);

const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff34.spec.json', JSON.stringify({key:'ff34', title:'Stealer of Souls', sections:Object.keys(S), stay:[], edges}));
console.log(edges.length, Object.keys(S).length);
