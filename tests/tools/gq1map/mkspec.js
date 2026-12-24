global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/gq1.js'); const bk=window.BOOKS.gq1, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const D=['d2','d3','d4','d5','d6','d7','d8','d9','d10','d11','d12'];
const FN={restart:['forest'], dead14:['forest'], dreamGo:D, sleepAgain:D};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if((x.t==='goto'||x.t==='secret') && x.to!=null) add(k,String(x.to));
  if(x.t==='die' || (x.t==='fight' && !x.lose)) add(k,'14');
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(x.f==='backTo') x.o.forEach(t=>add(k,t)); if(x.f==='bribeAll'){ for(const v of [x.y,x.no]) if(typeof v==='number'||typeof v==='string') add(k,String(v)); } }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gq1.spec.json', JSON.stringify({key:'gq1', title:bk.title, sections:Object.keys(S), edges, stay:['14','119']}));
console.log(edges.length, Object.keys(S).length);
const has=new Set(edges.map(e=>e[0])); console.log('no exits', Object.keys(S).filter(k=>!has.has(k)).join(' '));
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
