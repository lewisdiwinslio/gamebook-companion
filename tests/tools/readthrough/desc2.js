global.window = {}; const fs = require('fs');
const file = process.argv[2], key = process.argv[3];
global.window=global.window||{}; if(key==="cotd"||key==="akd") require(file.replace(/d\.js$/,".js")); require(file); const B = window.BOOKS[key]; const S = B.S;
const T = x => typeof x === 'string' ? x : JSON.stringify(x);
const isStep = x => x && typeof x === 'object' && !Array.isArray(x) && typeof x.t === 'string';
const isSteps = a => Array.isArray(a) && a.length && a.every(isStep);
function d(st, ind){ const p = ' '.repeat(ind), L = [];
  if(st.t==='goto'){ L.push(p+'→ '+st.to+(st.c?'  [if '+T(st.c)+']':'')); return L; }
  if(st.t==='note'){ L.push(p+'note: '+st.x); return L; }
  if(st.t==='fight'){ L.push(p+'FIGHT'+(st.mode?' ('+st.mode+')':'')+': '+(st.foes||[]).map(f=>Object.entries(f).map(([k,v])=>k==='n'?v:k+v).join(' ')).join(' | ')); }
  const head = [], nest = [];
  for(const [k,v] of Object.entries(st)){
    if(k==='t' || (st.t==='fight' && k==='foes')) continue;
    if(isSteps(v)) nest.push([k, v]);
    else if(k==='o' && Array.isArray(v)) nest.push([k, v]);
    else if(Array.isArray(v) && v.length && v.every(r => Array.isArray(r) && isSteps(r[r.length-1]))) nest.push([k, v]);
    else head.push(k+'='+T(v));
  }
  if(st.t!=='fight') L.push(p+st.t.toUpperCase()+' '+head.join(' ')); else if(head.length) L.push(p+'  '+head.join(' '));
  for(const [k,v] of nest){
    if(k==='o'){ for(const o of v){ L.push(p+'  • '+o[0]+(o[2]?'  [if '+T(o[2])+']':'')); if(Array.isArray(o[1])) o[1].forEach(s=>L.push(...d(s, ind+6))); else L.push(p+'      → '+o[1]); } }
    else if(isSteps(v)){ L.push(p+'  '+k+':'); v.forEach(s=>L.push(...d(s, ind+4))); }
    else for(const r of v){ L.push(p+'  '+r.slice(0,-1).map(T).join('-')+':'); r[r.length-1].forEach(s=>L.push(...d(s, ind+4))); }
  }
  return L; }
const out = {};
for(const k of Object.keys(S)) out[k] = (S[k].s||[]).flatMap(s => d(s, 0));
fs.writeFileSync(process.argv[4], JSON.stringify(out)); console.log(Object.keys(out).length);
