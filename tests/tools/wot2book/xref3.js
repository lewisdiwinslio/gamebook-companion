global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot2.js');
const fs=require('fs'); const S=BOOKS.wot2.S; const G=JSON.parse(fs.readFileSync('/tmp/wot2/heads_fix.json'));
const tg=a=>{const o=new Set(); const w=x=>{ if(!x||typeof x!=='object') return; if(Array.isArray(x)){x.forEach(w);return;} if(x.t==='goto'&&/^\d+$/.test(String(x.to))) o.add(String(x.to)); for(const k in x) if(typeof x[k]==='object') w(x[k]); }; w(a); return o;};
const halves=fs.readdirSync('/tmp/wot2/half').map(f=>f.slice(0,4)).sort(); const keys=Object.keys(G).sort((a,b)=>a-b);
const out=[];
keys.forEach((k,i)=>{ const a=halves.indexOf(G[k][0]), b=i+1<keys.length?halves.indexOf(G[keys[i+1]][0]):halves.length-1; let t='';
  for(let h=a;h<=b;h++){ const f='/tmp/wot2/txt6/'+halves[h]+'.txt'; if(fs.existsSync(f)) t+=fs.readFileSync(f,'utf8'); }
  const nums=new Set((t.match(/\d+/g)||[])); const self=String(k);
  const sus=[...tg(S[k].s)].filter(x=>x!==self && !nums.has(x)); if(sus.length) out.push(k+':'+sus.join('/')); });
console.log(out.length, out.join(' '));
