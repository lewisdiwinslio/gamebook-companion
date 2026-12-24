const fs=require('fs');global.window={};require('/home/claude/gamebook/books/gq2.js');
const B=window.BOOKS.gq2, secs=JSON.parse(fs.readFileSync('/tmp/gq2/secs.json'));
function targets(x,out){ if(Array.isArray(x)) x.forEach(y=>targets(y,out)); else if(x&&typeof x==='object'){ if(x.t==='goto') out.add(String(x.to)); if(x.t==='die'||(x.t==='fight'&&!x.lose)) out.add('14'); for(const k in x) if(k!=='to') targets(x[k],out);} return out;}
const FNT={village:[], mx:['114','128','137'], troll73:[], gnome:['93','113','village'], sink:['124','14'], boulder151:['153','14'], shapes:['162','14'], webs:['158','159','167'], dead14:[], fireball:[], back81:[], leaveVillage:['14']};
let bad=0;
for(const id in secs){ const txt=secs[id]; const want=new Set(); for(const m of txt.matchAll(/\b(?:to|of|reach|Section) \(?(\d{1,3})\b/g)) want.add(m[1]); want.delete(id);
  const S=B.S[id]; if(!S){console.log('MISSING',id);bad++;continue;}
  const have=targets(S.s,new Set()); JSON.stringify(S.s).replace(/"f":"(\w+)"/g,(m,f)=>{(FNT[f]||[]).forEach(x=>have.add(x));});
  const miss=[...want].filter(x=>!have.has(x)), extra=[...have].filter(x=>!want.has(x)&&/^\d+$/.test(x));
  if(miss.length||extra.length){console.log(id,'miss',miss.join(','),'extra',extra.join(','));bad++;}}
console.log('diffs',bad);
