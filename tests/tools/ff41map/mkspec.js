global.window={}; const fs=require('fs');
require('/home/claude/gamebook/books/ff41.js'); const bk=window.BOOKS.ff41, S=bk.S, FX=bk.fn;
const E=new Set(); const add=(a,b)=>{ if(S[b]!==undefined && a!==String(b)) E.add(a+'>'+b); };
function fnT(name,seen){ if(seen.has(name)||!FX[name]) return []; seen.add(name); const src=FX[name].toString(); let t=[...src.matchAll(/to\((\d+)\)/g)].map(m=>m[1]); for(const m of src.matchAll(/\['[^']*', (\d+)[\],]/g)) t.push(m[1]); for(const m of src.matchAll(/fn\('(\w+)'/g)) t=t.concat(fnT(m[1],seen)); for(const m of src.matchAll(/rs\('\w+', \d+, '[^']*', '(\w+)'/g)) t=t.concat(fnT(m[1],seen)); return t; }
const EXTRA={'52':['177','11'],'261':['312','190'],'4':['42','85','155','321','109','146','356','398','173','330','56'],'229':['384','185','53','126','5','26','243'],'384':['33','150','91','195','275','229','388'],'33':['384','229','388'],'150':['384','229','388','379','121'],'91':['384','229','388'],'195':['384','229','388'],'275':['384','229','388','207','69','340','222'],'121':['384','229','388'],'379':['384','229','388'],'3':['110','68'],'267':['149','50','90','147','120','216'],'156':['330','4'],'396':['330','4'],'359':['56','4'],'228':['29'],'84':['330','324','4','338'],'11':['177'],'109':['333'],'225':['252'],'293':['355'],'32':['372','156'],'63':['372','156'],'167':['63','32','156'],'342':['217','123'],'372':['52','32'],'289':['306','349'],'68':['289'],'306':['349','3'],'302':['137','230'],'143':['118','374','67'],'234':['118'],'54':['114','166','186','272'],'350':['371','54','114'],'398':['4'],'56':['4'],'126':['240','116'],'31':['388'],'66':['384'],'65':['312','190'],'79':['102'],'127':['286','159'],'103':['280']};
function walk(x,k){ if(Array.isArray(x)) return x.forEach(y=>walk(y,k)); if(!x||typeof x!=='object') return;
  if(x.t==='goto'||x.t==='call') add(k,String(x.to));
  if(x.t==='fn') fnT(x.f,new Set()).forEach(t=>add(k,t));
  for(const kk in x) if(kk!=='t') walk(x[kk],k); }
for(const k in S) walk(S[k].s,k);
for(const k in EXTRA) EXTRA[k].forEach(t=>add(k,t));
const edges=[...E].map(e=>e.split('>'));
fs.writeFileSync('/tmp/dm/ff41.spec.json', JSON.stringify({key:'ff41', title:'Master of Chaos', sections:Object.keys(S), stay:['start','152'], edges}));
console.log(edges.length, Object.keys(S).length);
