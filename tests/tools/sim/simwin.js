global.window={};global.document={getElementById:()=>null};require('/home/claude/gamebook/books/aod.js');require('/home/claude/gamebook/books/el.js');require('/home/claude/gamebook/books/rm.js');require('/home/claude/gamebook/books/vq.js');
require('/home/claude/gamebook/rules.js');require('/home/claude/gamebook/guided.js');require('/home/claude/gamebook/books/maps.js');require('/home/claude/gamebook/books/bc.js');require('/home/claude/gamebook/books/ded.js');require('/home/claude/gamebook/books/bcd.js');require('/home/claude/gamebook/books/dedd.js');require('/home/claude/gamebook/books/nd.js');require('/home/claude/gamebook/books/ndd.js');try{require('/home/claude/gamebook/books/ww.js')}catch(e){};require('/home/claude/gamebook/books/wwd.js');require('/home/claude/gamebook/books/gl.js');require('/home/claude/gamebook/books/gld.js');require('/home/claude/gamebook/books/so.js');require('/home/claude/gamebook/books/sod.js');require('/home/claude/gamebook/books/cot.js');require('/home/claude/gamebook/books/cotd.js');require('/home/claude/gamebook/books/ak.js');require('/home/claude/gamebook/books/akd.js');
const key=process.argv[2]||'ded', runs=+process.argv[3]||20;
let seed=1;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return 1+Math.floor(seed/2147483648*n)};
const roll=n=>Array.from({length:Math.max(0,n)},()=>rnd(6)),sum=a=>a.reduce((x,y)=>x+y,0),num=v=>{const n=parseFloat(v);return isNaN(n)?0:n};
const sg=n=>(n>=0?'+':'−')+Math.abs(n),esc=s=>String(s??'').replace(/[&<>"]/g,'');
const ttAdds=c=>window.TTR.adds(c);const EDS=(process.argv[4]||'1,5,7,d').split(',');
const LIB={};const GD=window.GUIDED({esc,rnd,roll,sum,num,sg,rec:()=>0,logF:()=>{},ttAdds,save:()=>{},lib:()=>LIB,shared:()=>[],saveShared:()=>{},pdfOpen:()=>true,newHero:c=>{c.g=null},lastRoll:()=>''});
const bk=window.BOOKS[key];const ids=Object.keys(bk.S);
const issues={},seen=new Set(),ends={};globalThis.__enterHook=id=>seen.add(id);
function hero(){const t=['Warrior','Wizard','Rogue'][rnd(3)-1];const ed=EDS[rnd(EDS.length)-1];const at={};for(const k of window.TTR.E[ed].attrs)at[k]=sum(roll(3))+rnd(6)+rnd(+process.env.BOOST||1)-1;
 return {id:'x',name:'T',sys:'tt',ed,kin:(process.env.KINS||'Human,Dwarf,Elf,Hobb,Goblin').split(',')[rnd((process.env.KINS||'Human,Dwarf,Elf,Hobb,Goblin').split(',').length)-1],book:bk.title,type:t,gender:rnd(2)==1?'female':'male',lvl:rnd(3),at,max:{CON:at.CON,WIZ:at.WIZ,ST:at.ST},gold:100,silver:0,copper:0,ap:0,path:[],wpn:{n:'Broadsword',d:3,a:4,magic:rnd(4)==1},arm:{n:'Leather',h:12},sh:{n:'None',h:0},
 spells:t==='Warrior'?[]:Object.keys(GD.SPELLS).filter(k=>rnd(2)==1),kit:rnd(2)==1?['torch','rope']:[],tripKind:['lion','frog','monkey'][rnd(3)-1]}}

const MODE=process.env.MODE||'find', GOLD='/tmp/rt/golden/'+key+'.json'; require('fs').mkdirSync('/tmp/rt/golden',{recursive:true});
function play(s0, acts){ for(const k in LIB) delete LIB[k]; seed=s0; Math.random=()=>(rnd(1000000)-1)/1000000; const c=hero(); const rec=[]; let steps=0; GD.A.gstart(c);
  while(c.g&&!c.g.over&&steps<(+process.env.MAXS||600)){
    const html=GD.card(c); const step=html.split('class="gstep"')[1]||'';
    const box=step.slice(0, step.indexOf('class="grecent"')>0?step.indexOf('class="grecent"'):step.length);
    const re=/data-a="(g\w+)"(?: data-v="([^"]*)")?(?: data-w="([^"]*)")?(?![^>]*disabled)/g;let m,opts=[];
    while((m=re.exec(box)))if(!['gpage','gquit','gnew','gstall','guse','grule','gtomap'].includes(m[1]))opts.push(m);
    if(!opts.length) return {c,rec,stuck:c.g.sec};
    let o, v;
    if(acts){ rnd(opts.length); const a=acts[steps]; if(!a) return {c,rec,diverged:steps}; o=opts.find(x=>x[1]===a[0]&&(x[2]||'')===(a[1]||'')&&(x[3]||'')===(a[2]||'')); if(!o) return {c,rec,diverged:steps,want:a,have:opts.map(x=>x[1]+':'+(x[2]||''))}; v=a[3]==null?undefined:a[3]; if(o[1]==='gnum'&&!o[2]) rnd(60); }
    else { o=opts[rnd(opts.length)-1]; v=o[2]; if(o[1]==='gnum'&&!v) v=String(rnd(60)); }
    rec.push([o[1],o[2]||'',o[3]||'',v]); GD.A[o[1]](c,v,o[3]); steps++; }
  return {c,rec}; }
if(MODE==='find'){ let best=null; const ends={};
  for(let r=0;r<runs;r++){ const s0=1000+r*7919; let res; try{ res=play(s0); }catch(e){ continue; } const c=res.c; if(!c.g||!c.g.over) continue;
    const k=c.g.over+' at '+c.g.sec; ends[k]=(ends[k]||0)+1;
    if(['out','win'].includes(c.g.over)){ const n=new Set((c.g.log||[]).filter(x=>/^Turn to /.test(x))).size; const ap=+c.ap||0; const score=n*1000+ap;
      if(!best||score>best.score) best={score, seed:s0, acts:res.rec, end:c.g.over, sec:c.g.sec, ap, turns:n, eds:EDS, boost:process.env.BOOST||'1'}; } }
  if(best){ require('fs').writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, best.end, 'at', best.sec, 'turns', best.turns, 'steps', best.acts.length, 'ap', best.ap); } else console.log('NO WIN', key);
  console.log('ends', Object.entries(ends).sort((a,b)=>b[1]-a[1]).slice(0,12).map(x=>x[0]+'×'+x[1]).join(', '));
} else { const G=JSON.parse(require('fs').readFileSync(GOLD,'utf8')); process.env.BOOST=G.boost||'6'; EDS.splice(0,EDS.length,...G.eds); const res=play(G.seed, G.acts); const c=res.c;
  const ok=c.g&&c.g.over===G.end&&c.g.sec===G.sec&&!res.diverged; console.log(ok?'PASS':'FAIL', key, ok?'':JSON.stringify({over:c.g&&c.g.over, sec:c.g&&c.g.sec, want:[G.end,G.sec], diverged:res.diverged, w:res.want, h:res.have})); process.exitCode = ok?0:1; }
