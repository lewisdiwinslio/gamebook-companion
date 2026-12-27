global.window={}; const fs=require('fs');
require('/tmp/gq5/gq5.js'); const bk=window.BOOKS.gq5, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[String(b)]!==undefined) E.add(a+'>'+b); else if(b!=null) console.log('NO SECTION',a,b); };
const D=['d2','d3','d4','d5','d6','d7','d8','d9','d10','d11','d12'];
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if((x.t==='goto'||x.t==='secret') && x.to!=null) add(k,String(x.to));
  if(x.t==='die' || (x.t==='fight' && !x.dead)) add(k,'14');
  if(x.t==='fn'){ if(x.f==='dreamGo') D.forEach(t=>add(k,t)); else if(x.f==='mhRoll'||x.f==='mhGo'||x.f==='mhNeed') ['mh1','mh2','mh3','mh4','mh5','mh6'].forEach(t=>add(k,t)); else for(const t of bk.fnTargets(x)) add(k,t); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>')).filter(([a,b])=>a!==b);
fs.writeFileSync('/tmp/dm/gq5.spec.json', JSON.stringify({key:'gq5', title:bk.title, sections:Object.keys(S), edges, stay:['14']}));
console.log(edges.length, Object.keys(S).length);
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
const dirs=[]; const DW={'North':[0,-1],'South':[0,1],'East':[1,0],'West':[-1,0],'North-east':[1,-1],'North-west':[-1,-1],'South-east':[1,1],'South-west':[-1,1],'West or north-west':[-1,-0.5],'North or west':[-0.5,-0.5],'Any southerly direction':[0,1],'Any northerly direction':[0,-1],'Due east':[1,0],'Due north':[0,-1],'Due south':[0,1],'Due west':[-1,0]};
function wd(x,k){ if(Array.isArray(x)) return x.forEach(y=>wd(y,k)); if(!x||typeof x!=='object') return; if(x.t==='choose') for(const o of x.o){ const m=String(o[0]).match(/^([A-Za-z -]+?), to (\d+)$/); if(m && DW[m[1]]) dirs.push([k,m[2],DW[m[1]]]); } for(const kk in x) if(kk!=='t') wd(x[kk],k); }
for(const k in S) wd(S[k].s,k);
const sp=JSON.parse(fs.readFileSync('/tmp/dm/gq5.spec.json')); sp.dirs=dirs; fs.writeFileSync('/tmp/dm/gq5.spec.json', JSON.stringify(sp)); console.log('dirs', dirs.length);
