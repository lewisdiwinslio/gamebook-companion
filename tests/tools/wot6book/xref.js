global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot6.js');
const fs=require('fs'); const S=BOOKS.wot6.S;
const T=fs.readFileSync('/tmp/wot6/all.txt','utf8').split(/^### (\d+)\s*$/m); const D={}; for(let i=1;i<T.length;i+=2) D[T[i]]=T[i+1];
const tg=(a,seen)=>{const o=new Set(); seen=seen||new Set(); const w=x=>{ if(!x||typeof x!=='object') return; if(Array.isArray(x)){x.forEach(w);return;} if(x.t==='goto'){ const t=String(x.to); if(/^\d+$/.test(t)) o.add(t); else if(!seen.has(t)&&S[t]){ seen.add(t); w(S[t].s);} } for(const k in x) if(typeof x[k]==='object') w(x[k]); }; w(a); return o;};
const into={}; let bad=0;
for(let i=1;i<=424;i++){ const k=String(i), mine=tg(S[k].s); for(const t of mine){ if(!S[t]) {console.log('BAD target',k,'->',t); bad++;} (into[t]=into[t]||[]).push(k); }
  const txt=(D[k]||'').replace(/(\w)- (\w)/g,'$1$2'); const book=new Set([...txt.matchAll(/turn\W{0,3}to\W{0,3}(\d{1,3})/gi)].map(m=>m[1]).concat([...txt.matchAll(/return to the top|turn to the top/gi)].map(()=>k)));
  const miss=[...book].filter(x=>!mine.has(x)), extra=[...mine].filter(x=>!book.has(x));
  if(miss.length||extra.length) console.log(k,'book-only',miss.join(','),'| mine-only',extra.join(','));
}
const unref=[]; for(let i=2;i<=424;i++) if(!into[String(i)]) unref.push(i); console.log('unreferenced',unref.join(','));
