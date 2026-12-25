global.window={};require('/home/claude/gamebook/books/ff45.js');const S=window.BOOKS.ff45.S;const X=require('/tmp/ff45/extra.js');
const T={},E=[];for(const k of Object.keys(S)){const t=new Set();JSON.stringify(S[k],(kk,v)=>{if(v&&v.t==='goto')t.add(String(v.to));for(const e of X(v)){t.add(e);E.push(k+'>'+e);}return v});T[k]=[...t];}
const seen=new Set(['1']),q=['1'],par={};while(q.length){const k=q.shift();for(const n of T[k]||[])if(!seen.has(n)){seen.add(n);par[n]=k;q.push(n);}}
console.log('reach',seen.size,'400?',seen.has('400'));
const un=[];for(let i=1;i<=400;i++)if(!seen.has(String(i)))un.push(i);console.log('unreached',un.join(' '));
let p=[],x=process.argv[2]||'400';while(x){p.unshift(x);x=par[x];}console.log(p.join(','));
require('fs').writeFileSync('/tmp/ff45/edges.txt',[...new Set(E)].join('|'));
