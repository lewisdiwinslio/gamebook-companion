global.window={}; require('/tmp/gq6/gq6.js'); const B=window.BOOKS.gq6, S=B.S; const T=require('/tmp/gq6/secs.json');
const tg=(x,out)=>{ if(Array.isArray(x)) return x.forEach(y=>tg(y,out)); if(!x||typeof x!=='object') return; if(x.t==='goto'||x.t==='secret') out.add(String(x.to)); if(x.t==='fn') for(const t of B.fnTargets(x)) out.add(t); for(const k in x) tg(x[k],out); };
const SPH=new Set(['120','122','124','127','129','132','137','143']);
for(let i=1;i<=221;i++){ const k=String(i); const mine=new Set(); tg(S[k].s,mine);
  const txt=T[k]||''; const nums=new Set([...txt.matchAll(/\b(\d{1,3})\b/g)].map(m=>m[1]).filter(n=>+n>=1&&+n<=221&&n!==k));
  const miss=[...nums].filter(n=>!mine.has(n)); const extra=[...mine].filter(n=>!nums.has(n)&&!SPH.has(n)&&!/^d/.test(n));
  if(miss.length||extra.length) console.log(k,'text-not-mine',miss.join(','),'| mine-not-text',extra.join(','));
}
