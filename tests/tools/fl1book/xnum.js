global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const T=JSON.parse(require('fs').readFileSync('/tmp/fl1/secs2.json')).S;
let n=0;
for(let i=1;i<=680;i++){ let t=T[i].replace(/(turn(?:ing)?(?:\s+back)?\s+to|return\s+to|go\s+to)\s+(paragraph\s+)?\d+/gi,'').replace(/(Cities of Gold and Glory|The Plains of Howling Darkness|Over the Blood-Dark Sea|Over the Blood-Sea|Book \d)\s+\d+/g,'').replace(/The War-?\s?Torn Kingdom,?\s*\d+/g,'');
  const tn=[...t.matchAll(/\b\d+\b/g)].map(m=>+m[0]);
  const js=JSON.stringify(b.S[i].s);
  const mn=new Set([...js.matchAll(/-?\d+/g)].map(m=>Math.abs(+m[0])));
  const miss=[...new Set(tn)].filter(x=>!mn.has(x));
  if(miss.length){ n++; console.log(i, miss.join(','), '::', t.slice(0,0)); }
}
console.log('n',n);
