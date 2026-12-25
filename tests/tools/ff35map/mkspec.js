global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff35.js'); const bk=window.BOOKS.ff35, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const MZ=[160,3,17,35,73,97,119,132,143,157,173,193,219,231,247,262,282,302,316,327,340,358,367,382,398];
const FN={medal332:[359,61], medal359:[126,45], opts321:[43,244,83], fiend358:['358b'], gem392:[359], trade52:[182,318], bribe23:[106,274], ridges:[390,360,265], joust:[4], bronco:[20], stallion:[123], dice125:[213], snake354:['354b'], stair266:['266b'], grid77:[160], web144:[277,29], bridge226:[310], pull258:[28], alch:[45,74], pow126:[74], stakes:[153]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='num'&&x.simAns) add(k,String(x.simAns));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t)));
    if(x.f==='maze'){ const i=Math.max(0,MZ.indexOf(+k)); for(let d=1;d<=6;d++) add(k,String(MZ[Math.min(MZ.length-1,i+d)])); }
    if(['vsStam','vsStam2','cmp','eq','ge','seqHit'].includes(x.f)) for(const q of (x.f==='seqHit'?['hit','miss']:['y','n','le','gt','w'])) if(x[q]!=null && (typeof x[q]!=='object')) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff35.spec.json', JSON.stringify({key:'ff35', title:'Daggers of Darkness', sections:Object.keys(S), stay:['start'], edges}));
console.log(edges.length, Object.keys(S).length);
