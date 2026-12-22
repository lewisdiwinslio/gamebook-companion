global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require(file); for (const b of ["sor1","sor2","sor3"]) require("/home/claude/gamebook/books/"+b+".js");
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api);
const bk=BOOKS[key];const tot={};let html=0;
for(let r=0;r<30;r++){ const c={name:'Sim',book:bk.title,sys:bk.sys,inv:[],sf:{}}; G.A.sgroll(c); G.A.sgpotpick(c,'skill'); G.A.sgstart(c); let n=0;
 while(c.g&&!c.g.over&&n++<500){ const h=G.card(c); const btn=[...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m=>[m[1],m[2]]).filter(([a])=>!['sgquit','sgagain','sglibra','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule','sgrewind','sgeatany'].includes(a)); if(!btn.length)break; const [a,v]=btn[Math.floor(R()*btn.length)]; if(a==='sgnum')c._num=String(1+Math.floor(R()*50)); G.A[a](c,v); }
 for(const M of Object.values(c.maps||{})) for(const x of Object.values(M.n)) for(const k in (x.k||{})) tot[k]=(tot[k]||0)+1; }
console.log(key,tot);
