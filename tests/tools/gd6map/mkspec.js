global.window={}; const fs=require('fs');
require('/tmp/gd6/gd6.js'); const bk=window.BOOKS.gd6, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call'||x.t==='flee') add(k,String(x.to)); if(x.flee&&x.flee.to) add(k,String(x.flee.to)); if(x.go) add(k,String(x.go)); if(Array.isArray(x.to2)) for(const t of x.to2) add(k,String(t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k); for(const [a,b] of [[33,116],[53,163],[53,71],[77,99],[77,247],[198,233],[198,184],[250,94],[250,226],[268,29],[268,218],[281,95]]) add(String(a),String(b)); 
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gd6.spec.json', JSON.stringify({key:"gd6", title:'Castle of Lost Souls', sections:Object.keys(S), stay:[], edges}));
console.log(edges.length, Object.keys(S).length);
