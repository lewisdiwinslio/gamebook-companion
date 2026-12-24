/* Cretan Chronicles: search for a winning path by trying the choices one after another (depth first, with backtracking).
   The dice come from one seeded generator in the order they are rolled, so a path found here replays exactly from its seed
   and its taps (MODE=check in simwinX.js reads the same file). Usage: TAG= GOAL= WAY= SEEDS=a,b node simdfs.js KEY FILE MAXNODES */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], MAXN = +process.argv[4] || 200000;
eval(fs.readFileSync('/home/claude/gamebook/crg.js', 'utf8')); require(file);
const CARRY = process.env.CARRY ? JSON.parse(process.env.CARRY) : null; if(CARRY) require(CARRY.file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
let q = 12345; const Q = () => { q = (q * 1103515245 + 12345) & 0x7fffffff; return q / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.CRG(api), bk = BOOKS[key];
const tgts = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tgts(y, o)); return o; } if(x.t === 'goto' && x.to != null) o.add(String(x.to)); if(x.t === 'die' && x.zeus) o.add(String(x.zeus));
  if(x.t === 'fight'){ for(const k of ['retreat','surrender','atSW','atSW1','zeus','dieTo','youSW','dieNoZeus']) if(x[k] != null && typeof x[k] !== 'object') o.add(String(x[k])); if(x.hits) o.add(String(x.hits[1])); if(x.rounds) o.add(String(x.rounds[1])); }
  for(const k in x) if(k !== 't') tgts(x[k], o); return o; };
const E = {}; for(const [id, sec] of Object.entries(bk.S)) E[id] = [...tgts(sec.s, new Set())]; for(const i of bk.italic || []) (E[i] = E[i] || []).push(String(+i + 20));
for(const [id, ts] of Object.entries(bk.edges || {})) (E[id] = E[id] || []).push(...ts.map(String));
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const GOAL = process.env.GOAL || '600', GOLD = '/tmp/rt/golden/' + key + (process.env.TAG ? '.' + process.env.TAG : '') + '.json';
const WAY = (process.env.WAY || '').split(',').filter(Boolean).concat([GOAL]), WD = WAY.map(distTo);
const AVOID = new Set((process.env.AVOID || '').split(',').filter(Boolean));
const skip = new Set(['xquit','xagain','xrewind','xrule','xstart','xzpray','xwield','xbrooch','xhera','xcarry']);
const clone = o => JSON.parse(JSON.stringify(o));
function buttons(c){ const h = G.card(c); return [...h.matchAll(/<button[^>]*data-a="(x[a-z0-9]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")]).filter(([a]) => !skip.has(a)); }
function dist(c, wayI, opt){ const D = WD[wayI]; let d = Infinity; const T = opt ? tgts(opt, new Set()) : new Set(); for(const t of T){ if(AVOID.has(t)) continue; if(D[t] != null) d = Math.min(d, D[t]); } return T.size ? d : 0.5; }
/* the options at a step, best first: each [action, value, spend] */
function options(c, wayI){ const btn = buttons(c); if(!btn.length) return [];
  const st = c.g.q[0] || {}; const f = c.g.fight; const out = [];
  const room = Math.max(0, +c.hon - +c.sh - 1);
  if(f){ for(const [a, v] of btn){
      if(a === 'xatk' || a === 'xdef'){ const x = f.list.find(y => y.wd < 2 && !y.out) || f.list.find(y => y.wd < 3 && !y.out);
        let need; if(a === 'xatk'){ const M = G.might(c, st) + (+st.mMod || 0); need = (+x.p) - M - 7; } else { const comp = f.list.filter(y => y !== x && y.wd < 2 && !y.out).length, fm = (+x.m) + comp; need = fm + 7 - G.prot(c, st) - (+st.pMod || 0) + 1; }
        const n0 = Math.max(0, Math.min(room, need)); out.push([a, v, n0]); if(n0 !== 0) out.push([a, v, 0]); if(room > n0 && room >= 2) out.push([a, v, Math.min(room, n0 + 2)]); }
      else out.push([a, v, 0]); }
    return out; }
  if(st.t === 'choose'){ const ch = btn.filter(([a]) => a === 'xchoose').map(([a, v]) => [a, v, 0, dist(c, wayI, st.o[+v] && st.o[+v][1])]);
    const h = btn.find(([a]) => a === 'xhint') && !((E[String(+c.g.sec + 20)] || []).every(t => t === c.g.sec)); if(h){ const D = WD[wayI], ht = String(+c.g.sec + 20); ch.push(['xhint', '', 0, AVOID.has(ht) ? Infinity : D[ht] != null ? D[ht] + 0.4 : 50]); }
    const ex = btn.filter(([a]) => a === 'xbook').map(([a, v]) => [a, v, 0, 40]);
    return ch.concat(ex).sort((x, y) => x[3] - y[3]).filter(x => x[3] < Infinity); }
  if(st.t === 'goto'){ const g = [['xgoto', '', 0, AVOID.has(String(st.to)) ? Infinity : (WD[wayI][String(st.to)] != null ? WD[wayI][String(st.to)] : 60)]];
    const h = btn.find(([a]) => a === 'xhint') && !((E[String(+c.g.sec + 20)] || []).every(t => t === c.g.sec)); if(h){ const D = WD[wayI], ht = String(+c.g.sec + 20); g.push(['xhint', '', 0, AVOID.has(ht) ? Infinity : D[ht] != null ? D[ht] + 0.4 : 50]); }
    for(const [a, v] of btn) if(a === 'xbook') g.push([a, v, 0, 45]);
    return g.sort((x, y) => x[3] - y[3]).filter(x => x[3] < Infinity); }
  if(st.t === 'roll' && st.addSpend){ const L = st.addSpend === 'five' ? [0, 5, 10, 15] : [0, 1, 2, 3, 4]; return L.filter(n => n <= room).map(n => ['xroll', '', n]).reverse(); }
  if(st.t === 'aid'){ return btn.filter(([a]) => a === 'xaid' || a === 'xnoaid').map(([a, v]) => [a, v, 0]).sort((x, y) => (x[0] === 'xaid' ? 0 : 1) - (y[0] === 'xaid' ? 0 : 1)); }
  if(st.t === 'zeus') return btn.filter(([a]) => a === 'xzeus').map(([a, v]) => [a, v, 0]);
  if(st.t === 'boat'){ const B = c.sf.boat; const hs = btn.filter(([a, v]) => /^boat:h:/.test(v)); if(B && B.phase === 'head' && B.head == null) return hs.map(([a, v]) => [a, v, 0]).sort(() => Q() - 0.5);
    return btn.filter(([a, v]) => !/^boat:h:/.test(v) && v !== 'boat:honor').map(([a, v]) => [a, v, 0]); }
  return btn.map(([a, v]) => [a, v, 0]); }

const SEEDS = (process.env.SEEDS || '1000').split(',').map(Number);
const DG = distTo(GOAL);
function startState(seed){ s = seed; const c = {name: 'Sim', book: bk.title, sys: 'cr'};
  if(CARRY){ const pg = JSON.parse(fs.readFileSync(CARRY.gold)); const s1 = s; s = pg.seed; c.book = BOOKS[CARRY.key].title; G.A.xstart(c); for(const x of pg.acts){ c._spend = +(x[2] || 0); G.A[x[0]](c, x[1]); }
    if(!c.g || c.g.over !== 'win') throw new Error('the carried book was not won'); s = s1; c.book = bk.title; G.card(c); G.A.xcarry(c); }
  else G.A.xstart(c);
  return {c, s, rec:[], wayI:0, d:1e9}; }
const score = (c, wayI) => c.g ? (WAY.length - wayI) * 1000 + (WD[wayI][c.g.sec] != null ? WD[wayI][c.g.sec] : 999) - Math.min(30, (+c.hon - +c.sh)) * +(process.env.MW || 0.3) : 1e9;
let best = null; const TRIES = +process.env.TRIES || 200000;
for(const seed of SEEDS){
  const pool = [startState(seed)]; pool[0].d = score(pool[0].c, 0); let tries = 0, bestD = pool[0].d;
  while(tries++ < TRIES && !best){
    pool.sort((a, b) => a.d - b.d); const top = pool.slice(0, Math.min(pool.length, +(process.env.TOP || 40))); const S0 = Q() < +(process.env.UNI || 0.4) ? pool[Math.floor(Q() * pool.length)] : top[Math.floor(Math.pow(Q(), 2) * top.length)];
    const c = clone(S0.c); s = S0.s; const rec = S0.rec.slice(); let wayI = S0.wayI, steps = 0, lastD = S0.d;
    while(c.g && !c.g.over && steps++ < 600){
      if(c.g.sec === GOAL) break;
      const op = options(c, wayI); if(!op.length) break;
      let o = op[0]; if(op.length > 1){ const r = Q(); if(r < 0.25) o = op[1 + Math.floor(Q() * (op.length - 1))]; }
      const st = c.g.q[0] || {};
      if(st.t === 'choose' || st.t === 'goto'){ /* mostly the nearest way, sometimes another */ }
      const [a, v, sp] = o; c._spend = sp; rec.push(sp ? [a, v, sp] : [a, v]); G.A[a](c, v);
      while(wayI < WAY.length - 1 && c.g && c.g.sec === WAY[wayI]) wayI++;
      const d = score(c, wayI);
      if(c.g && !c.g.over && d < lastD && (st.t === 'choose' || st.t === 'goto')){ lastD = d; pool.push({c:clone(c), s, rec:rec.slice(), wayI, d}); if(d < bestD){ bestD = d; if(process.env.V) console.log('  at', c.g.sec, 'd', d, 'taps', rec.length, 'try', tries); } }
    }
    if(process.env.DD && S0.d <= +process.env.DD && tries % 50 === 0) console.log('   try from', S0.c.g.sec, '->', c.path.slice(S0.c.path.length - 1).join('>'), c.g && c.g.over, c.g && c.g.log.slice(0,14).join(' / '));
    if(c.g && c.g.sec === GOAL) best = {cr:1, seed, acts:rec, goal:GOAL, pre:0, way:WAY.slice(0, -1).join(','), carry:CARRY || undefined};
    if(pool.length > 3000){ pool.sort((a, b) => a.d - b.d); pool.length = 2000; }
  }
  console.log('seed', seed, 'tries', tries, 'best score', bestD, best ? 'FOUND ' + best.acts.length : '');
  if(best) break;
}
if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'goal', GOAL, 'steps', best.acts.length); } else console.log('NO GOAL', key);
