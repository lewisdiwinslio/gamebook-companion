// one common description of every book's map: places, which sections belong to each, and the links between them
global.window={}; const fs=require('fs'), G='/home/claude/gamebook/';
require(G+'books/maps.js'); const MAPS=window.BOOKMAPS;
const keys=process.argv.slice(2).length?process.argv.slice(2):Object.keys(MAPS);
for(const f of fs.readdirSync(G+'books')) if(f!=='maps.js') { try{ require(G+'books/'+f); }catch(e){ console.error('load',f,e.message); } }
const BK=window.BOOKS;
const tg=(o,r=[])=>{ if(Array.isArray(o)) o.forEach(x=>tg(x,r)); else if(o&&typeof o==='object'){ if(o.t==='go'&&o.o) for(const p of o.o) if(typeof p[1]==='string') r.push(p[1]); for(const k of ['to','win','lose','after','pass','fail','else'])if(typeof o[k]==='string')r.push(o[k]); if(o.flee&&o.flee.to)r.push(o.flee.to); Object.values(o).forEach(v=>tg(v,r)); } return r; };
for(const key of keys){
  const R=MAPS[key], bk=BK[key]; if(!bk){ console.error('no book',key); continue; }
  const src=fs.existsSync(G+'books/'+key+'.js')?fs.readFileSync(G+'books/'+key+'.js','utf8'):fs.readFileSync(G+'books/'+key.replace(/d$/,'')+'.js','utf8');
  const S=bk.S||{}; const E=[]; const LB=[];
  const lab=(o,k)=>{ if(Array.isArray(o)) o.forEach(x=>lab(x,k)); else if(o&&typeof o==='object'){ if((o.t==='go'||o.t==='choose')&&o.o) for(const p of o.o){ const ts=typeof p[1]==='string'?[p[1]]:tg(p[1]); for(const t of ts) LB.push([k,t,p[0]]); } Object.values(o).forEach(v=>lab(v,k)); } };
  for(const k in S){ const t=new Set(tg(S[k].s||S[k])); 
    // targets inside named functions
    for(const m of JSON.stringify(S[k]).matchAll(/"f":"(\w+)"/g)){ const b=src.split(m[1]+'(c')[1]||''; for(const q of b.slice(0,2000).split(/\n  \w+\(c/)[0].matchAll(/to\('?(\w+)'?\)/g)) t.add(q[1]); }
    for(const x of t) if(S[x]!==undefined||x==='start') E.push([k,x]); lab(S[k].s||S[k],k); }

  const out=JSON.parse(fs.readFileSync('/tmp/dm/'+key+'.spec.json','utf8')); const old=new Set(out.edges.map(e=>e.join('>'))); out.sections=Object.keys(S); out.edges=E; out.labels=LB; console.log('new edges', E.filter(e=>!old.has(e.join('>'))).map(e=>e.join('>')).join(' '));
  fs.writeFileSync('/tmp/dm/'+key+'.spec.json',JSON.stringify(out));
  console.log(key,'places',Object.keys(out.places).length,'links',out.links.length,'sections',out.sections.length,'edges',E.length);
}
