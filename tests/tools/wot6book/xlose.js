global.window=global; window.BOOKS={}; require('/home/claude/gamebook/books/wot6.js');
const fs=require('fs'); const S=BOOKS.wot6.S;
const T1=fs.readFileSync('/tmp/wot6/all.txt','utf8').split(/^### (\d+)\s*$/m); const D={}; for(let i=1;i<T1.length;i+=2) D[T1[i]]=T1[i+1].replace(/(\w)- (\w)/g,'$1$2');
const out=[];
for(const k in D){ const t=D[k]; const L=[...t.matchAll(/lose\W{1,3}(\d+)/gi)].map(m=>+m[1]); const R=[...t.matchAll(/(?:restore|regain|gain)\D{0,25}?(\d+)/gi)].map(m=>+m[1]);
  const js=JSON.stringify(S[k]); const have=[...js.matchAll(/"t":"ep","n":(-?\d+)/g)].map(m=>+m[1]).concat([...js.matchAll(/"fix":(\d+)/g)].map(m=>-m[1])).concat([...js.matchAll(/"t":"stat","k":"\w+","n":(-?\d+)/g)].map(m=>+m[1]));
  for(const n of L) if(!have.includes(-n)) out.push(k+':lose'+n); for(const n of R) if(!have.includes(n) && !have.includes(99)) out.push(k+':gain'+n); }
console.log(out.length, out.join(' '));
