global.window={};require('/home/claude/gamebook/books/ffe26.js');const b=window.BOOKS.ffe26,S=b.S;
const E={};for(const k in S){const s=new Set();JSON.stringify(S[k],(kk,v)=>{if(v&&v.t==='goto')s.add(String(v.to));if(v&&v.to2)for(const x of v.to2)s.add(String(x));return v});E[k]=[...s];}
const [a,z,...avoid]=process.argv.slice(2);const prev={[a]:null},q=[a];while(q.length){const n=q.shift();if(n===z)break;for(const t of E[n]||[])if(!(t in prev)&&!avoid.includes(t)){prev[t]=n;q.push(t);}}
const p=[];let n=z;while(n!=null){p.unshift(n);n=prev[n];}console.log(p.join(' '));
