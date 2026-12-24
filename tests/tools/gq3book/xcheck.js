const fs=require('fs');global.window={};require('/home/claude/gamebook/books/gq3.js');
const B=window.BOOKS.gq3, secs=JSON.parse(fs.readFileSync('/tmp/gq3/secs.json'));
function targets(x,out){ if(Array.isArray(x)) x.forEach(y=>targets(y,out)); else if(x&&typeof x==='object'){ if(x.t==='goto'||x.t==='secret') out.add(String(x.to)); if(x.t==='die'||(x.t==='fight'&&!x.lose)) out.add('14'); if(x.t==='fn'&&B.fnTargets) B.fnTargets(x,true).forEach(t=>out.add(t)); for(const k in x) if(k!=='to') targets(x[k],out); } return out; }
let bad=0;
for(const id in secs){ const txt=secs[id]; const want=new Set(); for(const m of txt.matchAll(/\b(?:to|of|reach|into|Section|try|direct to) \(?(\d{1,3})\b/g)) want.add(m[1]); for(const m of txt.matchAll(/\((\d{1,3})\)/g)) want.add(m[1]); want.delete(id);
  const S=B.S[id]; if(!S){console.log('MISSING',id);bad++;continue;}
  const have=targets(S.s,new Set());
  const miss=[...want].filter(x=>!have.has(x)), extra=[...have].filter(x=>!want.has(x)&&/^\d+$/.test(x));
  if(miss.length||extra.length){console.log(id,'miss',miss.join(','),'extra',extra.join(','));bad++;}}
console.log('diffs',bad);
