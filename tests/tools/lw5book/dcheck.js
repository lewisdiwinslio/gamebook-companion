global.window=global; global.BOOKS={}; require('/home/claude/gamebook/books/lw5.js'); const bk=BOOKS.lw5; const T=require('/tmp/lw5/secs.json');
const opts=(x,o)=>{ if(!x||typeof x!=='object') return o; if(Array.isArray(x)){x.forEach(y=>opts(y,o));return o;} if(x.t==='choose') for(const op of x.o){ const ts=JSON.stringify(op[1]).match(/"to":"(\d+)"/g)||[]; for(const t of ts) o.push([t.match(/\d+/)[0], JSON.stringify(op[2]||'')]); } if(x.t==='if'){ const ts=JSON.stringify(x.y).match(/"to":"(\d+)"/g)||[]; for(const t of ts) o.push([t.match(/\d+/)[0], JSON.stringify(x.c)]); } for(const k in x) if(k!=='o') opts(x[k],o); return o; };
let bad=0,seen=0;
for(let i=1;i<=400;i++){ const t=T[i]; const O=opts(bk.S[i].s,[]);
  for(const sen of t.split(/(?<=\.)|(?=If you)/)){ const m=sen.match(/If you (?:have|possess)[^.]*?(?:Discipline|rank|Kai Rank|Special Item|Torch|Firesphere|Key|Flask|Scroll|Sword|Medallion|Sommerswerd)[^.]*?turn to (\d+)/i); if(!m) continue; if(/do not|have not|yet to|neither/i.test(sen)) continue;
    seen++; const tgt=m[1]; const cs=O.filter(o=>o[0]===tgt).map(o=>o[1]).join(' ');
    const need=[...sen.matchAll(/Camouflage|Hunting|Sixth Sense|Tracking|Healing|Weaponskill|Mindshield|Mindblast|Animal Kinship|Mind Over Matter|Aspirant|Guardian|Warmarn/g)].map(x=>x[0]);
    const low=cs.toLowerCase(); const miss=need.filter(n=>!low.includes(n.toLowerCase()) && !(n==='Healing'&&low.includes('nothw')) );
    if(!cs || miss.length){ bad++; console.log(i,'->',tgt,'need',need.join('/'),'have',cs.slice(0,120)); } } }
console.log('bad',bad,'checked',seen);
