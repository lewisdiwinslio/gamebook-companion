global.window={};require('/home/claude/gamebook/books/ff16.js');const S=window.BOOKS.ff16.S;const X=require('/tmp/ff16/extra.js');
const I={};for(const k of Object.keys(S)){let g=0,sl=0,lg=0,sell=0;const t=new Set();JSON.stringify(S[k],(kk,v)=>{if(v&&v.t==='goto')t.add(v.to);for(const e of X(v))t.add(e);if(v&&v.t==='gold')g+=+v.n||0;if(v&&v.t==='fn'){if(v.f==='slv')sl+=+v.n;if(v.f==='slaveDice')sl+=7;if(v.f==='log')lg=Math.max(lg,+v.n);if(v.f==='slaveSell')sell=+v.p;}return v});I[k]={g,sl,lg,sell,t:[...t]};}
const lab={};const q=[['1',0,20,0,'1']];let it=0,best=null;
while(q.length&&it++<3e6){const [k,lg,g,sl,p]=q.shift();if(k==='36'){if(!best||g>best.g)best={g,lg,p};continue;}
 for(const n of I[k].t){const J=I[n];if(!J)continue;if((','+p+',').includes(','+n+','))continue;let L=lg+J.lg,G=g+J.g,SL=sl+J.sl;if(J.sell){G+=SL*J.sell;SL=0;}if(G<0)continue;if(L>50)continue;const v=G+SL*10;
  const A=lab[n]=lab[n]||[];if(A.some(a=>a[0]<=L&&a[1]>=v))continue;lab[n]=A.filter(a=>!(a[0]>=L&&a[1]<=v));lab[n].push([L,v]);q.push([n,L,G,SL,p+','+n]);}}
console.log(it,best);
