global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const tg=(a,o)=>{ if(!a) return o; if(Array.isArray(a)){a.forEach(x=>tg(x,o));return o;} if(typeof a!=='object') return o; if(a.t==='goto') o.add(String(a.to)); if(a.t==='harbour') for(const p of a.pass||[]) o.add(String(p[2])); if(a.t==='away'&&a.back) o.add('away'); for(const k in a) if(typeof a[k]==='object') tg(a[k],o); return o; };
const E={}; for(const k in b.S) E[k]=[...tg(b.S[k].s,new Set())];
require('fs').writeFileSync('/tmp/fl1/map/edges.json', JSON.stringify(E));
