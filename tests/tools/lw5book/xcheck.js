global.window = global; global.BOOKS = {};
const fs = require('fs'); require('/home/claude/gamebook/books/lw5.js'); const bk = BOOKS.lw5;
const T = JSON.parse(fs.readFileSync('/tmp/lw5/secs.json', 'utf8'));
const tg = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tg(y, o)); return o; } if(x.t === 'goto') o.add(+x.to); if(x.t === 'fn' && bk.fn[x.f]) for(const m of bk.fn[x.f].toString().matchAll(/to\((\d+)\)/g)) o.add(+m[1]); for(const k in x) tg(x[k], o); return o; };
const foes = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => foes(y, o)); return o; } if(x.t === 'fight') for(const f of x.foes) o.push(f.cs + '/' + f.end); for(const k in x) foes(x[k], o); return o; };
const eps = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => eps(y, o)); return o; } if(x.t === 'ep') o.push(Math.abs(x.n)); for(const k in x) eps(x[k], o); return o; };
const W = {one:1,two:2,three:3,four:4,five:5,six:6};
let bad = 0;
for(let i = 1; i <= 400; i++){ const t = T[String(i)].replace(/\[\d+\][^\[]*$/, ''); const want = new Set([...t.matchAll(/(?:turn(?:ing)?|go|return|returning) to (?:section )?(\d+)/gi)].map(m => +m[1]));
  const have = tg(bk.S[i].s, new Set()); const miss = [...want].filter(x => !have.has(x)), extra = [...have].filter(x => !want.has(x));
  const F = [...t.matchAll(/COMBAT[\s\u00a0]+SKILL[\s\u00a0:]+(\d+)[\s\u00a0]*ENDURANCE[\s\u00a0:]+(\d+)/g)].map(m => m[1] + '/' + m[2]).sort().join(' '), FH = foes(bk.S[i].s, []).sort().join(' ');
  const E1 = [...t.matchAll(/(?:lose|deduct|lost|restore|gain|add) (\d+|one|two|three|four|five|six) (?:points? (?:from your )?)?ENDURANCE/gi)].map(m => +(W[m[1].toLowerCase()] || m[1])).sort().join(','), EH = eps(bk.S[i].s, []).sort().join(',');
  const msg = []; if(miss.length) msg.push('missing ' + miss); if(extra.length) msg.push('extra ' + extra); if(F !== FH) msg.push('foes book[' + F + '] mine[' + FH + ']'); if(E1 !== EH) msg.push('END book[' + E1 + '] mine[' + EH + ']');
  if(msg.length){ bad++; console.log(i + ': ' + msg.join('; ')); } }
console.log('flagged', bad);
const gd = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => gd(y, o)); return o; } if(x.t === 'gold' || x.t === 'pay') o.push(Math.abs(x.n)); for(const k in x) gd(x[k], o); return o; };
const its = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => its(y, o)); return o; } if(['item','weapon','special','drop'].includes(x.t)) for(const n of [].concat(x.n)) o.add(n); for(const k in x) its(x[k], o); return o; };
for(let i = 1; i <= 400; i++){ const t = T[String(i)]; const g = [...t.matchAll(/(\d+) Gold Crowns?/g)].map(m => +m[1]).sort().join(','), h = gd(bk.S[i].s, []).sort().join(','); const I = [...its(bk.S[i].s, new Set())];
  if(g !== h || I.length) console.log(i, 'gold book[' + g + '] mine[' + h + ']', I.length ? 'items: ' + I.join(', ') : ''); }
