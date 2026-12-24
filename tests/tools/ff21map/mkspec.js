global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff21.js'); const bk=window.BOOKS.ff21, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={rings11:[278,92,345]};
const HK={rats:[165],spider5:[64],tug:[352,99],boneDevil:[265]};
function walk(x,k){ if(typeof x==='string'&&HK[x]) return HK[x].forEach(t=>add(k,String(t))); if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); if(x.lowFoeTo) add(k,String(x.lowFoeTo));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(['riddle','oddEven','vs3'].includes(x.f)) for(const q of ['y','n','ok','bad','odd','even']) if(typeof x[q]==='number') add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff21.spec.json', JSON.stringify({key:'ff21', title:'Trial of Champions', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
