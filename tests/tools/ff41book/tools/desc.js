global.window={};require('/home/claude/gamebook/books/ff41.js');const b=window.BOOKS.ff41;const S=b.S,FX=b.fn;
const D={};
function fnT(name,seen){ if(seen.has(name)||!FX[name]) return []; seen.add(name); const src=FX[name].toString(); let t=[...src.matchAll(/to\((\d+)\)/g)].map(m=>m[1]); let sub=[]; for(const m of src.matchAll(/fn\('(\w+)'/g)) sub=sub.concat(fnT(m[1],seen)); for(const m of src.matchAll(/rs\('\w+', \d+, '[^']*', '(\w+)'/g)) sub=sub.concat(fnT(m[1],seen)); const ff=[...src.matchAll(/foe\('([^']+)', (\d+), (\d+)/g)].map(m=>`${m[1]} sk${m[2]} st${m[3]}`); return t.map(x=>'→ '+x).concat(ff,sub); }
for(const k of Object.keys(S)){ const out=[]; JSON.stringify(S[k],(kk,v)=>{ if(v&&v.t==='goto') out.push('→ '+v.to); if(v&&v.t==='fight') for(const f of v.foes) out.push(`${f.n} sk${f.sk} st${f.st}`); if(v&&v.t==="fn"){ out.push(...fnT(v.f,new Set())); if(v.foes) for(const f of v.foes) out.push(`${f.n} sk${f.sk} st${f.st}`); } return v; }); D[k]=out; }
require('fs').writeFileSync('/tmp/ff41/desc.json',JSON.stringify(D));
console.log(D['32'],D['381'],D['5']);
