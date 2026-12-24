global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot2.js'); const S=BOOKS.wot2.S;
const tg=a=>{const o=new Set(); const w=x=>{ if(!x||typeof x!=='object') return; if(Array.isArray(x)){x.forEach(w);return;} if(x.t==='goto') o.add(String(x.to)); if(x.t==='fn'&&x.win) o.add(String(x.win)); for(const k in x) if(typeof x[k]==='object') w(x[k]); }; w(a); return o;};
const E={}; for(const k in S) E[k]=[...tg(S[k].s)];
const from=process.argv[2]||'1', to=process.argv[3]||'420'; const P={[from]:null}; const q=[from];
while(q.length){ const u=q.shift(); if(u===to) break; for(const v of E[u]||[]) if(!(v in P)){ P[v]=u; q.push(v);} }
const path=[]; let u=to; while(u!=null){ path.unshift(u); u=P[u]; } console.log(path.join(' '));
const R={}; const q2=['1']; R['1']=1; while(q2.length){const u=q2.shift(); for(const v of E[u]||[]) if(!R[v]){R[v]=1;q2.push(v);} } const un=Object.keys(S).filter(k=>!R[k]&&k!=='start'); console.log('unreachable from 1:',un.join(','));
