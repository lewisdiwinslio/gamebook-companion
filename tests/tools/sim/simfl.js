/* Random-walk every section of a Fabled Lands book: no stuck states, no errors, every section reachable.
   An open world never ends, so each walk stops after a fixed number of taps. */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 6, STEPS = +process.argv[6] || 120;
eval(fs.readFileSync('/home/claude/gamebook/flg.js', 'utf8')); require(file);
let s = +(process.env.SEED || 99); const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => '', pdfOpen: () => {}, lastRoll: () => ''};
const G = window.FLG(api); globalThis.__enterHook = id => seen.add(String(id));
const bk = BOOKS[key];
const stuck = {}, errs = {}, ends = {}, seen = new Set();
const S = process.argv[5] && process.argv[5] !== 'all' ? process.argv[5].split(',') : Object.keys(bk.S);
const skip = ['fquit','fagain','frewind','frule','fpre','fprof','fstart'];
const rare = {fbuy:0.5, fsell:0.7, fhleave:0.6, fhtake:0.6, fhgold:0.7, fbank:0.6, finv:0.6, fbuyship:0.5, fsellship:0.95, fcrew:0.6, fcargo:0.6, fuse:0.85, fpass:0.3};
function walk(sec, n){
  const c = {name: 'Sim', book: bk.title, sys: 'fl'};
  G.A.fpre(c, Math.floor(R() * 6));
  if (process.env.RUL) { c.sf.rul = {}; for (const r of bk.rulings || []) c.sf.rul[r.k] = R() < 0.5 ? 'a' : 'b'; }
  if (R() < 0.3) c.gold = 400 + Math.floor(R() * 1200);
  G.A.fstart(c); if (!c.g) throw new Error('did not start');
  if (sec !== '1') G.enter(c, sec);
  let steps = 0;
  while (c.g && !c.g.over && steps < n) {
    steps++; seen.add(String(c.g.sec));
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(f[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(([a]) => !skip.includes(a) && !(rare[a] && R() < rare[a]));
    if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec] || 0) + 1; break; }
    const [a, v] = btn[Math.floor(R() * btn.length)];
    if (a === 'fnum') { const q = c.g.q[0] || {}; const lo = +q.min || 0, hi = +q.max || lo + 9; c._num = String(lo + Math.floor(R() * (hi - lo + 1))); }
    c._amt = Math.floor(R() * 300); c._sname = 'Sea Sprite';
    G.A[a](c, v && v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
    for (const k of ['end', 'endI', 'gold', 'rank']) if (!Number.isFinite(+c[k])) throw new Error(k + ' is not a number');
    if (c.inv.length > 12) throw new Error('more than 12 possessions');
    if (c.end > c.endI) throw new Error('Stamina above its full score');
  }
  if (c.g) seen.add(String(c.g.sec));
  if (c.g && c.g.over) ends[c.g.over] = (ends[c.g.over] || 0) + 1;
}
for (const sec of S) for (let r = 0; r < K; r++) {
  try { walk(sec, STEPS); } catch (e) { const k = sec + ': ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; }
}
for (let r = 0; r < (+process.env.LONG || 0); r++) { try { walk('1', 3000); } catch (e) { const k = 'long: ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; } }
const unseen = Object.keys(bk.S).filter(k => !seen.has(k));
console.log('ends', JSON.stringify(ends)); console.log('stuck', JSON.stringify(stuck)); console.log('unseen', unseen.length, unseen.slice(0, 40).join(','));
console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 5000));
