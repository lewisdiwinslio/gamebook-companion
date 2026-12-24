const fs=require('fs');global.window={};
eval(fs.readFileSync('/tmp/gq1/pgjs.txt','utf8')+fs.readFileSync('/tmp/gq1/gq1src.js','utf8').replace('const PG','//'));
const B=window.BOOKS.gq1, secs=JSON.parse(fs.readFileSync('/tmp/gq1/secs.json'));
function targets(x,out){ if(Array.isArray(x)) x.forEach(y=>targets(y,out)); else if(x&&typeof x==='object'){ if(x.t==='goto'||x.t==='secret') out.add(String(x.to)); if(x.t==='die'||(x.t==='fight'&&!x.lose)) out.add('14'); for(const k in x) if(k!=='to') targets(x[k],out);} return out;}
let bad=0;
for(const id in secs){ const txt=secs[id]; const want=new Set(); for(const m of txt.matchAll(/\b(?:to|at|Section) \(?(\d{1,3})\b/g)) want.add(m[1]);
  const S=B.S[id]; if(!S){console.log('MISSING',id);bad++;continue;}
  const have=targets(S.s,new Set()); const miss=[...want].filter(x=>!have.has(x)), extra=[...have].filter(x=>!want.has(x)&&/^\d+$/.test(x));
  if(miss.length||extra.length){console.log(id,'miss',miss.join(','),'extra',extra.join(','));bad++;}}
console.log('diffs',bad);
