/* Random-walk every paragraph of a Cretan Chronicles book: no stuck states, no errors, every paragraph reachable.
   Each walk stops at a death, the win, or after a fixed number of taps. */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 6, STEPS = +process.argv[6] || 200;
eval(fs.readFileSync('/home/claude/gamebook/crg.js', 'utf8')); require(file);
let s = +(process.env.SEED || 99); const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), num: x => +x || 0, rec: () => {}, lib: (() => { const L = {}; return () => L; })(), mapView: () => '', pdfOpen: () => {}, lastRoll: () => '', cover: () => ''};
const G = window.CRG(api); globalThis.__enterHook = id => seen.add(String(id));
const bk = BOOKS[key];
const stuck = {}, errs = {}, ends = {}, seen = new Set();
const S = process.argv[5] && process.argv[5] !== 'all' ? process.argv[5].split(',') : Object.keys(bk.S);
const skip = ['xquit','xagain','xrewind','xrule','xstart'];
const rare = {xretreat:0.7, xsurr:0.5, xwield:0.8, xzpray:0.9, xhint:0.5, xbrooch:0.5, xhera:0.5};
const GODS = ['Athena','Ares','Poseidon','Apollo','Aphrodite','Hera','Asclepius','Hecate','Demeter','Dionysus','Hephaestus','Furies'];
function walk(sec, n){
  const c = {name: 'Sim', book: bk.title, sys: 'cr'};
  if (process.env.RUL) { c.sf = c.sf || {}; c.sf.rul = {}; for (const r of bk.rulings || []) c.sf.rul[r.k] = R() < 0.5 ? 'a' : 'b'; }
  const rr = (c.sf || {}).rul; G.A.xstart(c); if (!c.g) throw new Error('did not start'); if (rr) c.sf.rul = rr;
  if (sec !== '1') { const P = GODS.slice(0, 6); c.patron = P[Math.floor(R() * 7)] || ''; if (c.patron === 'Ares') c.sf.ares = true; if (c.patron === 'Athena') c.sf.athena = true;
    for (const g of GODS) if (g !== c.patron && R() < 0.3) c.gods[g] = R() < 0.5 ? 'F' : 'D';
    const POOL = ['documents for Minos', 'golden hairpin', 'silver earring', 'corn-ear brooch', 'jeweled mirror', 'statuette of Apollo', 'hunk of cheese', 'stolen loaf', 'ruby amulet', 'twig', 'javelin', 'onyx brooch', 'Antiope\u2019s golden brooch', 'golden amulet', 'piece of the bull\u2019s horn'];
    for (const x of POOL) if (R() < 0.25) c.inv.push(x); if (R() < 0.3) c.inv = c.inv.filter(x => x !== 'mother\u2019s gem');
    if (R() < 0.5) c.weap.push({n:'spear', m:3, p:1}); if (R() < 0.4) c.arm.push({n:'breastplate', m:0, p:2, k:'breast'});
    c.hon = 3 + Math.floor(R() * 14); c.sh = Math.floor(R() * 5); if (R() < 0.3) c.sf.zeusUsed = true;
    for (const f of ['knowReason', 'sparedPlotters', 'plague', 'heraSpite', 'poseidonSpite', 'noAthena', 'patronLost']) if (R() < 0.12) c.sf[f] = true;
    G.enter(c, sec); }
  let steps = 0;
  while (c.g && !c.g.over && steps < n) {
    steps++; seen.add(String(c.g.sec));
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(x[a-z0-9]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], m[2]]).filter(([a]) => !skip.includes(a) && !(rare[a] && R() < rare[a]));
    if (!btn.length) { stuck[c.g.sec] = (stuck[c.g.sec] || 0) + 1; if (process.env.DBG && !globalThis.__shown) { globalThis.__shown = 1; console.log(c.g.sec, JSON.stringify(c.g.q[0]), c.path.slice(-8).join(">"), JSON.stringify(c.g.log.slice(0, 6)), h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(-600)); } break; }
    const [a, v] = btn[Math.floor(R() * btn.length)];
    c._spend = R() < 0.3 ? Math.floor(R() * Math.min(4, +c.hon + 1)) : 0;
    G.A[a](c, v && v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
    for (const k of ['hon', 'sh', 'wd']) if (!Number.isFinite(+c[k] || 0) || +c[k] < 0) throw new Error(k + ' is ' + c[k]);
    if (+c.wd > 3) throw new Error('wd above 3');
    if (c.g && !c.g.over && +c.wd >= 3 && !(c.g.q[0] && /^(zeus|goto|end|die)$/.test(c.g.q[0].t))) throw new Error('alive at Dead, at ' + c.g.sec);
  }
  if (c.g) seen.add(String(c.g.sec));
  if (c.g && c.g.over) ends[c.g.over] = (ends[c.g.over] || 0) + 1;
}
for (const sec of S) for (let r = 0; r < K; r++) {
  try { walk(sec, STEPS); } catch (e) { const k = sec + ': ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; }
}
for (let r = 0; r < (+process.env.LONG || 0); r++) { try { walk('1', 4000); } catch (e) { const k = 'long: ' + String(e.stack).split('\n').slice(0, 3).join(' | '); errs[k] = (errs[k] || 0) + 1; } }
const unseen = Object.keys(bk.S).filter(k => !seen.has(k) && !(bk.unreachable || []).includes(k));
console.log('ends', JSON.stringify(ends)); console.log('stuck', JSON.stringify(stuck)); console.log('unseen', unseen.length, unseen.slice(0, 40).join(','));
console.log('errs', Object.keys(errs).length, JSON.stringify(errs, null, 1).slice(0, 5000));
