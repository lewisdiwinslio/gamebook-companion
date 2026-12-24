global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/gq2.js'); const bk=window.BOOKS.gq2, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const D=['d2','d3','d4','d5','d6','d7','d8','d9','d10','d11','d12'];
const VILL=[79,20,28,61,52,44,50,39,24,57,40,66,30,34,47,60,54,72,38,51,63,69,33,43,45,55,48,74,83,89];
const FN={restart:['route'], dead14:['route'], dreamGo:D, sleepAgain:D, village:VILL, gnome:['93','113','village'], sink:['124','14'], swimTry:['124'], boulder151:['153'], boulder151b:['153','14'],
  shapes:['162','14'], shapeNext:['162','14'], webs:['158','159','167'], fireball:[], leaveVillage:['14'], back81:[]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto' && x.to!=null) add(k,String(x.to));
  if(x.t==='die' || (x.t==='fight' && !x.lose)) add(k,'14');
  if(x.t==='fight' && x.row && x.row.to!=null) add(k,String(x.row.to));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/gq2.spec.json', JSON.stringify({key:'gq2', title:bk.title, sections:Object.keys(S), edges, stay:['14','41','village','33','81']}));
console.log(edges.length, Object.keys(S).length);
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
