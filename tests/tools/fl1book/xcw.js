global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const T=JSON.parse(require('fs').readFileSync('/tmp/fl1/secs2.json')).S;
let n=0;
for(let i=1;i<=680;i++){ const t=T[i].replace(/\s+/g,' ');
  const tc=new Set([...t.matchAll(/codewords?\s+((?:[A-Z][a-z]+(?:,\s*|\s+and\s+)?)+)/g)].flatMap(m=>m[1].split(/,\s*|\s+and\s+/).filter(Boolean)));
  const js=JSON.stringify(b.S[i].s); const mc=new Set([...js.matchAll(/"cw:([A-Za-z]+)"|"t":"u?n?cw","n":\[([^\]]*)\]/g)].flatMap(m=>m[1]?[m[1]]:m[2].replace(/"/g,'').split(',')));
  const d1=[...tc].filter(x=>!mc.has(x)), d2=[...mc].filter(x=>!tc.has(x));
  if(d1.length||d2.length){ n++; console.log(i,'text',d1.join(','),'mine',d2.join(',')); }
}
console.log('n',n);
