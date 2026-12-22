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
const tot={};let html=0;
for(let r=0;r<40;r++){ const c=hero(); GD.A.gstart(c); let steps=0;
  while(c.g&&!c.g.over&&steps<300){ const h=GD.card(c); const step=h.split('class="gstep"')[1]||''; const re=/data-a="(g\w+)"(?: data-v="([^"]*)")?(?: data-w="([^"]*)")?(?![^>]*disabled)/g; let m,opts=[]; while((m=re.exec(step)))if(!['gpage','gquit','gnew','gstall','guse','grule','gtomap','grewind'].includes(m[1]))opts.push(m); if(!opts.length)break; const o=opts[rnd(opts.length)-1]; let v=o[2]; if(o[1]==='gnum'&&!v)v=String(rnd(60)); GD.A[o[1]](c,v,o[3]); steps++; }
  for(const M of Object.values(c.maps||{})) for(const n of Object.values(M.n)) for(const k in (n.k||{})) tot[k]=(tot[k]||0)+1;
  if(/lm-marks/.test(GD.mapView(c, Object.keys(c.maps)[0]))) html++; }
console.log(tot,'maps with marks',html);
