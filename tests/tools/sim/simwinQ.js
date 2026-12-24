/* GrailQuest: find (MODE=find) or replay (MODE=check) a winning path, from Mean Jake to the win. Death sends Pip back to
   the forest, so a path may die and go on. Golden: /tmp/rt/golden/KEY.json with "gq":1 */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/gqg.js', 'utf8')); require(file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
let s2 = 7; const R2 = () => { s2 = (s2 * 1103515245 + 12345) & 0x7fffffff; return s2 / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.GQG(api), bk = BOOKS[key];
/* CARRY=1: first replay the previous book's golden with the same hero, then carry that Pip on (golden KEY.carry.json) */
const CARRY = process.env.CARRY ? JSON.parse(fs.readFileSync('/tmp/rt/golden/' + bk.carryFrom + '.json')) : null;
if(CARRY) require('/home/claude/gamebook/books/' + bk.carryFrom + '.js');
function heroFromPrev(){ const pk = bk.carryFrom, pb = BOOKS[pk], g = CARRY; s = g.seed; s2 = g.seed * 3 + 1; const c = {name:'Pip', book:pb.title, sys:'gq'}; G.A.qnew(c); G.A.qstart(c);
  let i = 0; for(const [a, v] of g.acts){ c._num = '61'; c._poem = Array.from({length: 12}, (_, j) => 'line ' + j).join('\n'); if(c.g && c.g.q[0] && c.g.q[0].t === 'secret' && c.g.sec === '101') c._num = '102'; G.A[a](c, v); i++; }
  if(!(c.g && c.g.sec === g.goal)) throw new Error('previous golden did not reach its goal');
  /* play on to the end of the previous book */
  let n = 0; while(c.g && !c.g.over && n++ < 50){ const h = G.card(c); const m = h.match(/data-a="(qchoose|qgoto|qroll)"(?: data-v="([^"]*)")?/); if(!m) break; G.A[m[1]](c, m[2]); }
  if(!(c.g && c.g.over === 'win')) throw new Error('previous book not won: ' + (c.g && c.g.sec));
  c.g = null; c.book = bk.title; c.gqReady = false; return c; }
const tgts = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tgts(y, o)); return o; } if((x.t === 'goto' || x.t === 'secret') && x.to != null) o.add(String(x.to)); if(x.t === 'fn' && bk.fnTargets) for(const t of bk.fnTargets(x)) o.add(t); for(const k in x) if(k !== 't') tgts(x[k], o); return o; };
const E = {}; for(const [id, sec] of Object.entries(bk.S)) E[id] = [...tgts(sec.s, new Set())];
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const MODE = process.env.MODE || 'find', GOLD = '/tmp/rt/golden/' + key + (process.env.CARRY ? '.carry' : '') + '.json';
const gold0 = MODE === 'check' ? JSON.parse(fs.readFileSync(GOLD)) : null;
const GOAL = gold0 ? gold0.goal : process.env.GOAL || '135', PRE = 0;
let WAY = (gold0 ? gold0.way : process.env.WAY || '').split(',').filter(Boolean).concat([GOAL]), WD = WAY.map(distTo), wayI = 0;
const skip = ['qquit','qagain','qrewind','qrule','qnew','qstart','qaim','qtgt','qsleep','qtele','qsecretno','qflee'];
const st0c = c => (c.g && c.g.q[0] || {}).t;
function play(seed0, acts){ s = seed0; s2 = seed0 * 3 + 1; wayI = 0;
  const c = CARRY ? heroFromPrev() : {name: 'Pip', book: bk.title, sys: 'gq'}; const rec = [];
  s = seed0; s2 = seed0 * 3 + 1; if(CARRY) G.A.qcarry(c); else G.A.qnew(c); G.A.qstart(c); if(CARRY && !(c.sf || {}).carried) throw new Error('not carried');
  let steps = 0, reached = false;
  while(c.g && !c.g.over && steps < 6000){
    if(c.g.sec === GOAL){ reached = true; break; }
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(q[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")]).filter(([a]) => !skip.includes(a));
    if(!btn.length) return {c, rec, stuck:c.g.sec};
    let a, v;
    if(acts){ const x = acts[steps]; if(!x) return {c, rec, diverged:steps}; const m = btn.find(([b, w]) => b === x[0] && w === x[1]); if(!m) return {c, rec, diverged:steps, want:x, have:btn.slice(0, 8)}; [a, v] = m; }
    else { const st0 = c.g.q[0]; const nb = btn.filter(([b]) => !['qpot','qsalve','qheal','qring','qduck'].includes(b) || (b !== 'qduck' && +c.lp < 15)); [a, v] = (nb.length ? nb : btn)[Math.floor(R2() * (nb.length || btn.length))];
      if(st0 && st0.t === 'choose'){ const D = WD[wayI]; let bd = Infinity;
        for(const [b, w] of btn){ if(b !== 'qchoose') continue; const o = st0.o[+w]; if(!o) continue; let d = Infinity; for(const t of tgts(o[1], new Set())) if(D[t] != null) d = Math.min(d, D[t]); if(d === Infinity && !tgts(o[1], new Set()).size) d = 0.5; if(d < bd || (d === bd && R2() < 0.3)){ bd = d; a = b; v = w; } } } }
    c._num = '61'; c._poem = Array.from({length: 12}, (_, i) => 'line ' + i).join('\n'); if(st0c(c) === 'secret' && c.g.sec === '101') c._num = '102'; if(key === 'gq3' && st0c(c) === 'secret') c._num = c.g.sec === '37' ? '44' : '16'; rec.push([a, v]); G.A[a](c, v); steps++; while(wayI < WAY.length - 1 && c.g && c.g.sec === WAY[wayI]) wayI++;
  }
  if(c.g && c.g.sec === GOAL) reached = true;
  return {c, rec, reached}; }
if(MODE === 'find'){ let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const s0 = 1000 + r * 7919; let res; try { res = play(s0, null); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 3).join(' ')); continue; } const c = res.c; const k = (res.reached ? 'goal' : (c.g && c.g.over) || 'stopped') + ' at ' + (c.g && c.g.sec); ends[k] = (ends[k] || 0) + 1;
    if(res.reached && (!best || res.rec.length < best.acts.length)) best = {gq:1, seed:s0, acts:res.rec, goal:GOAL, pre:PRE, way:WAY.slice(0, -1).join(',')}; }
  if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'goal', GOAL, 'steps', best.acts.length); } else console.log('NO GOAL', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else { const res = play(gold0.seed, gold0.acts); const c = res.c; if(process.env.DUMP) console.log((c.path||[]).join(' '));
  if(res.reached && res.rec.length === gold0.acts.length) console.log('PASS', key, 'goal', GOAL, 'in', res.rec.length, 'taps');
  else console.log('FAIL', key, JSON.stringify({sec:c.g && c.g.sec, over:c.g && c.g.over, diverged:res.diverged, want:res.want, have:res.have, stuck:res.stuck}).slice(0, 400)); }
