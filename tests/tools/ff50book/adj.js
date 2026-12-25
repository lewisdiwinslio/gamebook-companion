global.window=global;require('/home/claude/gamebook/books/ff50.js');const S=window.BOOKS.ff50.S;
const tg=(x,o)=>{if(!x||typeof x!=='object')return o;if(Array.isArray(x)){x.forEach(y=>tg(y,o));return o;}if(x.t==='goto')o.add(String(x.to));if(x.t==='fn'&&x.to2)x.to2.forEach(t=>o.add(t));for(const k in x)if(k!=='t')tg(x[k],o);return o;};
const q=x=>{let r='';JSON.stringify(x,(k,v)=>{if(!r&&v&&v.t==='choose')r=v.q;if(!r&&v&&v.t==='end')r='END '+v.x;if(!r&&v&&v.t==='fight')r='FIGHT '+v.foes.map(f=>f.n).join('/');return v});return r.slice(0,70)};
for(let i=1;i<=400;i++){const s=S[i];console.log(i, '>', [...tg(s.s,new Set())].filter(t=>t!=='start').join(','), '|', q(s.s));}
