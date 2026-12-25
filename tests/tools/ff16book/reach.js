global.window={};require('/home/claude/gamebook/books/ff16.js');const S=window.BOOKS.ff16.S;
const T={};for(const k of Object.keys(S)){const t=new Set();JSON.stringify(S[k],(kk,v)=>{if(v&&v.t==='goto')t.add(v.to);for(const e of require('/tmp/ff16/extra.js')(v))t.add(e);return v});T[k]=[...t];}
const seen=new Set(['1']),q=['1'],par={};while(q.length){const k=q.shift();for(const n of T[k]||[])if(!seen.has(n)){seen.add(n);par[n]=k;q.push(n);}}
console.log('reach',seen.size,'36?',seen.has('36'),'400?',seen.has('400'));
const un=[];for(let i=1;i<=400;i++)if(!seen.has(String(i)))un.push(i);console.log('unreached',un.join(' '));
let p=[],x='36';while(x){p.unshift(x);x=par[x];}console.log(p.join(','));
