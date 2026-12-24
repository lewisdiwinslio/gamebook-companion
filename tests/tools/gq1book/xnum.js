const fs=require('fs');global.window={};
eval(fs.readFileSync('/tmp/gq1/pgjs.txt','utf8')+fs.readFileSync('/tmp/gq1/gq1src.js','utf8').replace('const PG','//'));
const B=window.BOOKS.gq1, secs=JSON.parse(fs.readFileSync('/tmp/gq1/secs.json'));
const W={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20,fifty:50,hundred:100,twelve:12,eleven:11};
function nums(x,out,key){ if(Array.isArray(x)) x.forEach(y=>nums(y,out,key)); else if(x&&typeof x==='object'){ for(const k in x){ if(['to','tbl','q','x','why','note','n','label','f','k','c','t','o','y','first','id'].includes(k)&&k!=='n') { if(k==='tbl'){ x.tbl.forEach(r=>nums(r[2],out)); } else if(k==='y'||k==='o') nums(x[k],out); continue;} nums(x[k],out,k);} if(typeof x.n==='number') out.add(Math.abs(x.n)); else if(x.n&&typeof x.n==='object') nums(x.n,out);} else if(typeof x==='number'&&key) out.add(Math.abs(x)); return out;}
for(const id in secs){ const S=B.S[id]; if(!S) continue; const t=secs[id].toLowerCase().replace(/(\d) (\d)/g,'$1$2'); const have=new Set((t.match(/\d+/g)||[]).map(Number)); for(const w in W) if(new RegExp('\\b'+w+'\\b').test(t)) have.add(W[w]);
 const d=[...nums(S.s,new Set())].filter(n=>!have.has(n)&&n>1); if(d.length) console.log(id, d.join(','));}
