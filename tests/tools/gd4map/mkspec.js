global.window={}; const fs=require('fs');
require('/tmp/gd4/gd4.js'); const bk=window.BOOKS.gd4, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call'||x.t==='flee') add(k,String(x.to)); if(x.flee&&x.flee.to) add(k,String(x.flee.to)); if(x.go) add(k,String(x.go)); if(Array.isArray(x.to2)) for(const t of x.to2) add(k,String(t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k); for(const [a,b] of [[15,226],[15,42],[15,208],[77,267],[77,118],[77,159],[235,42],[235,208],[89,242]]) add(String(a),String(b)); 
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gd4.spec.json', JSON.stringify({key:"gd4", title:'The Eye of the Dragon', sections:Object.keys(S), stay:['310','13'], edges}));
console.log(edges.length, Object.keys(S).length);
