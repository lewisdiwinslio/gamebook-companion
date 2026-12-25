global.window=global;global.BOOKS={};const fs=require('fs');
eval(fs.readFileSync('/home/claude/gamebook/sorg.js','utf8'));require('/home/claude/gamebook/books/ff39.js');
const g=JSON.parse(fs.readFileSync('/tmp/rt/golden/ff39.json'));let s=g.seed;const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x80000000;};
const api={esc:x=>String(x),rnd:n=>1+Math.floor(R()*n),roll:n=>Array.from({length:n},()=>1+Math.floor(R()*6)),sum:a=>a.reduce((x,y)=>x+y,0),num:x=>+x||0,rec:()=>{},lib:(()=>{const L={};return()=>L;})(),mapView:()=>{},pdfOpen:()=>{},lastRoll:()=>{}};
const G=window.SORG(api);Math.random=R;const bk=BOOKS.ff39;const c={name:'Sim',book:bk.title,sys:bk.sys,inv:[],sf:{}};
G.A.sgroll(c);c.skI=c.sk=12;c.stI=c.st=24;c.lkI=c.lk=12;G.A.sgpotpick(c,['skill','strength','fortune'][g.seed%3]);G.A.sgstart(c);
const tr=[];for(const [a,v,n] of g.acts){ if(a==='sgnum') c._num=String(n); G.A[a](c,v); if(tr[tr.length-1]!==c.g.sec) tr.push(c.g.sec);}
console.log(tr.join(' '));console.log(c.g.over, JSON.stringify(c.sf.blocks), 'walls',c.sf.walls,'cubes',c.sf.cubes, c.g.log.slice(0,3));
