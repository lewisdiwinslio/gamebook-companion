global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/sorg.js', 'utf8')); require(file); for (const b of ["sor1","sor2","sor3"]) require("/home/claude/gamebook/books/"+b+".js");
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => {}, pdfOpen: () => {}, lastRoll: () => {}};
const G = window.SORG(api);
const bk = BOOKS[key]; const extra = (process.argv[5] || '').split('|').filter(Boolean);

const tgts=(x,o)=>{ if(!x||typeof x!=='object') return o; if(Array.isArray(x)){ x.forEach(y=>tgts(y,o)); return o; } if(x.t==='goto'&&x.to!=null) o.add(String(x.to)); if(x.t==='end'&&x.k==='win') o.add('__WIN'); if(x.t==='fn'&&bk.fn&&bk.fn[x.f]){ const src=bk.fn[x.f].toString(); for(const m of src.matchAll(/\bto\((\d+)\)|to:\s*'?(\d+)/g)) o.add(m[1]||m[2]); if(/'win'/.test(src)) o.add('__WIN'); } for(const k in x) if(k!=='t') tgts(x[k],o); return o; };
const E={}; for(const [id,sec] of Object.entries(bk.S)) E[id]=[...tgts(sec.s,new Set())];
const DIST={__WIN:0}; { let ch=true; while(ch){ ch=false; for(const [id,ts] of Object.entries(E)){ let m=Infinity; for(const t of ts) if(DIST[t]!=null) m=Math.min(m,DIST[t]+1); if(m<Infinity&&(DIST[id]==null||m<DIST[id])){ DIST[id]=m; ch=true; } } } }
const distTo=goal=>{ const D={[goal]:0}; let ch=true; while(ch){ ch=false; for(const [id,ts] of Object.entries(E)){ let m=Infinity; for(const t of ts) if(D[t]!=null) m=Math.min(m,D[t]+1); if(m<Infinity&&(D[id]==null||m<D[id])){ D[id]=m; ch=true; } } } return D; };
let WAY=(process.env.WAY||'').split(',').filter(Boolean), WD=WAY.map(distTo); let wayI=0;
const optDist0=o=>{ const D = wayI<WAY.length ? WD[wayI] : DIST; let m=Infinity; for(const t of tgts(o[1],new Set())) if(D[t]!=null) m=Math.min(m,D[t]); return m; };
const optDist=o=>{ let m=Infinity; for(const t of tgts(o[1],new Set())) if(DIST[t]!=null) m=Math.min(m,DIST[t]); return m; };
const MODE=process.env.MODE||'find', GOLD='/tmp/rt/golden/'+key+(process.env.TAG?'.'+process.env.TAG:'')+'.json'; fs.mkdirSync('/tmp/rt/golden',{recursive:true});
function play(seed0, acts){ wayI=0; s=seed0; const L=api.lib(); for(const k in L) delete L[k]; Math.random=R;
  const c = {name: 'Sim', book: bk.title, sys: bk.sys, inv: [], sf: {}}; const rec=[];
  G.A.sgroll(c); if(process.env.STRONG){ c.skI=c.sk=12; c.stI=c.st=24; c.lkI=c.lk=12; } G.A.sgpotpick(c, ['skill','strength','fortune'][seed0 % 3]); G.A.sgstart(c);
  if(process.env.START){ for(const it of (process.env.INV||'').split('|').filter(Boolean)) c.inv.push(it); for(const f of (process.env.FLAGS||'').split('|').filter(Boolean)) c.sf[f]=1; G.enter(c, process.env.START); }
  let steps = 0;
  while (c.g && !c.g.over && steps < 4000) {
    const h = G.card(c); const btn = [...h.matchAll(/data-a="(sg[a-z]+)"(?: data-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(([a]) => !['sgquit','sgagain','sglibra','sgeatany','sgwield','sgkeepcard','sgpregen','sgtype','sgroll','sgnext','sgrule'].includes(a) && !(a==='sguse' && R() < 0.9) && !(a==='sgflee' && R() < 0.8));
    if (!btn.length) return {c,rec,stuck:c.g.sec};
    const pick = Math.floor(R() * btn.length); let a, v;
    [a, v] = btn[pick]; { const st0=c.g.q[0]; const EPS=+(process.env.EPS||0.15); if(st0&&st0.t==='choose'&&R()>EPS){ let bi=-1,bd=Infinity; btn.forEach(([b,w],i)=>{ if(b!=='sgchoose') return; const o=st0.o[+w]; if(!o) return; const d=optDist0(o); if(d<bd){bd=d;bi=i;} }); if(bi>=0) [a,v]=btn[bi]; } }
    if(acts){ const x=acts[steps]; if(!x) return {c,rec,diverged:steps}; const m=btn.find(([b,w])=>b===x[0]&&(w||'')===(x[1]||'')); if(!m) return {c,rec,diverged:steps,want:x,have:btn.slice(0,8)}; [a,v]=m; }
    rec.push([a, v||'']); G.A[a](c, v); steps++; while(wayI<WAY.length && c.g && c.g.sec===WAY[wayI]) wayI++;
  }
  return {c,rec}; }
if(MODE==='find'){ let best=null; const ends={};
  for(let r=0;r<K;r++){ const s0=1000+r*7919; let res; try{ res=play(s0); }catch(e){ continue; } const c=res.c; if(!c.g||!c.g.over) continue; const k=c.g.over+' at '+c.g.sec+(WAY.length?' w'+wayI:''); ends[k]=(ends[k]||0)+1;
    if(c.g.over==='win'){ const n=res.rec.length; if(!best||n<best.acts.length) best={seed:s0, acts:res.rec, end:'win', sec:c.g.sec, strong:!!process.env.STRONG, way:process.env.WAY||'', eps:process.env.EPS||'', start:process.env.START||'', inv:process.env.INV||'', flags:process.env.FLAGS||''}; } }
  if(best){ best.sor=1; fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'win at', best.sec, 'steps', best.acts.length); } else console.log('NO WIN', key);
  console.log('ends', Object.entries(ends).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0]+'×'+x[1]).join(', '));
} else { const Gd=JSON.parse(fs.readFileSync(GOLD,'utf8')); if(Gd.strong) process.env.STRONG='1'; if(Gd.way){ WAY=Gd.way.split(','); WD=WAY.map(distTo); } if(Gd.eps) process.env.EPS=Gd.eps; if(Gd.start){ process.env.START=Gd.start; process.env.INV=Gd.inv||''; process.env.FLAGS=Gd.flags||''; } const res=play(Gd.seed, Gd.acts); const c=res.c; const ok=c.g&&c.g.over===Gd.end&&c.g.sec===Gd.sec&&!res.diverged; console.log(ok?'PASS':'FAIL', key, ok?'':JSON.stringify({over:c.g&&c.g.over,sec:c.g&&c.g.sec,want:Gd.sec,div:res.diverged,w:res.want,h:res.have})); }
