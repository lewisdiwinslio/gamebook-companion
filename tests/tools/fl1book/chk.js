global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1; const n=Object.keys(b.S).length; console.log('sections',n);
const miss=[]; for(let i=1;i<=680;i++) if(!b.S[i]) miss.push(i); console.log('missing',miss.join(','));
const bad=[]; const seen=new Set(); const walk=(a,from)=>{ if(!a) return; if(Array.isArray(a)) return a.forEach(x=>walk(x,from)); if(typeof a!=='object') return; if(a.t==='goto'){ seen.add(String(a.to)); if(!b.S[a.to]) bad.push(from+'>'+a.to);} if(a.t==='away'&&a.back) seen.add(a.back); for(const k in a) if(typeof a[k]==='object') walk(a[k],from); };
for(const k in b.S) walk(b.S[k].s,k); console.log('bad',bad.join(' '));
const unref=[]; for(let i=2;i<=680;i++) if(!seen.has(String(i))) unref.push(i); console.log('unref',unref.join(','));
const fns=new Set(); const wf=a=>{ if(!a) return; if(Array.isArray(a)) return a.forEach(wf); if(typeof a!=='object') return; if(a.t==='fn') fns.add(a.f); for(const k in a) if(typeof a[k]==='object') wf(a[k]); }; for(const k in b.S) wf(b.S[k].s); console.log('missing fns',[...fns].filter(f=>!b.fn[f]).join(','));
