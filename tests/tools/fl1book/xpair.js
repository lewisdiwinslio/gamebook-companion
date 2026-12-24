global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const T=JSON.parse(require('fs').readFileSync('/tmp/fl1/secs2.json')).S;
const walk=(a,f)=>{ if(!a) return; if(Array.isArray(a)) return a.forEach(x=>walk(x,f)); if(typeof a!=='object') return; f(a); for(const k in a) if(typeof a[k]==='object') walk(a[k],f); };
let n=0;
for(let i=1;i<=680;i++){ const t=T[i].replace(/\s+/g,' ');
  const ta=new Set(); for(const m of t.matchAll(/(CHARISMA|COMBAT|MAGIC|SANCTITY|SCOUTING|THIEVERY)(?:\s*(?:or a|or|\/)\s*(?:a\s+)?(CHARISMA|COMBAT|MAGIC|SANCTITY|SCOUTING|THIEVERY))?\s+roll[^.]*?Difficulty(?: of)?\s+(\d+)/g)){ ta.add(m[1]+m[3]); if(m[2]) ta.add(m[2]+m[3]); }
  for(const m of t.matchAll(/(SCOUTING|MAGIC) or (THIEVERY|SCOUTING) roll \(your choice\) at Difficulty (\d+)/g)){ ta.add(m[1]+m[3]); ta.add(m[2]+m[3]); }
  const tf=new Set(); for(const m of t.matchAll(/COMBAT\s+(\d+),\s*Defen[cs]e\s+(\d+),?\s*Stamina\s+(\d+)/g)) tf.add(m[1]+'/'+m[2]+'/'+m[3]);
  const ma=new Set(), mf=new Set(); walk(b.S[i].s, x=>{ if(x.t==='abil') ma.add(x.a+x.d); if(x.t==='fight') for(const f of x.foes) mf.add(f[1]+'/'+f[2]+'/'+f[3]); });
  const d1=[...ta].filter(x=>!ma.has(x)), d2=[...ma].filter(x=>!ta.has(x)), d3=[...tf].filter(x=>!mf.has(x)), d4=[...mf].filter(x=>!tf.has(x));
  if(d1.length||d2.length||d3.length||d4.length){ n++; console.log(i,'abil text',d1.join(','),'mine',d2.join(','),'| foes text',d3.join(','),'mine',d4.join(',')); }
}
console.log('n',n);
