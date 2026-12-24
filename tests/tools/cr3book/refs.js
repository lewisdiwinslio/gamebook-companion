global.window={};require('/home/claude/gamebook/books/cr3.js');const bk=window.BOOKS['cr3'],S=bk.S;
const refs={}; const add=(from,t)=>{if(t==null)return;t=String(t);if(!/^\d+$/.test(t))return;(refs[t]=refs[t]||new Set()).add(from);};
function walk(from,x){ if(Array.isArray(x)){x.forEach(y=>walk(from,y));return;} if(!x||typeof x!=='object')return;
 if(x.t==='goto')add(from,x.to); if(x.t==='die')add(from,x.zeus);
 for(const k of ['retreat','surrender','atSW','atSW1','zeus','dieTo','dieNoZeus','youSW','back','drain'])if(x[k]!=null&&typeof x[k]!=='object')add(from,x[k]);
 if(x.hits)add(from,x.hits[1]); if(x.rounds)add(from,x.rounds[1]); if(x.t==='fn'&&x.back)add(from,x.back);
 for(const k of Object.keys(x)) if(typeof x[k]==='object') walk(from,x[k]); }
for(const k in S) walk(k,S[k].s);
// procedural targets
const P={'106':['161','13','49','304','333','82','208'],'401':['14','243','204','141'],'13':['106','91'],'49':['106','91'],'161':['106','91'],'304':['106','91'],'243':['401'],'480':['111','501'],'515':['348','74','249'],'454':['199','378','517','79'],'435':['485','581','562'],'497':['291']};
for(const k in P) P[k].forEach(t=>add(k,t));
const bad=[];for(const t in refs) if(!S[t]) bad.push(t); console.log('bad targets',bad);
const it=new Set(bk.italic);
const unref=Object.keys(S).filter(k=>k!=='1'&&!refs[k]);
const hintT=new Set(bk.italic.map(x=>String(+x+20)));
console.log('unreferenced not hint:',unref.filter(k=>!hintT.has(k)).join(','));
console.log('hint targets that are referenced:',[...hintT].filter(k=>refs[k]).map(k=>k+'<'+[...refs[k]].join('/')).join(' '));
console.log('unref count',unref.length,'italic',bk.italic.length);
