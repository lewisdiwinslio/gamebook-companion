global.window={};require('/home/claude/gamebook/books/ff48.js');const b=window.BOOKS.ff48;const out={};
for(let k=1;k<=400;k++){const S=b.S[k].s;const T=new Set(),X=[];
 const walk=v=>{if(!v||typeof v!=='object')return;if(Array.isArray(v)){v.forEach(walk);return;}
  if(v.t==='goto')T.add(v.to); if(v.to2)v.to2.forEach(x=>T.add(x));
  if(v.t==='fight')X.push('F:'+v.foes.map(f=>f.n+' '+f.sk+'/'+f.st).join(', ')+(v.mode==='all'?' ALL':'')+(v.skMod?' AS'+v.skMod:'')+(v.downAt?' down'+v.downAt:'')+(v.rounds?' r'+v.rounds:'')+(v.dmg?' dmg'+v.dmg:''));
  if(['st','sk','lk'].includes(v.t))X.push(v.t+(v.n>0?'+':'')+v.n+(v.init?'I':''));
  if(v.t==='stD')X.push('st-'+v.d); if(v.t==='restore')X.push('restore '+v.a);
  if(v.t==='gold')X.push('gp'+v.n); if(v.t==='pay')X.push('pay'+v.n); if(v.t==='prov')X.push('prov'+v.n); if(v.t==='item')X.push('+'+[].concat(v.n).join('/')); if(v.t==='drop')X.push('-'+[].concat(v.n).join('/'));
  if(v.t==='luck')X.push('LUCK'); if(v.t==='skill')X.push('SKILL'); if(v.t==='roll')X.push('roll'+v.d); if(v.t==='num')X.push('num');
  if(v.t==='fn'){ if(v.f==='evil')X.push('EVIL+'+v.n); else if(v.f==='hw')X.push('HW'+v.n); else if(v.f==='evT')X.push('EVT'+v.d+'d+'+v.add); else X.push(v.f); }
  if(v.t==='choose') X.push('ch'+v.o.length+(v.o.some(o=>o[2])?'*':''));
  for(const q in v) if(q!=='t') walk(v[q]);};
 walk(S); T.delete(String(k)); out[k]=[[...T].sort((a,b)=>a-b),X.filter(x=>x!=='flag')];}
require('fs').writeFileSync('/tmp/ff48/defs.json',JSON.stringify(out));
