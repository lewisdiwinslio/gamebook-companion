/* Cretan Chronicles: find (MODE=find) or replay (MODE=check) a winning path from section 1. Golden: /tmp/rt/golden/KEY.json with "cr":1 */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/crg.js', 'utf8')); require(file);
const CARRY = process.env.CARRY ? JSON.parse(process.env.CARRY) : null; /* {key, file, gold}: win the book before with its golden path, then carry the hero on */
if(CARRY) require(CARRY.file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
let s2 = 7; const R2 = () => { s2 = (s2 * 1103515245 + 12345) & 0x7fffffff; return s2 / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => '', lastRoll: () => '', cover: () => ''};
const G = window.CRG(api), bk = BOOKS[key];
const tgts = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tgts(y, o)); return o; } if(x.t === 'goto' && x.to != null) o.add(String(x.to)); if(x.t === 'die' && x.zeus) o.add(String(x.zeus));
  if(x.t === 'fight'){ for(const k of ['retreat','surrender','atSW','atSW1','zeus','dieTo','youSW','dieNoZeus']) if(x[k] != null && typeof x[k] !== 'object') o.add(String(x[k])); if(x.hits) o.add(String(x.hits[1])); if(x.rounds) o.add(String(x.rounds[1])); }
  for(const k in x) if(k !== 't') tgts(x[k], o); return o; };
const E = {}; for(const [id, sec] of Object.entries(bk.S)) E[id] = [...tgts(sec.s, new Set())]; for(const i of bk.italic || []) (E[i] = E[i] || []).push(String(+i + 20)); for(const [id, ts] of Object.entries(bk.edges || {})) (E[id] = E[id] || []).push(...ts.map(String));
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const MODE = process.env.MODE || 'find', GOLD = '/tmp/rt/golden/' + key + (process.env.TAG ? '.' + process.env.TAG : '') + '.json';
const gold0 = MODE === 'check' ? JSON.parse(fs.readFileSync(GOLD)) : null;
const CAR = gold0 && gold0.carry ? gold0.carry : CARRY; if(CAR && !BOOKS[CAR.key]) require(CAR.file);
const GOAL = gold0 ? gold0.goal : process.env.GOAL || '336', PRE = gold0 ? gold0.pre : +(process.env.PRE || 0);
let WAY = (gold0 ? gold0.way : process.env.WAY || '').split(',').filter(Boolean).concat([GOAL]), WD = WAY.map(distTo), wayI = 0;
const skip = ['xquit','xagain','xrewind','xrule','xstart','xretreat','xsurr','xwield','xzpray','xbrooch','xhera'];
const st0c = c => (c.g && c.g.q[0] || {}).t;
function play(seed0, acts){ s = seed0; s2 = seed0 * 3 + 1; wayI = 0;
  const c = {name: 'Sim', book: bk.title, sys: 'cr'}; const rec = [];
  if(CAR){ const pg = JSON.parse(fs.readFileSync(CAR.gold)); const s1 = s, s21 = s2; s = pg.seed; s2 = pg.seed * 3 + 1; c.book = BOOKS[CAR.key].title; G.A.xstart(c);
    for(const x of pg.acts){ c._spend = +(x[2] || 0); G.A[x[0]](c, x[1]); }
    if(!c.g || c.g.over !== 'win') throw new Error('the carried book was not won'); s = s1; s2 = s21; c.book = bk.title; G.card(c); G.A.xcarry(c); if(!c.g) throw new Error('no carry'); }
  else G.A.xstart(c);
  let steps = 0, reached = false;
  while(c.g && !c.g.over && steps < 6000){
    if(c.g.sec === GOAL){ reached = true; break; }
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(x[a-z0-9]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")]).filter(([a]) => acts ? !['xquit','xagain','xrewind','xrule','xstart'].includes(a) : !skip.includes(a));
    if(!btn.length) return {c, rec, stuck:c.g.sec};
    let a, v;
    if(acts){ const x = acts[steps]; if(!x) return {c, rec, diverged:steps}; const m = btn.find(([b, w]) => b === x[0] && w === x[1]); if(!m) return {c, rec, diverged:steps, want:x, have:btn.slice(0, 8)}; [a, v] = m; }
    else { const st0 = c.g.q[0]; const nb = btn; [a, v] = (nb.length ? nb : btn)[Math.floor(R2() * (nb.length || btn.length))];
      const hb = btn.find(([b]) => b === 'xhint'); if(hb && c.g){ const D = WD[wayI], ht = String(+c.g.sec + 20), here = Math.min(...tgts(c.g.q, new Set()).size ? [...tgts(c.g.q, new Set())].map(t => D[t] == null ? Infinity : D[t]) : [Infinity]); if(D[ht] != null && D[ht] < here){ a = 'xhint'; v = ''; } else if(a === 'xhint'){ const nh = btn.filter(([b]) => b !== 'xhint'); [a, v] = nh[Math.floor(R2() * nh.length)] || [a, v]; } }
      if(st0 && st0.t === 'choose' && a !== 'xhint'){ const D = WD[wayI]; let bd = Infinity;
        for(const [b, w] of btn){ if(b !== 'xchoose') continue; const o = st0.o[+w]; if(!o) continue; let d = Infinity; for(const t of tgts(o[1], new Set())) if(D[t] != null) d = Math.min(d, D[t]); if(d === Infinity && !tgts(o[1], new Set()).size) d = 0.5; if(d < bd || (d === bd && R2() < 0.3)){ bd = d; a = b; v = w; } } } }
    if(!acts){ const ya = btn.find(([b]) => b === 'xaid'); if(ya && R2() < 0.9) [a, v] = ya; const yz = btn.find(([b]) => b === 'xzeus'); if(yz) [a, v] = yz; }
    if(!acts){ const bb = btn.find(([b, w]) => b === 'xbook' && w === 'box:body'); const br = btn.find(([b, w]) => b === 'xbook' && w === 'box:roll'); if(br) [a, v] = br; else if(bb) [a, v] = bb; }
    c._num = '3'; let sp = 0;
    if(acts) sp = +(acts[steps][2] || 0);
    else if((a === 'xatk' || a === 'xdef') && c.g.fight){ const f = c.g.fight, st = c.g.q[0], x = f.list.find(y => y.wd < 2 && !y.out) || f.list.find(y => y.wd < 3 && !y.out);
      const room = Math.max(0, +c.hon - +c.sh - 2);
      if(a === 'xatk'){ const M = G.might(c, st) + (+st.mMod || 0), need = (+x.p) - M - 7; sp = Math.max(0, Math.min(room, need)); }
      else { const comp = f.list.filter(y => y !== x && y.wd < 2 && !y.out).length, fm = (+x.m) + comp, need = fm + 7 - G.prot(c, st) - (+st.pMod || 0) + 1; sp = Math.max(0, Math.min(room, need, 4)); } }
    if(!acts && a === 'xroll' && c.g.q[0] && c.g.q[0].addSpend){ const room = Math.max(0, +c.hon - +c.sh - 2); sp = c.g.q[0].addSpend === 'five' ? Math.min(room - room % 5, 5 * Math.floor(R2() * 4)) : Math.min(room, Math.floor(R2() * 5)); }
    if(!acts && a === 'xbook' && /^boat:roll/.test(v||'')) sp = 0;
    c._spend = sp; rec.push(sp ? [a, v, sp] : [a, v]); G.A[a](c, v); steps++; while(wayI < WAY.length - 1 && c.g && c.g.sec === WAY[wayI]) wayI++;
  }
  if(c.g && c.g.sec === GOAL) reached = true;
  return {c, rec, reached}; }
if(MODE === 'find'){ let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const s0 = 1000 + r * 7919; let res; try { res = play(s0, null); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 3).join(' ')); continue; } const c = res.c; const k = (res.reached ? 'goal' : (c.g && c.g.over) || 'stopped') + ' at ' + (c.g && c.g.sec); if(process.env.DBG && c.g && c.g.sec === process.env.DBG && !globalThis.__d){ globalThis.__d = 1; console.log(c.path.join('>')); } ends[k] = (ends[k] || 0) + 1;
    if(res.reached && (!best || res.rec.length < best.acts.length)) best = {cr:1, seed:s0, acts:res.rec, goal:GOAL, pre:PRE, way:WAY.slice(0, -1).join(','), carry:CAR || undefined}; }
  if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'goal', GOAL, 'steps', best.acts.length); } else console.log('NO GOAL', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else { const res = play(gold0.seed, gold0.acts); const c = res.c;
  if(res.reached && res.rec.length === gold0.acts.length) console.log('PASS', key, 'goal', GOAL, 'in', res.rec.length, 'taps');
  else console.log('FAIL', key, JSON.stringify({sec:c.g && c.g.sec, over:c.g && c.g.over, diverged:res.diverged, want:res.want, have:res.have, stuck:res.stuck}).slice(0, 400)); }
