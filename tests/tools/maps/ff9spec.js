global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff9.js'); const bk=window.BOOKS.ff9, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={skRoll:[],cave74:[345,74,317,356,97,198],goblinDaggers:[140,330,245],sneeze:[94,326,107],lots259:[73,196,353],lots353:[203,265,379],rocks268:[124,162],spear249:[157,219],warrior313:[139],luck33:[226,340],odd340:[108,177],store200:[150],treasure171:[61,388],after171:[61,388],take171:[61,388],ashRoll:[175,238],losePack:[]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(x.f==='skRoll'||x.f==='ashRoll') for(const p of ['y','n']) if(x[p]!=null) add(k,String(x[p])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff9.spec.json', JSON.stringify({key:'ff9', title:'Caverns of the Snow Witch', sections:Object.keys(S), edges}));
console.log(edges.length, Object.keys(S).length);
