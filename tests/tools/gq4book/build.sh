#!/bin/bash
cd /tmp/gq4
python3 - <<'P'
a=open('src_a.js').read().replace('__PG__',open('pg_min.txt').read().strip()).replace('__DREAM__',open('dream_defs.js').read())
open('gq4.js','w').write(a+open('src_b.js').read()+open('src_c.js').read()+open('src_d.js').read())
P
node -e "
global.window={}; require('/tmp/gq4/gq4.js'); const B=window.BOOKS.gq4, S=B.S;
const seen=new Set(), miss=new Set(), fns=new Set();
const walk=(x)=>{ if(Array.isArray(x)) return x.forEach(walk); if(!x||typeof x!=='object') return; if(x.t==='goto'){ if(!S[x.to]) miss.add(x.to); seen.add(x.to);} if(x.t==='secret') seen.add(x.to); if(x.t==='fn'){ if(!B.fn[x.f]) fns.add(x.f);} for(const k in x) walk(x[k]); };
for(const k in S) walk(S[k].s);
const want=[]; for(let i=1;i<=203;i++) if(!S[String(i)]) want.push(i);
const orph=Object.keys(S).filter(k=>!seen.has(k)&&k!=='start');
console.log('secs',Object.keys(S).length,'undefined',want.join(','),'missing',[...miss].join(','),'fn',[...fns].join(','),'orphans',orph.join(','));"
