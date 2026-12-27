/* Random-walk every section of a GrailQuest book: no stuck states, no errors, every section reachable.
   Death sends Pip back to the forest, so each walk stops at the win or after a fixed number of taps. */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 6, STEPS = +process.argv[6] || 200;
eval(fs.readFileSync('/home/claude/gamebook/gqg.js', 'utf8')); require(file);
let s = +(process.env.SEED || 99); const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.GQG(api); globalThis.__enterHook = id => seen.add(String(id));
const bk = BOOKS[key];
const stuck = {}, errs = {}, ends = {}, seen = new Set();
const S = process.argv[5] && process.argv[5] !== 'all' ? process.argv[5].split(',') : Object.keys(bk.S);
const skip = ['qquit','qagain','qrewind','qrule','qnew','qstart','qaim','qtgt','qwpn'];
const rare = {qpot:0.8, qsalve:0.8, qsleep:0.9, qheal:0.8, qring:0.8, qtele:0.97, qduck:0.5, qflee:0.5, qsecretno:0.3};
const SECRETS = (process.env.SECRETS || (key === 'gq8' ? '70,75,100,174,190,227' : key === 'gq7' ? '204' : key === 'gq6' ? '13,24,134' : key === 'gq5' ? '43,51,62,88,9,167' : key === 'gq4' ? '187,11,50' : key === 'gq3' ? '44,16' : '61,102,17,119')).split(',');
function walk(sec, n){
  const c = {name: 'Pip', book: bk.title, sys: 'gq'};
  G.A.qnew(c);
  if (process.env.RUL) { c.sf = c.sf || {}; c.sf.rul = {}; for (const r of bk.rulings || []) c.sf.rul[r.k] = R() < 0.5 ? 'a' : 'b'; }
  G.A.qstart(c); if (!c.g) throw new Error('did not start');
  if (sec !== 'start') { if (R() < 0.7) { G.kit(c, bk, true); } if (R() < 0.3) c.gold = 60000 + Math.floor(R() * 50000); if (R() < 0.3) c.inv.push('Luckstone'); if (R() < 0.2) c.inv.push('magic duck'); if (R() < 0.2) c.inv.push('garlic'); G.enter(c, sec); }
  let steps = 0;
  while (c.g && !c.g.over && steps < n) {
    steps++; seen.add(String(c.g.sec));
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(q[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(([a]) => !skip.includes(a) && !(rare[a] && R() < rare[a]));
    if (R() < 0.2) { const w = [...h.matchAll(/data-a="qwpn" data-v="([^"]*)"/g)]; if (w.length) G.A.qwpn(c, w[Math.floor(R() * w.length)][1]); }
    if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec] || 0) + 1; if (process.env.DBG && !globalThis.__shown) { globalThis.__shown = 1; console.log(c.g.sec, JSON.stringify(c.g.q[0]), c.path.slice(-8).join(">"), JSON.stringify(c.g.log.slice(-6)), h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(-600)); } break; }
    const [a, v] = btn[Math.floor(R() * btn.length)];
    c._num = R() < 0.6 ? SECRETS[Math.floor(R() * SECRETS.length)] : String(1 + Math.floor(R() * 221));
    c._poem = Array.from({length: 1 + Math.floor(R() * 16)}, (_, i) => 'line ' + i).join('\n');
    G.A[a](c, v && v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
    for (const k of ['lp', 'gold', 'ff', 'fb', 'pot', 'salve', 'exp']) if (!Number.isFinite(+c[k] || 0) || +c[k] < 0) throw new Error(k + ' is ' + c[k]);
  }
  if (c.g) seen.add(String(c.g.sec));
  if (c.g && c.g.over) ends[c.g.over] = (ends[c.g.over] || 0) + 1;
}
for (const sec of S) for (let r = 0; r < K; r++) {
  try { walk(sec, STEPS); } catch (e) { const k = sec + ': ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; }
}
for (let r = 0; r < (+process.env.LONG || 0); r++) { try { walk('start', 4000); } catch (e) { const k = 'long: ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; } }
const unseen = Object.keys(bk.S).filter(k => !seen.has(k));
console.log('ends', JSON.stringify(ends)); console.log('stuck', JSON.stringify(stuck)); console.log('unseen', unseen.length, unseen.slice(0, 40).join(','));
console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 5000));
