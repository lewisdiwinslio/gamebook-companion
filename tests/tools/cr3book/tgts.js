global.window={};require('/home/claude/gamebook/books/cr3.js');const S=window.BOOKS['cr3'].S;const T={};
function walk(o,x){ if(Array.isArray(x)){x.forEach(y=>walk(o,y));return;} if(!x||typeof x!=='object')return;
 if(x.t==='goto')o.push(+x.to); if(x.t==='die'&&x.zeus)o.push(+x.zeus);
 for(const k of ['retreat','surrender','atSW','atSW1','zeus','dieTo','dieNoZeus','youSW','back'])if(x[k]!=null&&typeof x[k]!=='object')o.push(+x[k]);
 if(x.hits)o.push(+x.hits[1]); if(x.rounds)o.push(+x.rounds[1]);
 for(const k of Object.keys(x)) if(typeof x[k]==='object') walk(o,x[k]); }
for(const k in S){const o=[];walk(o,S[k].s);T[k]=[...new Set(o)];}
require('fs').writeFileSync('/tmp/cr3/T.json',JSON.stringify(T));
