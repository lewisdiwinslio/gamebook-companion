const fs=require('fs');const F='/home/claude/gamebook/books/maps.js';const src=fs.readFileSync(F,'utf8');
const i=src.indexOf('window.BOOKMAPS = ');const head=src.slice(0,i);global.window={};eval(src);const B=window.BOOKMAPS;
const mv=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const un=s=>s.replace(/&#x27;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"');
let n=0;
for(const [k,r] of Object.entries(mv)){const R=B[k];for(const [t,[dx,dy]] of Object.entries(r.moves)){let hit=0;
 for(const it of R.items){if(!/^[lx]$/.test(it.k))continue;const m=it.m.match(/>([^<]*)<\/text>\s*$/);if(!m||un(m[1]).trim()!==t)continue;
  const f=v=>(+v).toFixed(0);
  it.m=it.m.replace(/(<text[^>]*?)\bx="(-?[\d.]+)"/,(a,p,v)=>`${p}x="${f(+v+dx)}"`).replace(/(<text[^>]*?)\by="(-?[\d.]+)"/,(a,p,v)=>`${p}y="${f(+v+dy)}"`)
   .replace(/rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)/,(a,an,x,y)=>`rotate(${an} ${f(+x+dx)} ${f(+y+dy)})`).replace(/translate\((-?[\d.]+),(-?[\d.]+)\)/,(a,x,y)=>`translate(${f(+x+dx)},${f(+y+dy)})`);
  hit++;n++;}
 if(!hit)console.log('NOT FOUND',k,t);}}
fs.writeFileSync(F,head+'window.BOOKMAPS = '+JSON.stringify(B)+';\n');console.log('moved',n);
