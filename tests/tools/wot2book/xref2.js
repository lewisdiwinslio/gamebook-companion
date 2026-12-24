global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot2.js');
const fs=require('fs'); const S=BOOKS.wot2.S; const G=JSON.parse(fs.readFileSync('/tmp/wot2/heads_fix.json'));
const tg=a=>{const o=new Set(); const w=x=>{ if(!x||typeof x!=='object') return; if(Array.isArray(x)){x.forEach(w);return;} if(x.t==='goto'&&/^\d+$/.test(String(x.to))) o.add(String(x.to)); for(const k in x) if(typeof x[k]==='object') w(x[k]); }; w(a); return o;};
// sections whose text lies on each half (start half and following halves up to the next header)
const halves=fs.readdirSync('/tmp/wot2/half').map(f=>f.slice(0,4)).sort();
const keys=Object.keys(G).sort((a,b)=>a-b); const on={};
keys.forEach((k,i)=>{ const a=halves.indexOf(G[k][0]), b=i+1<keys.length?halves.indexOf(G[keys[i+1]][0]):halves.length-1; for(let h=a;h<=b;h++) (on[halves[h]]=on[halves[h]]||new Set()).add(k); });
for(const h of halves){ const f='/tmp/wot2/txt6/'+h+'.txt'; if(!fs.existsSync(f)) continue; const t=fs.readFileSync(f,'utf8').replace(/(\w)-\s*\n\s*(\w)/g,'$1$2');
  const nums=[...t.matchAll(/turn\W{0,3}to\W{0,3}(\d{1,3})/gi)].map(m=>m[1]); const mine=new Set(); for(const k of on[h]||[]) for(const x of tg(S[k].s)) mine.add(x);
  const odd=nums.filter(n=>!mine.has(n)); const ns=new Set(nums); const mo=[...mine].filter(n=>!ns.has(n)); if(odd.length||mo.length) console.log(h,[...(on[h]||[])].join(','),'ocr2-only:',odd.join(','),'| mine-not-in-ocr2:',mo.join(','));
}
