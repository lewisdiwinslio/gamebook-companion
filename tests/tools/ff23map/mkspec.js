global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff23.js'); const bk=window.BOOKS.ff23, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={alchemist:[236,323,336],hoard:[141],tiger:[262,371,177],brands:[346,361],rocks:[293],fists:[78],tigerH:[177],tigerT:[177,371],tigerAfterH:[262,371]};
const HK={hulk:[392],orc5:[129],tiger4:[348]};
function walk(x,k){ if(typeof x==='string'&&HK[x]) return HK[x].forEach(t=>add(k,String(t))); if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); if(x.lowFoeTo) add(k,String(x.lowFoeTo));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(['riddle'].includes(x.f)) for(const q of ['y','n','ok','bad','odd','even']) if(typeof x[q]==='number') add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff23.spec.json', JSON.stringify({key:'ff23', title:'Masks of Mayhem', sections:Object.keys(S), stay:['263','280','209','80','185'], edges}));
console.log(edges.length, Object.keys(S).length);
