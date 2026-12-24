global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot2.js');
const fs=require('fs'); const S=BOOKS.wot2.S; const G=JSON.parse(fs.readFileSync('/tmp/wot2/heads_fix.json'));
const halves=fs.readdirSync('/tmp/wot2/half').map(f=>f.slice(0,4)).sort(); const keys=Object.keys(G).sort((a,b)=>a-b);
const T1=fs.readFileSync('/tmp/wot2/all.txt','utf8').split(/^### (\d+)\s*$/m); const D={}; for(let i=1;i<T1.length;i+=2) D[T1[i]]=T1[i+1];
const out=[];
keys.forEach((k,i)=>{ const a=halves.indexOf(G[k][0]), b=i+1<keys.length?halves.indexOf(G[keys[i+1]][0]):halves.length-1; let t=D[k]||'';
  for(let h=a;h<=b;h++){ const f='/tmp/wot2/txt6/'+halves[h]+'.txt'; if(fs.existsSync(f)) t+=fs.readFileSync(f,'utf8'); }
  const nums=new Set((t.match(/\d+/g)||[]));
  const want=[]; const w=x=>{ if(!x||typeof x!=='object') return; if(Array.isArray(x)){x.forEach(w);return;}
    if(x.t==='atk'){ if(typeof x.def==='number') want.push('def'+x.def); if(x.end>1) want.push('end'+x.end); }
    if(x.t==='fa'){ if(typeof x.def==='number') want.push('def'+x.def); if(x.fix) want.push('fix'+x.fix); }
    if(x.t==='ep'&&x.n<0) want.push('ep'+(-x.n)); if(x.t==='ep'&&x.n>0&&x.n<99) want.push('ep'+x.n);
    for(const kk in x) if(typeof x[kk]==='object') w(x[kk]); };
  w(S[k].s); const bad=want.filter(v=>!nums.has(v.replace(/^\D+/,''))); if(bad.length) out.push(k+':'+bad.join('/')); });
console.log(out.length, out.join(' '));
