global.window=global;window.BOOKS={};require('/home/claude/gamebook/books/wot5.js');const S=BOOKS.wot5.S;
const tg=(x,o)=>{if(!x||typeof x!=='object')return o;if(Array.isArray(x)){x.forEach(y=>tg(y,o));return o;}if(x.t==='goto')o.add(String(x.to));for(const k in x)if(typeof x[k]==='object')tg(x[k],o);return o;};
const E={};for(const k in S)E[k]=[...tg(S[k].s,new Set())];
const [a,b]=process.argv.slice(2); const P={[a]:null},Q=[a]; while(Q.length){const k=Q.shift(); if(k===b)break; for(const t of E[k]||[]) if(!(t in P)){P[t]=k;Q.push(t);}}
let k=b,o=[];while(k!=null){o.unshift(k);k=P[k];} console.log(o.join(' > '));
