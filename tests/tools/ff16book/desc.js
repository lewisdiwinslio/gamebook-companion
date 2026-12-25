global.window={};require('/home/claude/gamebook/books/ff16.js');const S=window.BOOKS.ff16.S;const X=require('/tmp/ff16/extra.js');const D={};
for(const k of Object.keys(S)){const o=[];JSON.stringify(S[k],(kk,v)=>{if(!v||typeof v!=='object')return v;
 if(v.t==='goto')o.push('→ '+v.to); for(const e of X(v))o.push('→ '+e);
 if(v.t==='fight')for(const f of v.foes)o.push(`${f.n} sk${f.sk} st${f.st}`);
 if(v.t==='fn'&&v.f==='cf0')o.push(`${v.name} STRIKE${v.strike} STR${v.strength}${v.esc?' esc':''}`);
 if(v.t==='gold')o.push('gold'+v.n); if(v.t==='st')o.push('st'+v.n); if(v.t==='lk')o.push('lk'+v.n); if(v.t==='sk')o.push('sk'+v.n);
 if(v.t==='fn'&&['log','crew','csk','slv'].includes(v.f))o.push(v.f+(v.n)); else if(v.t==='fn'&&v.f==='cyc')o.push('CYC'+v.a+'/'+v.b); else if(v.t==='fn'&&!['cf0','cr3'].includes(v.f)){const a=Object.assign({},v);delete a.t;delete a.f;o.push(v.f+(Object.keys(a).length?JSON.stringify(a).replace(/"/g,''):''));}
 if(v.t==='stD')o.push('st-'+v.d); if(v.t==='drop')o.push('-'+v.n.join('/')); if(v.t==='unflag')o.push('unf:'+v.k);
 if(v.t==='luck')o.push('LUCK'); if(v.t==='skill')o.push('SKILLtest'+(v.mod?v.mod:'')); if(v.t==='fn'&&v.f==='cr3')o.push('CR3');
 if(v.t==='end')o.push('END '+v.k); if(v.t==='item')o.push('+'+v.n.join('/')); if(v.t==='flag')o.push('f:'+v.k); return v});D[k]=o;}
require('fs').writeFileSync('desc.json',JSON.stringify(D));
