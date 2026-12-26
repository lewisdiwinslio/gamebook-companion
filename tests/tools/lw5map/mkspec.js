global.window=global; global.BOOKS={}; const fs=require('fs');
require('/home/claude/gamebook/books/lw5.js'); const bk=BOOKS.lw5, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto') add(k,String(x.to));
  if(x.t==='fn'||x.onRound){ const f=bk.fn[x.f||x.onRound]; if(f) for(const m of f.toString().matchAll(/to\((\d+)\)|\b(209|220|344|347|327|271|226|297|334|293)\b/g)) add(k,m[1]||m[2]); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
/* fights whose follow-ups live in the fight options */
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/lw5.spec.json', JSON.stringify({key:'lw5', title:'Shadow on the Sand', sections:Object.keys(S), stay:['25','36','60','124','161','176'], edges}));
console.log(edges.length, Object.keys(S).length);
