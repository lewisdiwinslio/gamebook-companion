#!/bin/bash
set -e
cd /tmp/gd3
cat b/head.js w/s.js b/tail.js > /home/claude/gamebook/books/gd3.js
node -e "
global.window={}; require('/home/claude/gamebook/books/gd3.js'); const b=window.BOOKS.gd3, S=b.S;
const secs=Object.keys(S); const bad=[], fnm=[]; const seen=new Set();
const walk=(x,from)=>{ if(Array.isArray(x)) return x.forEach(y=>walk(y,from)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'){ seen.add(x.to); if(!S[x.to]) bad.push(from+'->'+x.to); }
  if(x.t==='flee'&&x.to){ seen.add(String(x.to)); if(!S[x.to]) bad.push(from+'->'+x.to); }
  if(x.t==='fn'&&!b.fn[x.f]) fnm.push(from+':'+x.f);
  if(x.t==='fight'){ if(x.flee){ seen.add(x.flee.to); if(!S[x.flee.to]) bad.push(from+'->flee '+x.flee.to);} for(const r of x.rows) if(r[2].fn&&!b.fn[r[2].fn]) fnm.push(from+':'+r[2].fn); }
  for(const k in x) if(k!=='t') walk(x[k],from); };
for(const k of secs) walk(S[k].s,k);
const miss=[]; for(let i=1;i<=300;i++) if(!S[i]) miss.push(i);
const orphan=secs.filter(k=>k!=='1'&&!seen.has(k));
console.log('secs',secs.length,'missing',miss.join(',')||'none','bad',bad.join(',')||'none','fn',fnm.join(',')||'none','orphans',orphan.join(','));
"
