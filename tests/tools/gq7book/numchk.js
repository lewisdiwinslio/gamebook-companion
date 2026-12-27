global.window={}; require('/tmp/gq7/gq7.js'); const B=window.BOOKS.gq7, S=B.S; const T=require('/tmp/gq7/secs.json');
const tg=(x,o)=>{ if(Array.isArray(x)) return x.forEach(y=>tg(y,o)); if(!x||typeof x!=='object') return; if(x.t==='goto') o.add(x.to); if(x.t==='secret') o.add(x.to); if(x.t==='fn') for(const t of B.fnTargets(x)) o.add(t); for(const k in x) tg(x[k],o); };
let n=0;
for(let i=1;i<=224;i++){ const k=String(i), t=(T[k]||'').replace(/\b\d+-\d+\b/g,' ').replace(/\b(\d+)\s*(LIFE|gold|feet|foot|'|’|x|×|million|EXPERIENCE|damage|points|years|lines|doses|times|or better|or more|dice|die|centuries|inches|minutes|seconds)/gi,' ');
  const nums=new Set((t.match(/(?:to|at|is|try|turn|go|in|reach|on to)\s+(\d{1,3})\b/gi)||[]).map(m=>m.match(/\d+/)[0]).filter(v=>+v>=1&&+v<=224&&v!==k));
  const o=new Set(); tg(S[k].s,o); if(k==='107') tg(S['107x'].s,o); o.delete(k);
  const a=[...nums].filter(v=>!o.has(v)), b=[...o].filter(v=>!nums.has(v)&&!/^d/.test(v));
  if(a.length||b.length){ n++; console.log(k,'text-only',a.join(','),'| def-only',b.join(',')); } }
console.log('diffs',n);
