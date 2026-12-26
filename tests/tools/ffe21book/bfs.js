global.window={};require('/home/claude/gamebook/books/ffe21.js');const b=window.BOOKS.ffe21;
const E={};for(const k in b.S){const T=new Set();JSON.stringify(b.S[k].s,(q,v)=>{if(v&&v.t==='goto')T.add(String(v.to));if(v&&v.to2)v.to2.forEach(x=>T.add(String(x)));return v});T.delete(k);E[k]=[...T];}
const bfs=(s)=>{const D={[s]:0},P={};const Q=[s];while(Q.length){const x=Q.shift();for(const y of E[x]||[])if(D[y]==null){D[y]=D[x]+1;P[y]=x;Q.push(y);}}return [D,P];};
const path=(a,z)=>{const [D,P]=bfs(a);if(D[z]==null)return null;const r=[z];while(r[0]!==a)r.unshift(P[r[0]]);return r;};
const args=process.argv.slice(2);for(let i=0;i+1<args.length;i++)console.log(args[i]+'>'+args[i+1],(path(args[i],args[i+1])||['NONE']).join(' '));
