#!/bin/bash
cd /tmp/gq5
python3 - <<'P'
a=open('src_a.js').read().replace('__PG__',open('pg_min.txt').read().strip()).replace('__DREAM__',open('dream_defs.js').read())
open('gq5.js','w').write(a+open('src_b.js').read()+open('src_c.js').read()+open('src_d.js').read()+open('src_e.js').read())
P
node -e "
global.window={}; require('/tmp/gq5/gq5.js'); const B=window.BOOKS.gq5, S=B.S;
const seen=new Set(), miss=new Set(), fns=new Set();
const walk=(x)=>{ if(Array.isArray(x)) return x.forEach(walk); if(!x||typeof x!=='object') return; if(x.t==='goto'){ if(!S[x.to]) miss.add(x.to); seen.add(x.to);} if(x.t==='secret') seen.add(x.to); if(x.t==='fn'){ if(!B.fn[x.f]) fns.add(x.f);} for(const k in x) walk(x[k]); };
for(const k in S) walk(S[k].s);
const nos=[]; for(let i=1;i<=181;i++) if(!S[i]) nos.push(i);
console.log('secs', Object.keys(S).length, 'missing targets', [...miss].join(','), 'missing fns', [...fns].join(','), 'undefined secs', nos.join(','));"
