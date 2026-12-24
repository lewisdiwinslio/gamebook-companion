const fs=require('fs');global.window={};
require('/home/claude/gamebook/books/gd1.js');
const B=window.BOOKS.gd1, secs=JSON.parse(fs.readFileSync('/tmp/gd1/secs.json'));
const W={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
function nums(x,out){ if(Array.isArray(x)) x.forEach(y=>nums(y,out)); else if(x&&typeof x==='object'){
  if(x.t==='goto') return out;
  if(x.t==='fight'){ x.foes.forEach(f=>out.add(f.vig)); x.rows.forEach(([a,b,e])=>{out.add(a);out.add(b); if(e.you) out.add(e.you); if(e.foe) out.add(e.foe);}); }
  if(['vig','gold','normal'].includes(x.t)){ if(typeof x.n==='number') out.add(Math.abs(x.n)); if(x.set!=null) out.add(x.set); }
  if(x.t==='roll') x.tbl.forEach(r=>{out.add(r[0]);out.add(r[1]);});
  for(const k in x) if(k!=='tbl'&&typeof x[k]==='object') nums(x[k],out);} return out;}
for(const id in secs){ const t=secs[id].toLowerCase().replace(/(\d) (\d)/g,'$1$2'); const have=new Set((t.match(/\d+/g)||[]).map(Number)); for(const w in W) if(new RegExp('\\b'+w+'\\b').test(t)) have.add(W[w]); [2,12,1,6].forEach(v=>have.add(v));
 const d=[...nums(B.S[id].s,new Set())].filter(n=>!have.has(n)); if(d.length) console.log(id, d.join(','));}
