global.window={};require('/home/claude/gamebook/books/ff8.js');const S=window.BOOKS.ff8.S;
const E={};const tg=(x,o)=>{if(!x||typeof x!=='object')return;if(Array.isArray(x)){x.forEach(y=>tg(y,o));return}if(x.t==='goto')o.add(String(x.to));for(const v of Object.values(x))tg(v,o)};
for(const k in S){const o=new Set();tg(S[k].s,o);E[k]=[...o]}
function path(a,b,avoid=[]){const P={[a]:null},q=[a];while(q.length){const x=q.shift();if(x===b)break;for(const y of E[x]||[])if(!(y in P)&&!avoid.includes(y)){P[y]=x;q.push(y)}}if(!(b in P))return null;const r=[];for(let x=b;x!=null;x=P[x])r.unshift(x);return r}
const w=process.argv.slice(2);let all=[];for(let i=0;i+1<w.length;i++){const p=path(w[i],w[i+1]);console.log(w[i],'→',w[i+1],p&&p.join(' '));}
