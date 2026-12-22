global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff2.js'); const bk=window.BOOKS.ff2, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={charge88:[292,170,64,304], charge170:[292,64,304], fleece91:[140], meat166:[13,281], sixPick:[365,278,31], knifey:[9,171,278,31], runestones:[171,365,31], dealers:[309,368], barge231:[196,243], loot235:[245,269], claw241:[77], knives300:[244,346], dagger309:[15,245], balthus:[400], hydra360:[229,184], myriad384:[252,107], twin:[119]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff2.spec.json', JSON.stringify({key:'ff2', title:'The Citadel of Chaos', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
