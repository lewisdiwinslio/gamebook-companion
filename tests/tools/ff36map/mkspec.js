global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff36.js'); const bk=window.BOOKS.ff36, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={imps4:[316], imps4b:[316], war178:[59,13], war178c:[59,13], pie14:[60,388], hilo:[19,173], hilo3:[19,173], shop287:[141], ww374:[228,305], opts394:[236,39,301], numItem:[]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='num'&&x.simAns) add(k,String(x.simAns));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t)));
    if(x.f==='numItem'){ add(k,String(x.n)); } if(x.f==='skirm'||x.f==='vsSk') for(const q of ['w','y','n']) if(x[q]!=null && (typeof x[q]!=='object')) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
for(const e of ['42>10','10>20','44>20','111>89','224>111','247>45','166>332','184>222']){ const [a,b]=e.split('>'); add(a,b); }
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff36.spec.json', JSON.stringify({key:'ff36', title:'Armies of Death', sections:Object.keys(S), stay:['start'], edges}));
console.log(edges.length, Object.keys(S).length);
