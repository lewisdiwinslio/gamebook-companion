global.window=global; global.BOOKS={}; const fs=require('fs');
eval(fs.readFileSync('/home/claude/gamebook/lwg.js','utf8')); require('/home/claude/gamebook/books/lw5.js');
let s=7; const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x80000000;};
const api={esc:x=>String(x),rnd:n=>1+Math.floor(R()*n),roll:n=>[1],sum:a=>0,num:x=>+x||0,rec:()=>{},lib:()=>({}),mapView:()=>''};
const G=window.LWG(api);
const mk=()=>{const c={name:'T',book:'Shadow on the Sand',sys:'lw',sf:{}}; G.A.lwroll(c); for(const d of ['Camouflage','Hunting','Sixth Sense','Tracking','Healing']) G.A.lwdisc(c,d); for(const i of ['0','1','4','6']) G.A.lwarm(c,i); G.A.lwstart(c); return c;};
let c=mk(); console.log('start', c.wpns, c.special, c.inv, c.meals, c.gold, c.cs, c.end);
G.enter(c,'69'); console.log('after 69', c.wpns, c.special, c.inv, c.meals, c.gold, JSON.stringify(c.sf.conf));
G.enter(c,'14'); let n=0; while(c.g.q[0] && c.g.q[0].t!=='choose' && n++<20){ const h=G.card(c); const m=h.match(/data-a="(lw[a-z]+)"(?: data-v="([^"]*)")?/); if(!m) break; G.A[m[1]](c,m[2]); }
console.log('after 14', c.wpns, c.special, c.inv, c.meals, c.gold, c.sf.noPack);
c=mk(); c.end=20; G.enter(c,'20'); for(let i=0;i<5 && c.g.fight!==undefined && c.g.q[0] && c.g.q[0].t==='fight';i++) G.A.lwfight(c); console.log('20 ->', c.g.sec, c.end, c.g.log.slice(-4));
c=mk(); G.enter(c,'63'); const e0=c.end; G.enter(c,'150'); console.log('bleed', e0, c.end); 
c=mk(); c.sf.arm=1; G.enter(c,'12'); console.log(G.card(c).match(/Your Combat Skill[^<]*/)?.[0]||'', (G.card(c).match(/Limbdeath[^<]{0,20}/)||[])[0]);
c=mk(); G.enter(c,'58'); G.A.lwchoose(c,'0'); c._num='67'; G.A.lwnum(c); console.log('58 ->', c.g.sec);
c=mk(); G.enter(c,'331'); c._num='100'; G.A.lwnum(c); console.log('331 wrong ->', c.g.sec, c.g.q[0].t); c._num='373'; G.A.lwnum(c); console.log('331 right ->', c.g.sec);
c=mk(); c.end=20; G.enter(c,'20'); console.log(c.g.q.map(x=>x.t), !!c.g.fight); 
for(let i=0;i<6;i++){ const h=G.card(c); const m=h.match(/data-a="(lw[a-z]+)"(?: data-v="([^"]*)")?/g); console.log(i, c.g.sec, c.end, m&&m.slice(0,4).join(' ')); if(c.g.q[0]&&c.g.q[0].t==='fight') G.A.lwfight(c); else break; }
console.log(c.g.log.slice(-5));
