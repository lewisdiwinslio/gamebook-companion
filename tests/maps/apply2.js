const fs=require('fs');const D='/home/claude/gamebook/books/';const P1='window.BOOKMAPS = ', P2='window.BOOKMAPS = Object.assign(window.BOOKMAPS || {}, ';
const rd=(f,pre)=>{const t=fs.readFileSync(D+f,'utf8');const i=t.indexOf(pre);let body=t.slice(i+pre.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);if(body.endsWith(')'))body=body.slice(0,-1);return {head:t.slice(0,i),M:JSON.parse(body)}};
const A1=rd('maps.js',P1),A2=rd('maps2.js',P2);const B=new Proxy({}, {get:(o,k)=>A2.M[k]||A1.M[k]});
const mv=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const un=s=>s.replace(/&#x27;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"');
let n=0;
for(const [k,r] of Object.entries(mv)){const R=B[k];for(const [t0,[dx,dy]] of Object.entries(r.moves)){let hit=0;const at=t0.match(/^(.*)@(-?[\d.]+),(-?[\d.]+)$/);const t=at?at[1]:t0;
 for(const it of R.items){if(!/^[lxj]$/.test(it.k))continue;
  it.m=it.m.replace(/<text\b[^>]*>([^<]*)<\/text>/g,(el,txt)=>{if(un(txt).trim()!==t)return el;
   if(at){const xm=el.match(/\bx="(-?[\d.]+)"[^>]*?\by="(-?[\d.]+)"/);if(!xm||xm[1]!==at[2]||xm[2]!==at[3])return el;}
   const f=v=>(+v).toFixed(0);hit++;n++;
   return el.replace(/\bx="(-?[\d.]+)"/,(a,v)=>`x="${f(+v+dx)}"`).replace(/\by="(-?[\d.]+)"/,(a,v)=>`y="${f(+v+dy)}"`)
    .replace(/rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)/,(a,an,x,y)=>`rotate(${an} ${f(+x+dx)} ${f(+y+dy)})`).replace(/translate\((-?[\d.]+),(-?[\d.]+)\)/,(a,x,y)=>`translate(${f(+x+dx)},${f(+y+dy)})`);});}
 if(!hit)console.log('NOT FOUND',k,t);}}
fs.writeFileSync(D+'maps.js',A1.head+P1+JSON.stringify(A1.M)+';\n');fs.writeFileSync(D+'maps2.js',A2.head+P2+JSON.stringify(A2.M)+');\n');console.log('moved',n);
