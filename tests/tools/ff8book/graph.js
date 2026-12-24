global.window={};require('/home/claude/gamebook/books/ff8.js');const S=window.BOOKS.ff8.S;
const ENT={1:195,3:47,4:398,5:10,6:11,7:275,8:53,9:66,10:65,11:92,12:105,13:118,14:304,15:218,16:350,17:144,18:157,19:170,20:183,21:31,23:204,24:388,25:209,26:290,27:305,28:336,29:320,30:41,32:14,33:295,34:90,35:138};
const E2C={};for(const c in ENT)E2C[ENT[c]]=c;
const DIR=/\b(North|South|East|West|north|south|east|west)\b/;
// collect edges: for each section, list [label,target]
function opts(x,out,lab){ if(Array.isArray(x)){x.forEach(y=>opts(y,out,lab));return} if(!x||typeof x!=='object')return;
  if(x.t==='goto'){out.push([lab,String(x.to)]);return}
  if(x.t==='choose'){for(const o of x.o) opts(o[1],out,o[0]);return}
  for(const k in x) if(k!=='t') opts(x[k],out,lab); }
const own={};const q=[];for(const c in ENT){own[ENT[c]]=c;q.push(String(ENT[c]))}
const dEdges=[];
while(q.length){const s=q.shift();const c=own[s];const out=[];opts((S[s]||{}).s,out,'');
  for(const [lab,t] of out){ const tb=t.replace(/a$/,''); if(E2C[tb]&&E2C[tb]!==c){dEdges.push([c,lab,'C'+E2C[tb],s,t]);continue}
    if(lab&&DIR.test(lab)){dEdges.push([c,lab,t,s,t]);continue}
    if(!(t in own)){own[t]=c;q.push(t)} } }
own["137"]="28";own["153"]="28";
const sec={};for(const s in own)(sec[own[s]]=sec[own[s]]||[]).push(s);
require("fs").writeFileSync("/tmp/ff8/own.json",JSON.stringify(sec));
for(const c in sec)console.log('C'+c,sec[c].sort((a,b)=>parseInt(a)-parseInt(b)).join(' '));
console.log('--- directional/other edges');
for(const e of dEdges)console.log('C'+e[0],'|',e[1],'→',e[2]==e[4]?(own[e[2]]?'C'+own[e[2]]+'('+e[2]+')':e[2]):e[2],'  from',e[3]);
console.log('unowned', Object.keys(S).filter(s=>!(s in own)).join(' '));
