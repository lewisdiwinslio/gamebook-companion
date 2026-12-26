global.window={};require('/home/claude/gamebook/books/ffe29.js');const b=window.BOOKS.ffe29;const out={};
for(let k=1;k<=515;k++){const S=b.S[k].s;const T=new Set(),X=[];
 const walk=v=>{if(!v||typeof v!=='object')return;if(Array.isArray(v)){v.forEach(walk);return;}
  if(v.t==='goto')T.add(v.to); if(v.to2)v.to2.forEach(x=>T.add(x));
  if(v.t==='fight')X.push('F:'+v.foes.map(f=>f.n+' '+f.sk+'/'+f.st).join(', ')+(v.skMod?' AS'+v.skMod:'')+(v.downAt?' down'+v.downAt:'')+(v.rounds?' r'+v.rounds:'')+(v.allies?' +LB':'')+(v.winWounds?' ww'+v.winWounds:'')+(v.loseWounds?' lw'+v.loseWounds:'')+(v.mode==='all'?' all':'')+(v.dmg?' dmg'+v.dmg:'')+(v.foes.some(f=>f.dmg)?' fd4':''));
  if(['st','sk','lk'].includes(v.t))X.push(v.t+(v.n>0?'+':'')+v.n+(v.init?'I':''));
  if(v.t==='gold')X.push('gp'+v.n); if(v.t==='prov')X.push('prov'+v.n); if(v.t==='item')X.push('+'+[].concat(v.n).join('/')); if(v.t==='drop')X.push('-'+[].concat(v.n).join('/'));
  if(v.t==='fn'){ if(v.f==='pois')X.push('P'+(v.set!=null?'='+v.set:v.n)); else if(v.f==='chg') X.push('C'+(v.n>0?'+':'')+v.n); else if(v.f==='hurtV') X.push('st-'+v.n); else if(!['skT','lkT','silverDagger','alarmUp'].includes(v.f)) X.push(v.f+(v.mod||v.add?'('+(v.mod||v.add)+')':'')); if(v.f==='alarmUp')X.push('AL+1'); if(v.f==='skT'&&v.mod)X.push('SK+'+v.mod); }
  if(v.t==='luck')X.push('luck'); 
  for(const q in v) if(q!=='t') walk(v[q]);};
 walk(S); T.delete(String(k)); out[k]=[[...T].sort((a,b)=>a-b),X.filter(x=>x!=='flag')];}
require('fs').writeFileSync('/tmp/e29/defs.json',JSON.stringify(out));
