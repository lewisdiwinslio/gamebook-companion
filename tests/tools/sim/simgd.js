/* Random-walk every section of a Golden Dragon book: no stuck states, no errors, every section reachable.
   Each walk stops at a death, the win, or after a fixed number of taps. */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 6, STEPS = +process.argv[6] || 200;
eval(fs.readFileSync('/home/claude/gamebook/gdg.js', 'utf8')); require(file);
let s = +(process.env.SEED || 99); const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.GDG(api); globalThis.__enterHook = id => seen.add(String(id));
const bk = BOOKS[key];
const stuck = {}, errs = {}, ends = {}, seen = new Set();
const S = process.argv[5] && process.argv[5] !== 'all' ? process.argv[5].split(',') : Object.keys(bk.S);
const skip = ['kquit','kagain','krewind','krule','knew','kstart','kpre','krandname'];
const rare = {kflee:0.6, kwield:0.7, kazure:0.7, kuse:0.7};
function walk(sec, n){
  const c = {name: 'Sim', book: bk.title, sys: 'gd'};
  if (R() < 0.5) G.A.knew(c); else G.A.kpre(c, Math.floor(R() * 4));
  if (process.env.RUL) { c.sf = c.sf || {}; c.sf.rul = {}; for (const r of bk.rulings || []) c.sf.rul[r.k] = R() < 0.5 ? 'a' : 'b'; }
  const rr = (c.sf || {}).rul; G.A.kstart(c); if (!c.g) throw new Error('did not start'); if (rr) c.sf.rul = rr;
  if (sec !== '1') { const POOL = bk.simPool || ['lantern', 'lantern', 'oil-lamp', 'silver candlestick', 'crucifix', 'silver crucifix', 'Potion of Iron Will', 'cloves of garlic', 'golden flute', 'jar of black pepper', 'marble bone', 'moldy cheese', 'Moebius Ring', 'golden helmet', 'Unicorn shield', 'copper key', 'silver key', 'blue sword', 'Ganelon\u2019s sword', 'topaz (worth 8 Gold Pieces)', 'cobra idol (worth 120 Gold Pieces)', 'silver bat amulet', 'golden wristband (worth 80 Gold Pieces)', 'bottle of azure liquid'];
    for (const x of POOL) if (R() < 0.3) c.inv.push(x); if (R() < 0.3) c.wield = c.inv.filter(x => /sword/.test(x))[Math.floor(R() * 2)] || 'sword'; if (R() < 0.15) c.sf.cursed = true; G.enter(c, sec); }
  let steps = 0;
  while (c.g && !c.g.over && steps < n) {
    steps++; seen.add(String(c.g.sec));
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(k[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(([a]) => !skip.includes(a) && !(rare[a] && R() < rare[a]));
    if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec] || 0) + 1; if (process.env.DBG && !globalThis.__shown) { globalThis.__shown = 1; console.log(c.g.sec, JSON.stringify(c.g.q[0]), c.path.slice(-8).join(">"), JSON.stringify(c.g.log.slice(-6)), h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(-600)); } break; }
    const [a, v] = btn[Math.floor(R() * btn.length)];
    c._num = String(1 + Math.floor(R() * Math.max(1, +c.gold || 1)));
    G.A[a](c, v && v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
    for (const k of ['vig', 'agi', 'psi']) if (+c[k] > +c[k + 'N']) throw new Error(k + ' above normal: ' + c[k] + '/' + c[k + 'N']);
    for (const k of ['vig', 'agi', 'psi', 'gold']) if (!Number.isFinite(+c[k] || 0) || +c[k] < 0) throw new Error(k + ' is ' + c[k]);
  }
  if (c.g) seen.add(String(c.g.sec));
  if (c.g && c.g.over) ends[c.g.over] = (ends[c.g.over] || 0) + 1;
}
for (const sec of S) for (let r = 0; r < K; r++) {
  try { walk(sec, STEPS); } catch (e) { const k = sec + ': ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; }
}
for (let r = 0; r < (+process.env.LONG || 0); r++) { try { walk('1', 4000); } catch (e) { const k = 'long: ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; } }
const unseen = Object.keys(bk.S).filter(k => !seen.has(k));
console.log('ends', JSON.stringify(ends)); console.log('stuck', JSON.stringify(stuck)); console.log('unseen', unseen.length, unseen.slice(0, 40).join(','));
console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 5000));
