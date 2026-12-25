global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff25.js'); const bk=window.BOOKS.ff25, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined) E.add(a+'>'+b); };
const FN={climb:[298,219],dwarfMeal:[334,396],shoutName:[356,258,379],steal:[280,75],bribe:[97],stewTray:[267],kick:[291,15]};
const HK={vitriol:[112],gap6:[74]};
const NUM=['wpTest','eight','five','wp2','eight2','five2'];
function walk(x,k){ if(typeof x==='string'&&HK[x]) return HK[x].forEach(t=>add(k,String(t))); if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to)); if(x.lowTo) add(k,String(x.lowTo)); if(x.vitTo) add(k,String(x.vitTo));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); if(NUM.includes(x.f)) for(const q of ['y','n']) if(x[q]!=null) add(k,String(x[q])); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff25.spec.json', JSON.stringify({key:'ff25', title:'Beneath Nightmare Castle', sections:Object.keys(S), stay:['348'], edges}));
console.log(edges.length, Object.keys(S).length);
