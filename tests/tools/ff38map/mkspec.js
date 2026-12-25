global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff38.js'); const bk=window.BOOKS.ff38, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
const FN={act63:[178], sage75:[146,254,209,185,303,394,332,47], ring102:[232,160,273,323,222,120,59], ring2:[232,160,273,323,222,120], kat106:[400,237], kat237:[400], bs150:[263,207], bs150b:[263,207], bs263:[324], hw216:[216,26,158], hw216b:[216,26,158], cnt372:[28], cnt178:[212], cnt212:[268,339], wraithRun:[101], wr2:[101], spectreRun:[389], coffin:[], lurk:[22]};
const FIGHT={'22':[109,125],'42':[165],'45':[85],'236':[334],'313':[367]};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn'){ (FN[x.f]||[]).forEach(t=>add(k,String(t))); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
for(const k in FIGHT) FIGHT[k].forEach(t=>add(k,String(t)));
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff38.spec.json', JSON.stringify({key:'ff38', title:'Vault of the Vampire', sections:Object.keys(S), stay:['start'], edges}));
console.log(edges.length, Object.keys(S).length);
