global.window={};global.document={getElementById:()=>null};
const fs=require('fs');const G='/home/claude/gamebook/';
require(G+'rules.js');require(G+'guided.js');eval(fs.readFileSync(G+'sorg.js','utf8'));
for(const f of fs.readdirSync(G+'books')) if(f.endsWith('.js')&&f!=='maps.js'&&f!=='maps2.js') try{require(G+'books/'+f)}catch(e){}
require(G+'books/maps.js');if(fs.existsSync(G+'books/maps2.js'))require(G+'books/maps2.js');
const LIB={};const GD=window.GUIDED({esc:s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),rnd:n=>1,roll:n=>[],sum:a=>0,num:v=>+v||0,sg:n=>n,rec:()=>0,logF:()=>{},ttAdds:()=>0,save:()=>{},lib:()=>LIB,shared:()=>[],saveShared:()=>{},pdfOpen:()=>true,newHero:c=>{},lastRoll:()=>''});
const key=process.argv[2]; const R=window.BOOKMAPS[key]; const n={}, e={};
const frac=+(process.argv[3]||1);
let secs=Object.keys(R.loc); if(frac<1) secs=secs.filter((s,i)=>i%Math.round(1/frac)===0);
for(const s of secs) n[s]={v:1,notes:JSON.parse(process.env.NOTES||'[]'),o:1, k:JSON.parse(process.env.MK||'null')||undefined};
for(const it of R.items) for(const x of (it.e||[])) e[x]=1;
const bkKey=Object.keys(window.BOOKS).find(k=>k===key)||key;
const c={name:'X',sys:'tt',maps:{[key]:{n,e}},g:null,book:(window.BOOKS[key]||{}).title};
let html=GD.mapView(c,key);
fs.writeFileSync(`/tmp/mx/${key}.html`,`<html><head><meta charset="utf-8"></head><body style="margin:0;background:#fff">${html.match(/<div class="gmapsvg[\s\S]*?<\/svg><\/div>/)[0]}</body></html>`);
console.log(key, R.W, R.H);
