const fs=require('fs');global.window={};
eval(fs.readFileSync('/tmp/gq1/pgjs.txt','utf8')+fs.readFileSync('/tmp/gq1/gq1src.js','utf8').replace('const PG','//'));
const B=window.BOOKS.gq1, secs=JSON.parse(fs.readFileSync('/tmp/gq1/secs.json'));
for(const id in secs){ const S=B.S[id]; const js=JSON.stringify(S.s); const dn=new Set((js.match(/\d+/g)||[]));
 const t=secs[id].replace(/(\d) (\d)/g,'$1$2'); const tn=[...new Set((t.replace(/(?:go|turn|return|proceed|back|Section)[^.\d]{0,25}\d+/gi,'').match(/\d+/g)||[]))].filter(n=>!dn.has(n)&&n!==id);
 if(tn.length) console.log(id, tn.join(','), '|', t.slice(0,0));}
