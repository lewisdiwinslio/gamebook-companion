/* Way of the Tiger: find (MODE=find) or replay (MODE=check) a recorded winning path. Golden: /tmp/rt/golden/KEY.json with "wot":1 */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/wotg.js', 'utf8')); require(file);
let CARRY = process.env.CARRY ? JSON.parse(process.env.CARRY) : null; if(CARRY) require(CARRY.file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
let s2 = 7; const R2 = () => { s2 = (s2 * 1103515245 + 12345) & 0x7fffffff; return s2 / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => Array.from({length: n}, () => 1 + Math.floor(R() * 6)), sum: a => a.reduce((x, y) => x + y, 0), num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => ''};
const G = window.WOTG(api), bk = BOOKS[key];
const tgts = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tgts(y, o)); return o; } if(x.t === 'goto' && x.to != null) o.add(String(x.to)); if(x.t === 'fn' && x.f === 'kwonGift') o.add('__WIN'); if(x.t === 'end' && x.k === 'win') o.add('__WIN'); for(const k in x) if(k !== 't') tgts(x[k], o); return o; };
const E = {}; for(const [id, sec] of Object.entries(bk.S)) E[id] = [...tgts(sec.s, new Set())];
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const DIST = distTo('__WIN');
const PLAN = JSON.parse(process.env.PLAN || '{}'); const MODE = process.env.MODE || 'find', GOLD = '/tmp/rt/golden/' + key + (process.env.TAG ? '.' + process.env.TAG : '') + '.json';
let WAY = (process.env.WAY || '').split(',').filter(Boolean), WD = WAY.map(distTo), wayI = 0;
const skip = ['wquit','wagain','wrewind','wnext','wrule','wnew','wskill','wstart'];
function play(seed0, acts, SK){ s = seed0; s2 = seed0 * 3 + 1; wayI = 0;
  const c = {name: 'Sim', book: bk.title, sys: 'wot', sf: {}}; const rec = [];
  if(CARRY){ const pg = JSON.parse(fs.readFileSync(CARRY.gold, 'utf8')); const s1 = s, s21 = s2; s = pg.seed; s2 = pg.seed * 3 + 1; c.book = BOOKS[CARRY.key].title; G.A.wnew(c); for(const d of pg.sk) G.A.wskill(c, d); G.A.wstart(c);
    for(const x of pg.acts) G.A[x[0]](c, x[1]); if(!c.g || c.g.over !== 'win') throw new Error('the carried book was not won');
    s = s1; s2 = s21; c.g = null; c.book = bk.title; c.wotReady = false; G.card(c); G.A.wcarry(c); if(!c.g) throw new Error('no carry'); }
  else { G.A.wnew(c); for(const d of SK) G.A.wskill(c, d); G.A.wstart(c); }
  let steps = 0;
  while(c.g && !c.g.over && steps < 6000){
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(w[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')]).filter(([a]) => !skip.includes(a));
    if(!btn.length) return {c, rec, stuck:c.g.sec};
    let a, v;
    if(acts){ const x = acts[steps]; if(!x) return {c, rec, diverged:steps}; const m = btn.find(([b, w]) => b === x[0] && w === x[1]); if(!m) return {c, rec, diverged:steps, want:x, have:btn.slice(0, 8)}; [a, v] = m; }
    else { const nb = btn.filter(([b]) => !['wuse','wif','wench','wtake','wblock'].includes(b)); [a, v] = (nb.length ? nb : btn)[Math.floor(R2() * (nb.length || btn.length))]; const st0 = c.g.q[0];
      const useI = btn.findIndex(([b]) => b === 'wuse'); const blk = btn.find(([b]) => b === 'wblock'), tk = btn.find(([b]) => b === 'wtake');
      const ifB = btn.find(([b]) => b === 'wif');
      if(ifB && c.g.atk && !c.g.atk.useIF && (process.env.IFSECS ? process.env.IFSECS.split(',').includes(String(c.g.sec)) : R2() < +(process.env.IFP || 0.5))) [a, v] = ifB;
      else if(useI >= 0 && +c.end <= +c.endI - 8) [a, v] = btn[useI];
      else if(blk || tk) [a, v] = (blk && c.g.fa && c.g.fa.v >= 3) ? blk : (tk || blk);
      else if(st0 && st0.t === 'choose' && PLAN[c.g.sec] != null && btn.some(([b, w]) => b === 'wchoose' && st0.o[+w] && tgts(st0.o[+w][1], new Set()).has(String(PLAN[c.g.sec])))){ const m = btn.find(([b, w]) => b === 'wchoose' && st0.o[+w] && tgts(st0.o[+w][1], new Set()).has(String(PLAN[c.g.sec]))); [a, v] = m; }
      else if(st0 && st0.t === 'choose' && R2() > +(process.env.RND || 0.1)){ const D = wayI < WAY.length ? WD[wayI] : DIST; let bd = Infinity;
        for(const [b, w] of btn){ if(b !== 'wchoose') continue; const o = st0.o[+w]; if(!o) continue; let d = Infinity; for(const t of tgts(o[1], new Set())) if(D[t] != null) d = Math.min(d, D[t]); if(d === Infinity && !tgts(o[1], new Set()).size) d = 0.5; if(d < bd){ bd = d; a = b; v = w; } } } }
    rec.push([a, v]); G.A[a](c, v); steps++; while(wayI < WAY.length && c.g && c.g.sec === WAY[wayI]) wayI++;
  }
  return {c, rec}; }
const SK0 = (process.env.SK || 'Acrobatics,Immunity to Poisons,Climbing').split(',');
if(MODE === 'find'){ let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const s0 = 1000 + r * 7919; let res; try { res = play(s0, null, SK0); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 2).join(' ')); continue; } const c = res.c; const k = (c.g && c.g.over || 'stuck') + ' at ' + (c.g && c.g.sec); ends[k] = (ends[k] || 0) + 1;
    if(c.g && c.g.over === 'win' && (!best || res.rec.length < best.acts.length)) best = {wot:1, seed:s0, acts:res.rec, end:'win', sec:c.g.sec, sk:SK0, way:WAY.join(','), carry:CARRY || undefined}; }
  if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'win at', best.sec, 'steps', best.acts.length); } else console.log('NO WIN', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else { const Gd = JSON.parse(fs.readFileSync(GOLD, 'utf8')); if(Gd.carry && !CARRY){ CARRY = Gd.carry; require(CARRY.file); } WAY = (Gd.way || '').split(',').filter(Boolean); WD = WAY.map(distTo);
  const res = play(Gd.seed, Gd.acts, Gd.sk); const c = res.c; const ok = c.g && c.g.over === Gd.end && c.g.sec === Gd.sec && !res.diverged;
  if(process.env.SHOW) console.log((c.g.log || []).slice().reverse().filter(x => /^Turn to/.test(x)).map(x => x.replace(/\D/g, '')).join(' '));
  console.log(ok ? 'PASS' : 'FAIL', key, ok ? '' : JSON.stringify({over:c.g && c.g.over, sec:c.g && c.g.sec, div:res.diverged, w:res.want, h:res.have})); }
