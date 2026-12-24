global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/wot2.js'); const bk=window.BOOKS.wot2, S=bk.S;
const E=new Set(), fns={}; const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const FN={dogs:['353']};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if((x.t==='goto'||x.t==='call') && x.to!=null) add(k,String(x.to));
  if(x.t==='fn'){ fns[x.f]=(fns[x.f]||[]).concat(k); (FN[x.f]||[]).forEach(t=>add(k,String(t))); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/wot2.spec.json', JSON.stringify({key:'wot2', title:bk.title, sections:Object.keys(S), edges, stay:bk.stay||[]}));
console.log(edges.length, Object.keys(S).length);
const has=new Set(edges.map(e=>e[0])); console.log('no exits', Object.keys(S).filter(k=>!has.has(k)).join(' '));
