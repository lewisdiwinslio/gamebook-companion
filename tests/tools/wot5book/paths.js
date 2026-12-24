global.window=global;window.BOOKS={};require('/home/claude/gamebook/books/wot5.js');const S=BOOKS.wot5.S;
const tg=(x,o)=>{if(!x||typeof x!=='object')return o;if(Array.isArray(x)){x.forEach(y=>tg(y,o));return o;}if(x.t==='goto')o.add(String(x.to));if(x.t==='end'&&x.k==='win')o.add('W');for(const k in x)if(typeof x[k]==='object')tg(x[k],o);return o;};
const E={};for(const k in S)E[k]=[...tg(S[k].s,new Set())];
const D={W:0};let ch=1;while(ch){ch=0;for(const k in E){let m=1e9;for(const t of E[k])if(D[t]!=null)m=Math.min(m,D[t]+1);if(m<1e9&&(D[k]==null||m<D[k])){D[k]=m;ch=1;}}}
const from=process.argv[2]; let k=from; const out=[k]; while(k!=='W'&&out.length<80){ const n=E[k].filter(t=>D[t]!=null).sort((a,b)=>D[a]-D[b]); console.log(k, 'D'+D[k], '->', E[k].map(t=>t+':'+(D[t]??'x')).join(' ')); k=n[0]; if(!k)break; }
