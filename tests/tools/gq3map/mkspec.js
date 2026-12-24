global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/gq3.js'); const bk=window.BOOKS.gq3, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const D=['d2','d3','d4','d5','d6','d7','d8','d9','d10','d11','d12'];
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if((x.t==='goto'||x.t==='secret') && x.to!=null) add(k,String(x.to));
  if(x.t==='die' || (x.t==='fight' && !x.lose)) add(k,'14');
  if(x.t==='fn'){ if(x.f==='dreamGo') D.forEach(t=>add(k,t)); else if(x.f==='walkBack'){ for(const t of bk.fnTargets({f:'walk', d:(k==='164'?['164w','164e']:[])})) add(k,t); } else for(const t of bk.fnTargets(x)) add(k,t); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>')).filter(([a,b])=>a!==b);
fs.writeFileSync('/tmp/dm/gq3.spec.json', JSON.stringify({key:'gq3', title:bk.title, sections:Object.keys(S), edges, stay:['14']}));
console.log(edges.length, Object.keys(S).length);
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
