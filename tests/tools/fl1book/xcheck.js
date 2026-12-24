global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const T=JSON.parse(require('fs').readFileSync('/tmp/fl1/secs2.json')).S;
const tg=(a,o)=>{ if(!a) return o; if(Array.isArray(a)){a.forEach(x=>tg(x,o));return o;} if(typeof a!=='object') return o; if(a.t==='goto') o.add(String(a.to)); if(a.t==='harbour') for(const p of a.pass||[]) o.add(String(p[2])); if(a.t==='away'){ o.add('x'+a.sec); if(a.back) o.add(String(a.back)); } if(a.t==='res'&&a.sec) {} if(a.then) tg(a.then,o); for(const k in a) if(typeof a[k]==='object') tg(a[k],o); return o; };
let n=0;
for(let i=1;i<=680;i++){ const t=T[i]; const mine=tg(b.S[i].s,new Set());
  const txt=new Set(); for(const m of t.matchAll(/(?:turn(?:\s+back)?\s+to|return\s+to|go\s+to|Turn\s+to)\s+(?:paragraph\s+)?(\d+)(\s+in\s+(?:Over|Cities|The Plains|this))?/gi)) txt.add((m[2]&&!/this/.test(m[2])?'x':'')+m[1]);
  for(const m of t.matchAll(/(?:Cities of Gold and Glory|The Plains of Howling Darkness|Over the Blood-Dark Sea|Over the Blood-Sea)\s+(\d+)/g)) txt.add('x'+m[1]);
  for(const m of t.matchAll(/turn to (\d+) in (?:Over|Cities|The Plains)/g)) { txt.delete(m[1]); txt.add('x'+m[1]); }
  const a=[...txt].filter(x=>!mine.has(x)), bb=[...mine].filter(x=>!txt.has(x));
  if(a.length||bb.length){ n++; console.log(i, 'text-only', a.join(','), '| mine-only', bb.join(',')); }
}
console.log('diffs', n);
