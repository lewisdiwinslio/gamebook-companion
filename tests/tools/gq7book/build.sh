#!/bin/bash
cd /tmp/gq7
python3 - <<'P'
a=open('prelude.js').read().replace('__PG__',open('pg_min.txt').read().strip())
open('gq7.js','w').write(a+open('src_a.js').read()+open('src_b.js').read()+open('src_c.js').read()+open('src_d.js').read())
P
node -e "
global.window={}; require('/tmp/gq7/gq7.js'); const B=window.BOOKS.gq7, S=B.S;
const seen=new Set(), miss=new Set(), fns=new Set();
const walk=(x)=>{ if(Array.isArray(x)) return x.forEach(walk); if(!x||typeof x!=='object') return; if(x.t==='goto'){ if(!S[x.to]) miss.add(x.to); seen.add(x.to);} if(x.t==='secret') seen.add(x.to); if(x.t==='fn'){ if(!B.fn[x.f]) fns.add(x.f); else for(const t of B.fnTargets(x)) { seen.add(t); if(!S[t]) miss.add(t);} } for(const k in x) walk(x[k]); };
for(const k in S) walk(S[k].s);
const nos=[]; for(let i=1;i<=224;i++) if(!S[i]) nos.push(i);
const unr=[]; for(const k in S) if(!seen.has(k) && k!=='start') unr.push(k);
console.log('secs', Object.keys(S).length, 'missing targets', [...miss].join(','), 'missing fns', [...fns].join(','), 'undefined secs', nos.join(','), 'unreached', unr.join(','));"
