global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff28.js'); const bk=window.BOOKS.ff28, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={dbl:[11,22,33,44,55,66], morpheus:[364,'73d'], morph:[343,'364d',250], angaroc:['85d'], eagle:['213d']};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(x.f!=='pwChg') for(const q of ['y','n','ok','bad']) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff28.spec.json', JSON.stringify({key:'ff28', title:'Phantoms of Fear', sections:Object.keys(S), stay:['dblRoom','50f','morphW','morphL','50'], edges}));
console.log(edges.length, Object.keys(S).length);
