global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff30.js'); const bk=window.BOOKS.ff30, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={orghuz:[385], spellNum:[14], moat:[28], climb315:[30], climb364:[224], shaft:[390,139], feelers:[195], jump363:[203], swamp:[201]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));

  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); for(const q of (['match','oneStrike','os1','tab','fuel'].includes(x.f)?['y','w','fail','l']:['y','n','w','ok','bad','fail','l','yes','no'])) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
for(const e of '20>235|99>42|181>31|232>33|323>143|364>258|33>8|322>102|179>14|307>100|72>399|294>399|322>399|399>72|399>294|399>322'.split('|')){const [a,b]=e.split('>'); add(a,b);}
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff30.spec.json', JSON.stringify({key:'ff30', title:'Chasms of Malice', sections:Object.keys(S), stay:['399'], edges}));
console.log(edges.length, Object.keys(S).length);
