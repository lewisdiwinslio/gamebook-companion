global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/cr2.js'); const bk=window.BOOKS.cr2, S=bk.S;
const E=new Set(); const add=(a,b)=>{ if(b==null) return; b=String(b); if(S[b]!==undefined) E.add(a+'>'+b); else console.log('NO SECTION',a,b); };
// targets written inside the book's special rules
const FNT={}; for(const f in bk.fn){ const m=bk.fn[f].toString().match(/'(\d{1,3})'/g)||[]; FNT[f]=m.map(x=>x.slice(1,-1)); }
const KEYS=['to','win','lose','crash','all','zeus','surrender','dieTo','atSW','atSW1','retreat','back','drain','youSW','win0','winDead'];
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t){ for(const f of KEYS) if(typeof x[f]==='string'||typeof x[f]==='number') add(k,x[f]);
    if(Array.isArray(x.hits)) add(k,x.hits[1]); if(Array.isArray(x.rounds)) add(k,x.rounds[1]); if(x.mob) add(k,x.mob.to);
    if(Array.isArray(x.extra)) x.extra.forEach(e=>(FNT[e[0]]||[]).forEach(t=>add(k,t)));
    if(x.t==='fn') (FNT[x.f]||[]).forEach(t=>add(k,t)); }
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
// the hint paragraphs: an italic paragraph's hint is read twenty paragraphs on
for(const n of bk.italic||[]) add(String(n),String(+n+20));
// the bluff (445) and Crabia's night lessons (100, 171)
add('445','264'); add('445','153'); add('100','80'); add('171','151');
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/cr2.spec.json', JSON.stringify({key:'cr2', title:bk.title, sections:Object.keys(S), edges, stay:['176','380','442','452','535','28','209','361','505']}));
console.log(edges.length, Object.keys(S).length);
const has=new Set(edges.map(e=>e[0])); console.log('no exits', Object.keys(S).filter(k=>!has.has(k)).join(' '));
const into=new Set(edges.map(e=>e[1])); console.log('never entered', Object.keys(S).filter(k=>!into.has(k)).join(' '));
