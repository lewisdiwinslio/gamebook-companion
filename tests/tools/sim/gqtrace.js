global.window = global; global.BOOKS = {};
const fs = require('fs'); const key=process.argv[2];
eval(fs.readFileSync('/home/claude/gamebook/gqg.js', 'utf8')); require('/home/claude/gamebook/books/'+key+'.js');
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GQG(api), bk = BOOKS[key]; const g = JSON.parse(fs.readFileSync('/tmp/rt/golden/'+key+'.json'));
s = g.seed; const c = {name:'Pip', book:bk.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c);
console.log('lp', c.lp, c.lpTries.join(','));
g.acts.slice(0,75).forEach(([a,v],i)=>{ G.A[a](c,v); console.log(i, a, v, '|', c.g.log[0]); });
