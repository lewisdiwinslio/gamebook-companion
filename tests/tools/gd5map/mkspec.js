global.window={}; const fs=require('fs');
require('/tmp/gd5/gd5.js'); const bk=window.BOOKS.gd5, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call'||x.t==='flee') add(k,String(x.to)); if(x.flee&&x.flee.to) add(k,String(x.flee.to)); if(x.go) add(k,String(x.go)); if(Array.isArray(x.to2)) for(const t of x.to2) add(k,String(t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k); for(const [a,b] of [[77,293],[77,196],[127,187],[127,48],[127,119],[220,150],[220,95],[252,136],[277,100],[277,8],[277,231]]) add(String(a),String(b)); 
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gd5.spec.json', JSON.stringify({key:"gd5", title:'Curse of the Pharaoh', sections:Object.keys(S), stay:[], edges}));
console.log(edges.length, Object.keys(S).length);
