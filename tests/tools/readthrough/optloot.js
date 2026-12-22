global.window={};const fs=require('fs');
const [,,file,key,secf]=process.argv; require(file); const b=window.BOOKS[key]; const T=JSON.parse(fs.readFileSync(secf,'utf8'));
const re=/(you may (take|keep|have|help yourself)|if you (wish|want) to (take|keep|pick)|you can take|take (it|them) if you|you may pocket)/i;
const top=(steps)=>{const out=[];for(const x of steps||[]){ if(!x||typeof x!=='object')continue; if(x.t==='item'||x.t==='gold'||x.t==='prov') out.push(x); if(x.t==='if'){out.push(...top(x.pass),...top(x.fail));} } return out;};
for(const [id,sec] of Object.entries(b.S)){ const its=top(sec.s); if(!its.length) continue; const t=T[String(parseInt(id))]||''; const m=t.match(re); if(m) console.log(id, JSON.stringify(its.map(x=>x.n)).slice(0,80),'|',t.slice(Math.max(0,m.index-80),m.index+120)); }
