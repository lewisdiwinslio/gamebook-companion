global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff20.js'); const bk=window.BOOKS.ff20, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={hub:[30,68,66,78,98,110,126,138],riddle:[19,52,26],riddle2:[19,52,26],mukade:[62,384],mukadeLoot:[182,196,210,222],which207:[223,239],shootAny:[207,351],hon:[99],r233:[171,117],back292:[292],volley:[92],lowFoe:[31],burners:[347,365],undead:[32],daiOni:[90,102,118],ikiruHit:[235],ikiruDrain:[47],ikiruLuck:[109]};
const HK={burners:[347,365],undead:[32],daiOni:[90,102,118],ikiruHit:[235],ikiruDrain:[47],ikiruLuck:[109]};
function walk(x,k){ if(typeof x==='string'&&HK[x]) return HK[x].forEach(t=>add(k,String(t))); if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); if(x.lowFoeTo) add(k,String(x.lowFoeTo));
  if(x.t==='fn') (FN[x.f]||[]).forEach(t=>add(k,String(t)));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff20.spec.json', JSON.stringify({key:'ff20', title:'Sword of the Samurai', sections:Object.keys(S), edges, stay:['99']}));
console.log(edges.length, Object.keys(S).length);
