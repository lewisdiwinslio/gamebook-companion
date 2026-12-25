global.window = global; global.BOOKS = {};
const fs=require('fs'); eval(fs.readFileSync('/home/claude/gamebook/sorg.js','utf8')); require('/home/claude/gamebook/books/ff23.js');
let s=+process.argv[3]||7; const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x80000000;};
const api={esc:x=>String(x),rnd:n=>1+Math.floor(R()*n),roll:n=>Array.from({length:n},()=>1+Math.floor(R()*6)),sum:a=>a.reduce((x,y)=>x+y,0),num:x=>+x||0,rec:()=>{},lib:(()=>{const L={};return()=>L;})(),mapView:()=>{},pdfOpen:()=>{},lastRoll:()=>{}};
const G=window.SORG(api); const sec=process.argv[2], stop=process.argv[4]||'';
const out={};
for(let k=0;k<(+process.argv[5]||1);k++){
const c={name:'Sim',book:'Masks of Mayhem',sys:'ff',inv:[],sf:{}}; G.A.sgroll(c); G.A.sgpotpick(c,'skill'); G.A.sgstart(c); c.skI=c.sk=12;c.stI=c.st=24;
for(const it of (process.env.INV||'').split('|').filter(Boolean)) c.inv.push(it);
G.enter(c,sec); let n=0;
while(c.g && !c.g.over && n++<400){ const h=G.card(c); const btn=[...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m=>[m[1],m[2]]).filter(([a])=>!['sgquit','sgagain','sglibra','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule','sgflee','sgeatany','sguse'].includes(a)); if(!btn.length) break; const [a,v]=btn[Math.floor(R()*btn.length)]; if(a==='sgnum') c._num='1'; G.A[a](c,v); if(stop.split(',').includes(c.g.sec)) break; }
const key=(c.g.over||'')+'@'+c.g.sec; out[key]=(out[key]||0)+1;
if(process.argv[5]==null) console.log((c.g.log||[]).slice(0,30).reverse().join('\n'));
}
console.log(JSON.stringify(out));
