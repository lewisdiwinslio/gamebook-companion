/* Lone Wolf: find (MODE=find) or replay (MODE=check) a recorded winning path. Golden: /tmp/rt/golden/KEY.json with "lw":1 */
global.window = global; global.BOOKS = {};
const fs = require('fs');
const key = process.argv[2], file = process.argv[3], K = +process.argv[4] || 20;
eval(fs.readFileSync('/home/claude/gamebook/lwg.js', 'utf8')); require(file);
let s = 99; const R = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x80000000; };
/* the finder's own choices use a separate stream, so a replay sees the same picks */
let s2 = 7; const R2 = () => { s2 = (s2 * 1103515245 + 12345) & 0x7fffffff; return s2 / 0x80000000; };
const api = {esc: x => String(x).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]), rnd: n => 1 + Math.floor(R() * n), roll: n => [1], sum: a => 0, num: x => +x || 0, rec: () => {}, lib: () => ({}), mapView: () => ''};
const G = window.LWG(api), bk = BOOKS[key];
const tgts = (x, o) => { if(!x || typeof x !== 'object') return o; if(Array.isArray(x)){ x.forEach(y => tgts(y, o)); return o; } if(x.t === 'goto' && x.to != null) o.add(String(x.to)); if(x.t === 'end' && x.k === 'win') o.add('__WIN'); for(const k in x) if(k !== 't') tgts(x[k], o); return o; };
const E = {}; for(const [id, sec] of Object.entries(bk.S)) E[id] = [...tgts(sec.s, new Set())];
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const DIST = distTo('__WIN');
const MODE = process.env.MODE || 'find', GOLD = '/tmp/rt/golden/' + key + '.json';
let WAY = (process.env.WAY || '').split(',').filter(Boolean), WD = WAY.map(distTo), wayI = 0;
const skip = ['lwquit','lwagain','lwrewind','lwnext','lwrule','lwroll','lwdisc','lwstart','lwloseskip'];
function play(seed0, acts, DISC){ s = seed0; s2 = seed0 * 3 + 1; wayI = 0;
  const c = {name: 'Sim', book: bk.title, sys: 'lw', sf: {}}; const rec = [];
  G.A.lwroll(c); if(process.env.STRONG){ c.csI = c.cs = 19; c.endI = c.end = 29; } for(const d of DISC) G.A.lwdisc(c, d); if(bk.armoury){ const A=bk.armoury.items.map((_,i)=>i).sort(()=>R()-0.5); let nW=0,nP=0;for(const i of A){ if(nP>=(bk.armoury.pick||2)) break; if(bk.armoury.items[i][1]==='weapon'){ if(nW>=2) continue; nW++; } nP++; G.A.lwarm(c,String(i)); } } G.A.lwstart(c);
  let steps = 0;
  while(c.g && !c.g.over && steps < 4000){
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(lw[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')]).filter(([a]) => !skip.includes(a) && a !== 'lwevade' && a !== 'lwwield');
    if(!btn.length) return {c, rec, stuck:c.g.sec};
    let a, v;
    if(acts){ const x = acts[steps]; if(!x) return {c, rec, diverged:steps}; const m = x[0] === 'lwnum' ? (btn.find(([b]) => b === 'lwnum') && ['lwnum', x[1]]) : btn.find(([b, w]) => b === x[0] && w === x[1]); if(!m) return {c, rec, diverged:steps, want:x, have:btn.slice(0, 8)}; [a, v] = m; }
    else { [a, v] = btn[Math.floor(R2() * btn.length)]; const st0 = c.g.q[0];
      const useI = btn.findIndex(([b]) => b === 'lwuse'); if(useI >= 0 && +c.end <= +c.endI - 5) [a, v] = btn[useI];
      else if(st0 && st0.t === 'choose' && R2() > 0.1){ const D = wayI < WAY.length ? WD[wayI] : DIST; let bd = Infinity; const rx = process.env.PREFER ? new RegExp(process.env.PREFER) : null;
        for(const [b, w] of btn){ if(b !== 'lwchoose') continue; const o = st0.o[+w]; if(!o) continue; let d = Infinity; for(const t of tgts(o[1], new Set())) if(D[t] != null) d = Math.min(d, D[t]); if(d === Infinity && !tgts(o[1], new Set()).size) d = rx && rx.test(o[0]) ? -1 : 0.5; if(d < bd){ bd = d; a = b; v = w; } } } }
    if(a === 'lwnum'){ const q = c.g.q[0] || {}; const lo = +q.min || 0, hi = +q.max || lo + 9; if(!acts) v = String(lo + Math.floor(R2() * (hi - lo + 1))); c._num = v; }
    rec.push([a, v]); G.A[a](c, v); steps++; while(wayI < WAY.length && c.g && c.g.sec === WAY[wayI]) wayI++;
  }
  return {c, rec}; }
const DISC0 = (process.env.DISC || 'Sixth Sense,Hunting,Healing,Mindblast,Weaponskill').split(',');
if(MODE === 'find'){ let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const s0 = 1000 + r * 7919; let res; try { res = play(s0, null, DISC0); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 2).join(' ')); continue; } const c = res.c; const k = (c.g && c.g.over || 'stuck') + ' at ' + (c.g && c.g.sec); ends[k] = (ends[k] || 0) + 1;
    if(c.g && c.g.over === 'win' && (!best || res.rec.length < best.acts.length)) best = {lw:1, seed:s0, acts:res.rec, end:'win', sec:c.g.sec, strong:!!process.env.STRONG, disc:DISC0, way:WAY.join(',')}; }
  if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'win at', best.sec, 'steps', best.acts.length); } else console.log('NO WIN', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else { const Gd = JSON.parse(fs.readFileSync(GOLD, 'utf8')); if(Gd.strong) process.env.STRONG = '1'; WAY = (Gd.way || '').split(',').filter(Boolean); WD = WAY.map(distTo);
  const res = play(Gd.seed, Gd.acts, Gd.disc); const c = res.c; const ok = c.g && c.g.over === Gd.end && c.g.sec === Gd.sec && !res.diverged;
  if(process.env.SHOW) console.log((c.g.log || []).slice().reverse().filter(x => /^Turn to/.test(x)).map(x => x.replace(/\D/g, '')).join(' '));
  console.log(ok ? 'PASS' : 'FAIL', key, ok ? '' : JSON.stringify({over:c.g && c.g.over, sec:c.g && c.g.sec, div:res.diverged, w:res.want, h:res.have})); }
