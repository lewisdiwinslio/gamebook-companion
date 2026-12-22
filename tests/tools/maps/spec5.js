// one common description of every book's map: places, which sections belong to each, and the links between them
global.window={}; const fs=require('fs'), G='/home/claude/gamebook/';
require(G+'books/maps.js'); const MAPS=window.BOOKMAPS; MAPS.ff5=MAPS.ff5||{land:1}; for(const k of process.argv.slice(2)) MAPS[k]=MAPS[k]||{land:1};
const keys=process.argv.slice(2).length?process.argv.slice(2):Object.keys(MAPS);
for(const f of fs.readdirSync(G+'books')) if(f!=='maps.js') { try{ require(G+'books/'+f); }catch(e){ console.error('load',f,e.message); } }
const BK=window.BOOKS;
const tg=(o,r=[])=>{ if(Array.isArray(o)) o.forEach(x=>tg(x,r)); else if(o&&typeof o==='object'){ if(o.t==='go'&&o.o) for(const p of o.o) if(typeof p[1]==='string') r.push(p[1]); for(const k of ['to','win','lose','after','pass','fail','else'])if(typeof o[k]==='string')r.push(o[k]); if(o.flee&&o.flee.to)r.push(o.flee.to); if(o.t==='fn'){ for(const k of ['y','n']) if(o[k]!=null) r.push(String(o[k])); } Object.values(o).forEach(v=>tg(v,r)); } return r; };
for(const key of keys){
  const R=MAPS[key], bk=BK[key]; if(!bk){ console.error('no book',key); continue; }
  const src=fs.existsSync(G+'books/'+key+'.js')?fs.readFileSync(G+'books/'+key+'.js','utf8'):fs.readFileSync(G+'books/'+key.replace(/d$/,'')+'.js','utf8');
  const S=bk.S||{}; const E=[]; const LB=[];
  const lab=(o,k)=>{ if(Array.isArray(o)) o.forEach(x=>lab(x,k)); else if(o&&typeof o==='object'){ if((o.t==='go'||o.t==='choose')&&o.o) for(const p of o.o){ const ts=typeof p[1]==='string'?[p[1]]:tg(p[1]); for(const t of ts) LB.push([k,t,p[0]]); } Object.values(o).forEach(v=>lab(v,k)); } };
  for(const k in S){ const t=new Set(tg(S[k].s||S[k])); 
    // targets inside named functions
    for(const m of JSON.stringify(S[k]).matchAll(/"f":"(\w+)"/g)){ const b=src.split(m[1]+'(c')[1]||''; for(const q of b.slice(0,2000).split(/\n  \w+\(c/)[0].matchAll(/to\('?(\w+)'?\)/g)) t.add(q[1]); }
    for(const x of t) if(S[x]!==undefined||x==='start') E.push([k,x]); lab(S[k].s||S[k],k); }

  const out={key, title:bk.title, sections:Object.keys(S), edges:E, places:{}, links:[]};
  if(R.plan){ for(const [s,p] of Object.entries(R.p)){ const P=out.places[p]=out.places[p]||{x:R.pk[p][0],y:R.pk[p][1],name:(R.names||{})[p]||'',sn:(R.sn||{})[p]||'',kind:(R.kind||{})[p]||'hall',secs:[]}; P.secs.push(s);} out.links=R.links.map(l=>[l[0],l[1],l[2]||'w']); out.fmt=R.land?'land':'plan'; }
  else if(R.route){ for(const [s,xy] of Object.entries(R.p)){ const id='p'+xy.join('_'); const P=out.places[id]=out.places[id]||{x:xy[0]/100,y:xy[1]/100,name:'',sn:'',kind:'room',secs:[]}; P.secs.push(s); if(R.nm&&R.nm[s]) P.name=R.nm[s]; } out.fmt='route'; }
  else if(R.land){ out.fmt='done'; }
  else { for(const [s,xy] of Object.entries(R)){ if(!Array.isArray(xy)) continue; const id='p'+xy.join('_'); const P=out.places[id]=out.places[id]||{x:xy[0],y:xy[1],name:'',sn:'',kind:'hall',secs:[]}; P.secs.push(s);} out.fmt='grid'; }
  for(const [id,P] of Object.entries(out.places)){ const rs=P.secs.map(s=>S[s]&&S[s].r).filter(x=>x!==undefined); if(rs.length && !P.name){ P.kind='room'; P.name='Room '+rs[0]; P.sn=P.name; } }
  if(!out.links.length){ const pl={}; for(const [id,P] of Object.entries(out.places)) for(const s of P.secs) pl[s]=id; const seen=new Set(); for(const [a,b] of E){ const A=pl[a],B=pl[b]; if(A&&B&&A!==B){ const k=[A,B].sort().join('|'); if(!seen.has(k)){ seen.add(k); out.links.push([A,B,'w']); } } } }
  out.labels=LB;
  fs.writeFileSync('/tmp/dm/'+key+'.spec.json',JSON.stringify(out));
  console.log(key,out.fmt,'places',Object.keys(out.places).length,'links',out.links.length,'sections',out.sections.length,'edges',E.length);
}
