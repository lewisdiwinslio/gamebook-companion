/* put a map into books/maps2.js (the second map file, so neither file grows past the artifact limit), taking it out of maps.js if it is there.
   usage: node putmap.js KEY [items.json]   (items default /tmp/dm/KEY.items.json) */
const fs=require('fs'), key=process.argv[2], src=process.argv[3]||`/tmp/dm/${key}.items.json`, D='/home/claude/gamebook/books/';
const read=(f,pre)=>{ if(!fs.existsSync(D+f)) return {head:'', M:{}}; const t=fs.readFileSync(D+f,'utf8'); const i=t.indexOf(pre); const head=t.slice(0,i); let body=t.slice(i+pre.length).trim(); if(body.endsWith(';')) body=body.slice(0,-1); if(body.endsWith(')')) body=body.slice(0,-1); return {head, M:JSON.parse(body)}; };
const P1='window.BOOKMAPS = ', P2='window.BOOKMAPS = Object.assign(window.BOOKMAPS || {}, ';
const a=read('maps.js',P1), b=read('maps2.js',P2);
if(a.M[key]){ delete a.M[key]; fs.writeFileSync(D+'maps.js', a.head+P1+JSON.stringify(a.M)+';\n'); }
b.M[key]=JSON.parse(fs.readFileSync(src,'utf8'));
fs.writeFileSync(D+'maps2.js', (b.head||'/* maps for the books added after maps.js reached its size limit */\n')+P2+JSON.stringify(b.M)+');\n');
console.log('maps', Object.keys(a.M).length, '+', Object.keys(b.M).length);
