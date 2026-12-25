global.window=global;global.BOOKS={};require('/home/claude/gamebook/books/ff50.js');const S=window.BOOKS.ff50.S;
const tg=(x,o)=>{if(!x||typeof x!=='object')return o;if(Array.isArray(x)){x.forEach(y=>tg(y,o));return o;}if(x.t==='goto')o.add(String(x.to));if(x.t==='fn'&&x.to2)x.to2.forEach(t=>o.add(t));for(const k in x)if(k!=='t')tg(x[k],o);return o;};
const E={};for(const k in S)E[k]=[...tg(S[k].s,new Set())];
for(const e of ['4>142','14>27','55>94','94>186','186>315','305>30'])E[e.split('>')[0]].push(e.split('>')[1]);
const path=(a,b)=>{const P={[a]:null},Q=[a];while(Q.length){const x=Q.shift();if(x===b){const r=[];let y=b;while(y){r.unshift(y);y=P[y];}return r;}for(const t of E[x]||[])if(!(t in P)){P[t]=x;Q.push(t);}}return null;};
const a=process.argv.slice(2);for(let i=0;i+1<a.length;i++)console.log(a[i],'->',a[i+1],(path(a[i],a[i+1])||['NONE']).join(' '));
