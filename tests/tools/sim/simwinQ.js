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
const CARRY = process.env.CARRY ? JSON.parse(fs.readFileSync((process.env.GDIR || '/tmp/rt/golden/') + bk.carryFrom + '.json')) : null;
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
if(bk.secretDoors) for(const [id, L] of Object.entries(bk.secretDoors)) if(E[id]) for(const [w, t] of L) if(!E[id].includes(t)) E[id].push(t);
const distTo = goal => { const D = {[goal]:0}; let ch = true; while(ch){ ch = false; for(const [id, ts] of Object.entries(E)){ let m = Infinity; for(const t of ts) if(D[t] != null) m = Math.min(m, D[t] + 1); if(m < Infinity && (D[id] == null || m < D[id])){ D[id] = m; ch = true; } } } return D; };
const MODE = process.env.MODE || 'find', GOLD = (process.env.GDIR || '/tmp/rt/golden/') + key + (process.env.CARRY ? '.carry' : '') + '.json';
const gold0 = MODE === 'check' ? JSON.parse(fs.readFileSync(GOLD)) : null;
const GOAL = gold0 ? gold0.goal : process.env.GOAL || '135', PRE = 0;
let WAY = (gold0 ? gold0.way : process.env.WAY || '').split(',').filter(Boolean).concat([GOAL]), WD = WAY.map(distTo), wayI = 0;
const skip = ['qquit','qagain','qrewind','qrule','qnew','qstart','qaim','qtgt','qsleep','qtele','qsecretno','qflee'];
const st0c = c => (c.g && c.g.q[0] || {}).t;
const AVOID = new Set((process.env.AVOID || '').split(',').filter(Boolean));
const WANT = ['Greek sword', 'Greek breastplate', 'Greek helmet', 'Rope (50ft coil)', 'Grappling hook', 'Ceramic lamp', 'Flint and steel', 'Container of olive oil', 'Box of biscuits'];
function pick4(c, btn, h){ const st = c.g.q[0] || {}, B = (n) => btn.find(([b]) => b === n);
  if(st.t === 'shop'){ const L = c.g.sec === 'mh3' ? WANTM : WANT5; const rows = [...h.matchAll(/<span class="ck">([^<]*)<\/span><span class="cv"> <button class="chip"( disabled)? data-a="qbuy" data-v="([^"]*)"/g)];
    for(const w of L){ const r = rows.find(x => x[1] === w && !x[2]); if(r && !(c.inv || []).includes(w)) return ['qbuy', r[3]]; } return btn.find(([b]) => /shopdone|done/.test(b)) || null; }
  if(c.g.fight){ if(key === 'gq4' && (c.inv || []).includes('Greek sword')){ const nw = btn.filter(([b, v]) => !(b === 'qwpn' && v !== 'Greek sword')); btn.length = 0; btn.push(...nw); } const kn = btn.find(([b, v]) => b === 'qbkf' && v === 'knife'); if(kn && c.g.sec === '203') return kn; const nb_ = btn.filter(([b, v]) => !(b === 'qbkf' && v === 'knife')); btn.length = 0; btn.push(...nb_); if(B('qbribe')) return B('qbribe'); if(B('qfr')) return B('qfr'); if(+c.lp < 14 && B('qpot')) return B('qpot'); if(+c.lp < 14 && B('qsalve')) return B('qsalve'); const k = btn.find(([b, v]) => b === 'qbkf' && v === 'knife'); if(k && c.g.sec === '203') return k; const pg = btn.find(([b, v]) => b === 'qbkf' && v === 'pig'); if(pg && c.g.sec === '203' && !btn.find(([b, v]) => v === 'knife')) return pg; }
  if(st.t === 'choose'){ const o = st.o.map((x, i) => [x, i]); const pref = ['Bribe them (500 Gold Pieces)', 'Offer him a bribe', 'Fit the ten tiny golden keys', 'Hire Gopi']; for(const p of pref){ const m = o.find(([x]) => x[0].startsWith(p)); if(m && btn.find(([b, v]) => b === 'qchoose' && v === String(m[1]))) return ['qchoose', String(m[1])]; } }
  if(+c.lp < 12 && !c.g.fight && B('qpot')) return B('qpot');
  return null; }

const WANT5 = ['Axe', 'Saw', 'Hammer', 'Nails (half pound)', 'False Beard and Moustache', 'Rations (week\u2019s supply)', 'Rope (50 feet coil)', 'Healing Potion (flask)', 'Breastplate', 'Quartz Crystal'];
const WANTM = ['Sleep Globe', 'Lightning Wand', 'Sanctuary Scroll', 'Magic Fireball', 'Xerox Copy'];
const tools5 = c => ['Axe', 'Saw', 'Hammer', 'Nails (half pound)'].every(x => (c.inv || []).includes(x));
function pick5(c, btn, h){ const st = c.g.q[0] || {}, B = (n, v) => btn.find(([b, w]) => b === n && (v == null || w === v));
  if(st.t === 'shop'){ const L = c.g.sec === 'mh3' ? WANTM : WANT5; for(const w of L){ const m = [...h.matchAll(/<span class="ck">([^<]*?)(?: <small>[^<]*<\/small>)?<\/span>.*?data-a="qbuy" data-v="([^"]*)"/g)].find(x => x[1] === w && !(c.inv||[]).includes(w)); if(m && B('qbuy', m[2]) && !/disabled[^>]*data-v="/.test('')) { const bt = h.match(new RegExp('<button class="chip"( disabled)? data-a="qbuy" data-v="' + m[2] + '"')); if(bt && !bt[1]) return ['qbuy', m[2]]; } } return B('qshopdone'); }
  if(c.g.fight){ { const nw = btn.filter(([b, v]) => !(b === 'qwpn' && v !== 'ej')); btn.length = 0; btn.push(...nw); } for(const k of ['globe1', 'sanc', 'fireball', 'wand', 'pills', 'kang', 'tbolt']) if(B('qbkf', k)) return B('qbkf', k); if(B('qbribe')) return B('qbribe'); if(B('qfr')) return B('qfr'); if(+c.lp < 14 && B('qpot')) return B('qpot'); return null; }
  if(st.t === 'choose' && B('qbks', 'mh')){ const s = c.sf || {}; if((['53', '40'].includes(c.g.sec) && !tools5(c) && !s.raft40) || (c.g.sec === '85' && !(c.inv || []).includes('False Beard and Moustache')) || (c.g.sec === '58' && !tools5(c)) || (process.env.WANTWAND && (c.sf||{}).city && c.g.q[0] && c.g.q[0].q === 'The City Plan: where next?' && +(c.pewter||0) >= 4 && ((+c.wandN > 0) + (+c.globe > 0) + (+c.sancN > 0) + (+c.fireball > 0)) < +process.env.WANTWAND)) return B('qbks', 'mh'); }
  if(+c.lp < 15 && B('qpot')) return B('qpot');
  const nb = btn.filter(([b]) => b !== 'qbks'); if(nb.length !== btn.length){ btn.length = 0; btn.push(...nb); }
  return null; }
const WANT6 = ['Stake (wooden, suitable for Vampires)', 'Talking Head (brass)', 'Rope (50\u2019 coil)', 'Rations (week\u2019s supply)', 'Knife', 'Axe'];
function pick6(c, btn, h){ const st = c.g.q[0] || {}, B = (n, v) => btn.find(([b, w]) => b === n && (v == null || w === v)), inv = c.inv || [];
  if(st.t === 'shop'){ if(c.g.sec === '2') for(const w of WANT6){ if(inv.includes(w)) continue; const m = [...h.matchAll(/<span class="ck">([^<]*?)(?: <small>[^<]*<\/small>)?<\/span>.*?data-a="qbuy" data-v="([^"]*)"/g)].find(x => x[1].replace(/&#39;/g, "'") === w); if(m && B('qbuy', m[2])) return ['qbuy', m[2]]; } return B('qshopdone'); }
  if(st.t === 'choose'){ const i = st.o.findIndex(o => o[0] === 'Wear it'); if(i >= 0 && B('qchoose', String(i))) return ['qchoose', String(i)]; }
  if(B('qbks', 'basher')) return B('qbks', 'basher'); if(B('qbks', 'amuletOn')) return B('qbks', 'amuletOn'); if(B('qbks', 'creep')) return B('qbks', 'creep');
  if(c.g.fight){ if(B('qbkf', 'basher')) return B('qbkf', 'basher'); if(B('qbkf', 'dog') && process.env.DOG) return B('qbkf', 'dog'); if(B('qbribe') && c.g.sec !== '100') return B('qbribe'); if(B('qfr')) return B('qfr'); if(+c.lp < 16 && B('qpot')) return B('qpot');
    const nw = btn.filter(([b, v]) => !(b === 'qwpn' && v !== 'ej') && !(b === 'qbkf') && b !== 'qbks'); btn.length = 0; btn.push(...nw); return null; }
  if(+c.lp < 20 && B('qpot')) return B('qpot');
  const nb = btn.filter(([b]) => b !== 'qbks'); if(nb.length !== btn.length){ btn.length = 0; btn.push(...nb); }
  return null; }
function pick7(c, btn, h){ const st = c.g.q[0] || {}, B = (n, v) => btn.find(([b, w]) => b === n && (v == null || w === v)), D = WD[wayI] || {};
  const dOf = steps => { let d = Infinity; for(const t of tgts(steps, new Set())) if(D[t] != null) d = Math.min(d, D[t] + (AVOID.has(t) ? 50 : 0)); return d; };
  if(c.g.fight){ if(B('qbkf', 'gv')) return B('qbkf', 'gv'); if(B('qbkf', 'ring')) return B('qbkf', 'ring'); if(B('qbkf', 'rod')) return B('qbkf', 'rod'); if(B('qfr') && !/^(204|222|209)$/.test(c.g.sec)) return B('qfr');
    const nw = btn.filter(([b, v]) => !(b === 'qwpn' && v !== 'ej') && b !== 'qbks' && b !== 'qcast'); btn.length = 0; btn.push(...nw); return null; }
  if(st.t === 'choose' && /secret door/.test(st.q || '')){ let bd = Infinity, bi = null; st.o.forEach((o, i) => { const d = dOf(o[1]); if(d < bd && B('qchoose', String(i))){ bd = d; bi = i; } }); if(bi != null) return ['qchoose', String(bi)]; }
  if((st.t === 'choose' || st.t === 'goto') && B('qbks', 'search') && bk.secretDoors[c.g.sec]){ const best = Math.min(...bk.secretDoors[c.g.sec].map(([w, t]) => D[t] != null ? D[t] : Infinity)); const here = D[c.g.sec]; if(best + 1 <= here) return B('qbks', 'search'); }
  if(B('qbks', 'pearl') && +c.lp < 20) return B('qbks', 'pearl');
  if(+c.lp < 25 && B('qpot')) return B('qpot'); if(+c.lp < 25 && B('qsalve')) return B('qsalve');
  const nb = btn.filter(([b]) => b !== 'qbks' && b !== 'qcast'); if(nb.length !== btn.length){ btn.length = 0; btn.push(...nb); }
  return null; }
function pick8(c, btn, h){ const st = c.g.q[0] || {}, B = (n, v) => btn.find(([b, w]) => b === n && (v == null || w === v));
  if(st.t === 'shop'){ const inv = c.inv || []; if(!inv.includes('Waterskin (full)')){ const m = [...h.matchAll(/<span class="ck">([^<]*?)(?: <small>[^<]*<\/small>)?<\/span>.*?data-a="qbuy" data-v="([^"]*)"/g)].find(x => x[1] === 'Waterskin (full)'); if(m && B('qbuy', m[2])) return ['qbuy', m[2]]; } const d = btn.find(([b]) => /shopdone|done/.test(b)); if(d) return d; }
  if(st.t === 'choose'){ const i = st.o.findIndex(o => o[0] === 'Chocolate' || o[0] === 'Keep it' || /^Chocolate, at 158/.test(o[0])); if(i >= 0 && B('qchoose', String(i))) return ['qchoose', String(i)]; }
  if(c.g.fight){ if(B('qbkf', 'skel')) return B('qbkf', 'skel'); if(B('qfr') && c.g.sec !== '66') return B('qfr');
    const nw = btn.filter(([b, v]) => !(b === 'qwpn' && v !== 'ej') && b !== 'qcast' && !(b === 'qbkf' && v === 'sunR')); btn.length = 0; btn.push(...nw); return null; }
  if(+c.lp < 25 && B('qpot')) return B('qpot');
  const nb = btn.filter(([b]) => b !== 'qbks' && b !== 'qcast'); if(nb.length !== btn.length){ btn.length = 0; btn.push(...nb); }
  return null; }
let RESEED = null, CONT = false;
function play(seed0, acts){ s = seed0; s2 = seed0 * 3 + 1; wayI = 0;
  const c = CARRY ? heroFromPrev() : {name: 'Pip', book: bk.title, sys: 'gq'}; const rec = [];
  s = seed0; s2 = seed0 * 3 + 1; if(CARRY) G.A.qcarry(c); else G.A.qnew(c); G.A.qstart(c); if(CARRY && !(c.sf || {}).carried) throw new Error('not carried');
  let steps = 0, reached = false;
  while(c.g && !c.g.over && steps < (+process.env.STEPS || 6000)){
    if(RESEED){ const r_ = RESEED.find(x => x[0] === steps); if(r_){ s = r_[1]; s2 = r_[1] * 3 + 1; } }
    if(c.g.sec === GOAL && (!acts || steps >= acts.length) && (!process.env.REQ || (c.sf || {})[process.env.REQ])){ reached = true; break; }
    const h = G.card(c); const btn = [...h.matchAll(/<button[^>]*data-a="(q[a-z]+)"(?: data-v="([^"]*)")?[^>]*>/g)].filter(m => !/ disabled/.test(m[0])).map(m => [m[1], (m[2] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")]).filter(([a]) => !skip.includes(a));
    if(!btn.length) return {c, rec, stuck:c.g.sec};
    let a, v;
    if(acts && !(CONT && steps >= acts.length)){ const x = acts[steps]; if(!x) return {c, rec, diverged:steps}; const m = btn.find(([b, w]) => b === x[0] && w === x[1]); if(!m) return {c, rec, diverged:steps, want:x, have:btn.slice(0, 8)}; [a, v] = m; }
    else if(key === 'gq8' && (()=>{ const P_ = pick8(c, btn, h); if(P_){ a = P_[0]; v = P_[1]; return true; } return false; })()) {}
    else if(key === 'gq7' && (()=>{ const P_ = pick7(c, btn, h); if(P_){ a = P_[0]; v = P_[1]; return true; } return false; })()) {}
    else if((key === 'gq4' || key === 'gq5' || key === 'gq6') && (()=>{ const P_ = (key === 'gq6' ? pick6 : key === 'gq5' ? pick5 : pick4)(c, btn, h); if(P_){ a = P_[0]; v = P_[1]; return true; } return false; })()) {}
    else { const st0 = c.g.q[0]; const nb = btn.filter(([b]) => !['qpot','qsalve','qheal','qring','qduck'].includes(b) || (b !== 'qduck' && +c.lp < 15)); [a, v] = (nb.length ? nb : btn)[Math.floor(R2() * (nb.length || btn.length))];
      if(st0 && st0.t === 'choose'){ const D = WD[wayI]; let bd = Infinity;
        for(const [b, w] of btn){ if(b !== 'qchoose') continue; const o = st0.o[+w]; if(!o) continue; let d = Infinity; for(const t of tgts(o[1], new Set())) if(D[t] != null) d = Math.min(d, D[t] + (AVOID.has(t) ? 50 : 0)); if(d === Infinity && !tgts(o[1], new Set()).size) d = 0.5; if(d < bd || (d === bd && R2() < 0.3)){ bd = d; a = b; v = w; } } } }
    c._num = '61'; c._poem = Array.from({length: 12}, (_, i) => 'line ' + i).join('\n'); if(st0c(c) === 'secret' && c.g.sec === '101') c._num = '102'; if(key === 'gq3' && st0c(c) === 'secret') c._num = c.g.sec === '37' ? '44' : '16'; if(key === 'gq4' && st0c(c) === 'secret') c._num = '187'; if(key === 'gq7' && st0c(c) === 'secret') c._num = '204'; if(key === 'gq8' && st0c(c) === 'secret') c._num = ({'20':'70', '58':'75', '82':'100', '155':'174', '178':'190', '188':'227'})[c.g.sec] || '227'; if(key === 'gq6' && st0c(c) === 'secret') c._num = ({'8':'13', '21':'24', '78':'134'})[c.g.sec] || '13'; if(key === 'gq5' && st0c(c) === 'secret') c._num = ({'6':'43', '106':'88', '156':'9', '179':'167'})[c.g.sec] || '51'; rec.push([a, v]); G.A[a](c, v); steps++; if(key === 'gq4' && c.g && c.g.sec === '14') wayI = 0; while(wayI < WAY.length - 1 && c.g && c.g.sec === WAY[wayI]) wayI++;
  }
  if(c.g && GOAL === 'WIN' && c.g.over === 'win') reached = true;
  if(c.g && c.g.sec === GOAL && (!process.env.REQ || (c.sf || {})[process.env.REQ])) reached = true;
  return {c, rec, reached}; }
if(MODE === 'stage'){ const PF = JSON.parse(fs.readFileSync(process.env.PREFIX)); CONT = true; let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const ns = 5000 + (+process.env.SOFF || 0) + r * 7919; RESEED = (PF.reseed || []).concat([[PF.acts.length, ns]]); let res; try { res = play(PF.seed, PF.acts); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 3).join(' ')); continue; }
    const c = res.c, k = (res.reached ? 'goal' : (c.g && c.g.over) || 'stopped') + ' at ' + (c.g && c.g.sec); ends[k] = (ends[k] || 0) + 1;
    if(process.env.DBG && r < +process.env.DBG) console.log(k, (c.path||[]).slice(-25).join(' '), '|', JSON.stringify((c.g||{log:[]}).log.slice(0,6)).slice(0,500));
    const nd_ = (c.path || []).filter(x => x === '14').length; if(res.reached && process.env.MAXD && nd_ > +process.env.MAXD) res.reached = false;
    const sc_ = process.env.PICK === 'lp' ? -(+c.lp) : res.rec.length; if(res.reached && (!best || sc_ < best.sc)) best = {gq:1, seed:PF.seed, acts:res.rec, goal:GOAL, pre:0, way:'', reseed:RESEED.slice(), sc:sc_, lp:c.lp}; }
  if(best){ fs.writeFileSync(process.env.OUT, JSON.stringify(best)); console.log('BEST', key, 'goal', GOAL, 'steps', best.acts.length, 'lp', best.lp); } else console.log('NO GOAL', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else if(MODE === 'find'){ let best = null; const ends = {};
  for(let r = 0; r < K; r++){ const s0 = 1000 + r * 7919; let res; try { res = play(s0, null); } catch(e){ console.log('ERR', e.stack.split('\n').slice(0, 3).join(' ')); continue; } const c = res.c; const k = (res.reached ? 'goal' : (c.g && c.g.over) || 'stopped') + ' at ' + (c.g && c.g.sec); if(process.env.DBG && r < +process.env.DBG) console.log(k, (c.path||[]).slice(-25).join(' '), '|', JSON.stringify((c.g||{log:[]}).log.slice(0,6)).slice(0,700)); ends[k] = (ends[k] || 0) + 1;
    if(res.reached && (!best || res.rec.length < best.acts.length)) best = {gq:1, seed:s0, acts:res.rec, goal:GOAL, pre:PRE, way:WAY.slice(0, -1).join(',')}; }
  if(best){ fs.mkdirSync('/tmp/rt/golden', {recursive:true}); fs.writeFileSync(GOLD, JSON.stringify(best)); console.log('BEST', key, 'goal', GOAL, 'steps', best.acts.length, 'lp', best.lp); } else console.log('NO GOAL', key);
  console.log('ends', Object.entries(ends).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0] + '×' + x[1]).join(', '));
} else { RESEED = gold0.reseed || null; const res = play(gold0.seed, gold0.acts); const c = res.c; if(process.env.DUMP) console.log((c.path||[]).join(' '));
  if(process.env.KEYS) console.log('keys', Object.keys(c.sf||{}).filter(k=>/^k_/.test(k)).join(','), (c.pp||{}).fkey ? 'fiend' : '', 'lp', c.lp, 'gold', c.gold, 'inv', (c.inv||[]).join('|'));
  if(res.reached && res.rec.length === gold0.acts.length) console.log('PASS', key, 'goal', GOAL, 'in', res.rec.length, 'taps');
  else console.log('FAIL', key, JSON.stringify({sec:c.g && c.g.sec, over:c.g && c.g.over, diverged:res.diverged, want:res.want, have:res.have, stuck:res.stuck}).slice(0, 400)); }
